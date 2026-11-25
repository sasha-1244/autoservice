import styled from 'styled-components'
import { NavLink, Outlet } from 'react-router'
import OrderNotice from './OrderNotice'
import AppButton from './ui/AppButton'
import useOrders from '../hooks/useOrders'

const SubNav = styled.nav`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
`

const SubLink = styled(NavLink)`
  color: #172b3a;

  &.active {
    font-weight: 700;
    text-decoration: underline;
  }
`

function OrdersLayout() {
  const { status, loadError, reload } = useOrders()

  return (
    <>
      <SubNav aria-label="Навігація розділом записів">
        <SubLink to="." end>
          Список записів
        </SubLink>
        <SubLink to="new">Новий запис</SubLink>
      </SubNav>

      <p>Записи зберігаються через сервісний рівень (за замовчуванням локально в браузері).</p>
      <OrderNotice />
      {status === 'loading' && <p role="status">Завантаження записів…</p>}
      {status === 'error' && (
        <>
          <p role="alert">{loadError}</p>
          <AppButton onClick={reload}>Повторити читання</AppButton>
        </>
      )}
      {status === 'success' && <Outlet />}
    </>
  )
}

export default OrdersLayout