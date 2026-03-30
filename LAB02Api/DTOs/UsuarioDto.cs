using System;

namespace LAB01.DTOs
{
    public class UsuarioDto
    {
        public int Empr_EmpresaId { get; set; }
        public string Us_IdUsuario { get; set; } = string.Empty;
        public string Us_Nombre { get; set; } = string.Empty;
        public string? Us_Email { get; set; }
        public string? Us_Status { get; set; }
        public DateTime? Us_UltimoIngreso { get; set; }
    }

    public class UsuarioCreateDto
    {
        public int Empr_EmpresaId { get; set; }
        public string Us_IdUsuario { get; set; } = string.Empty;
        public string Us_Nombre { get; set; } = string.Empty;
        public string Us_Password { get; set; } = string.Empty; 
        public string? Us_Email { get; set; }
    }

    public class UsuarioUpdateDto
    {
        public string Us_Nombre { get; set; } = string.Empty;
        public string? Us_Email { get; set; }
        public DateTime? Us_UltimoIngreso { get; set; }
    }
}