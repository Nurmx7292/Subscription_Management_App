import { mockSubscriptions } from '../mock'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchSubscriptions() {
  await delay(1000)
  return mockSubscriptions
}


