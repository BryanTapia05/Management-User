using LAB01.Models;

namespace LAB01.Repository
{
    public interface IUsuarioRepository
    {
        Task<IEnumerable<Usuario>> GetUsuariosAsync(int pageNumber, int pageSize, string? usId, string? nombre, int? empresaId, string? email);
        Task<Usuario?> GetUsuarioByIdAsync(int empresaId, string usId);
        Task InsertUsuarioAsync(Usuario usuario);
        Task UpdateUsuarioAsync(Usuario usuario);
        Task SaveChangesAsync();
    }
}