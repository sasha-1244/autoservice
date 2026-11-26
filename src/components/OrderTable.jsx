import { memo, useMemo } from 'react'
import { Link } from 'react-router'
import styled from 'styled-components'
import AppButton from './ui/AppButton'

const TableScroll = styled.div`
  overflow-x: auto;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  caption {
    text-align: left;
    margin-block: 0.75rem;
  }

  th,
  td {
    padding: 0.625rem;
    border: 1px solid #c7d2dc;
    text-align: left;
    vertical-align: top;
    overflow-wrap: anywhere;
  }
`

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: 4px;
`

const OrderRow = memo(function OrderRow({ order, serviceName, onDelete }) {
  const path = `/orders/${encodeURIComponent(order.id)}`

  return (
    <tr>
      <td>
        <strong>{serviceName}</strong>
        <p>{order.problem}</p>
      </td>
      <td>{order.durationHours}</td>
      <td>{order.needsCallback ? 'Так' : 'Ні'}</td>
      <td>
        <Actions>
          <Link to={path}>Переглянути</Link>
          <Link to={`${path}/edit`}>Редагувати</Link>
          <AppButton variant="secondary" onClick={() => onDelete(order)}>
            Видалити
          </AppButton>
        </Actions>
      </td>
    </tr>
  )
})

function OrderTable({ orders, items, onDelete }) {
  const names = useMemo(
    () => new Map(items.map((item) => [item.id, item.name])),
    [items]
  )


  return (
    <TableScroll>
      <Table>
        <caption>Поточні локальні записи</caption>
        <thead>
          <tr>
            <th scope="col">Послуга й опис</th>
            <th scope="col">Години</th>
            <th scope="col">Дзвінок</th>
            <th scope="col">Дії</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <OrderRow
              key={order.id}
              order={order}
              serviceName={
                names.get(order.serviceId) ?? 'Послуга відсутня в каталозі'
              }
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </Table>
    </TableScroll>
  )
}

export default OrderTable