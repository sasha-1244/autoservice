import { Link, useParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import AppButton from '../components/ui/AppButton'
import StatusBadge from '../components/StatusBadge'
import useServiceSelection from '../hooks/useServiceSelection'
import NotFoundPage from './NotFoundPage'

function ServiceDetailsPage({ items }) {
  const { serviceId } = useParams()
  const { selectedId, selectService } = useServiceSelection()
  const item = items.find((entry) => entry.id === serviceId)

  if (!item) {
    return (
      <NotFoundPage
        title="Послугу не знайдено"
        message="У локальному каталозі немає послуги з таким ідентифікатором."
      />
    )
  }

  const selected = item.id === selectedId

  return (
    <>
      <PageHeading title={item.name} />
      <p>{item.category}</p>
      <p>Вартість: {item.price} грн</p>
      <p>
        <StatusBadge available={item.available} />
      </p>
      <p>{item.description}</p>

      <AppButton
        aria-pressed={selected}
        onClick={() => selectService(item.id)}
      >
        {selected ? 'Послугу вибрано' : 'Вибрати послугу'}
      </AppButton>
      <p>
        <Link to="/services">До каталогу без фільтрів</Link>
      </p>
    </>
  )
}

export default ServiceDetailsPage