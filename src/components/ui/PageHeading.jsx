import { useEffect } from 'react'

function PageHeading({ title }) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Автосервіс`

    return () => {
      document.title = previousTitle
    }
  }, [title])

  return <h1>{title}</h1>
}

export default PageHeading