export function validateOrder(input, services) {
  const errors = {}
  const problem = typeof input.problem === 'string' ? input.problem.trim() : ''
  const hoursText = String(input.durationHours ?? '').trim()
  const durationHours = Number(hoursText)

  if (!services.some((service) => service.id === input.serviceId)) {
    errors.serviceId = 'Виберіть наявну послугу з каталогу.'
  }

  if (problem.length === 0) {
    errors.problem = 'Опишіть проблему.'
  } else if (problem.length < 10 || problem.length > 500) {
    errors.problem = 'Опис має містити від 10 до 500 символів без крайніх пробілів.'
  }

  if (hoursText === '') {
    errors.durationHours = 'Вкажіть орієнтовну тривалість робіт.'
  } else if (
    !Number.isInteger(durationHours) ||
    durationHours < 1 ||
    durationHours > 8
  ) {
    errors.durationHours = 'Тривалість має бути цілим числом від 1 до 8 годин.'
  }

  if (typeof input.needsCallback !== 'boolean') {
    errors.needsCallback = 'Ознака дзвінка має бути логічним значенням.'
  } else if (
    !errors.durationHours &&
    durationHours > 4 &&
    !input.needsCallback
  ) {
    errors.needsCallback = 'Для робіт понад 4 години потрібен дзвінок для уточнення.'
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    errors: {},
    value: {
      serviceId: input.serviceId,
      problem,
      durationHours,
      needsCallback: input.needsCallback,
    },
  }
}