module Api
  class BaseController < ActionController::API
    rescue_from ActiveRecord::RecordNotFound do
      render json: { error: "No active campaign" }, status: :not_found
    end

    private

    def current_campaign
      Campaign.order(:created_at).first!
    end
  end
end
