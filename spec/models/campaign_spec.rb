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
