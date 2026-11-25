import { ServiceError } from './ServiceError.js'
import { toOrder, toOrderInput, toOrderList } from './orderContract.js'

export function createApiOrderService(baseUrl) {
  if (!baseUrl?.trim()) {
    throw new ServiceError('Не налаштовано адресу API.', { code: 'CONFIG' })
  }
  const base = baseUrl.trim().replace(/\/+$/, '')

  async function request(path, { method = 'GET', body, signal } = {}) {
    let response
    try {
      response = await fetch(`${base}${path}`, {
        method,
        signal,
        headers: {
          Accept: 'application/json',
          ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      })
    } catch (error) {
      if (error.name === 'AbortError') throw error
      throw new ServiceError('Не вдалося зв’язатися із сервісом.', {
        code: 'NETWORK',
      })
    }

    if (!response.ok) {
      const messages = {
        400: 'Сервіс відхилив дані запису.',
        401: 'Для цієї дії потрібна автентифікація.',
        403: 'Сервіс не дозволяє цю дію.',
        404: 'Запис не знайдено.',
        409: 'Дані змінилися. Оновіть їх перед повторною дією.',
        422: 'Сервіс не прийняв значення полів.',
        429: 'Забагато запитів. Повторіть дію пізніше.',
      }
      throw new ServiceError(
        messages[response.status] ?? 'Сервіс тимчасово не може виконати дію.',
        {
          code: response.status === 404 ? 'NOT_FOUND' : 'HTTP',
          status: response.status,
        }
      )
    }

    if (response.status === 204) return undefined
    try {
      return await response.json()
    } catch (error) {
      if (error.name === 'AbortError') throw error
      throw new ServiceError('Сервіс повернув відповідь не у форматі JSON.', {
        code: 'BAD_DATA',
      })
    }
  }

  const orderPath = (id) => `/orders/${encodeURIComponent(id)}`

  return {
    async getAll({ signal } = {}) {
      return toOrderList(await request('/orders', { signal }))
    },
    async getById(id, { signal } = {}) {
      return toOrder(await request(orderPath(id), { signal }))
    },
    async create(input) {
      const value = toOrderInput(input)
      return toOrder(await request('/orders', { method: 'POST', body: value }))
    },
    async update(id, input) {
      const value = toOrderInput(input)
      return toOrder(
        await request(orderPath(id), { method: 'PUT', body: value })
      )
    },
    async delete(id) {
      await request(orderPath(id), { method: 'DELETE' })
    },
  }
}