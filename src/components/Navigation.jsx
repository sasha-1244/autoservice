import styled from 'styled-components'

const Nav = styled.nav`
  display: flex;
  gap: 16px;
  padding: 12px 20px;
  background: #222;
`

const NavAnchor = styled.a`
  color: #fff;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

function Navigation({ links }) {
  return (
    <Nav aria-label="Головна навігація">
      {links.map((link) => (
        <NavAnchor key={link.href} href={link.href}>
          {link.label}
        </NavAnchor>
      ))}
    </Nav>
  )
}

export default Navigation