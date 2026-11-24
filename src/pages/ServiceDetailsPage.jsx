import { Link, useNavigate, useParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import AppButton from '../components/ui/AppButton'
import StatusBadge from '../components/StatusBadge'
import useServiceSelection from '../hooks/useServiceSelection'
import NotFoundPage from './NotFoundPage'

function ServiceDetailsPage({ items }) {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const { selectService } = useServiceSelection()
  const item = items.find((entry) => entry.id === serviceId)

  if (!item) {
    return (
      <NotFoundPage
        title="Послугу не знайдено"
        message="У локальному каталозі немає послуги з таким ідентифікатором."
      />
    )
  }

  function handlePrepareOrder() {
    selectService(item.id)
    const search = new URLSearchParams({ serviceId: item.id })
    navigate(`/orders/new?${search}`)
  }

  return (
    <>
      <PageHeading title={item.name} />
      <p>{item.category}</p>

      <p>Вартість: {item.price} грн</p>
      <p>
        <StatusBadge available={item.available} />
      </p>
      <p>{item.description}</p>
      <AppButton onClick={handlePrepareOrder}>
        Вибрати й підготувати запис
      </AppButton>
      <p>
        <Link to="/services">До каталогу без фільтрів</Link>
      </p>
    </>
  )
}

export default ServiceDetailsPage