require "rails_helper"

RSpec.describe DonationsChannel, type: :channel do
  it "subscribes and streams from the donations stream" do
    subscribe
    expect(subscription).to be_confirmed
    expect(subscription).to have_stream_from("donations")
  end
end
