# Rails + React Monolith Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up a Dockerized Ruby 3.4 / Rails 8 monolith that serves a React frontend (via Vite), backed by PostgreSQL, with a minimal donations backend (model + JSON API + ActionCable live feed, no real payments), the "Quilpué Responde" prototype ported in, RSpec coverage, and a Makefile.

**Architecture:** Single Rails app. Rails renders an HTML shell; React mounts into it via `vite_rails`. A `Campaign` and `Donation` model back a small JSON API (`/api/campaign`, `/api/donations`) and an ActionCable `DonationsChannel` that broadcasts new donations so the counter, progress bar, live feed, and Hero scene update in real time. Everything runs in Docker Compose (`web` + `db`), driven by a Makefile. Host Ruby (2.6) is never used.

**Tech Stack:** Ruby 3.4, Rails 8, PostgreSQL 16, Vite + `vite_rails`, React 18, `@rails/actioncable`, RSpec + factory_bot, Docker Compose.

---

## Conventions for this plan

- All `rails`, `bundle`, `npm`, `rspec` commands run **inside the container** unless the step explicitly says "one-off bootstrap container". Use `docker compose run --rm web <cmd>` before the Makefile exists, and `make` targets afterward.
- Minimum donation amount is **$3.000 CLP** (`Donation::MIN_AMOUNT = 3_000`), per the v4.0 prototype changes.
- Campaign goal is **$800.000.000 CLP** (`800_000_000`).
- Commit after every task.

---

## File structure (created by this plan)

```
Dockerfile                         # dev image: ruby 3.4 + node 20 + pg/vite deps
docker-compose.yml                 # web + db services
.dockerignore
.env                               # DB creds (gitignored)
.env.example                       # committed template
Makefile                           # build/up/down/setup/specs/logs/console/sh/restart
Procfile.dev                       # rails + vite dev processes
bin/dev                            # foreman launcher
config/routes.rb                   # root + /api routes + cable
config/database.yml                # points at db container
vite.config.ts                     # vite + react plugin
app/controllers/pages_controller.rb
app/controllers/api/campaigns_controller.rb
app/controllers/api/donations_controller.rb
app/channels/donations_channel.rb
app/models/campaign.rb
app/models/donation.rb
app/views/pages/home.html.erb       # <div id="root">
app/frontend/entrypoints/application.jsx   # React mount + ActionCable
app/frontend/lib/api.js             # fetch helpers
app/frontend/lib/cable.js           # ActionCable consumer
app/frontend/components/App.jsx      # ported from app.jsx
app/frontend/components/sections.jsx # ported
app/frontend/components/shared.jsx   # ported
app/frontend/components/scene.jsx    # ported
db/migrate/*_create_campaigns.rb
db/migrate/*_create_donations.rb
db/seeds.rb
spec/ (rails_helper, models, requests, channels, factories)
```

---

## Task 1: Bootstrap the Rails 8 app skeleton (one-off container)

Host Ruby is 2.6 (too old), so generate the app with a throwaway Ruby 3.4 container into the current directory. `handoff/`, `docs/`, and `.git/` are preserved.

**Files:** generates the standard Rails tree into the repo root.

- [ ] **Step 1: Generate the app**

Run (one-off bootstrap container):

```bash
docker run --rm -v "$PWD":/app -w /app ruby:3.4-slim bash -lc "\
  apt-get update -qq && apt-get install -y --no-install-recommends build-essential git libpq-dev nodejs npm ca-certificates && \
  gem install rails && \
  rails new . --database=postgresql --skip-test --skip-javascript --skip-bundle --force"
```

Expected: Rails generates `app/`, `config/`, `Gemfile`, etc. "skip" messages for test/javascript. `handoff/` and `docs/` untouched.

- [ ] **Step 2: Record the exact versions**

Run:

```bash
grep -E "^ruby |gem .rails." Gemfile; docker run --rm -v "$PWD":/app -w /app ruby:3.4-slim ruby -v
```

Append the printed Rails and Ruby versions to the design spec's "Decisions" section (replace "pinned at build time and recorded here once built").

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "chore: bootstrap Rails 8 app skeleton (postgresql)"
```

---

## Task 2: Dockerfile, Compose, and env

**Files:**
- Create: `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env`, `.env.example`

- [ ] **Step 1: Write `.dockerignore`**

```
.git
.dockerignore
node_modules
tmp
log
storage
handoff
docs
.env
```

- [ ] **Step 2: Write `Dockerfile`**

```dockerfile
FROM ruby:3.4-slim

