import React, { useState } from 'react'
import {HiOutlineMenu, HiOutlineX} from 'react-icons/hi';
import SideMenu from './SideMenu';
import Logo from "../../assets/images/logo.svg";

const Navbar = ({activeMenu}) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <div className="navbar">
        <button className="menu-toggle" onClick={() => {setOpenSideMenu(!openSideMenu);}}>
            {openSideMenu ? (
                <HiOutlineX className="menu-icon"/>
            ) : (
                <HiOutlineMenu className="menu-icon"/>
            )}
        </button>

        <div className='logo-container'>
            <img src={Logo} className="logo-img"/>
            <h2 className="logo-title">Finance Tracker</h2>
        </div>

        {openSideMenu && (
            <div className="side-menu-container">
                <SideMenu activeMenu={activeMenu}/>
            </div>
        )}
    </div>
  )
}

export default Navbar