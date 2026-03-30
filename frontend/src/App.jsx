import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // <-- IMPORTAMOS EL TOASTER
import ListaUsuarios from './pages/ListaUsuarios';
import UsuarioForm from './pages/UsuarioForm'; 

function App() {
  return (
    <BrowserRouter>
      <div className="antialiased font-sans text-slate-900 bg-slate-50 min-h-screen">
        
        <Toaster 
          position="top-right" 
          toastOptions={{
            duration: 4000,
            style: {
              background: '#fff',
              color: '#334155',
              fontWeight: '500',
              borderRadius: '0.75rem',
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            },
          }} 
        />

        <Routes>
          <Route path="/" element={<ListaUsuarios />} />
          <Route path="/crear" element={<UsuarioForm />} />
          <Route path="/editar/:empresaId/:usId" element={<UsuarioForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;