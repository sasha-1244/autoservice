import { useState } from 'react'
import { Link } from 'react-router'
import styled from 'styled-components'
import StatusBadge from './StatusBadge'
import AppButton from './ui/AppButton'

const Card = styled.article`
  border: 1px solid #c9d1d9;
  border-radius: 8px;
  padding: 16px;
  background: #ffffff;
  ${({ $selected }) =>
    $selected &&
    `
    border-color: #172b3a;
    box-shadow: 0 0 0 2px #172b3a;
  `}
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`

function ServiceCard({ item, selected = false, onSelect }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const descriptionId = `service-${item.id}-description`

  return (
    <Card $selected={selected}>
      <h3>
        <Link to={`/services/${encodeURIComponent(item.id)}`}>
          {item.name}
        </Link>
      </h3>

      <p>{item.category}</p>
      <p>Вартість: {item.price} грн</p>
      <p>
        <StatusBadge available={item.available} />
      </p>

      <p id={descriptionId} hidden={!detailsOpen}>
        {item.description}
      </p>

      <Actions>
        <AppButton
          variant="secondary"
          aria-expanded={detailsOpen}
          aria-controls={descriptionId}
          onClick={() => setDetailsOpen((previous) => !previous)}
        >
          {detailsOpen ? 'Згорнути опис' : 'Показати опис'}
        </AppButton>

        <AppButton
          aria-pressed={selected}
          onClick={() => onSelect(item.id)}
        >
          Вибрати «{item.name}»
        </AppButton>
      </Actions>

      {selected && <p>Обрано для запису.</p>}
    </Card>
  )
}

export default ServiceCard