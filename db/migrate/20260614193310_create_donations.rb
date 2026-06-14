class CreateDonations < ActiveRecord::Migration[8.1]
  def change
    create_table :donations do |t|
      t.references :campaign, null: false, foreign_key: true
      t.bigint :amount_clp, null: false
      t.string :donor_name
      t.boolean :anonymous, null: false, default: false
      t.string :channel, null: false, default: "online"
      t.string :label, null: false, default: "in_campaign"
      t.string :status, null: false, default: "recorded"

      t.timestamps
    end
    add_index :donations, :created_at
  end
end
