import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UsuarioService } from '../services/api';
import { 
  ArrowLeft, Save, UserPlus, UserCheck, 
  Building, Hash, User, Mail, Lock, 
  AlertCircle, Loader2 
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function UsuarioForm() {
  const navigate = useNavigate();
  const { empresaId, usId } = useParams();
  const isEditing = Boolean(empresaId && usId);

  const [formData, setFormData] = useState({
    empr_EmpresaId: '',
    us_IdUsuario: '',
    us_Nombre: '',
    us_Password: '',
    us_Email: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing) {
      cargarUsuarioAEditar();
    }
  }, [isEditing]);

  const cargarUsuarioAEditar = async () => {
    try {
      const response = await UsuarioService.getUsuarioById(empresaId, usId);
      const user = response.data;
      setFormData({
        empr_EmpresaId: user.empr_EmpresaId,
        us_IdUsuario: user.us_IdUsuario,
        us_Nombre: user.us_Nombre,
        us_Password: '', 
        us_Email: user.us_Email || ''
      });
    } catch (err) {
      setError('Error al cargar los datos del usuario.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Iniciamos la notificación de carga antes de la petición
    const toastId = toast.loading('Guardando información...');

    try {
      if (isEditing) {
        const updateData = {
          us_Nombre: formData.us_Nombre,
          us_Email: formData.us_Email
        };
        await UsuarioService.updateUsuario(empresaId, usId, updateData);
        toast.success('Usuario actualizado correctamente', { id: toastId });
      } else {
        const createData = {
          empr_EmpresaId: parseInt(formData.empr_EmpresaId),
          us_IdUsuario: formData.us_IdUsuario,
          us_Nombre: formData.us_Nombre,
          us_Password: formData.us_Password,
          us_Email: formData.us_Email
        };
        await UsuarioService.createUsuario(createData);
        toast.success('Usuario registrado con éxito', { id: toastId });
      }
      navigate('/');
    } catch (err) {
      const errorReal = err.response?.data?.title || err.response?.data || err.message;
      setError(`Error al guardar: ${typeof errorReal === 'string' ? errorReal : JSON.stringify(errorReal)}`);
      toast.error('Ocurrió un error al guardar', { id: toastId });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Header Decorativo Igual al de la Lista */}
      <div className="bg-linear-to-r from-indigo-600 to-blue-500 pb-32 pt-12 px-8 shadow-inner">
        <div className="max-w-3xl mx-auto">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-indigo-100 hover:text-white transition-colors mb-6 text-sm font-medium"
          >
            <ArrowLeft size={16} /> Volver a la lista
          </button>
          <div className="flex items-center gap-3 text-white mb-2">
            {isEditing ? <UserCheck size={32} /> : <UserPlus size={32} />}
            <h1 className="text-3xl font-bold tracking-tight">
              {isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}
            </h1>
          </div>
          <p className="text-indigo-100 text-lg">
            {isEditing ? 'Actualiza la información de contacto y nombre del usuario.' : 'Completa los campos para registrar un nuevo acceso en el sistema.'}
          </p>
        </div>
      </div>

      {/* Contenedor Flotante del Formulario */}
      <div className="max-w-3xl mx-auto px-4 -mt-16 mb-12 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          
          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-sm font-medium">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Fila de IDs (Bloqueada al editar) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">ID Empresa</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="number"
                    name="empr_EmpresaId"
                    value={formData.empr_EmpresaId}
                    onChange={handleChange}
                    disabled={isEditing}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="Ej. 1"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">ID Usuario</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Hash size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="text"
                    name="us_IdUsuario"
                    value={formData.us_IdUsuario}
                    onChange={handleChange}
                    disabled={isEditing}
                    required
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed uppercase"
                    placeholder="Ej. JPEREZ"
                  />
                </div>
              </div>
            </div>

            {/* Divisor */}
            <hr className="border-slate-100" />

            {/* Nombre Completo */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Nombre Completo</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={18} className="text-slate-400" />
                </div>
                <input
                  type="text"
                  name="us_Nombre"
                  value={formData.us_Nombre}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Juan Pérez García"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Correo Electrónico</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <input
                  type="email"
                  name="us_Email"
                  value={formData.us_Email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="juan@empresa.com"
                />
              </div>
            </div>

            {/* Contraseña (Solo se muestra si es Nuevo Usuario) */}
            {!isEditing && (
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Contraseña de Acceso</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="password"
                    name="us_Password"
                    value={formData.us_Password}
                    onChange={handleChange}
                    required={!isEditing}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            {/* Botón de Submit */}
            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    {isEditing ? 'Guardar Cambios' : 'Registrar Usuario'}
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}