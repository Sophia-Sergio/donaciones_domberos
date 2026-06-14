class Campaign < ApplicationRecord
  STATUSES = %w[active won].freeze

  has_many :donations, dependent: :destroy

  validates :name, presence: true
  validates :goal_clp, numericality: { greater_than: 0 }
  validates :status, inclusion: { in: STATUSES }

  def raised_clp
    donations.where(label: Donation::LABELS.first).sum(:amount_clp)
  end

  def progress
    [ raised_clp.to_f / goal_clp, 1.0 ].min
  end

  def won?
    status == "won"
  end

  def maybe_win!
    update!(status: "won") if !won? && raised_clp >= goal_clp
  end
end
