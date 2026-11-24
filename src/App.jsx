import { useState } from 'react'
import AppLayout from './components/AppLayout'
import Section from './components/ui/Section'
import ServiceFilters from './components/ServiceFilters'
import ServiceList from './components/ServiceList'
import OrderFormPreview from './components/OrderFormPreview'
import { services } from './data/services'

const links = [
  { href: '#about', label: 'Про систему' },
  { href: '#catalog', label: 'Каталог послуг' },
  { href: '#order', label: 'Запис на ремонт' },
]

function App() {
  const [search, setSearch] = useState('')
  const [onlyAvailable, setOnlyAvailable] = useState(false)

  const query = search.trim().toLowerCase()
  const visibleServices = services.filter(
    (service) =>
      service.name.toLowerCase().includes(query) &&
      (!onlyAvailable || service.available)
  )

  function resetFilters() {
    setSearch('')
    setOnlyAvailable(false)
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
          emptyText="За вашими умовами нічого не знайдено."
        />
      </Section>

      <Section id="order" title="Запис на ремонт">
        <OrderFormPreview idPrefix="order" />
      </Section>
    </AppLayout>
  )
}

export default App