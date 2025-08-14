using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using ProyectoDeIngEnSoftware.Services;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ProyectoDeIngEnSoftware.Services
{
    public class RegisterService : IRegisterService
    {

        private readonly DbpruebaContext _context;
        private readonly IConfiguration _configuration;

        public RegisterService(DbpruebaContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }


        private string GenerarToken(string idUsuario, string rolUsuario)
        {
            var key = _configuration.GetValue<string>("JwtSettings:key");
            var keyBytes = Encoding.ASCII.GetBytes(key);

            var claims = new ClaimsIdentity();
            claims.AddClaim(new Claim(ClaimTypes.NameIdentifier, idUsuario));
            claims.AddClaim(new Claim(ClaimTypes.Role, rolUsuario)); // 👈 AÑADIR EL CLAIM DE ROL

            var credencialesToken = new SigningCredentials(
                new SymmetricSecurityKey(keyBytes),
                SecurityAlgorithms.HmacSha256Signature
            );

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = claims,
                Expires = DateTime.UtcNow.AddMinutes(60),
                SigningCredentials = credencialesToken,
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var tokenConfig = tokenHandler.CreateToken(tokenDescriptor);

            return tokenHandler.WriteToken(tokenConfig);
        }




        public async Task<RegisterResponse> RegistrarUsuario(RegisterRequest request)
        {
            var usuarioExistente = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.NombreUsuario == request.NombreUsuario || u.dni == request.dni);

            if (usuarioExistente != null)
            {
                return new RegisterResponse
                {
                    Resultado = false,
                    Msg = "El nombre de usuario o el correo electrónico ya están en uso."
                };
            }

            // Crear un nuevo objeto Usuario a partir del RegisterRequest
            var nuevoUsuario = new Usuario
            {
                NombreUsuario = request.NombreUsuario,
                Clave = request.Clave,  // Aquí se debe encriptar la contraseña antes de guardarla
                dni = request.dni,
                Rol = request.Rol
            };

            // Agregar el nuevo usuario a la base de datos
            _context.Usuarios.Add(nuevoUsuario);
            await _context.SaveChangesAsync();

            // Generar el token para el nuevo usuario registrado
            var tokenCreado = GenerarToken(nuevoUsuario.IdUsuario.ToString(), nuevoUsuario.Rol);

            return new RegisterResponse
            {
                Token = tokenCreado,
                Resultado = true,
                Msg = "Usuario registrado exitosamente.",
            };
        }


        public async Task<RegisterResponse> EliminarUsuario(int dni)
        {
            var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.dni == dni);

            if (usuario == null)
            {
                return new RegisterResponse
                {
                    Resultado = false,
                    Msg = "Usuario no encontrado."
                };
            }

            _context.Usuarios.Remove(usuario);
            await _context.SaveChangesAsync();

            return new RegisterResponse
            {
                Resultado = true,
                Msg = "Usuario eliminado correctamente."
            };
        }


        public async Task<RegisterResponse> ModificarUsuarioPorDni(int dni, RegisterRequest userRequest)
        {
            // Buscar usuario por DNI
            var usuario = await _context.Usuarios.FirstOrDefaultAsync(c => c.dni == dni);
            if (usuario == null)
            {
                return new RegisterResponse
                {
                    Resultado = false,
                    Msg = "Usuario no encontrado con ese DNI."
                };
            }

            // Actualizar campos desde el request
            usuario.NombreUsuario = userRequest.NombreUsuario;
            usuario.Rol = userRequest.Rol;
            usuario.Clave = userRequest.Clave;

            try
            {
                await _context.SaveChangesAsync();
                return new RegisterResponse
                {
                    Resultado = true,
                    Msg = "Usuario actualizado correctamente."
                };
            }
            catch (DbUpdateConcurrencyException)
            {
                return new RegisterResponse
                {
                    Resultado = false,
                    Msg = "Error de concurrencia al actualizar el usuario."
                };
            }
        }


        public async Task<List<Usuario>> ListarUsuarios()
        {
            return await _context.Usuarios.ToListAsync();
        }







    }
}
