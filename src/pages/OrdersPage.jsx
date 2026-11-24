import { Link } from 'react-router'
import styled from 'styled-components'
import PageHeading from '../components/ui/PageHeading'
import useOrders from '../hooks/useOrders'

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
  }
`

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

function OrdersPage({ items }) {
  const { orders } = useOrders()

  return (
    <>
      <PageHeading title="Записи на ремонт" />
      <p>Нижче наведено локальні записи на ремонт.</p>
      {orders.length === 0 ? (
        <>
          <p>Записів ще немає.</p>
          <p>
            <Link to="new">Підготувати новий запис</Link>
          </p>
        </>
      ) : (
        <TableScroll>
          <Table>
            <caption>Поточні локальні записи</caption>
            <thead>
              <tr>
                <th scope="col">Послуга</th>
                <th scope="col">Опис проблеми</th>
                <th scope="col">Тривалість, год</th>
                <th scope="col">Дія</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const item = items.find((entry) => entry.id === order.serviceId)
                const encodedId = encodeURIComponent(order.id)

                return (
                  <tr key={order.id}>
                    <td>{item?.name ?? 'Послуга відсутня в каталозі'}</td>
                    <td>{order.problem}</td>
                    <td>{order.durationHours}</td>
                    <td>
                      <Actions>
                        <Link to={`/orders/${encodedId}`}>
                          Переглянути {order.id}
                        </Link>
                        <Link to={`/orders/${encodedId}/edit`}>
                          Редагувати {order.id}
                        </Link>
                      </Actions>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        </TableScroll>
      )}
    </>
  )
}

export default OrdersPage