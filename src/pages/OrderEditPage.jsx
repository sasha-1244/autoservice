import { useNavigate, useParams } from 'react-router'
import OrderEditor from '../components/OrderEditor'
import useOrders from '../hooks/useOrders'
import NotFoundPage from './NotFoundPage'

function OrderEditPage({ items }) {
  const { orders } = useOrders()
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

  return (
    <OrderEditor
      key={`edit-${order.id}`}
      title={`Редагування запису ${order.id}`}
      item={item}
      initialDraft={{
        problem: order.problem,
        needsCallback: order.needsCallback,
      }}
      onCancel={() => navigate('/orders')}
    />
  )
}

export default OrderEditPage