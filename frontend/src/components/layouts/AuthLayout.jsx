import React from 'react';
import Logo from "../../assets/images/logo.svg";
import authImage from "../../assets/images/authImage.png";
import {LuTrendingUpDown} from "react-icons/lu";

const AuthLayout = ({children}) => {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className='logo-container'>
          <img src={Logo} className="logo-img"/>
          <h2 className="logo-title">Finance Tracker</h2>
        </div>
          
          {children}
      </div>

      <div className="auth-right">
        <div className="stats-container">
          <StatsInfoCard icon={<LuTrendingUpDown/>} 
            label="Відстежуйте доходи та витрати"
            value="430 000" color="bg-primary"
          />
        </div>

          <img src={authImage} className="card-image"/>
      </div>
    </div>
  )
};

export default AuthLayout;

const StatsInfoCard = ({icon, label, value, color}) => {
  return (
    <div className="stats-card">
      <div className={`stats-icon ${color}`}>
        {icon}
      </div>
      <div className="stats-text">
        <h6 className="stats-label">{label}</h6>
        <span className="stats-value">{value} грн</span>
      </div>
    </div>
  )
};