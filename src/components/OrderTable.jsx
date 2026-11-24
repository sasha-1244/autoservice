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

function OrderTable({ orders, items, onDelete }) {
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
          {orders.map((order) => {
            const item = items.find((entry) => entry.id === order.serviceId)
            const path = `/orders/${encodeURIComponent(order.id)}`

            return (
              <tr key={order.id}>
                <td>
                  <strong>{item?.name ?? 'Послуга відсутня в каталозі'}</strong>
                  <p>{order.problem}</p>
                </td>
                <td>{order.durationHours}</td>
                <td>{order.needsCallback ? 'Так' : 'Ні'}</td>
                <td>
                  <Actions>
                    <Link to={path}>Переглянути</Link>
                    <Link to={`${path}/edit`}>Редагувати</Link>
                    <AppButton
                      variant="secondary"
                      onClick={() => onDelete(order)}
                    >
                      Видалити
                    </AppButton>
                  </Actions>
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
    </TableScroll>
  )
}

export default OrderTable