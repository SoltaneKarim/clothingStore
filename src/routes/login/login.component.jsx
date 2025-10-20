import RegisterForm from '../../components/register-form/register-form.component.jsx';
import LoginForm from '../../components/login-form/login-form.component.jsx';
import './login.styles.scss';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const Login = () => {
  const currentUser = useSelector((state) => state.user.currentUser);
  if (currentUser) return <Navigate to='/' replace />;

  return (
    <div className='login-wrapper container'>
      <LoginForm />
      <RegisterForm />
    </div>
  );
}

export default Login;
