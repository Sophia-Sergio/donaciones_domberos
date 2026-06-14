module Api
  class CampaignsController < BaseController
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