ENV LANG=C.UTF-8 \
    BUNDLE_PATH=/usr/local/bundle \
    NODE_MAJOR=20

RUN apt-get update -qq && apt-get install -y --no-install-recommends \
      build-essential git libpq-dev curl ca-certificates gnupg postgresql-client && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y --no-install-recommends nodejs && \
    npm install -g npm && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY package.json package-lock.json* ./
RUN npm install || true

COPY . .

EXPOSE 3000 3036
CMD ["bin/dev"]
```

- [ ] **Step 3: Write `.env.example` (and copy to `.env`)**

```
POSTGRES_USER=quilpue
POSTGRES_PASSWORD=quilpue_dev
POSTGRES_DB=quilpue_development
DATABASE_HOST=db
RAILS_ENV=development
```

Run: `cp .env.example .env`

- [ ] **Step 4: Write `docker-compose.yml`**

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER}"]
      interval: 5s
      timeout: 5s
      retries: 10

  web:
    build: .
    command: bin/dev
    env_file: .env
    environment:
      VITE_RUBY_HOST: 0.0.0.0
    ports:
      - "3000:3000"
      - "3036:3036"
    volumes:
      - .:/app
      - bundle:/usr/local/bundle
      - node_modules:/app/node_modules
    depends_on:
      db:
        condition: service_healthy
    stdin_open: true
    tty: true

volumes:
  pgdata:
  bundle:
  node_modules:
```

- [ ] **Step 5: Point `config/database.yml` at the db container**

Replace the `default:` block in `config/database.yml` so the dev/test sections use env vars:

```yaml
default: &default
  adapter: postgresql
  encoding: unicode
  pool: <%= ENV.fetch("RAILS_MAX_THREADS") { 5 } %>
  host: <%= ENV.fetch("DATABASE_HOST", "db") %>
  username: <%= ENV.fetch("POSTGRES_USER", "quilpue") %>
  password: <%= ENV.fetch("POSTGRES_PASSWORD", "quilpue_dev") %>

development:
  <<: *default
  database: <%= ENV.fetch("POSTGRES_DB", "quilpue_development") %>

test:
  <<: *default
  database: quilpue_test

production:
  <<: *default
  database: quilpue_production
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "chore: add Docker dev environment (web + postgres)"
```

---

## Task 3: vite_rails + React + dev process

**Files:**
- Modify: `Gemfile`
- Create: `Procfile.dev`, `bin/dev`, `vite.config.ts`, `package.json` (via vite install)
- Modify: `config/routes.rb`, `app/views/layouts/application.html.erb`

- [ ] **Step 1: Add gems**

Append to `Gemfile`:

```ruby
gem "vite_rails"
```

Run: `docker compose run --rm web bundle install`

- [ ] **Step 2: Install Vite scaffold**

Run: `docker compose run --rm web bundle exec vite install`

Expected: creates `app/frontend/entrypoints/application.js`, `vite.config.ts`, `config/vite.json`, `package.json`, and adds Vite tags helper.

- [ ] **Step 3: Add React deps**

Run:

```bash
docker compose run --rm web npm install react react-dom @rails/actioncable
docker compose run --rm web npm install -D @vitejs/plugin-react
```

- [ ] **Step 4: Configure React in `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: { host: '0.0.0.0', port: 3036, hmr: { host: 'localhost' } },
  plugins: [RubyPlugin(), react()],
})
```

- [ ] **Step 5: Rename entrypoint to JSX**

Run: `docker compose run --rm web bash -lc "git mv app/frontend/entrypoints/application.js app/frontend/entrypoints/application.jsx || mv app/frontend/entrypoints/application.js app/frontend/entrypoints/application.jsx"`

Replace its contents:

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from '../components/App.jsx'

const el = document.getElementById('root')
if (el) createRoot(el).render(<App />)
```

- [ ] **Step 6: Add a temporary `App.jsx` to prove the pipeline**

Create `app/frontend/components/App.jsx`:

```jsx
import React from 'react'
export default function App() {
  return <h1>Quilpué Responde — montado ✅</h1>
}
```

- [ ] **Step 7: Root route + controller + view**

Create `app/controllers/pages_controller.rb`:

```ruby
class PagesController < ApplicationController
  def home; end
end
```

Create `app/views/pages/home.html.erb`:

```erb
<div id="root"></div>
```

In `config/routes.rb`, add inside the block:

```ruby
  root "pages#home"
