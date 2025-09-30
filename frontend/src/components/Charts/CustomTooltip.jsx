import React from 'react';

const CustomTooltip = ({active, payload}) => {
  if(active && payload && payload.length) {
    return (
        <div className="custom-tooltip">
          <p className="tooltip-title">{payload[0].name}</p>
          <p className="tooltip-content">
            Сума: <span className="amount">{payload[0].value.toLocaleString('uk-UA')} грн</span>
          </p>
        </div>
    );
  }
  return null;
};

export default CustomTooltip;