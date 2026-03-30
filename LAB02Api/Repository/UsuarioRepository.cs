using Microsoft.EntityFrameworkCore;
using LAB01.Data;
using LAB01.Models;

namespace LAB01.Repository
{
    public class UsuarioRepository : IUsuarioRepository
    {
        private readonly AppDbContext _context;

        public UsuarioRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Usuario>> GetUsuariosAsync(int pageNumber, int pageSize, string? usId, string? nombre, int? empresaId, string? email)
        {
            var query = _context.Usuarios.AsQueryable();

            if (empresaId.HasValue)
            {
                query = query.Where(u => u.Empr_EmpresaId == empresaId.Value);
            }

            if (!string.IsNullOrWhiteSpace(usId))
            {
                query = query.Where(u => u.Us_IdUsuario.Contains(usId));
            }

            if (!string.IsNullOrWhiteSpace(nombre))
            {
                query = query.Where(u => u.Us_Nombre.ToLower().Contains(nombre.ToLower()));
            }

            if (!string.IsNullOrWhiteSpace(email))
            {
                query = query.Where(u => u.Us_Email != null && u.Us_Email.ToLower().Contains(email.ToLower()));
            }

            return await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
        }

        public async Task<Usuario?> GetUsuarioByIdAsync(int empresaId, string usId)
        {
            return await _context.Usuarios
                .FirstOrDefaultAsync(u => u.Empr_EmpresaId == empresaId && u.Us_IdUsuario == usId);
        }

        public async Task InsertUsuarioAsync(Usuario usuario)
        {
            await _context.Usuarios.AddAsync(usuario);
        }

        public async Task UpdateUsuarioAsync(Usuario usuario)
        {
            _context.Usuarios.Update(usuario);
            await Task.CompletedTask; // Update no es asíncrono en EF Core, por eso usamos esto
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}