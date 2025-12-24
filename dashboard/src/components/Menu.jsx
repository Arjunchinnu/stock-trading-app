import React, { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => setSelectedMenu(index);
  const handleProfileClick = () =>
    setIsProfileDropdownOpen(!isProfileDropdownOpen);

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="logo" />
      <div className="menus">
        <ul>
          <li>
            <Link
              className={selectedMenu === 0 ? activeMenuClass : menuClass}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              className={selectedMenu === 1 ? activeMenuClass : menuClass}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              Orders
            </Link>
          </li>
          <li>
            <Link
              className={selectedMenu === 2 ? activeMenuClass : menuClass}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              Holdings
            </Link>
          </li>
          <li>
            <Link
              className={selectedMenu === 3 ? activeMenuClass : menuClass}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              Positions
            </Link>
          </li>
          <li>
            <Link
              className={selectedMenu === 4 ? activeMenuClass : menuClass}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              Funds
            </Link>
          </li>
          <li>
            <Link
              className={selectedMenu === 5 ? activeMenuClass : menuClass}
              to="/apps"
              onClick={() => handleMenuClick(5)}
            >
              Apps
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
        {isProfileDropdownOpen && (
          <div className="profile-dropdown">
            <p>Settings</p>
            <p>Logout</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
