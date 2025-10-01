import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await axios.post('http://localhost:4000/api/usuarios', {
        nombre,
        email,
        password,
        telefono: telefono || undefined
      });
      setSuccess('Usuario registrado correctamente. Ahora puedes iniciar sesión.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrar usuario');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Crear Cuenta</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold">Nombre</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2 mb-4"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
        />
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          className="w-full border rounded px-3 py-2 mb-4"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <label className="block mb-2 font-semibold">Contraseña</label>
        <input
          type="password"
          className="w-full border rounded px-3 py-2 mb-4"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <label className="block mb-2 font-semibold">Teléfono (opcional)</label>
        <input
          type="tel"
          className="w-full border rounded px-3 py-2 mb-4"
          value={telefono}
          onChange={e => setTelefono(e.target.value)}
        />
        {error && <div className="text-red-600 mb-4">{error}</div>}
        {success && <div className="text-green-600 mb-4">{success}</div>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-bold disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
      <div className="mt-4 text-center">
        <span>¿Ya tienes cuenta? </span>
        <button className="text-blue-600 underline" onClick={() => navigate('/login')}>Inicia sesión</button>
      </div>
    </div>
  );
};

export default Register;
