import Section from './ui/Section'
import ServiceFilters from './ServiceFilters'
import ServiceList from './ServiceList'
import useServiceFilters from '../hooks/useServiceFilters'
import useServiceSelection from '../hooks/useServiceSelection'

function CatalogSection({ items }) {
  const { selectedId, selectService } = useServiceSelection()
  const {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    visibleServices,
    resetFilters,
  } = useServiceFilters(items)

  return (
    <Section id="catalog" title="Каталог послуг">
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
      <p>
        <a href="#order">Перейти до запису на ремонт</a>
      </p>
    </Section>
  )
}

export default CatalogSection