```

- [ ] **Step 8: Wire Vite tags into the layout**

In `app/views/layouts/application.html.erb`, inside `<head>`, before the closing `</head>`, add:

```erb
    <%= vite_client_tag %>
    <%= vite_react_refresh_tag %>
    <%= vite_javascript_tag 'application' %>
```

- [ ] **Step 9: Write `Procfile.dev`**

```
web: bin/rails server -b 0.0.0.0 -p 3000
vite: bin/vite dev
```

- [ ] **Step 10: Write `bin/dev`**

```bash
#!/usr/bin/env bash
set -e
if ! gem list foreman -i --silent; then
  echo "Installing foreman..."
  gem install foreman
fi
exec foreman start -f Procfile.dev "$@"
```

Run: `chmod +x bin/dev`

- [ ] **Step 11: Create the database and verify the page**

Run:

```bash
docker compose run --rm web bin/rails db:create
docker compose up -d
```

Then verify: `curl -s localhost:3000 | grep -q root && echo OK`
Expected: `OK` and the page at http://localhost:3000 shows "montado ✅".
Then: `docker compose down`

- [ ] **Step 12: Commit**

```bash
git add -A && git commit -m "feat: integrate React via vite_rails, root page mounts app"
```

---

## Task 4: RSpec + factory_bot setup

**Files:**
- Modify: `Gemfile`
- Create: `spec/rails_helper.rb`, `spec/spec_helper.rb`, `.rspec`, `spec/support/factory_bot.rb`

- [ ] **Step 1: Add gems**

Add to `Gemfile` in `:development, :test` group:

```ruby
group :development, :test do
  gem "rspec-rails"
  gem "factory_bot_rails"
end
```

Run: `docker compose run --rm web bundle install`

- [ ] **Step 2: Generate RSpec**

Run: `docker compose run --rm web bin/rails generate rspec:install`
Expected: creates `.rspec`, `spec/spec_helper.rb`, `spec/rails_helper.rb`.

- [ ] **Step 3: Enable factory_bot syntax**

Create `spec/support/factory_bot.rb`:

```ruby
RSpec.configure do |config|
  config.include FactoryBot::Syntax::Methods
end
```

In `spec/rails_helper.rb`, uncomment/add the support loader line:

```ruby
Dir[Rails.root.join("spec/support/**/*.rb")].sort.each { |f| require f }
```

- [ ] **Step 4: Create the test database and run the (empty) suite**

Run:

```bash
docker compose run --rm web bin/rails db:create RAILS_ENV=test
docker compose run --rm web bundle exec rspec
```

Expected: "0 examples, 0 failures".

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "test: add RSpec + factory_bot"
```

---

## Task 5: Campaign model (TDD)

**Files:**
- Create: `db/migrate/*_create_campaigns.rb`, `app/models/campaign.rb`, `spec/factories/campaigns.rb`, `spec/models/campaign_spec.rb`

- [ ] **Step 1: Generate the migration + model file**

Run: `docker compose run --rm web bin/rails generate model Campaign name:string goal_clp:bigint status:string --no-test-framework`

Edit the generated migration to add defaults:

```ruby
class CreateCampaigns < ActiveRecord::Migration[8.0]
  def change
    create_table :campaigns do |t|
      t.string :name, null: false
      t.bigint :goal_clp, null: false, default: 800_000_000
      t.string :status, null: false, default: "active"
      t.timestamps
    end
  end
end
```

Run: `docker compose run --rm web bin/rails db:migrate`

- [ ] **Step 2: Write the factory**

Create `spec/factories/campaigns.rb`:

```ruby
FactoryBot.define do
  factory :campaign do
    name { "Carro Escala Mecánica" }
    goal_clp { 800_000_000 }
    status { "active" }
  end
end
```

- [ ] **Step 3: Write failing specs**

Create `spec/models/campaign_spec.rb`:

```ruby
require "rails_helper"

RSpec.describe Campaign do
  it "validates status inclusion" do
    campaign = build(:campaign, status: "bogus")
    expect(campaign).not_to be_valid
  end

  describe "#raised_clp" do
    it "sums only in_campaign donations" do
      campaign = create(:campaign)
      create(:donation, campaign:, amount_clp: 5_000, label: "in_campaign")
      create(:donation, campaign:, amount_clp: 3_000, label: "out_of_campaign")
      expect(campaign.raised_clp).to eq(5_000)
    end
  end

  describe "#progress" do
    it "is the raised/goal ratio capped at 1.0" do
      campaign = create(:campaign, goal_clp: 10_000)
      create(:donation, campaign:, amount_clp: 5_000)
      expect(campaign.progress).to eq(0.5)
    end
  end

  describe "#won?" do
    it "is true once status is won" do
      expect(build(:campaign, status: "won")).to be_won
    end
  end
end
```

