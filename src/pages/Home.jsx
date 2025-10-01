
// import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen relative flex items-center justify-center">
      {/* Fondo con imagen y degradado */}
      <div className="absolute inset-0 z-0">
        <img src="/fondo-bici.jpg" alt="Fondo Bicicleta" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent"></div>
      </div>
      {/* Contenido principal mejorado */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-16 max-w-2xl mx-auto">
        <Link to="/publicar" className="bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-800 transition-colors duration-200 shadow-md mb-8">
          Publicar Producto
        </Link>
        <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 mb-6 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] px-6 py-2 rounded-lg bg-white/60 backdrop-blur-sm inline-block">
          Compra-Venta Bicicletas y Accesorios
        </h1>
        <p className="text-2xl text-white/90 font-medium leading-relaxed mb-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] px-6 py-2 rounded-lg bg-white/60 backdrop-blur-sm inline-block">
          Bienvenido a la plataforma. Encuentra, publica y gestiona bicicletas y accesorios fácilmente.
        </p>
      </div>
    </div>
  );
}
