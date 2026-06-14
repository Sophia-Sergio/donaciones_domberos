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
