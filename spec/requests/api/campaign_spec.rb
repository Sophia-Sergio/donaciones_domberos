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

  it "returns 404 when no campaign exists" do
    get "/api/campaign"
    expect(response).to have_http_status(:not_found)
  end
end
