import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ContactarVendedor from '../components/ContactarVendedor';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/productos/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('No se pudo cargar el producto');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Error al cargar el producto');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center mt-8">Cargando...</div>;
  if (error) return <div className="text-center text-red-600 mt-8">{error}</div>;
  if (!product) return <div className="text-center mt-8">Producto no encontrado</div>;

  const { titulo, descripcion, precio, imagen, usuario, categoria_nombre, subcategoria_nombre } = product;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded p-8 mt-8">
  <img src={`http://localhost:4000${imagen}`} alt={titulo} className="w-full h-64 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold text-blue-700 mb-2">{titulo}</h2>
      <div className="flex gap-4 mb-2">
        <span className="bg-gray-100 rounded px-2 py-1 text-sm text-gray-700">Categoría: {categoria_nombre || '-'}</span>
        <span className="bg-gray-100 rounded px-2 py-1 text-sm text-gray-700">Subcategoría: {subcategoria_nombre || '-'}</span>
      </div>
      <p className="text-gray-700 mb-4">{descripcion}</p>
      <p className="text-lg font-semibold text-green-700 mb-4">${precio}</p>
      <div className="border-t pt-4 mt-4">
        <h3 className="text-lg font-bold mb-2">Datos de contacto del vendedor</h3>
        <p><span className="font-semibold">Nombre:</span> {usuario?.nombre}</p>
        <p><span className="font-semibold">Email:</span> {usuario?.email}</p>
        <p><span className="font-semibold">Teléfono:</span> {usuario?.telefono}</p>
      </div>
      <ContactarVendedor productoId={product.id} vendedorId={product.usuario_id || (usuario && usuario.id)} />
    </div>
  );
};

export default ProductDetail;
