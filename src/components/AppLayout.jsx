import Navigation from './Navigation'

function AppLayout({ links, children }) {
  return (
    <>
      <header>
        <Navigation links={links} />
      </header>
      <main style={{ padding: 20 }}>{children}</main>
      <footer style={{ padding: 20 }}>Автосервіс © 2026</footer>
    </>
  )
}

export default AppLayout