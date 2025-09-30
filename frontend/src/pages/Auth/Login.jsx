import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout';
import Input from '../../components/Inputs/Input';
import {validateEmail} from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../contex/UserContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const {updateUser} = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogin = async(e) => {
    e.preventDefault();

    if(!validateEmail(email)) {
      setError('Введіть коректну електронну адресу.');
      return;
    }

    if(!password) {
      setError('Введіть пароль.');
      return;
    }

    setError('');

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email, password,
      });
      const {token, user} = response.data;

      if(token) {
        localStorage.setItem('token', token);
        updateUser(user);
        navigate('/dashboard');
      }
    } catch (error) {
      if(error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Сталася помилка. Спробуйте ще раз.");
      }
    }
  }

  return (
    <AuthLayout>
      <div className="auth-content">
        <h3 className="title">З поверненням!</h3>
      
        <form onSubmit={handleLogin} className='form-container'>
          <Input 
            value={email} onChange={({target}) => setEmail(target.value)}
            label="Електронна адреса" placeholder="ivan@example.com"
            type="text"
          />

          <Input 
            value={password} onChange={({target}) => setPassword(target.value)}
            label="Пароль" placeholder="Мінімум 8 символів"
            type="password"
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="form-btn">
            УВІЙТИ
          </button>

          <p className="form-note">
            Не маєте акаунта?{" "}
            <Link className="link" to="/signup">Зареєструватися</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
};

export default Login;