import styled from 'styled-components'
import { NavLink, Outlet } from 'react-router'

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
  return (
    <>
      <SubNav aria-label="Навігація розділом записів">
        <SubLink to="." end>
          Список записів
        </SubLink>
        <SubLink to="new">Новий запис</SubLink>
      </SubNav>
      <Outlet />
    </>
  )
}

export default OrdersLayout