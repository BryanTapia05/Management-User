using System.Collections.Generic;
using System.Threading.Tasks;
using LAB01.DTOs;

namespace LAB01.Services
{
    public interface IUsuarioService
    {
        // Actualizado para devolver IEnumerable<UsuarioDto>
        Task<IEnumerable<UsuarioDto>> GetUsuariosAsync(int pageNumber, int pageSize, string? usId, string? nombre, int? empresaId, string? email);
        
        // Actualizado para devolver UsuarioDto?
        Task<UsuarioDto?> GetUsuarioByIdAsync(int empresaId, string usIdusuario);
        
        Task<UsuarioDto> CreateUsuarioAsync(UsuarioCreateDto dto);
        Task<bool> UpdateUsuarioAsync(int empresaId, string usIdusuario, UsuarioUpdateDto dto);
        Task<bool> DeleteUsuarioLogicoAsync(int empresaId, string usIdusuario);
    }
}