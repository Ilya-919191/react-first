import logo from '../../logo.svg';
import "./Header.css";

function Header() {
  return (
	<header className="header">
	  <img src={logo} className="header__logo" alt="Header logo" />
	</header>
  );
}

export default Header;
