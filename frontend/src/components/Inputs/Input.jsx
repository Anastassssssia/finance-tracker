import React, { useState } from 'react';
import {FaRegEye, FaRegEyeSlash} from 'react-icons/fa6';

const Input = ({value, onChange, label, placeholder, type}) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
    const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="input-container">
      <label className="input-label">{label}</label>

      <div className="input-box">
        <input 
          type={inputType}
          placeholder={placeholder} className="input-text" 
          value={value} onChange={onChange}
        />

        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye size={22} className="input-icon active" onClick={toggleShowPassword} />
            ): (
              <FaRegEyeSlash size={22} className="input-icon" onClick={ toggleShowPassword} />
            )}
          </>
        )}
      </div>
    </div>
  )
};

export default Input;