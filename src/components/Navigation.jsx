import styled from 'styled-components'
import { NavLink } from 'react-router'

const Nav = styled.nav`
  display: flex;
  gap: 16px;
`

const NavAnchor = styled(NavLink)`
  color: #fff;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &.active {
    font-weight: 700;
    text-decoration: underline;
  }
`

function Navigation({ links }) {
  return (
    <Nav aria-label="Головна навігація">
      {links.map((link) => (
        <NavAnchor key={link.to} to={link.to} end={link.end}>
          {link.label}
        </NavAnchor>
      ))}
    </Nav>
  )

}

export default Navigation