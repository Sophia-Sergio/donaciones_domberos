module Api
  class DonationsController < BaseController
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
