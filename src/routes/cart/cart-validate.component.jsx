import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/button/button.component';
import { setCurrentUser } from '../../store/user.reducer';
import './cart.styles.scss';

const CartValidate = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser) || {};
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: currentUser.name || '', address: currentUser.address || '', phone: currentUser.phone || '' });

  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setCurrentUser({ ...currentUser, ...form }));
    closeModal();
  };

  return (
    <div className='cart-validate-wrapper'>
      <Button type='button' label='Validate Purchase' onClick={openModal} />

      {open && (
        <div className='modal-overlay' onClick={closeModal}>
          <div className='modal-content' onClick={(e) => e.stopPropagation()}>
            <h3>Confirm purchaser details</h3>
            <form className='cart-validate-form' onSubmit={handleSubmit}>
              <label>Name
                <input name='name' value={form.name} onChange={handleChange} required />
              </label>
              <label>Address
                <input name='address' value={form.address} onChange={handleChange} required />
              </label>
              <label>Phone
                <input name='phone' value={form.phone} onChange={handleChange} required />
              </label>
              <div className='actions'>
                <Button type='submit' label='Confirm' />
                <Button type='button' label='Cancel' onClick={closeModal} />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartValidate;
