class Donation < ApplicationRecord
  MIN_AMOUNT = 3_000
  CHANNELS = %w[online transfer company].freeze
  LABELS = %w[in_campaign out_of_campaign].freeze

  belongs_to :campaign

  validates :amount_clp, numericality: { only_integer: true, greater_than_or_equal_to: MIN_AMOUNT }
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
    self.label = "out_of_campaign" if campaign&.won?
  end

  def win_campaign_if_crossed
    campaign.maybe_win! if label == "in_campaign"
  end

  def broadcast_donation
    campaign.reload
    ActionCable.server.broadcast(
      "donations",
      {
        donation: as_feed_json,
        campaign: {
          raised_clp: campaign.raised_clp,
          goal_clp: campaign.goal_clp,
          progress: campaign.progress,
          status: campaign.status
        }
      }
    )
  end
end
