import { NavLink, useSearchParams } from "react-router";
import LogoWhite from "../assets/images/logo-white.png";
import LogoMobileWhite from "../assets/images/mobile-logo-white.png";
import CartIcon from "../assets/images/icons/cart-icon.png";
import SearchIcon from "../assets/images/icons/search-icon.png";
import "./Header2.css";
import { useState } from "react";
import { useNavigate } from "react-router";

const Header = ({ cart }) => {
  const [searchParams] = useSearchParams();
  

  const searchText = searchParams.get('search');

  const [searchInput, setSearchInput] = useState(searchText || '');
  const navigate = useNavigate();

  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  })

  const handleSearchKeyPress = (event) => {
    const keyPressed = event.key;

    if (keyPressed === 'Enter') {
      handleSearch();
    } else if (keyPressed === 'Escape') {
      setSearchInput('');
    }
  };

  const updateSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  const handleSearch = () => {
    navigate(`/?search=${searchInput}`);
    console.log(searchInput);
  }

  

  return (
    <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo" src={LogoWhite} />
            <img className="mobile-logo" src={LogoMobileWhite} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" 
            value={searchInput}
            onChange={updateSearchInput}
            onKeyDown={handleSearchKeyPress}
          />

          <button className="search-button" onClick={handleSearch}>
            <img className="search-icon" src={SearchIcon} />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders">
            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={CartIcon} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
  )
}

export default Header