- [ ] **Step 4: Run specs to verify they fail**

Run: `docker compose run --rm web bundle exec rspec spec/models/campaign_spec.rb`
Expected: FAIL (Donation factory/methods not defined yet — fine; the Donation model lands in Task 6, so run again after Task 6). For now expect failures referencing `donation` or undefined methods.

- [ ] **Step 5: Implement `app/models/campaign.rb`**

```ruby
class Campaign < ApplicationRecord
  STATUSES = %w[active won].freeze

  has_many :donations, dependent: :destroy

  validates :name, presence: true
  validates :goal_clp, numericality: { greater_than: 0 }
  validates :status, inclusion: { in: STATUSES }

  def raised_clp
    donations.where(label: "in_campaign").sum(:amount_clp)
  end

  def progress
    [raised_clp.to_f / goal_clp, 1.0].min
  end

  def won?
    status == "won"
  end

  def maybe_win!
    update!(status: "won") if !won? && raised_clp >= goal_clp
  end
end
```

- [ ] **Step 6: Commit (specs are re-run at the end of Task 6)**

```bash
git add -A && git commit -m "feat: add Campaign model"
```

---

## Task 6: Donation model + broadcast (TDD)

**Files:**
- Create: `db/migrate/*_create_donations.rb`, `app/models/donation.rb`, `spec/factories/donations.rb`, `spec/models/donation_spec.rb`

- [ ] **Step 1: Generate migration + model**

Run: `docker compose run --rm web bin/rails generate model Donation campaign:references amount_clp:bigint donor_name:string anonymous:boolean channel:string label:string status:string --no-test-framework`

Edit migration:

```ruby
class CreateDonations < ActiveRecord::Migration[8.0]
  def change
    create_table :donations do |t|
      t.references :campaign, null: false, foreign_key: true
      t.bigint :amount_clp, null: false
      t.string :donor_name
      t.boolean :anonymous, null: false, default: false
      t.string :channel, null: false, default: "online"
      t.string :label, null: false, default: "in_campaign"
      t.string :status, null: false, default: "recorded"
      t.timestamps
    end
    add_index :donations, :created_at
  end
end
```

Run: `docker compose run --rm web bin/rails db:migrate`

- [ ] **Step 2: Write the factory**

Create `spec/factories/donations.rb`:

```ruby
FactoryBot.define do
  factory :donation do
    campaign
    amount_clp { 5_000 }
    donor_name { "Un quilpueíno" }
    anonymous { false }
    channel { "online" }
    label { "in_campaign" }
    status { "recorded" }
  end
end
```

- [ ] **Step 3: Write failing specs**

Create `spec/models/donation_spec.rb`:

```ruby
require "rails_helper"

RSpec.describe Donation do
  it "rejects amounts below the $3.000 minimum" do
    expect(build(:donation, amount_clp: 2_999)).not_to be_valid
  end

  it "accepts the $3.000 minimum" do
    expect(build(:donation, amount_clp: 3_000)).to be_valid
  end

  it "validates channel inclusion" do
    expect(build(:donation, channel: "bogus")).not_to be_valid
  end

  describe "#display_name" do
    it "returns Anónimo when anonymous" do
      expect(build(:donation, anonymous: true).display_name).to eq("Anónimo")
    end

    it "returns the donor name otherwise" do
      expect(build(:donation, donor_name: "Sofía").display_name).to eq("Sofía")
    end
  end

  describe "labeling against campaign state" do
    it "labels new donations out_of_campaign once the campaign is won" do
      campaign = create(:campaign, status: "won")
      donation = create(:donation, campaign:, label: "in_campaign")
      expect(donation.reload.label).to eq("out_of_campaign")
    end
  end

  describe "winning the campaign" do
    it "transitions the campaign to won when the goal is crossed" do
      campaign = create(:campaign, goal_clp: 10_000)
      create(:donation, campaign:, amount_clp: 10_000)
      expect(campaign.reload).to be_won
    end
  end

  describe "broadcasting" do
    it "broadcasts to the donations stream on create" do
      campaign = create(:campaign)
      expect {
        create(:donation, campaign:)
      }.to have_broadcasted_to("donations")
    end
  end
end
```

- [ ] **Step 4: Run specs to verify they fail**

