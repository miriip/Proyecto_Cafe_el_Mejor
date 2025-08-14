using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ProyectoDeIngEnSoftware.Models.Custom;
using ProyectoDeIngEnSoftware.Services;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdenDeCompraController : ControllerBase
    {
        private readonly IordenServicio _OrdenDeCompraServicio;

        public OrdenDeCompraController(IordenServicio OrdenDeCompraServicio)
        {
            _OrdenDeCompraServicio = OrdenDeCompraServicio;
        }




        [HttpPost]
        [Route("Registrar")]
        public async Task<IActionResult> Registrar([FromBody] OrdenDeCompraRequest orden)
        {
            var response = await _OrdenDeCompraServicio.Registrar(orden);

            if (!response.resultado)
                return BadRequest(response.mensaje);

            return Ok(response);
        }



        [HttpDelete("Eliminar/{id_Orden}")]

        public async Task<IActionResult> Eliminar(int id_Orden)
        {
            var result = await _OrdenDeCompraServicio.Eliminar(id_Orden);
            if (!result.resultado)
            {
                // Si el mensaje indica que no se encontró la orden, devolvemos 404
                if (result.mensaje.Contains("no existe", StringComparison.OrdinalIgnoreCase))
                    return NotFound(result.mensaje);

                // Otro tipo de error (por ejemplo, error interno o validación)
                return BadRequest(result.mensaje);
            }

            // Eliminación exitosa, no devolvemos contenido
            return NoContent();
        }


        [HttpGet("Listar")]
        public async Task<IActionResult> Listar()
        {
            var ordenes = await _OrdenDeCompraServicio.Listar();
            return Ok(ordenes);
        }


        [HttpGet("ConsultarPorNombre")]
        public async Task<IActionResult> Consultar([FromQuery] string nombre)
        {
            var orden = await _OrdenDeCompraServicio.Consultar(nombre);

            if (orden == null || !orden.resultado)
                return NotFound($"No se encontró la orden con nombre {nombre}");

            return Ok(orden);
        }


    }
}