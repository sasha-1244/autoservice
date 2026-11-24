import AppLayout from './components/AppLayout'
import Section from './components/ui/Section'
import CatalogSection from './components/CatalogSection'
import OrderContainer from './components/OrderContainer'
import ServiceSelectionProvider from './providers/ServiceSelectionProvider'
import { services } from './data/services'

const links = [
  { href: '#about', label: 'Про систему' },
  { href: '#catalog', label: 'Каталог послуг' },
  { href: '#order', label: 'Запис на ремонт' },
]

function App() {
  return (
    <AppLayout links={links}>
      <Section id="about" title="Про систему">
        <p>
          Вебсистема обліку та керування автосервісом: послуги, клієнти,
          автомобілі й замовлення в одному місці.
        </p>
      </Section>

      <ServiceSelectionProvider items={services}>
        <CatalogSection items={services} />
        <OrderContainer />
      </ServiceSelectionProvider>
    </AppLayout>
  )
}

export default App