Run: `docker compose run --rm web bundle exec rspec spec/models/donation_spec.rb`
Expected: FAIL (no `display_name`, no labeling/broadcast behavior).

- [ ] **Step 5: Implement `app/models/donation.rb`**

```ruby
class Donation < ApplicationRecord
  MIN_AMOUNT = 3_000
  CHANNELS = %w[online transfer company].freeze
  LABELS = %w[in_campaign out_of_campaign].freeze

  belongs_to :campaign

  validates :amount_clp, numericality: { greater_than_or_equal_to: MIN_AMOUNT }
  validates :channel, inclusion: { in: CHANNELS }
  validates :label, inclusion: { in: LABELS }

  before_validation :apply_campaign_label, on: :create
  after_create_commit :win_campaign_if_crossed
  after_create_commit :broadcast_donation

  def display_name
    anonymous? ? "Anónimo" : donor_name.presence || "Un quilpueíno"
  end

  def as_feed_json
    {
      id: id,
      name: display_name,
      amount_clp: amount_clp,
      channel: channel,
      anonymous: anonymous,
      created_at: created_at.iso8601
    }
  end

  private

  def apply_campaign_label
    self.label = campaign&.won? ? "out_of_campaign" : "in_campaign"
  end

  def win_campaign_if_crossed
    campaign.maybe_win! if label == "in_campaign"
  end

  def broadcast_donation
    ActionCable.server.broadcast(
      "donations",
      {
        donation: as_feed_json,
        campaign: {
          raised_clp: campaign.raised_clp,
          goal_clp: campaign.goal_clp,
          progress: campaign.progress,
          status: campaign.reload.status
        }
      }
    )
  end
end
```

- [ ] **Step 6: Run all model specs to verify they pass**

Run: `docker compose run --rm web bundle exec rspec spec/models`
Expected: PASS (both Campaign and Donation specs green).

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add Donation model with labeling, win transition, broadcast"
```

---

## Task 7: Seeds

**Files:**
- Modify: `db/seeds.rb`

- [ ] **Step 1: Write `db/seeds.rb`**

```ruby
campaign = Campaign.find_or_create_by!(name: "Carro Escala Mecánica") do |c|
  c.goal_clp = 800_000_000
  c.status = "active"
end

if campaign.donations.none?
  [
    { donor_name: "Familia Pérez", amount_clp: 50_000, channel: "online" },
    { donor_name: "Anónimo", amount_clp: 3_000, anonymous: true, channel: "online" },
    { donor_name: "Condominio Los Aromos", amount_clp: 250_000, channel: "transfer" },
    { donor_name: "Ferretería Quilpué", amount_clp: 1_000_000, channel: "company" }
  ].each { |attrs| campaign.donations.create!(attrs) }
end

puts "Seeded campaign '#{campaign.name}' with #{campaign.donations.count} donations."
```

- [ ] **Step 2: Run seeds**

Run: `docker compose run --rm web bin/rails db:seed`
Expected: "Seeded campaign ... with 4 donations."

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: seed campaign with sample donations"
```

---

## Task 8: JSON API (TDD)

**Files:**
- Create: `app/controllers/api/campaigns_controller.rb`, `app/controllers/api/donations_controller.rb`
- Modify: `config/routes.rb`
- Create: `spec/requests/api/campaign_spec.rb`, `spec/requests/api/donations_spec.rb`

- [ ] **Step 1: Add routes**

In `config/routes.rb`, inside the block:

```ruby
  namespace :api do
    get "campaign", to: "campaigns#show"
    resources :donations, only: %i[index create]
  end
```

- [ ] **Step 2: Write failing request specs**

Create `spec/requests/api/campaign_spec.rb`:

```ruby
require "rails_helper"

RSpec.describe "GET /api/campaign" do
  it "returns totals and progress" do
    campaign = create(:campaign, goal_clp: 10_000)
    create(:donation, campaign:, amount_clp: 5_000)

    get "/api/campaign"

    expect(response).to have_http_status(:ok)
    body = response.parsed_body
    expect(body["goal_clp"]).to eq(10_000)
    expect(body["raised_clp"]).to eq(5_000)
    expect(body["progress"]).to eq(0.5)
    expect(body["status"]).to eq("active")
  end
end
```

Create `spec/requests/api/donations_spec.rb`:

