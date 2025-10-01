import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserPanel = () => {
  const [productos, setProductos] = useState([]);
  const [mensajesRecibidos, setMensajesRecibidos] = useState([]);
  const [mensajesEnviados, setMensajesEnviados] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Obtener productos propios
        const prodRes = await axios.get('/api/productos/mis-productos', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProductos(prodRes.data);
        // Obtener mensajes recibidos
        const recibidosRes = await axios.get('/api/mensajes/recibidos', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMensajesRecibidos(recibidosRes.data);
        // Obtener mensajes enviados
        const enviadosRes = await axios.get('/api/mensajes/enviados', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMensajesEnviados(enviadosRes.data);
      } catch (err) {
        alert('Error cargando datos del panel de usuario');
      }
      setLoading(false);
    };
    fetchData();
  }, [token]);

  if (loading) return <div className="text-center py-8">Cargando...</div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-4">Mis productos</h2>
      <ul className="mb-8">
        {productos.map(p => (
          <li key={p.id} className="border-b py-2">{p.titulo} - ${p.precio}</li>
        ))}
      </ul>
      <h2 className="text-2xl font-bold mb-4">Mensajes recibidos</h2>
      <ul className="mb-8">
        {mensajesRecibidos.map(m => (
          <li key={m.id} className="border-b py-2">
            <b>De:</b> {m.remitente_id} | <b>Producto:</b> {m.producto_id}<br/>
            {m.mensaje}
            {m.leido ? <span className="ml-2 text-green-600">(Leído)</span> : <span className="ml-2 text-red-600">(No leído)</span>}
          </li>
        ))}
      </ul>
      <h2 className="text-2xl font-bold mb-4">Mensajes enviados</h2>
      <ul>
        {mensajesEnviados.map(m => (
          <li key={m.id} className="border-b py-2">
            <b>Para:</b> {m.destinatario_id} | <b>Producto:</b> {m.producto_id}<br/>
            {m.mensaje}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserPanel;
