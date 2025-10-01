// API para subcategorías
export async function getSubcategoriasByCategoria(categoria_id) {
  if (!categoria_id) return [];
  const res = await fetch(`http://localhost:4000/api/subcategorias/categoria/${categoria_id}`);
  if (!res.ok) return [];
  return await res.json();
}
