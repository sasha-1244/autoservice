import ServiceCard from './ServiceCard'

function ServiceList({ items }) {
  if (items.length === 0) {
    return <p>Послуг поки немає.</p>
  }

  return (
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        display: 'grid',
        gap: 12,
      }}
    >
      {items.map((item) => (
        <li key={item.id}>
          <ServiceCard item={item} />
        </li>
      ))}
    </ul>
  )
}

export default ServiceList