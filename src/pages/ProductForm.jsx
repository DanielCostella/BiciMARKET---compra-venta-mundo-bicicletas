import React, { useState, useEffect } from 'react';

const initialState = {
  titulo: '',
  descripcion: '',
  precio: '',
  categoria_id: '',
  subcategoria_id: '',
  imagen: null,
  usuario_id: '', // Simulado, luego se usará el usuario autenticado
};

const ProductForm = () => {
  const [form, setForm] = useState(initialState);
  const [categorias, setCategorias] = useState([]);
  const [subcategorias, setSubcategorias] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
  fetch(`http://localhost:4000/api/subcategorias/${form.categoria_id}`)
      .then(res => res.json())
      .then(data => setSubcategorias(data))
      .catch(() => setSubcategorias([]));
    setForm(f => ({ ...f, subcategoria_id: '' }));
  }, [form.categoria_id]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'imagen') {
      setForm({ ...form, imagen: files[0] });
    } else {
      setForm({ ...form, [name]: value });
      // Si cambia la categoría, limpiar subcategoría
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
      if (key === 'usuario_id') return; // lo agregamos abajo
      if (key === 'precio') {
        // Enviar precio como número
        data.append('precio', Number(value));
      } else if (value) {
        data.append(key, value);
      }
    });
    // Tomar usuario_id real del usuario autenticado
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    if (usuario && usuario.id) {
      data.set('usuario_id', usuario.id);
    }
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:4000/api/productos', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: data
        });
      if (!res.ok) throw new Error('Error al publicar producto');
      setMensaje('Producto publicado correctamente');
      setForm(initialState);
    } catch (err) {
      setError('Error al publicar producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded p-8 mt-8">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Publicar Producto</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="titulo" value={form.titulo} onChange={handleChange} required placeholder="Título" className="w-full border rounded px-3 py-2" />
        <textarea name="descripcion" value={form.descripcion} onChange={handleChange} required placeholder="Descripción" className="w-full border rounded px-3 py-2" />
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
          {loading ? 'Publicando...' : 'Publicar'}
        </button>
        {mensaje && <div className="text-green-700 mt-2">{mensaje}</div>}
        {error && <div className="text-red-600 mt-2">{error}</div>}
      </form>
    </div>
  );
};

export default ProductForm;
