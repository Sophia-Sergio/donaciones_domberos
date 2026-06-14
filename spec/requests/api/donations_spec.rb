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
