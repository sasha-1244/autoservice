import AppLayout from './components/AppLayout'
import Section from './components/ui/Section'
import ServiceList from './components/ServiceList'
import OrderFormPreview from './components/OrderFormPreview'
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

      <Section id="catalog" title="Каталог послуг">
        <ServiceList items={services} />
      </Section>

      <Section id="order" title="Запис на ремонт">
        <OrderFormPreview idPrefix="order" />
      </Section>
    </AppLayout>
  )
}


export default App