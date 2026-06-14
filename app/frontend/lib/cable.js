import { createConsumer } from '@rails/actioncable'

const consumer = createConsumer()

export function subscribeDonations({ onDonation }) {
  return consumer.subscriptions.create('DonationsChannel', {
    received(data) { onDonation(data) }
  })
}
