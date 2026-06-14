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
