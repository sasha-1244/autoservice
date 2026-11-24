import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import Section from '../components/ui/Section'
import ServiceFilters from '../components/ServiceFilters'
import ServiceList from '../components/ServiceList'
import useServiceFilters from '../hooks/useServiceFilters'
import useServiceSelection from '../hooks/useServiceSelection'

function ServiceListPage({ items }) {
  const { selectedId, selectService } = useServiceSelection()
  const {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    visibleServices,
    resetFilters,
  } = useServiceFilters(items)
  const orderSearch = selectedId
    ? `?${new URLSearchParams({ serviceId: selectedId })}`
    : ''

  return (
    <>
      <PageHeading title="Каталог послуг" />
      <Section id="catalog" title="Пошук і вибір">
        <ServiceFilters
          search={search}
          onlyAvailable={onlyAvailable}
          onSearchChange={setSearch}
          onOnlyAvailableChange={setOnlyAvailable}
          onReset={resetFilters}

        />
        <p aria-live="polite">
          Знайдено: {visibleServices.length} з {items.length}
        </p>
        <p>
          <Link to={`/orders/new${orderSearch}`}>
            Підготувати новий запис
          </Link>
        </p>
        <ServiceList
          items={visibleServices}
          selectedId={selectedId}
          onSelect={selectService}
          emptyText={
            items.length === 0
              ? 'Послуг поки немає.'
              : 'За вашими умовами нічого не знайдено.'
          }
        />
      </Section>
    </>
  )
}

export default ServiceListPage