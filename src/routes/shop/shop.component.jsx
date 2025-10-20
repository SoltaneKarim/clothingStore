import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { fetchCategories } from '../../store/category.reducer';
import CategoryListPage from '../category-list-page/category-list-page.component';
import Category from '../category/category.component';

import './shop.styles.scss';

const Shop = () => {
  const dispatch = useDispatch();

  useEffect(() => {
      dispatch(fetchCategories());
  }, []);

  return (
    <Routes>
      <Route index element={<CategoryListPage />} />
      <Route path=':category' element={<Category />} />
    </Routes>
  );
}

export default Shop;
