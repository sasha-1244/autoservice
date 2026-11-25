import { Link, useNavigate, useSearchParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import OrderEditor from '../components/OrderEditor'
import useServiceSelection from '../hooks/useServiceSelection'
import useOrders from '../hooks/useOrders'
import NotFoundPage from './NotFoundPage'

function OrderCreatePage({ items }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { selectedId, clearSelection } = useServiceSelection()
  const { createOrder } = useOrders()
  const serviceId = searchParams.get('serviceId')

  if (serviceId === null) {
    const lastSelectionSearch = selectedId
      ? `?${new URLSearchParams({ serviceId: selectedId })}`
      : null

    return (
      <>
        <PageHeading title="Новий запис" />
        <p>Спочатку виберіть послугу.</p>
        <p>
          <Link to="/services">Відкрити каталог послуг</Link>
        </p>
        {lastSelectionSearch && (
          <p>
            <Link to={lastSelectionSearch}>Використати останній вибір</Link>
          </p>
        )}
      </>
    )
  }

  const item = items.find((entry) => entry.id === serviceId)

  if (!item) {
    return (
      <NotFoundPage
        title="Неможливо підготувати запис"
        message="Послуга з параметра serviceId відсутня в каталозі."
      />
    )
  }

  async function handleSave(input) {
    const result = await createOrder(input)
    if (result.ok) {
      navigate(`/orders/${encodeURIComponent(result.record.id)}`, {
        replace: true,
      })
    }
    return result
  }

  function handleCancel() {
    clearSelection()
    navigate('/services', { replace: true })
  }

  return (
    <OrderEditor
      key={`new-${item.id}`}
      title="Новий запис на ремонт"
      item={item}
      onSave={handleSave}
      submitLabel="Створити запис"
      onCancel={handleCancel}
      cancelLabel="Скасувати чернетку й очистити вибір"
    />
  )
}

export default OrderCreatePage