import styled from 'styled-components'
import StatusBadge from './StatusBadge'

const Card = styled.article`
  padding: 12px 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: left;
`

function ServiceCard({ item }) {
  return (
    <Card>
      <h3>{item.name}</h3>
      <p>
        {item.category} · від {item.price} грн
      </p>
      <p>{item.description}</p>
      <StatusBadge available={item.available} />
    </Card>
  )
}

export default ServiceCard