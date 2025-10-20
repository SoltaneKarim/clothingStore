import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../utils/api/auth.api.js';
import FormInput from '../form-input/form-input.component.jsx';
import Button from '../button/button.component.jsx';

const defaultFormFields = {
  email: '',
  password: ''
}

const LoginForm = () => {
  const [formFields, setFormFields] = useState(defaultFormFields);
  const { email, password } = formFields;

  const clearForm = useCallback(() => {
    setFormFields(defaultFormFields);
  }, []);
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const loginWithGoogle = useCallback(async () => {
    // Google auth is not implemented in this backend scaffold yet.
    alert('Google login not available. Use email/password.');
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      await login({ email, password });
      clearForm();
      navigate('/');
    } catch (err) {
      console.error('User authentication error:', err);
      setError(err.message || 'Login failed');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormFields({ ...formFields, [name]: value });
  };

  return (
    <div className='login-container'>
      <h2>I already have an account</h2>
      <span>Login with your email and password</span>
      <form onSubmit={handleSubmit}>
        <FormInput
          label='Email'
          type='text'
          name='email'
          onChange={handleChange}
          value={email} required
        />
        <FormInput
          label='Password'
          type='password'
          name='password'
          onChange={handleChange}
          value={password} required
        />
        {error && <div className='auth-error' role='alert'>{error}</div>}
        <div className='buttons-wrapper'>
          <Button type='submit' style='' label='Login' />
          <Button
            onClick={loginWithGoogle}
            type='button'
            style='google-sign-in'
            label='Login with Google'
          />
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
