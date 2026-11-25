import { services } from '../data/services.js'
import { validateOrder } from '../domain/orderValidation.js'
import { ServiceError } from './ServiceError.js'

export function toOrderInput(input) {
  const result = validateOrder(input, services)
  if (!result.ok) {
    throw new ServiceError('Перевірте поля запису.', {
      code: 'VALIDATION',
      errors: result.errors,
    })
  }
  return result.value
}

export function toOrder(value) {
  const valid =
    value !== null &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.serviceId === 'string' &&
    typeof value.problem === 'string' &&
    Number.isInteger(value.durationHours) &&
    typeof value.needsCallback === 'boolean'

  if (!valid) {
    throw new ServiceError('Джерело повернуло некоректний запис.', {
      code: 'BAD_DATA',
    })
  }
  return {

    id: value.id,
    serviceId: value.serviceId,
    problem: value.problem,
    durationHours: value.durationHours,
    needsCallback: value.needsCallback,
  }
}

export function toOrderList(value) {
  if (!Array.isArray(value)) {
    throw new ServiceError('Джерело повернуло некоректний список.', {
      code: 'BAD_DATA',
    })
  }
  const records = value.map(toOrder)
  if (new Set(records.map((record) => record.id)).size !== records.length) {
    throw new ServiceError('Джерело повернуло повторні ідентифікатори.', {
      code: 'BAD_DATA',
    })
  }
  return records
}