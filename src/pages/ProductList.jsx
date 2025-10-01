import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';


const ProductList = () => {
  const location = useLocation();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagina, setPagina] = useState(1);
  const [total, setTotal] = useState(0);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [subcategorias, setSubcategorias] = useState([]);
  // Leer subcategoria de la URL si existe
  const params = new URLSearchParams(location.search);
  const subcategoriaUrl = params.get('subcategoria') || '';
  const [subcategoria, setSubcategoria] = useState(subcategoriaUrl);
  const limite = 6;

  useEffect(() => {
    fetch('http://localhost:4000/api/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(() => setCategorias([]));
  }, []);

  // Cargar subcategorías cuando cambia la categoría
  useEffect(() => {
    if (!categoria) {
      setSubcategorias([]);
      setSubcategoria('');
      return;
    }
  fetch(`http://localhost:4000/api/subcategorias/${categoria}`)
      .then(res => res.json())
      .then(data => setSubcategorias(data))
      .catch(() => setSubcategorias([]));
    setSubcategoria('');
  }, [categoria]);

  useEffect(() => {
    setLoading(true);
    let url = `http://localhost:4000/api/productos/paginado?pagina=${pagina}&limite=${limite}`;
    if (busqueda) url += `&busqueda=${encodeURIComponent(busqueda)}`;
    if (categoria) url += `&categoria_id=${categoria}`;
    // Si subcategoria viene de la URL, usarla como filtro inicial
    if (subcategoria) url += `&subcategoria_id=${subcategoria}`;
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProductos(data.productos);
        setTotal(data.total);
        setLoading(false);
      })
      .catch(() => {
        setError('Error al cargar productos');
        setLoading(false);
      });
  }, [pagina, busqueda, categoria, subcategoria, location.search]);

  const totalPaginas = Math.ceil(total / limite);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">Productos disponibles</h2>
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Buscar por título o descripción"
          value={busqueda}
          onChange={e => { setBusqueda(e.target.value); setPagina(1); }}
          className="border rounded px-3 py-2 w-64"
        />
        <select
          value={categoria}
          onChange={e => { setCategoria(e.target.value); setPagina(1); }}
          className="border rounded px-3 py-2"
        >
          <option value="">Todas las categorías</option>
          {categorias.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
        {categoria && (
          <select
            value={subcategoria}
            onChange={e => { setSubcategoria(e.target.value); setPagina(1); }}
            className="border rounded px-3 py-2"
          >
            <option value="">Todas las subcategorías</option>
            {subcategorias.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.nombre}</option>
            ))}
          </select>
        )}
      </div>
      {loading ? (
        <div className="text-center mt-8">Cargando productos...</div>
      ) : error ? (
        <div className="text-center text-red-600 mt-8">{error}</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map(producto => (
              <div key={producto.id} className="bg-white rounded shadow p-4 flex flex-col">
                <img src={`http://localhost:4000${producto.imagen}`} alt={producto.titulo} className="h-48 w-full object-cover rounded mb-2" />
                <h3 className="text-xl font-semibold text-blue-700">{producto.titulo}</h3>
                <p className="text-gray-700 mb-2">{producto.descripcion}</p>
                <p className="text-green-700 font-bold mb-2">${producto.precio}</p>
                <Link to={`/productos/${producto.id}`} className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-center">Ver Detalle</Link>
              </div>
            ))}
          </div>
          {/* Paginación */}
          <div className="flex justify-center mt-8 gap-2">
            <button onClick={() => setPagina(p => Math.max(1, p - 1))} disabled={pagina === 1} className="px-3 py-1 rounded border bg-white hover:bg-gray-100">Anterior</button>
            <span className="px-3 py-1">Página {pagina} de {totalPaginas}</span>
            <button onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))} disabled={pagina === totalPaginas} className="px-3 py-1 rounded border bg-white hover:bg-gray-100">Siguiente</button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductList;
