using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System; // Agregamos System para la clase Exception
using LAB01.DTOs;
using LAB01.Services;

namespace LAB01.Controller
{
    [ApiController]
    [Route("api/[controller]")] 
    public class UsuariosController : ControllerBase
    {
        private readonly IUsuarioService _usuarioService;

        public UsuariosController(IUsuarioService usuarioService)
        {
            _usuarioService = usuarioService;
        }

        [HttpGet]
        public async Task<IActionResult> GetUsuarios(
            [FromQuery] int pageNumber = 1, 
            [FromQuery] int pageSize = 10, 
            [FromQuery] string? usId = null, 
            [FromQuery] string? nombre = null, 
            [FromQuery] int? empresaId = null, 
            [FromQuery] string? email = null)
        {
            // Envolvemos en try-catch por seguridad al consultar la BD
            try
            {
                var usuarios = await _usuarioService.GetUsuariosAsync(pageNumber, pageSize, usId, nombre, empresaId, email);
                return Ok(usuarios);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener los usuarios.", details = ex.Message });
            }
        }

        [HttpGet("{empresaId}/{usIdusuario}")]
        public async Task<IActionResult> GetUsuario(int empresaId, string usIdusuario)
        {
            var usuario = await _usuarioService.GetUsuarioByIdAsync(empresaId, usIdusuario);
            if (usuario == null) return NotFound(new { message = "Usuario no encontrado." });
            return Ok(usuario);
        }

        [HttpPost]
        public async Task<IActionResult> CreateUsuario([FromBody] UsuarioCreateDto dto)
        {
            var usuarioCreado = await _usuarioService.CreateUsuarioAsync(dto);
            return CreatedAtAction(nameof(GetUsuario), new { empresaId = usuarioCreado.Empr_EmpresaId, usIdusuario = usuarioCreado.Us_IdUsuario }, usuarioCreado);
        }

        [HttpPut("{empresaId}/{usIdusuario}")]
        public async Task<IActionResult> UpdateUsuario(int empresaId, string usIdusuario, [FromBody] UsuarioUpdateDto dto)
        {
            var actualizado = await _usuarioService.UpdateUsuarioAsync(empresaId, usIdusuario, dto);
            if (!actualizado) return NotFound(new { message = "Usuario no encontrado." });
            return NoContent();
        }

        [HttpDelete("{empresaId}/{usIdusuario}")]
        public async Task<IActionResult> DeleteUsuario(int empresaId, string usIdusuario)
        {
            var eliminado = await _usuarioService.DeleteUsuarioLogicoAsync(empresaId, usIdusuario);
            if (!eliminado) return NotFound(new { message = "Usuario no encontrado." });
            return Ok(new { message = "Estado modificado correctamente." }); // Cambié NoContent por Ok para dar retroalimentación al Frontend
        }
    }
}