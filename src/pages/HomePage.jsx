import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading'

function NotFoundPage({
  title = '404: сторінку не знайдено',
  message = 'Перевірте адресу або перейдіть до каталогу.',
}) {
  return (
    <>
      <PageHeading title={title} />
      <p>{message}</p>
      <p>
        <Link to="/services">Відкрити каталог послуг</Link>
      </p>
      <p>
        <Link to="/">На головну</Link>
      </p>
    </>
  )
}

export default NotFoundPage