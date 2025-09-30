import React, { useContext } from 'react';
import {SIDE_MENU_DATA} from '../../utils/data';
import { UserContext } from '../../contex/UserContext';
import { useNavigate } from 'react-router-dom';
import CharAvatar from '../Cards/CharAvatar';
import userPhoto from '../../assets/images/user.png';

const SideMenu = ({activeMenu}) => {
  const {user, clearUser} = useContext(UserContext);
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === 'logout') {
      handleLogout();
      return;
    }
    navigate(route);
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate('/login');
  };

  return (
    <div className="side-menu">
      <div className="profile-box">
        {user?.profileImageUrl ? (
          <img 
            className="profile-image"
            src={user?.profileImageUrl || userPhoto}
            width="80px" height="80px"
            alt="Фото профілю"
          /> 
        ) : (
            <CharAvatar
              fullName={user?.fullName}
              width="80px" height="80px"
              style={{ fontSize: '20px' }}
            />
        )}
         
         <h5>
          {user?.fullName || ""}
         </h5>
      </div>

      {SIDE_MENU_DATA.map((item, index) => (
        
        <button key={`menu_${index}`}
          className={`menu-button ${activeMenu == item.label ? "active" : ""}`}
          onClick={() => handleClick(item.path)}
        >
          <item.icon className="icon"/>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default SideMenu