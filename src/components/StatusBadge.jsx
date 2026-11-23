import styled from 'styled-components'

const Badge = styled.span`
  display: inline-block;
  padding: 2px 10px;
  border-radius: 10px;
  font-size: 14px;
  color: #fff;
  background: ${({ $ok }) => ($ok ? '#27ae60' : '#c0392b')};
`

function StatusBadge({ available }) {
  return (
    <Badge $ok={available}>
      {available ? 'Доступна' : 'Тимчасово недоступна'}
    </Badge>
  )
}

export default StatusBadge