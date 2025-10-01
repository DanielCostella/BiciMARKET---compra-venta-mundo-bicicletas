import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const initialState = {
  titulo: '',
  descripcion: '',
  precio: '',
  categoria_id: '',
  subcategoria_id: '',
  imagen: null,
  usuario_id: '',
};

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [categorias, setCategorias] = useState([]);
  const [subcategorias, setSubcategorias] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [cargandoProducto, setCargandoProducto] = useState(true);

  // Cargar datos del producto
  useEffect(() => {
    fetch(`http://localhost:4000/api/productos/${id}`)
      .then(res => res.json())
      .then(data => {
        setForm({
          titulo: data.titulo || '',
          descripcion: data.descripcion || '',
          precio: data.precio || '',
          categoria_id: data.categoria_id || '',
          subcategoria_id: data.subcategoria_id || '',
          imagen: null,
          usuario_id: data.usuario_id || '',
        });
        setCargandoProducto(false);
      })
      .catch(() => {
        setError('No se pudo cargar el producto');
        setCargandoProducto(false);
      });
  }, [id]);

  // Cargar categorías
  useEffect(() => {
    fetch('http://localhost:4000/api/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(() => setCategorias([]));
  }, []);

  // Cargar subcategorías cuando cambia la categoría
  useEffect(() => {
    if (!form.categoria_id) {
      setSubcategorias([]);
      setForm(f => ({ ...f, subcategoria_id: '' }));
      return;
    }
    fetch(`http://localhost:4000/api/subcategorias/categoria/${form.categoria_id}`)
      .then(res => res.json())
      .then(data => setSubcategorias(data))
      .catch(() => setSubcategorias([]));
  }, [form.categoria_id]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'imagen') {
      setForm({ ...form, imagen: files[0] });
    } else {
      setForm({ ...form, [name]: value });
      if (name === 'categoria_id') {
        setForm(f => ({ ...f, subcategoria_id: '' }));
      }
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMensaje('');
    setError('');
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) data.append(key, value);
    });
    try {
      const res = await fetch(`http://localhost:4000/api/productos/${id}`, {
        method: 'PUT',
        body: data,
      });
      if (!res.ok) throw new Error('Error al actualizar producto');
      setMensaje('Producto actualizado correctamente');
      setTimeout(() => navigate(`/productos/${id}`), 1200);
    } catch (err) {
      setError('Error al actualizar producto');
    } finally {
      setLoading(false);
    }
  };

  if (cargandoProducto) return <div className="text-center mt-8">Cargando producto...</div>;

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded p-8 mt-8">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Editar Producto</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="titulo" value={form.titulo} onChange={handleChange} required placeholder="Título" className="w-full border rounded px-3 py-2" />
        <textarea name="descripcion" value={form.descripcion} onChange={handleChange} required placeholder="Descripción (ej: Marca, modelo, estado, detalles, etc.)" className="w-full border rounded px-3 py-2" />
        <input name="precio" value={form.precio} onChange={handleChange} required type="number" min="0" step="0.01" placeholder="Precio" className="w-full border rounded px-3 py-2" />
        <select name="categoria_id" value={form.categoria_id} onChange={handleChange} required className="w-full border rounded px-3 py-2">
          <option value="">Selecciona una categoría</option>
          {categorias.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
        {form.categoria_id && (
          <select name="subcategoria_id" value={form.subcategoria_id} onChange={handleChange} required className="w-full border rounded px-3 py-2">
            <option value="">Selecciona una subcategoría</option>
            {subcategorias.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.nombre}</option>
            ))}
          </select>
        )}
        <input name="imagen" type="file" accept="image/*" onChange={handleChange} className="w-full" />
        <button type="submit" disabled={loading} className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 transition">
          {loading ? 'Actualizando...' : 'Actualizar'}
        </button>
        {mensaje && <div className="text-green-700 mt-2">{mensaje}</div>}
        {error && <div className="text-red-600 mt-2">{error}</div>}
      </form>
    </div>
  );
};

export default ProductEdit;
