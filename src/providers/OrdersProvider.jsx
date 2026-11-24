import { useState } from 'react'
import { OrdersContext } from '../context/OrdersContext'
import { orders as initialOrders } from '../data/orders'
import { validateOrder } from '../domain/orderValidation'

export default function OrdersProvider({ items, children }) {
  const [orders, setOrders] = useState(() =>
    initialOrders.map((order) => ({ ...order }))
  )
  const [notice, setNotice] = useState('')

  function createOrder(input) {
    const validation = validateOrder(input, items)
    if (!validation.ok) return validation

    const record = {
      id: `ord-${crypto.randomUUID()}`,
      ...validation.value,
    }
    setOrders((previous) => [...previous, record])
    setNotice('Запис створено в поточній локальній колекції.')
    return { ok: true, record }
  }

  function updateOrder(id, input) {
    const current = orders.find((order) => order.id === id)
    if (!current) {
      return { ok: false, message: 'Запис для оновлення не знайдено.' }
    }

    const validation = validateOrder(input, items)
    if (!validation.ok) return validation

    const record = { ...validation.value, id: current.id }
    setOrders((previous) =>
      previous.map((order) => (order.id === id ? record : order))
    )
    setNotice('Зміни запису збережено в поточній локальній колекції.')
    return { ok: true, record }
  }

  function deleteOrder(id) {
    if (!orders.some((order) => order.id === id)) {
      return { ok: false, message: 'Запис для видалення не знайдено.' }
    }
    setOrders((previous) => previous.filter((order) => order.id !== id))
    setNotice('Запис видалено з поточної локальної колекції.')
    return { ok: true }
  }

  function dismissNotice() {
    setNotice('')
  }

  return (
    <OrdersContext.Provider
      value={{
        orders,
        createOrder,
        updateOrder,
        deleteOrder,
        notice,
        dismissNotice,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}