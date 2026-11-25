import { describe, expect, it } from 'vitest'
import { validateOrder } from './orderValidation'

const services = [{ id: 'svc-001' }]
const base = {
  serviceId: 'svc-001',
  problem: 'Потрібна заміна масла',
  durationHours: 2,
  needsCallback: false,
}
const check = (patch) => validateOrder({ ...base, ...patch }, services)

describe('validateOrder', () => {
  it('приймає коректні дані й нормалізує значення', () => {
    const result = check({ problem: '  Потрібна заміна масла  ', durationHours: '3' })
    expect(result.ok).toBe(true)
    expect(result.value).toEqual({
      serviceId: 'svc-001',
      problem: 'Потрібна заміна масла',
      durationHours: 3,
      needsCallback: false,
    })
  })

  it.each([
    ['порожній опис', '', false],
    ['9 символів', 'а'.repeat(9), false],
    ['9 символів після обрізання пробілів', ` ${'а'.repeat(9)} `, false],
    ['10 символів', 'а'.repeat(10), true],
    ['500 символів', 'а'.repeat(500), true],
    ['501 символ', 'а'.repeat(501), false],
  ])('опис: %s', (_name, problem, ok) => {

    const result = check({ problem })
    expect(result.ok).toBe(ok)
    if (!ok) expect(result.errors.problem).toBeTruthy()
  })

  it.each([
    [0, false],
    [1, true],
    [4, true],
    [8, true],
    [9, false],
    [1.5, false],
    ['', false],
  ])('тривалість %j', (durationHours, ok) => {
    const result = check({ durationHours })
    // для 5+ годин окремо діє правило дзвінка, тут перевіряємо саме поле
    expect(Boolean(result.errors.durationHours)).toBe(!ok)
  })

  it('роботи понад 4 години вимагають дзвінка', () => {
    expect(check({ durationHours: 5, needsCallback: false }).errors.needsCallback).toBeTruthy()
    expect(check({ durationHours: 4, needsCallback: false }).ok).toBe(true)
    expect(check({ durationHours: 5, needsCallback: true }).ok).toBe(true)
  })

  it('відхиляє нелогічне значення дзвінка', () => {
    expect(check({ needsCallback: 'так' }).errors.needsCallback).toBeTruthy()
  })

  it('відхиляє невідому послугу й не повертає value', () => {
    const result = check({ serviceId: 'svc-999' })
    expect(result.ok).toBe(false)

    expect(result.errors.serviceId).toBeTruthy()
    expect(result.value).toBeUndefined()
  })
})