import { Link, useParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import useOrders from '../hooks/useOrders'
import NotFoundPage from './NotFoundPage'

function OrderDetailsPage({ items }) {
  const { orderId } = useParams()
  const { orders } = useOrders()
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

  return (
    <>
      <PageHeading title={`Запис ${order.id}`} />
      <dl>
        <dt>Послуга</dt>
        <dd>{item?.name ?? 'Послуга відсутня в каталозі'}</dd>
        <dt>Опис проблеми</dt>
        <dd>{order.problem}</dd>
        <dt>Орієнтовна тривалість, год</dt>
        <dd>{order.durationHours}</dd>
        <dt>Дзвінок</dt>
        <dd>{order.needsCallback ? 'Потрібен' : 'Не потрібен'}</dd>
      </dl>
      <p>Збережений запис не є підтвердженням ремонту.</p>
      <p>
        <Link to={`/orders/${encodeURIComponent(order.id)}/edit`}>
          Редагувати запис
        </Link>
      </p>
      <p>
        <Link to="/orders">До всіх записів</Link>
      </p>
    </>
  )
}

export default OrderDetailsPage