```ruby
require "rails_helper"

RSpec.describe "Api::Donations" do
  describe "GET /api/donations" do
    it "lists recent donations with display names" do
      campaign = create(:campaign)
      create(:donation, campaign:, anonymous: true, amount_clp: 4_000)

      get "/api/donations"

      expect(response).to have_http_status(:ok)
      first = response.parsed_body.first
      expect(first["name"]).to eq("Anónimo")
      expect(first["amount_clp"]).to eq(4_000)
    end
  end

  describe "POST /api/donations" do
    let!(:campaign) { create(:campaign) }

    it "records a valid donation" do
      expect {
        post "/api/donations", params: { donation: { amount_clp: 5_000, donor_name: "Sofía", channel: "online" } }
      }.to change(Donation, :count).by(1)

      expect(response).to have_http_status(:created)
      expect(response.parsed_body.dig("donation", "name")).to eq("Sofía")
      expect(response.parsed_body).to have_key("campaign")
    end

    it "rejects a below-minimum donation without creating it" do
      expect {
        post "/api/donations", params: { donation: { amount_clp: 1_000, channel: "online" } }
      }.not_to change(Donation, :count)

      expect(response).to have_http_status(:unprocessable_content)
      expect(response.parsed_body["errors"]).to be_present
    end
  end
end
```

- [ ] **Step 3: Run specs to verify they fail**

Run: `docker compose run --rm web bundle exec rspec spec/requests`
Expected: FAIL (routing/controllers missing).

- [ ] **Step 4: Implement controllers**

Create `app/controllers/api/campaigns_controller.rb`:

```ruby
module Api
  class CampaignsController < ApplicationController
    def show
      campaign = current_campaign
      render json: {
        goal_clp: campaign.goal_clp,
        raised_clp: campaign.raised_clp,
        progress: campaign.progress,
        status: campaign.status,
        donations_count: campaign.donations.where(label: "in_campaign").count
      }
    end

    private

    def current_campaign
      Campaign.order(:created_at).first!
    end
  end
end
```

Create `app/controllers/api/donations_controller.rb`:

```ruby
module Api
  class DonationsController < ApplicationController
    def index
      donations = Donation.where(label: "in_campaign").order(created_at: :desc).limit(50)
      render json: donations.map(&:as_feed_json)
    end

    def create
      campaign = Campaign.order(:created_at).first!
      donation = campaign.donations.new(donation_params)
      if donation.save
        render json: {
          donation: donation.as_feed_json,
          campaign: {
            raised_clp: campaign.raised_clp,
            goal_clp: campaign.goal_clp,
            progress: campaign.progress,
            status: campaign.reload.status
          }
        }, status: :created
      else
        render json: { errors: donation.errors.full_messages }, status: :unprocessable_content
      end
    end

    private

    def donation_params
      params.require(:donation).permit(:amount_clp, :donor_name, :anonymous, :channel)
    end
  end
end
```

- [ ] **Step 5: Run specs to verify they pass**

Run: `docker compose run --rm web bundle exec rspec spec/requests`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add JSON API for campaign and donations"
```

---

## Task 9: ActionCable DonationsChannel (TDD)

**Files:**
- Create: `app/channels/donations_channel.rb`, `spec/channels/donations_channel_spec.rb`
- Verify: `app/channels/application_cable/connection.rb` (generated by Rails)

- [ ] **Step 1: Write failing channel spec**

Create `spec/channels/donations_channel_spec.rb`:

```ruby
require "rails_helper"

RSpec.describe DonationsChannel, type: :channel do
  it "subscribes and streams from the donations stream" do
    subscribe
    expect(subscription).to be_confirmed
    expect(subscription).to have_stream_from("donations")
  end
end
```

- [ ] **Step 2: Run spec to verify it fails**

Run: `docker compose run --rm web bundle exec rspec spec/channels`
Expected: FAIL (DonationsChannel undefined).

- [ ] **Step 3: Implement the channel**

Create `app/channels/donations_channel.rb`:

```ruby
class DonationsChannel < ApplicationCable::Channel
  def subscribed
    stream_from "donations"
  end
end
```

- [ ] **Step 4: Run spec to verify it passes**

Run: `docker compose run --rm web bundle exec rspec spec/channels`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add DonationsChannel for live feed"
```

---

## Task 10: Port the prototype frontend

The prototype in `handoff/código-actualizado/` uses a global `React` and cross-file function references (no modules). Convert to ES modules and wire to the API/cable. Drop `tweaks-panel.jsx`.

**Files:**
- Create: `app/frontend/components/{App,sections,shared,scene}.jsx` (ported)
- Create: `app/frontend/lib/api.js`, `app/frontend/lib/cable.js`
- Modify: `app/frontend/entrypoints/application.jsx`
- Copy: prototype static assets → `app/frontend/assets/`

