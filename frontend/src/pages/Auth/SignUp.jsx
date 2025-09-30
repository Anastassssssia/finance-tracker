import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout';
import Input from '../../components/Inputs/Input';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import {validateEmail} from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../contex/UserContext';
import uploadImage from '../../utils/uploadImage';

const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState(null);

  const {updateUser} = useContext(UserContext);
  
  const navigate = useNavigate();

  const handleSignUp = async(e) => {
    e.preventDefault();

    let profileImageUrl = '';

    if(!fullName) {
      setError('Введіть ім’я.');
      return;
    }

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

      if(profilePic) {
        const imgUploadsRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadsRes.imageUrl || '';
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName, email, password, profileImageUrl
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
        setError("Щось пішло не так. Спробуйте ще раз.");
      }
    }
  };

  return (
    <AuthLayout>
      <div className="auth-content">
        <h3 className="title">Створення акаунта</h3>

        <form onSubmit={handleSignUp} className='form-container'>

          <div className='form-box'>
            <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
            <Input
              value={fullName} onChange={({target}) => setFullName(target.value)}
              label="Повне ім’я" placeholder="Іван"
              type="text"
            />
          </div>            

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
          
          <button type="submit" className="btn btn-form">
            ЗАРЕЄСТРУВАТИСЯ
          </button>

          <p className="form-note">
            Уже маєте акаунт?{" "}
            <Link className="link" to="/login">Увійти</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
};

export default SignUp;