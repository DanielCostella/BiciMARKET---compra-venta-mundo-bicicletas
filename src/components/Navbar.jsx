import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center rounded-lg mb-8">
      <div className="text-2xl font-bold text-blue-700">
        BiciMarket
      </div>
      <ul className="flex space-x-6 list-none m-0 p-0">
        <li>
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/productos" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
            Productos
          </Link>
        </li>
        {/* Puedes agregar más enlaces aquí */}
        {usuario ? (
          <>
            <li>
              <Link to="/user-panel" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
                Mi Panel
              </Link>
            </li>
            <li className="text-gray-700 font-medium">Hola, {usuario.nombre || usuario.email}</li>
            <li>
              <button onClick={handleLogout} className="text-red-600 hover:underline font-medium">Logout</button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
