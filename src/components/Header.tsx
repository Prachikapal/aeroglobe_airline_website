import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <h1 className="flex-1 px-1 font-semibold">AEROGLOBE 💫</h1>
      <div className="navigation">
        <NavLink to="/">Book</NavLink>
        <NavLink to="/my-trips">My Trips</NavLink>
        <NavLink to="/check-in">Check-In</NavLink>
      </div>
    </header>
  );
};

export default Header;