- [ ] **Step 1: Copy the source files into place**

Run:

```bash
cp handoff/código-actualizado/app.jsx      app/frontend/components/App.jsx
cp handoff/código-actualizado/sections.jsx app/frontend/components/sections.jsx
cp handoff/código-actualizado/shared.jsx   app/frontend/components/shared.jsx
cp handoff/código-actualizado/scene.jsx    app/frontend/components/scene.jsx
```

(`tweaks-panel.jsx` is intentionally not copied.)

- [ ] **Step 2: Convert each component file to an ES module**

For **each** of `shared.jsx`, `scene.jsx`, `sections.jsx`, `App.jsx`, apply these mechanical edits:

1. Add at the very top: `import React from 'react'`
2. Remove any local destructuring of React internals that relies on the global, e.g. lines like
   `const { useState, useEffect, useRef, useMemo } = React;` or the aliased
   `const { useState: useStateS, ... } = React;` — replace usages with `React.useState`, etc., **or** keep the destructure but source it from the import (it now works because `React` is imported). Keeping the destructure is fine; just ensure `React` is the imported one.
3. Add `export` before every top-level `function ComponentName(...)` that is referenced from another file.
4. Add the cross-file imports each file needs (resolve iteratively by reading the build errors):
   - `scene.jsx`: exports the Hero scene component(s) used by `sections.jsx`.
   - `shared.jsx`: exports formatting helpers (`fmtCLP`, `fmtCLPshort`, `heightCmFromAmount`, constants `META_CLP`, etc.), the donation widget, counter, progress, ticker, payments components.
   - `sections.jsx`: `import { /* needed exports */ } from './shared.jsx'` and `import { /* scene export */ } from './scene.jsx'`.
   - `App.jsx`: `import { /* sections */ } from './sections.jsx'` and any shared pieces it uses.
5. In `App.jsx`, change the file to `export default function App() { ... }` (it currently defines the root orchestrator). Keep `BackToTop` and the `TWEAK_DEFAULTS` object, but the prototype's tweaks-panel wiring is removed: delete any import/usage of the TweaksPanel and the `useTweaks` host protocol; replace `const [t, setTweak] = useTweaks(TWEAK_DEFAULTS)` with `const t = TWEAK_DEFAULTS` (static config), and remove the rendered `<TweaksPanel>`.

- [ ] **Step 3: Add the API helper `app/frontend/lib/api.js`**

```js
export async function fetchCampaign() {
  const res = await fetch('/api/campaign')
  if (!res.ok) throw new Error('campaign fetch failed')
  return res.json()
}

export async function fetchDonations() {
  const res = await fetch('/api/donations')
  if (!res.ok) throw new Error('donations fetch failed')
  return res.json()
}

export async function postDonation(donation) {
  const res = await fetch('/api/donations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
    },
    body: JSON.stringify({ donation })
  })
  const body = await res.json()
  if (!res.ok) throw new Error((body.errors || ['error']).join(', '))
  return body
}
```

- [ ] **Step 4: Add the cable helper `app/frontend/lib/cable.js`**

```js
import { createConsumer } from '@rails/actioncable'

const consumer = createConsumer()

export function subscribeDonations({ onDonation }) {
  return consumer.subscriptions.create('DonationsChannel', {
    received(data) { onDonation(data) }
  })
}
```

- [ ] **Step 5: Wire live data in `App.jsx`**

Inside `App`, replace the simulated-live state source with real data. Add near the top of the component body:

```jsx
const [campaign, setCampaign] = React.useState(null)
const [feed, setFeed] = React.useState([])

React.useEffect(() => {
  let sub
  ;(async () => {
    const [c, d] = await Promise.all([
      import('../lib/api.js').then(m => m.fetchCampaign()),
      import('../lib/api.js').then(m => m.fetchDonations())
    ])
    setCampaign(c)
    setFeed(d)
    const { subscribeDonations } = await import('../lib/cable.js')
    sub = subscribeDonations({
      onDonation: ({ donation, campaign }) => {
        setCampaign(campaign)
        setFeed(prev => [donation, ...prev].slice(0, 50))
      }
    })
  })()
  return () => { if (sub) sub.unsubscribe() }
}, [])
```

