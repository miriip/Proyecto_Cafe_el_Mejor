using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using ProyectoDeIngEnSoftware.Services;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;



namespace ProyectoDeIngEnSoftware.Services
{
    //Este servicio se tiene que usar en Program para que se pueda utilizar en el proyecto
    public class AutorizacionService : IAutorizacionService
    {
        private readonly DbpruebaContext _context;
        private readonly IConfiguration _configuration;

        public AutorizacionService(DbpruebaContext context, IConfiguration configuration)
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
            claims.AddClaim(new Claim("role", rolUsuario)); // en vez de ClaimTypes.Role
                                                            // AÑADIR EL ROL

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


        //Devulve el token
        public async Task<AutorizacionResponse> DevolverToken(AutorizacionRequest autorizacion)
        {
            //validar usuario
            //Devuelve el usuario que sea igual al que recibo en autorizacion
            var usuario_encontrado = _context.Usuarios.FirstOrDefault(x =>
                x.NombreUsuario == autorizacion.NombreUsuario && x.Clave == autorizacion.Clave);

            if (usuario_encontrado == null) //Si el usuario no se encuentra
            {
                return await Task.FromResult<AutorizacionResponse>(null); // respuesta
            }

            //Le paso al generador de tokens el usuario encontrado
            string tokenCreado = GenerarToken(usuario_encontrado.IdUsuario.ToString(), usuario_encontrado.Rol);


            //Devuelve el token y mensaje de OK que esta todo bien  
            return new AutorizacionResponse() { Token = tokenCreado, Resultado = true, Msg = "Ok" };
        }
    }
}