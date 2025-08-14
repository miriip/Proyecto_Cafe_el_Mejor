using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ProyectoDeIngEnSoftware.Models.Custom;
using ProyectoDeIngEnSoftware.Services;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FacturaController : ControllerBase
    {
        private readonly IfacturaServicio _FacturaServicio;

        public FacturaController(IfacturaServicio FacturaServicio)
        {
            _FacturaServicio = FacturaServicio;
        }

        [HttpPost]
        [Route("Registrar")]
        public async Task<IActionResult> Registrar([FromBody] FacturaRequest factura)
        {
            var response = await _FacturaServicio.Registrar(factura);

            if (!response.resultado)
                return BadRequest(response.mensaje);

            return Ok(response);
        }

        [HttpDelete("Eliminar/{Id_numeroFactura}")]

        public async Task<IActionResult> Eliminar(int Id_numeroFactura)
        {
            var result = await _FacturaServicio.Eliminar(Id_numeroFactura);
            if (!result.resultado)
            {
                // Si el mensaje indica que no se encontró la factura, devolvemos 404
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
            var facturas = await _FacturaServicio.Listar();
            return Ok(facturas);
        }

        [HttpGet("ConsultarPorNombre")]
        public async Task<IActionResult> Consultar([FromQuery] string nombre, [FromQuery] string apellido)
        {
            var factura = await _FacturaServicio.Consultar(nombre, apellido);

            if (factura == null || !factura.resultado)
                return NotFound($"No se encontró la factura con nombre {nombre} y apellido {apellido}");

            return Ok(factura);
        }
    }
}
