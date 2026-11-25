import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import AppButton from '../components/ui/AppButton'
import useOrders from '../hooks/useOrders'
import useDeleteOrder from '../hooks/useDeleteOrder'
import NotFoundPage from './NotFoundPage'

function OrderDetailsPage({ items }) {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { orders } = useOrders()
  const deleteWithConfirmation = useDeleteOrder(items)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const order = orders.find((entry) => entry.id === orderId)

  if (!order) {
    return (
      <NotFoundPage
        title="Запис не знайдено"
        message="Запис відсутній у поточній колекції."
      />
    )
  }

  const item = items.find((entry) => entry.id === order.serviceId)

  async function handleDelete() {
    if (deleting) return
    setError('')
    setDeleting(true)

    const result = await deleteWithConfirmation(order)
    setDeleting(false)
    if (result.ok) navigate('/orders', { replace: true })
    else if (!result.cancelled) setError(result.message)
  }

  return (
    <>
      <PageHeading title={`Запис ${order.id}`} />
      {error && <p role="alert">{error}</p>}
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
      <p>Збережений запис не є підтвердженням резервування.</p>
      <p>
        <Link to={`/orders/${encodeURIComponent(order.id)}/edit`}>
          Редагувати запис
        </Link>
      </p>
      <AppButton variant="secondary" onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Видалення…' : 'Видалити запис'}
      </AppButton>
      <p>
        <Link to="/orders">До всіх записів</Link>
      </p>

    </>
  )
}

export default OrderDetailsPage