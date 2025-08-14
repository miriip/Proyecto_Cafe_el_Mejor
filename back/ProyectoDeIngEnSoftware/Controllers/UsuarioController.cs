using ProyectoDeIngEnSoftware.Models.Custom;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ProyectoDeIngEnSoftware.Services;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuarioController : ControllerBase
    {
        private readonly IRegisterService _registerService;
        private readonly IAutorizacionService _autorizacionService;

        public UsuarioController(IAutorizacionService autorizacionService, IRegisterService registerService)
        {
            _registerService = registerService;
            _autorizacionService = autorizacionService;
        }

        [HttpPost]
        [Route("Autenticar")]


        //Se autentica el usuario, si todo esta bien entonces devuelve el token
        public async Task<IActionResult> Autenticar([FromBody] AutorizacionRequest autorizacion)
        {
            var resultado_autorizacion = await _autorizacionService.DevolverToken(autorizacion);
            if (resultado_autorizacion == null) //Si no se pudo autenticar
                return Unauthorized(); //usuario no autorizado

            return Ok(resultado_autorizacion); //sino exito

        }


        [HttpPost]
        [Route("Register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest registerRequest)
        {
            // Llamar al servicio de registro
            var resultadoRegistro = await _registerService.RegistrarUsuario(registerRequest);

            // Si el registro falla (resultadoResultado.Resultado es false), se devuelve un BadRequest
            if (!resultadoRegistro.Resultado)
            {
                return BadRequest(new { mensaje = resultadoRegistro.Msg });
            }

            // Si el registro es exitoso, devolver la respuesta adecuada
            return Ok(new { mensaje = "Usuario registrado exitosamente" });
        }



        [HttpDelete("Eliminar/{dni}")]
        public async Task<IActionResult> Eliminar(int dni)
        {
            var result = await _registerService.EliminarUsuario(dni);
            if (!result.Resultado)
            {
                // Si el mensaje indica que no se encontró la factura, devolvemos 404
                if (result.Msg.Contains("no existe", StringComparison.OrdinalIgnoreCase))
                    return NotFound(result.Msg);

                // Otro tipo de error (por ejemplo, error interno o validación)
                return BadRequest(result.Msg);
            }

            // Eliminación exitosa, no devolvemos contenido
            return NoContent();
        }


        [HttpPut("{dni}")]
        public async Task<IActionResult> PutUsuarioPorDni(int dni, [FromBody] RegisterRequest userRequest)
        {
            var response = await _registerService.ModificarUsuarioPorDni(dni, userRequest);

            if (!response.Resultado)
            {
                return BadRequest(response.Msg); // o NotFound si prefieres
            }

            return Ok(response.Msg);
        }



        [HttpGet]
        public async Task<IActionResult> GetUsuarios()
        {
            var usuarios = await _registerService.ListarUsuarios();
            return Ok(usuarios);
        }
    }
}
