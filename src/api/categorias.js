// API para categorías
export async function getCategorias() {
  const res = await fetch('http://localhost:4000/api/categorias');
  if (!res.ok) return [];
  return await res.json();
}
