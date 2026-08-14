import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Nav() {
  const location = useLocation()
  const navigate = useNavigate()

  function handleHomeClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (location.pathname !== '/') return
    e.preventDefault()
    if (location.hash) {
      navigate('/', { replace: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav className="nav">
      <Link
        className="nav-logo"
        to="/"
        onClick={handleHomeClick}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        J.
      </Link>
      <div className="nav-links">
        <Link to="/" onClick={handleHomeClick}>Home</Link>
        <Link to="/reel">Reels</Link>
        <Link to="/play">Play</Link>
        <Link to="/lab">Lab</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
      </div>
    </nav>
  )
}
