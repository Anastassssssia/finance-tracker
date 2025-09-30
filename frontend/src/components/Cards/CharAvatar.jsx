import React from 'react';
import {getInitials} from '../../utils/helper';

const CharAvatar = ({fullName, width, height, style}) => {
  return (
    <div 
      className="char-avatar"
      style={{
        width: width || '48px', 
        height: height || '48px', 
        fontSize: style?.fontSize || '16px',
      }}
    >
        {getInitials(fullName || "")}
    </div>
  )
};

export default CharAvatar;