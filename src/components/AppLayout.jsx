import styled from 'styled-components'
import { Link, Outlet } from 'react-router'
import Navigation from './Navigation'
import ServiceSelectionProvider from '../providers/ServiceSelectionProvider'
import OrdersProvider from '../providers/OrdersProvider'

const navigationLinks = [
  { to: '/', label: 'Головна', end: true },
  { to: '/services', label: 'Каталог послуг' },
  { to: '/orders', label: 'Записи на ремонт' },
]

const SkipLink = styled.a`
  position: absolute;
  left: -9999px;

  &:focus {
    left: 8px;
    top: 8px;
    z-index: 10;
    padding: 8px 12px;
    background: #fff;
    color: #000;
  }
`

const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 12px 20px;
  background: #222;
`

const SiteTitle = styled(Link)`
  color: #fff;
  font-weight: 700;
  text-decoration: none;
`

function AppLayout({ items }) {
  return (
    <>
      <SkipLink href="#main-content">Перейти до вмісту</SkipLink>
      <Header>
        <SiteTitle to="/">Автосервіс</SiteTitle>
        <Navigation links={navigationLinks} />
      </Header>
      <main id="main-content" tabIndex={-1} style={{ padding: 20 }}>
        <ServiceSelectionProvider items={items}>
          <OrdersProvider items={items}>
            <Outlet />
          </OrdersProvider>
        </ServiceSelectionProvider>
      </main>
      <footer style={{ padding: 20 }}>Автосервіс © 2026</footer>
    </>
  )
}

export default AppLayout