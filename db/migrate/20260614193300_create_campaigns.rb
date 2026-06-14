class CreateCampaigns < ActiveRecord::Migration[8.1]
  def change
    create_table :campaigns do |t|
      t.string :name, null: false
      t.bigint :goal_clp, null: false, default: 800_000_000
      t.string :status, null: false, default: "active"

      t.timestamps
    end
  end
end
