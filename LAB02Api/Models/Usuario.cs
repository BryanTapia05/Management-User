using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LAB01.Models
{
    [Table("SG_USUARIO", Schema = "LABGDMS")]
    public class Usuario
    {
        [Column("EMPR_EMPRESAID")]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int Empr_EmpresaId { get; set; }

        [Column("US_IDUSUARIO")]
        [StringLength(200)]
        public string Us_IdUsuario { get; set; } = string.Empty;

        [Column("US_PASSWORD")]
        [StringLength(20)]
        public string Us_Password { get; set; } = string.Empty;

        [Column("US_NOMBRE")]
        [StringLength(35)]
        public string Us_Nombre { get; set; } = string.Empty;

        [Column("US_MAQUINA")]
        [StringLength(35)]
        public string? Us_Maquina { get; set; }

        [Column("US_CCTO_CLAVE")]
        [StringLength(5)]
        public string? Us_Ccto_Clave { get; set; }

        [Column("US_SESION")]
        public int Us_Sesion { get; set; }

        [Column("US_USUARIO")]
        [StringLength(10)]
        public string Us_Usuario_Audit { get; set; } = string.Empty;

        [Column("US_FECHAALTA")]
        public DateTime Us_FechaAlta { get; set; }

        [Column("US_AFECTACONT")]
        public int? Us_AfectaCont { get; set; }

        [Column("US_VENDEDORCRM")]
        public int? Us_VendedorCrm { get; set; }

        [Column("US_CTACJA")]
        public int? Us_CtaCja { get; set; }

        [Column("US_SCTACJA")]
        public int? Us_SCtaCja { get; set; }

        [Column("US_SSCTACJA")]
        public int? Us_SSCtaCja { get; set; }

        [Column("US_SSSCTACJA")]
        public int? Us_SSSCtaCja { get; set; }

        [Column("US_DIASRETRASO")]
        public int? Us_DiasRetraso { get; set; }

        [Column("US_PREFIJOREC")]
        [StringLength(10)]
        public string? Us_PrefijoRec { get; set; }

        [Column("US_PUESTO")]
        [StringLength(60)]
        public string? Us_Puesto { get; set; }

        [Column("US_EMAIL")]
        [StringLength(60)]
        public string? Us_Email { get; set; }

        [Column("US_TELEFONO")]
        [StringLength(30)]
        public string? Us_Telefono { get; set; }

        [Column("US_NEXTEL")]
        [StringLength(20)]
        public string? Us_Nextel { get; set; }

        [Column("US_TELNEXTEL")]
        [StringLength(20)]
        public string? Us_TelNextel { get; set; }

        [Column("US_ASESORCRM")]
        public long? Us_AsesorCrm { get; set; }

        [Column("US_GERENTEVTAS")]
        public int? Us_GerenteVtas { get; set; }

        [Column("US_SMTPPWD")]
        [StringLength(200)]
        public string? Us_SmtpPwd { get; set; }

        [Column("US_SMTPREMITENTE")]
        [StringLength(200)]
        public string? Us_SmtpRemitente { get; set; }

        [Column("US_SMTPPORT")]
        public int? Us_SmtpPort { get; set; }

        [Column("US_SMTPUSER")]
        [StringLength(200)]
        public string? Us_SmtpUser { get; set; }

        [Column("US_SMTPHOST")]
        [StringLength(200)]
        public string? Us_SmtpHost { get; set; }

        [Column("US_ADMINAFTER")]
        public int? Us_AdminAfter { get; set; }

        [Column("US_ADMINGENQU")]
        public int? Us_AdminGenQu { get; set; }

        [Column("US_ADMINPARTS")]
        public int? Us_AdminParts { get; set; }

        [Column("US_USUARIOMODIFICACION")]
        [StringLength(10)]
        public string? Us_UsuarioModificacion { get; set; }

        [Column("US_FECHAMODIFICACION")]
        public DateTime? Us_FechaModificacion { get; set; }

        [Column("US_RUTAXML")]
        [StringLength(100)]
        public string? Us_RutaXml { get; set; }

        [Column("US_ASESORSERV")]
        public int? Us_AsesorServ { get; set; }

        [Column("US_CVEDEPTODBC")]
        public int? Us_CveDeptoDbc { get; set; }

        [Column("US_NOTIFICACIONESBDC")]
        public int? Us_NotificacionesBdc { get; set; }

        [Column("US_DPTOBDC")]
        [StringLength(50)]
        public string? Us_DptoBdc { get; set; }

        [Column("US_PERMITEMONTOARRIBA")]
        public int? Us_PermiteMontoArriba { get; set; }

        [Column("US_PERMITEPEDIDOSCONTADO")]
        public int? Us_PermitePedidosContado { get; set; }

        [Column("US_MODIFICAFECHARECIBOS")]
        public int? Us_ModificaFechaRecibos { get; set; }

        [Column("US_MODIFICAFECHAPOLIZA")]
        public int? Us_ModificaFechaPoliza { get; set; }

        [Column("US_BLOQUEADOXINTENTOS")]
        public int? Us_BloqueadoXIntentos { get; set; }

        [Column("US_PASSWORDVENCIDO")]
        public int? Us_PasswordVencido { get; set; }

        [Column("US_STATUS")]
        [StringLength(20)]
        public string? Us_Status { get; set; }

        [Column("US_ULTIMOINGRESO")]
        public DateTime? Us_UltimoIngreso { get; set; }

        [Column("US_INTENTOS")]
        public int? Us_Intentos { get; set; }

        [Column("US_FECHACAMBIOPASS")]
        public DateTime? Us_FechaCambioPass { get; set; }

        [Column("US_FECHAELIMINACION")]
        public DateTime? Us_FechaEliminacion { get; set; }

        [Column("US_FECHABLOQUEOINTE")]
        public DateTime? Us_FechaBloqueoInte { get; set; }

        [Column("US_JEFETALLER")]
        public int? Us_JefeTaller { get; set; }

        [Column("US_GERENTESERVICIO")]
        public int? Us_GerenteServicio { get; set; }

        [Column("US_GERENTEGARANTIA")]
        public int? Us_GerenteGarantia { get; set; }

        [Column("US_URLIMAGEN")]
        [StringLength(200)]
        public string? Us_UrlImagen { get; set; }
    }
}