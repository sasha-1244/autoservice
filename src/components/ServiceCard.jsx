import { useState } from 'react'
import styled from 'styled-components'
import StatusBadge from './StatusBadge'
import AppButton from './ui/AppButton'

const Card = styled.article`
  padding: 12px 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: left;
`

function ServiceCard({ item }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const descriptionId = `service-${item.id}-description`

  return (
    <Card>
      <h3>{item.name}</h3>
      <p>
        {item.category} · від {item.price} грн
      </p>
      {detailsOpen && <p id={descriptionId}>{item.description}</p>}
      <StatusBadge available={item.available} />
      <div style={{ marginTop: 8 }}>
        <AppButton
          variant="secondary"
          onClick={() => setDetailsOpen((open) => !open)}
          aria-expanded={detailsOpen}
          aria-controls={descriptionId}
        >
          {detailsOpen ? 'Сховати опис' : 'Показати опис'}

        </AppButton>
      </div>
    </Card>
  )
}

export default ServiceCard