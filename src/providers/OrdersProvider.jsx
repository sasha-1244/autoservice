import { useEffect, useRef, useState } from 'react'
import { OrdersContext } from '../context/OrdersContext'
import { orderService } from '../services/orderService'
import { ServiceError, errorMessage } from '../services/ServiceError'

export default function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState('loading')
  const [loadError, setLoadError] = useState('')
  const [notice, setNotice] = useState('')
  const [pending, setPending] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const pendingRef = useRef(false)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function load() {
      try {
        const records = await orderService.getAll({ signal: controller.signal })
        if (!active) return
        setOrders(records)
        setLoadError('')
        setStatus('success')
      } catch (error) {
        if (!active || error.name === 'AbortError') return
        setLoadError(errorMessage(error))
        setStatus('error')
      }
    }

    load()
    return () => {
      active = false
      controller.abort()
    }
  }, [reloadKey])

  function reload() {
    setStatus('loading')
    setLoadError('')
    setReloadKey((key) => key + 1)
  }

  async function perform(task, successNotice) {
    if (pendingRef.current) {
      return {
        ok: false,
        message: 'Дочекайтесь завершення попередньої операції.',
      }
    }
    pendingRef.current = true
    setPending(true)
    try {
      const result = await task()
      setNotice(successNotice)
      return { ok: true, ...result }
    } catch (error) {
      if (error instanceof ServiceError && error.code === 'VALIDATION') {
        return { ok: false, message: error.message, errors: error.errors }
      }
      return { ok: false, message: errorMessage(error) }
    } finally {
      pendingRef.current = false
      setPending(false)
    }
  }

  const createOrder = (input) =>
    perform(async () => {
      const record = await orderService.create(input)
      setOrders((previous) => [...previous, record])
      return { record }
    }, 'Запис створено.')

  const updateOrder = (id, input) =>
    perform(async () => {
      const record = await orderService.update(id, input)
      setOrders((previous) =>
        previous.map((order) => (order.id === id ? record : order))
      )
      return { record }
    }, 'Зміни запису збережено.')

  const deleteOrder = (id) =>
    perform(async () => {
      await orderService.delete(id)
      setOrders((previous) => previous.filter((order) => order.id !== id))
      return {}
    }, 'Запис видалено.')

  function dismissNotice() {
    setNotice('')
  }

  return (
    <OrdersContext.Provider
      value={{
        orders,
        status,
        loadError,
        pending,
        reload,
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