import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentUser } from '../../store/user.reducer';

import CartIcon from './../../components/cart/cart-icon.component.jsx';
import Minicart from '../../components/cart/minicart.component.jsx';
import Logo from "../../assets/crown.svg";
import './navigation.styles.scss';
import FooterComponent from '../../components/footer/footer.component.jsx';

const Navigation = () => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('token');
    dispatch(setCurrentUser(null));
    navigate('/login');
  };

  return (
    <>
      <div className='navigation'>
        <div className='navigation-content'>
          <Link className='logo-container' to={'/'}>
            <img src={Logo} alt='' className=''/>
          </Link>
          <div className='nav-links-container'>
            <Link className='nav-link' to={'/shop'}>Shop All</Link>
            {
              !currentUser ? (
                <Link className='nav-link' to={'/login'}>Login</Link>
              ) : (
                <>
                  <button className='nav-link' type='button' onClick={handleSignOut}>Logout</button>
                  <CartIcon />
                </>
              )
            }
          </div>
          {currentUser && <Minicart />}
        </div>
      </div>
      <Outlet />
      <FooterComponent />
    </>
  );
};

export default Navigation;