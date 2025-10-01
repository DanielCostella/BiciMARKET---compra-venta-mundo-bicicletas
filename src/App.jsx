import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductEdit from './pages/ProductEdit';
import Login from './pages/Login';


import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import ProductForm from './pages/ProductForm';
import PrivateRoute from './components/PrivateRoute';
import NavbarNuevo from './components/NavbarNuevo';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <NavbarNuevo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<ProductList />} />
        <Route path="/productos/:id" element={<ProductDetail />} />
        <Route path="/publicar" element={
          <PrivateRoute>
            <ProductForm />
          </PrivateRoute>
        } />
        <Route path="/productos/:id/editar" element={<ProductEdit />} />
        <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