Then pass `campaign` (raised/goal/progress/status) and `feed` down to the counter, progress bar, scene, and live-feed/ticker components in place of the prototype's `simulateLive` mock values. Set `TWEAK_DEFAULTS.simulateLive = false`. The donation widget's submit handler should call `postDonation(...)` from `lib/api.js` and surface validation errors (matching the prototype's reject/retry affordance) instead of mutating local mock state.

- [ ] **Step 6: Ensure the CSRF meta tag is present**

In `app/views/layouts/application.html.erb`, confirm `<%= csrf_meta_tags %>` is in `<head>` (Rails includes it by default). If missing, add it.

- [ ] **Step 7: Copy static assets**

If the prototype references images (e.g. `assets/escudo-quilpue.png`), create `app/frontend/assets/` and place the asset there, then update references to use Vite asset URLs (`import escudo from '../assets/escudo-quilpue.png'`). If no binary assets are available in the handoff, replace the `<img src="assets/...">` with the existing text brand fallback and note it.

- [ ] **Step 8: Run the app and verify visually**

Run: `docker compose up -d` then open http://localhost:3000

Expected: the full landing renders (TopBar, Hero with scene, Sabías Que, Cómo Donar, Feed, Niveles, Compartir, FAQ, Footer); counter/progress reflect seeded totals; submitting a valid donation (>= $3.000) makes it appear in the live feed without a page reload.

Verify the JS bundle has no console errors. Then `docker compose down`.

- [ ] **Step 9: Commit**

```bash
git add -A && git commit -m "feat: port Quilpué Responde frontend to React modules wired to API + cable"
```

---

## Task 11: Makefile

**Files:**
- Create: `Makefile`

- [ ] **Step 1: Write `Makefile`**

```makefile
.PHONY: build up down setup specs logs console sh restart

build:
	docker compose build

up:
	docker compose up

down:
	docker compose down

setup: build
	docker compose run --rm web bin/rails db:create db:migrate db:seed
	docker compose run --rm web bin/rails db:create RAILS_ENV=test
	docker compose run --rm web bin/rails db:migrate RAILS_ENV=test

specs:
	docker compose run --rm web bundle exec rspec

logs:
	docker compose logs -f

console:
	docker compose run --rm web bin/rails console

sh:
	docker compose run --rm web bash

restart:
	docker compose restart
```

- [ ] **Step 2: Verify the headline targets end-to-end**

Run, on a clean machine state:

```bash
docker compose down -v
make setup
make specs
```

Expected: `make setup` builds + creates/migrates/seeds dev and test DBs; `make specs` runs the full RSpec suite green.

Then `make up`, confirm http://localhost:3000 loads, then Ctrl-C / `make down`.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "chore: add Makefile (build/up/down/setup/specs/...)"
```

---

## Task 12: Final verification + README note

**Files:**
- Create/Modify: `README.md`

- [ ] **Step 1: Run the full suite one more time**

Run: `make specs`
Expected: all examples pass, 0 failures.

- [ ] **Step 2: Document the workflow in `README.md`**

Add a "Local development" section:

```markdown
## Local development (Docker)

```bash
make setup   # build images, create/migrate/seed dev + test DBs
make up      # start app at http://localhost:3000 (Rails) + :3036 (Vite HMR)
make specs   # run the RSpec suite
make down    # stop containers
```

Requires Docker + Docker Compose. Host Ruby/Node are not used.
```

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "docs: add local development README section"
```

---

## Self-review notes

- **Spec coverage:** Docker/compose (Task 2), vite_rails+React monolith (Task 3), frontend port w/ tweaks-panel dropped (Task 10), Campaign+Donation models w/ $3.000 min and victory transition (Tasks 5–6), JSON API (Task 8), ActionCable live feed (Task 9), seeds (Task 7), RSpec model/request/channel specs (Tasks 4–9), Makefile build/up/specs (Task 11). All design sections map to a task.
- **Real-time adapter:** Dev uses Rails' default in-process ActionCable (single Puma container → broadcasts reach all subscribers; no Redis), consistent with the "no Redis" decision. Solid Cable remains the production path and needs no code change here.
- **Type consistency:** `as_feed_json` shape (`id,name,amount_clp,channel,anonymous,created_at`) is produced by the model and consumed identically in `index`, the broadcast, and the React feed. `MIN_AMOUNT`/`CHANNELS`/`LABELS` constants are defined once on `Donation`. `raised_clp`/`progress`/`status` keys match across CampaignsController, DonationsController, broadcast, and the React `setCampaign` consumer.
- **Out of scope** (payments, emails, certificates, reconciliation, admin) intentionally absent.
