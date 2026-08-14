export default function Nav() {
  return (
    <nav className="nav">
      <a className="nav-logo" href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        J.
      </a>
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/reel">Reels</a>
        <a href="/play">Play</a>
        <a href="/lab">Lab</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </div>
    </nav>
  )
}
