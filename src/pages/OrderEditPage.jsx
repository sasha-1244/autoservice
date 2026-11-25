import { useNavigate, useParams } from 'react-router'
import OrderEditor from '../components/OrderEditor'
import useOrders from '../hooks/useOrders'
import NotFoundPage from './NotFoundPage'

function OrderEditPage({ items }) {
  const { orders, updateOrder } = useOrders()
  const { orderId } = useParams()
  const navigate = useNavigate()
  const order = orders.find((entry) => entry.id === orderId)

  if (!order) {
    return (
      <NotFoundPage
        title="Запис не знайдено"
        message="Перевірте ідентифікатор запису в адресі."
      />
    )
  }

  const item = items.find((entry) => entry.id === order.serviceId)

  if (!item) {
    return (
      <NotFoundPage
        title="Послуга запису відсутня"
        message="Запис посилається на послугу, якої немає в каталозі."
      />
    )
  }

  async function handleSave(input) {
    const result = await updateOrder(order.id, input)
    if (result.ok) {
      navigate(`/orders/${encodeURIComponent(result.record.id)}`, {
        replace: true,
      })
    }
    return result
  }

  return (
    <OrderEditor
      key={`edit-${order.id}`}
      title={`Редагування запису ${order.id}`}
      item={item}
      initialDraft={{
        problem: order.problem,
        durationHours: order.durationHours,
        needsCallback: order.needsCallback,
      }}
      onSave={handleSave}
      submitLabel="Зберегти зміни"
      onCancel={() => navigate(`/orders/${encodeURIComponent(order.id)}`)}
    />
  )
}

export default OrderEditPage