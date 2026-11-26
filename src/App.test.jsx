import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from './App'
import { orderService } from './services/orderService'
import { ServiceError } from './services/ServiceError'

vi.mock('./services/orderService', () => ({
  orderService: {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}))

const record = {
  id: 'ord-001',
  serviceId: 'svc-004',
  problem: 'Горить індикатор помилки двигуна.',
  durationHours: 1,
  needsCallback: false,
}

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  )
}

beforeEach(() => {
  vi.resetAllMocks()
})

describe('читання списку записів', () => {
  it('показує завантаження, потім список', async () => {
    let resolveRead
    orderService.getAll.mockReturnValue(
      new Promise((resolve) => {
        resolveRead = resolve
      })
    )
    renderAt('/orders')

    expect(await screen.findByText('Завантаження записів…')).toBeInTheDocument()
    resolveRead([record])
    expect(await screen.findByText(record.problem)).toBeInTheDocument()
    expect(screen.queryByText('Завантаження записів…')).not.toBeInTheDocument()
  })

  it('показує порожній стан для порожньої колекції', async () => {
    orderService.getAll.mockResolvedValue([])
    renderAt('/orders')

    expect(await screen.findByText('Записів ще немає.')).toBeInTheDocument()
  })

  it('показує помилку читання та дозволяє повторити', async () => {
    const user = userEvent.setup()
    orderService.getAll
      .mockRejectedValueOnce(new ServiceError('Навчальна відмова сервісу. Повторіть дію.'))
      .mockResolvedValueOnce([record])
    renderAt('/orders')

    expect(
      await screen.findByText('Навчальна відмова сервісу. Повторіть дію.')
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Повторити читання' }))
    expect(await screen.findByText(record.problem)).toBeInTheDocument()
  })
})

describe('форма нового запису', () => {
  it('створює запис і переходить на його сторінку', async () => {
    const user = userEvent.setup()
    const created = {
      id: 'ord-new',
      serviceId: 'svc-001',
      problem: 'Потрібна заміна масла й фільтра',
      durationHours: 1,
      needsCallback: false,
    }
    orderService.getAll.mockResolvedValue([])
    orderService.create.mockResolvedValue(created)
    renderAt('/orders/new?serviceId=svc-001')

    await user.type(
      await screen.findByLabelText(/Опис проблеми/),
      created.problem
    )
    await user.click(screen.getByRole('button', { name: 'Створити запис' }))

    expect(await screen.findByText('Запис ord-new')).toBeInTheDocument()
    expect(orderService.create).toHaveBeenCalledWith({
      serviceId: 'svc-001',
      problem: created.problem,
      durationHours: 1,
      needsCallback: false,
    })
  })

  it('не викликає сервіс при некоректних даних', async () => {
    const user = userEvent.setup()
    orderService.getAll.mockResolvedValue([])
    renderAt('/orders/new?serviceId=svc-001')

    await user.type(await screen.findByLabelText(/Опис проблеми/), 'abc')
    await user.click(screen.getByRole('button', { name: 'Створити запис' }))

    expect(await screen.findByText(/Опис має містити/)).toBeInTheDocument()
    expect(orderService.create).not.toHaveBeenCalled()
  })

  it('зберігає введення при відмові збереження', async () => {
    const user = userEvent.setup()
    const problem = 'Потрібна заміна масла й фільтра'
    orderService.getAll.mockResolvedValue([])
    orderService.create.mockRejectedValue(
      new ServiceError('Навчальна відмова сервісу. Повторіть дію.')
    )
    renderAt('/orders/new?serviceId=svc-001')

    const field = await screen.findByLabelText(/Опис проблеми/)
    await user.type(field, problem)
    await user.click(screen.getByRole('button', { name: 'Створити запис' }))

    expect(
      await screen.findByText('Навчальна відмова сервісу. Повторіть дію.')
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/Опис проблеми/)).toHaveValue(problem)
  })
})

describe('сторінка запису', () => {
  it('показує сторінку «не знайдено» для невідомого запису', async () => {
    orderService.getAll.mockResolvedValue([])
    renderAt('/orders/ord-missing')

    expect(await screen.findByText('Запис не знайдено')).toBeInTheDocument()
  })

  it('видаляє запис після підтвердження', async () => {
    const user = userEvent.setup()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    orderService.getAll.mockResolvedValue([record])
    orderService.delete.mockResolvedValue(undefined)
    renderAt('/orders/ord-001')

    await user.click(await screen.findByRole('button', { name: 'Видалити запис' }))

    expect(orderService.delete).toHaveBeenCalledWith('ord-001')
    expect(await screen.findByText('Записів ще немає.')).toBeInTheDocument()
  })
})