import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import Section from '../components/ui/Section'

function HomePage() {
  return (
    <>
      <PageHeading title="Головна" />
      <Section id="about" title="Про систему">
        <p>
          Вебсистема обліку та керування автосервісом: послуги, клієнти,
          автомобілі й замовлення в одному місці.
        </p>
        <p>
          <Link to="/services">Відкрити каталог послуг</Link>
        </p>
        <p>
          <Link to="/orders">Переглянути демонстраційні записи</Link>
        </p>
      </Section>
    </>
  )
}

export default HomePage