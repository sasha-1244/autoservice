import useOrders from './useOrders'

export default function useDeleteOrder(items) {
  const { deleteOrder } = useOrders()

    return async function deleteWithConfirmation(order) {
    const item = items.find((entry) => entry.id === order.serviceId)
    const name = item?.name ?? order.serviceId
    const confirmed = window.confirm(
      `Видалити запис ${order.id} на «${name}»? ` +
        'Запис буде вилучено з поточної колекції. ' +
        'Скасування видалення не передбачено.'
    )

    if (!confirmed) return { ok: false, cancelled: true }
    return await deleteOrder(order.id)
  }
}