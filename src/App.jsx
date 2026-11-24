import { useState } from 'react'
import AppLayout from './components/AppLayout'
import Section from './components/ui/Section'
import ServiceFilters from './components/ServiceFilters'
import ServiceList from './components/ServiceList'
import OrderSection from './components/OrderSection'
import { services } from './data/services'

const links = [
  { href: '#about', label: 'Про систему' },
  { href: '#catalog', label: 'Каталог послуг' },
  { href: '#order', label: 'Запис на ремонт' },
]

function App() {
  const [search, setSearch] = useState('')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const query = search.trim().toLocaleLowerCase('uk')
  const visibleServices = services.filter(
    (service) =>
      service.name.toLocaleLowerCase('uk').includes(query) &&
      (!onlyAvailable || service.available)
  )
  const selectedItem = services.find((service) => service.id === selectedId)

  function resetFilters() {
    setSearch('')
    setOnlyAvailable(false)
  }


  function handleSelect(id) {
    if (services.some((service) => service.id === id)) {
      setSelectedId(id)
    }
  }

  function handleClearSelection() {
    setSelectedId(null)
  }

  return (
    <AppLayout links={links}>
      <Section id="about" title="Про систему">
        <p>
          Вебсистема обліку та керування автосервісом: послуги, клієнти,
          автомобілі й замовлення в одному місці.
        </p>
      </Section>

      <Section id="catalog" title="Каталог послуг">
        <ServiceFilters
          search={search}
          onlyAvailable={onlyAvailable}
          onSearchChange={setSearch}
          onOnlyAvailableChange={setOnlyAvailable}
          onReset={resetFilters}
        />
        <p aria-live="polite">
          Знайдено: {visibleServices.length} з {services.length}
        </p>
        <ServiceList
          items={visibleServices}

          selectedId={selectedId}
          onSelect={handleSelect}
          emptyText={
            services.length === 0
              ? 'Послуг поки немає.'
              : 'За вашими умовами нічого не знайдено.'
          }
        />
        <p>
          <a href="#order">Перейти до запису на ремонт</a>
        </p>
      </Section>

      <OrderSection
        key={selectedId ?? 'empty'}
        item={selectedItem}
        onClearSelection={handleClearSelection}
      />
    </AppLayout>
  )
}

export default App