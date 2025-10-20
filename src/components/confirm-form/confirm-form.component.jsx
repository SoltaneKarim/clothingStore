import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Button from '../button/button.component';
import { addItemToCart, toggleMinicart } from '../../store/minicart.reducer';
import './confirm-form.styles.scss';

const ConfirmForm = ({ product }) => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleValidate = () => {
    // add product to cart and navigate to cart for validation/purchase
    dispatch(addItemToCart(product));
    // optionally open the minicart, but navigate to full cart page
    dispatch(toggleMinicart(true));
    navigate('/cart');
  };

  return (
    <div className='confirm-form-wrapper'>
      <Button type='button' style='validate' label='Validate' onClick={handleValidate} />
    </div>
  );
};

export default ConfirmForm;
