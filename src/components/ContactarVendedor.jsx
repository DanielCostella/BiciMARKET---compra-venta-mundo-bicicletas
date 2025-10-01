import React, { useState } from 'react';
import axios from 'axios';

const ContactarVendedor = ({ productoId, vendedorId }) => {
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const token = localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setExito(false);
    try {
      await axios.post('/api/mensajes', {
        destinatario_id: vendedorId,
        producto_id: productoId,
        mensaje
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExito(true);
      setMensaje('');
    } catch (err) {
      alert('Error al enviar el mensaje');
    }
    setEnviando(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded shadow mt-6">
      <h3 className="font-bold mb-2">Contactar al vendedor</h3>
      <textarea
        className="w-full border rounded p-2 mb-2"
        rows={3}
        value={mensaje}
        onChange={e => setMensaje(e.target.value)}
        placeholder="Escribe tu consulta..."
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={enviando || !mensaje.trim()}
      >
        {enviando ? 'Enviando...' : 'Enviar mensaje'}
      </button>
      {exito && <div className="text-green-600 mt-2">¡Mensaje enviado!</div>}
    </form>
  );
};

export default ContactarVendedor;
