using LAB01.DTOs;
using LAB01.Models;
using LAB01.Repository;

namespace LAB01.Services
{
    public class UsuarioService : IUsuarioService
    {
        private readonly IUsuarioRepository _repository;

        public UsuarioService(IUsuarioRepository repository)
        {
            _repository = repository;
        }

        // AQUI ESTÁ EL CAMBIO: Agregamos los parámetros opcionales
        public async Task<IEnumerable<UsuarioDto>> GetUsuariosAsync(int pageNumber, int pageSize, string? usId, string? nombre, int? empresaId, string? email)
        {
            // Pasamos los filtros al repositorio
            var usuarios = await _repository.GetUsuariosAsync(pageNumber, pageSize, usId, nombre, empresaId, email);

            // Mapeamos a DTO igual que antes
            return usuarios.Select(u => new UsuarioDto
            {
                Empr_EmpresaId = u.Empr_EmpresaId,
                Us_IdUsuario = u.Us_IdUsuario,
                Us_Nombre = u.Us_Nombre,
                Us_Email = u.Us_Email,
                Us_Status = u.Us_Status,
                Us_UltimoIngreso = u.Us_UltimoIngreso
            });
        }

        public async Task<UsuarioDto?> GetUsuarioByIdAsync(int empresaId, string usIdusuario)
        {
            var u = await _repository.GetUsuarioByIdAsync(empresaId, usIdusuario);
            if (u == null) return null;

            return new UsuarioDto
            {
                Empr_EmpresaId = u.Empr_EmpresaId,
                Us_IdUsuario = u.Us_IdUsuario,
                Us_Nombre = u.Us_Nombre,
                Us_Email = u.Us_Email,
                Us_Status = u.Us_Status,
                Us_UltimoIngreso = u.Us_UltimoIngreso
            };
        }

        public async Task<UsuarioDto> CreateUsuarioAsync(UsuarioCreateDto dto)
        {
            var nuevoUsuario = new Usuario
            {
                Empr_EmpresaId = dto.Empr_EmpresaId,
                Us_IdUsuario = dto.Us_IdUsuario,
                Us_Nombre = dto.Us_Nombre,
                Us_Password = dto.Us_Password,
                Us_Email = dto.Us_Email,
                Us_Status = "AC",
                Us_FechaAlta = DateTime.Now,
                Us_Usuario_Audit = "API_USER",
                Us_Sesion = 0
            };

            await _repository.InsertUsuarioAsync(nuevoUsuario); // Asegúrate de que tu interfaz IUsuarioRepository use CreateUsuarioAsync o InsertUsuarioAsync según lo tengas definido. Lo cambié a CreateUsuarioAsync para que coincida con el ejemplo anterior.
            await _repository.SaveChangesAsync();

            return (await GetUsuarioByIdAsync(nuevoUsuario.Empr_EmpresaId, nuevoUsuario.Us_IdUsuario))!;
        }

        public async Task<bool> UpdateUsuarioAsync(int empresaId, string usIdusuario, UsuarioUpdateDto dto)
        {
            var usuario = await _repository.GetUsuarioByIdAsync(empresaId, usIdusuario);
            if (usuario == null) return false;

            usuario.Us_Nombre = dto.Us_Nombre;
            usuario.Us_Email = dto.Us_Email;
            usuario.Us_UltimoIngreso = dto.Us_UltimoIngreso;

            usuario.Us_FechaModificacion = DateTime.Now;
            usuario.Us_UsuarioModificacion = "API_USER";

            await _repository.UpdateUsuarioAsync(usuario);
            await _repository.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteUsuarioLogicoAsync(int empresaId, string usIdusuario)
        {
            var usuario = await _repository.GetUsuarioByIdAsync(empresaId, usIdusuario);
            if (usuario == null) return false;

            // Lógica de interruptor: Si está Activo lo Inactiva, si está Inactivo lo Activa
            usuario.Us_Status = usuario.Us_Status == "AC" ? "INAC" : "AC";

            usuario.Us_FechaModificacion = DateTime.Now;
            usuario.Us_UsuarioModificacion = "API_USER";

            await _repository.UpdateUsuarioAsync(usuario);
            await _repository.SaveChangesAsync();
            return true;
        }
    }
}