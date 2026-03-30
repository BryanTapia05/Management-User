import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsuarioService } from '../services/api';
import { Search, Plus, Edit2, Power, ChevronLeft, ChevronRight, Users, UserX } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Paginación y Búsqueda
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [searchField, setSearchField] = useState('nombre');
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    cargarUsuarios();
  }, [page]); // Se recarga si cambia la página

  const cargarUsuarios = async () => {
    setLoading(true);
    try {
      const response = await UsuarioService.getUsuarios(page, pageSize, searchField, searchTerm);
      setUsuarios(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor.');
      setLoading(false);
    }
  };

  // Función para el botón de buscar
  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1); // Regresamos a la página 1 al buscar
    cargarUsuarios();
  };

  const handleEliminar = async (empresaId, usId) => {
    if (window.confirm('¿Cambiar el estado de este usuario?')) {
      // Globito de carga
      const toastId = toast.loading('Actualizando estado...');
      try {
        await UsuarioService.deleteUsuario(empresaId, usId);
        // Globito de éxito
        toast.success('Estado del usuario actualizado', { id: toastId });
        cargarUsuarios(); 
      } catch (err) {
        // Globito de error
        toast.error('Hubo un error al intentar cambiar el estado.', { id: toastId });
      }
    }
  };

  if (error) return <div className="flex justify-center items-center h-screen bg-slate-50"><p className="text-red-500 bg-red-50 p-4 rounded-xl shadow-sm border border-red-200 font-medium">{error}</p></div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header Decorativo */}
      <div className="bg-linear-to-r from-indigo-600 to-blue-500 pb-32 pt-12 px-8 shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-white mb-2">
            <Users size={32} />
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
          </div>
          <p className="text-indigo-100 text-lg">Administra los accesos y roles del sistema corporativo.</p>
        </div>
      </div>

      {/* Contenedor Principal Flotante */}
      <div className="max-w-7xl mx-auto px-8 -mt-24 mb-12">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          
          {/* Barra de Herramientas (Búsqueda y Botón Nuevo) */}
          <div className="p-6 border-b border-slate-100 bg-white flex flex-col md:flex-row justify-between items-center gap-4">
            
            <form onSubmit={handleSearch} className="flex w-full md:w-auto gap-2">
              <select 
                value={searchField} 
                onChange={(e) => setSearchField(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5 outline-none transition-all"
              >
                <option value="nombre">Nombre</option>
                <option value="usId">ID Usuario</option>
                <option value="email">Email</option>
                <option value="empresaId">ID Empresa</option>
              </select>
              
              <div className="relative w-full md:w-64">
                <input 
                  type="text" 
                  placeholder="Buscar..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 outline-none transition-all"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
              
              <button type="submit" className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm px-4 py-2 transition-colors">
                Filtrar
              </button>
            </form>

            <button 
              onClick={() => navigate('/crear')}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md shadow-indigo-200"
            >
              <Plus size={18} />
              Nuevo Usuario
            </button>
          </div>

          {/* Tabla */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 font-semibold">Empresa</th>
                  <th className="px-6 py-4 font-semibold">Usuario</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Estado</th>
                  <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {loading && page === 1 ? (
                  <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-400"><div className="animate-pulse flex flex-col items-center"><Users size={32} className="mb-2 opacity-50"/>Cargando datos...</div></td></tr>
                ) : usuarios.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-400"><div className="flex flex-col items-center"><UserX size={32} className="mb-2 opacity-50"/>No se encontraron usuarios.</div></td></tr>
                ) : (
                  usuarios.map((usuario) => (
                    <tr key={`${usuario.empr_EmpresaId}-${usuario.us_IdUsuario}`} className="bg-white border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-md text-xs">{usuario.empr_EmpresaId}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{usuario.us_Nombre}</div>
                        <div className="text-xs text-slate-400">{usuario.us_IdUsuario}</div>
                      </td>
                      <td className="px-6 py-4">{usuario.us_Email || <span className="text-slate-300 italic">Sin correo</span>}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${usuario.us_Status === 'AC' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${usuario.us_Status === 'AC' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                          {usuario.us_Status === 'AC' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => navigate(`/editar/${usuario.empr_EmpresaId}/${usuario.us_IdUsuario}`)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Editar">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleEliminar(usuario.empr_EmpresaId, usuario.us_IdUsuario)} className={`p-2 rounded-lg transition-colors ${usuario.us_Status === 'AC' ? 'text-rose-600 hover:bg-rose-50' : 'text-emerald-600 hover:bg-emerald-50'}`} title={usuario.us_Status === 'AC' ? 'Desactivar' : 'Activar'}>
                            <Power size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {/* Footer / Paginación */}
          <div className="bg-white px-6 py-4 border-t border-slate-100 flex items-center justify-between rounded-b-2xl">
            <span className="text-sm text-slate-500">Mostrando página <span className="font-medium text-slate-900">{page}</span></span>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1 || loading} className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all">
                <ChevronLeft size={16} /> Anterior
              </button>
              <button onClick={() => setPage(p => p + 1)} disabled={usuarios.length < pageSize || loading} className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all">
                Siguiente <ChevronRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}