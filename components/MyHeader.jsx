import "./MyHeader.css";
import { NavLink } from "react-router-dom";

function MyHeader() {
  return (
    <>
      <header>
        <nav className="header" aria-label="Main Navigation">
          <div>
            <img className="logo" src="/logo.jpeg" alt="MDN Builders company logo" />
          </div>
          <div className="header-container">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}><span>Home</span></NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}><span>About</span></NavLink>
            <NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}><span>Services</span></NavLink>
            <NavLink to="/reviews" className={({ isActive }) => (isActive ? 'active' : '')}><span>Reviews</span></NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}><span>Contact Us</span></NavLink>
          </div>
        </nav>
      </header>
    </>
  );
}
export default MyHeader;