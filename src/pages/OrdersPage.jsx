import { useState } from 'react'
import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading'
import AppButton from '../components/ui/AppButton'
import OrderFilters from '../components/OrderFilters'
import OrderTable from '../components/OrderTable'
import useOrders from '../hooks/useOrders'
import useOrderFilters from '../hooks/useOrderFilters'
import useDeleteOrder from '../hooks/useDeleteOrder'

function OrdersPage({ items }) {
  const { orders } = useOrders()
  const filters = useOrderFilters(orders, items)
  const deleteWithConfirmation = useDeleteOrder(items)
  const [error, setError] = useState('')

  function handleDelete(order) {
    setError('')
    const result = deleteWithConfirmation(order)
    if (!result.ok && !result.cancelled) setError(result.message)
  }

  return (
    <>
      <PageHeading title="Записи на ремонт" />
      <p>
        <Link to="/orders/new">Підготувати новий запис</Link>
      </p>
      <OrderFilters
        query={filters.query}
        callback={filters.callback}
        sort={filters.sort}

        onQueryChange={filters.setQuery}
        onCallbackChange={filters.setCallback}
        onSortChange={filters.setSort}
        onReset={filters.resetFilters}
      />
      <p aria-live="polite">
        Показано: {filters.visibleOrders.length} із {orders.length}
      </p>
      {error && <p role="alert">{error}</p>}
      {orders.length === 0 ? (
        <>
          <p>Записів ще немає.</p>
          <p>
            <Link to="/services">Виберіть послугу для першого запису</Link>
          </p>
        </>
      ) : filters.visibleOrders.length === 0 ? (
        <>
          <p>За цими умовами нічого не знайдено.</p>
          <AppButton variant="secondary" onClick={filters.resetFilters}>
            Показати всі записи
          </AppButton>
        </>
      ) : (
        <OrderTable
          orders={filters.visibleOrders}
          items={items}
          onDelete={handleDelete}
        />
      )}
    </>
  )

}

export default OrdersPage