import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">NOBROKER Legal Services</div>

      <nav className="nav">
        <span>Bangalore</span>
        <a href="#">My Bookings</a>
        <a href="#">Sign Up</a>
        <a href="#">Log In</a>
        <a href="#">Menu</a>
      </nav>
    </header>
  );
}

export default Header;
