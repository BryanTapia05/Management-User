using Microsoft.EntityFrameworkCore;
// Asegúrate de que estos usings coincidan con el nombre de tu proyecto real
using LAB01.Data; 
using LAB01.Repository;
using LAB01.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Activar los Controladores 
builder.Services.AddControllers();

// 2. Configurar la interfaz visual de Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 3. Configurar la conexión a tu base de datos Oracle
var connectionString = builder.Configuration.GetConnectionString("Oracle");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseOracle(connectionString));

// 4. Inyectar tus dependencias (El puente entre tus interfaces y tus clases)
builder.Services.AddScoped<IUsuarioRepository, UsuarioRepository>();
builder.Services.AddScoped<IUsuarioService, UsuarioService>();
builder.Services.AddCors(options => {
    options.AddPolicy("PermitirReact", builder => {
        builder.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

// 5. Configurar el pipeline HTTP
if (app.Environment.IsDevelopment())
{
    // Esto levanta la página web verde de Swagger
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("PermitirReact");

// 6. Enrutar las peticiones hacia tus controladores
app.MapControllers();

app.Run();