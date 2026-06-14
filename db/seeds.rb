campaign = Campaign.find_or_create_by!(name: "Carro Escala Mecánica") do |c|
  c.goal_clp = 800_000_000
  c.status = "active"
end

if campaign.donations.none?
  [
    { donor_name: "Familia Pérez", amount_clp: 50_000, channel: "online" },
    { donor_name: "Anónimo", amount_clp: 3_000, anonymous: true, channel: "online" },
    { donor_name: "Condominio Los Aromos", amount_clp: 250_000, channel: "transfer" },
    { donor_name: "Ferretería Quilpué", amount_clp: 1_000_000, channel: "company" }
  ].each { |attrs| campaign.donations.create!(attrs) }
end

puts "Seeded campaign '#{campaign.name}' with #{campaign.donations.count} donations."
