import React from 'react';

const InfoCard = ({icon, label, value, color}) => {
  return (
    <div className="info-card">
        <div className={`icon-box ${color}`}>
            {icon}
        </div>
        <div className="info">
            <h6>{label}</h6>
            <span>{value} грн</span>
        </div>
    </div>
  )
};

export default InfoCard;