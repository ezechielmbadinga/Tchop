import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">Uber<span>Eats</span></div>

      <nav className="nav">
        <button className="btn light">Log in</button>
        <button className="btn dark">Sign up</button>
      </nav>
    </header>
  );
}

export default Header;
