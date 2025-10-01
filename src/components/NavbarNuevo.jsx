import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = () => {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario'));
  const [categorias, setCategorias] = useState([]);
  const [hoveredCat, setHoveredCat] = useState(null);

  useEffect(() => {
    // Cargar categorías y subcategorías del backend
    axios.get('http://localhost:4000/api/categorias')
      .then(res => setCategorias(res.data))
      .catch(() => setCategorias([]));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <>
      {/* Barra superior */}
      <nav className="bg-white shadow-md py-3 px-8 flex justify-between items-center rounded-lg">
        <div className="text-2xl font-bold text-blue-700 cursor-pointer" onClick={() => navigate('/')}>BiciMarket</div>
        <div className="flex items-center gap-4">
          {usuario ? (
            <>
              <Link to="/user-panel" className="text-gray-700 hover:text-blue-600 font-medium">Mi Panel</Link>
              <span className="text-gray-700 font-medium">Hola, {usuario.nombre || usuario.email}</span>
              <button onClick={handleLogout} className="text-red-600 hover:underline font-medium ml-2">Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium">Login</Link>
          )}
        </div>
      </nav>
      {/* Menú horizontal de categorías */}
      <div className="bg-black text-white px-8 flex items-center space-x-6 h-12">
        {categorias.filter(cat => cat.subcategorias && cat.subcategorias.length > 0).map(cat => (
          <div
            key={cat.id}
            className="relative h-full flex items-center"
            onMouseEnter={() => setHoveredCat(cat.id)}
            onMouseLeave={() => setHoveredCat(null)}
          >
            <button className="h-full px-3 hover:bg-gray-800 focus:outline-none flex items-center">
              {cat.nombre}
              <span className="ml-1">▼</span>
            </button>
            {/* Subcategorías desplegables */}
            {hoveredCat === cat.id && (
              <div className="absolute left-0 top-full bg-white text-black shadow-lg rounded z-50 min-w-[180px]">
                {cat.subcategorias.map(sub => (
                  <Link
                    key={sub.id}
                    to={`/productos?subcategoria=${sub.id}`}
                    className="block px-4 py-2 hover:bg-blue-100 border-b last:border-b-0"
                  >
                    {sub.nombre}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Navbar;
