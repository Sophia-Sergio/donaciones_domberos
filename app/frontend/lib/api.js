export async function fetchCampaign() {
  const res = await fetch('/api/campaign')
  if (!res.ok) throw new Error('campaign fetch failed')
  return res.json()
}

export async function fetchDonations() {
  const res = await fetch('/api/donations')
  if (!res.ok) throw new Error('donations fetch failed')
  return res.json()
}

export async function postDonation(donation) {
  const res = await fetch('/api/donations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
    },
    body: JSON.stringify({ donation })
  })
  const body = await res.json()
  if (!res.ok) throw new Error((body.errors || ['error']).join(', '))
  return body
}
