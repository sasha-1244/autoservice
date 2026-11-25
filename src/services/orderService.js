import { mockOrderService } from './mockOrderService.js'
import { createApiOrderService } from './apiOrderService.js'

const source = import.meta.env.VITE_ORDERS_SOURCE ?? 'mock'

export const orderService =
  source === 'api'
    ? createApiOrderService(import.meta.env.VITE_API_BASE_URL)
    : mockOrderService