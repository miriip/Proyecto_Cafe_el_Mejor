using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CobranzaController : ControllerBase
    {
        private readonly DbpruebaContext _context;

        public CobranzaController(DbpruebaContext context)
        {
            _context = context;
        }

        [HttpPost("pagar")]
        public async Task<IActionResult> RealizarCobranza([FromBody] CobranzaRequest cobranzaRequest)
        {
            var factura = await _context.Facturas
                .Include(f => f.Detalles)
                .FirstOrDefaultAsync(f => f.Id_numeroFactura == cobranzaRequest.Id_numeroFactura);

            if (factura == null)
                return NotFound("Factura no encontrada.");

            if (factura.Estado)
                return BadRequest("La factura ya está pagada.");

            // Crear la cobranza con el monto total de la factura
            var cobranza = new Cobranza
            {
                Id_numeroFactura = factura.Id_numeroFactura,
                Monto = (decimal)factura.Precio_total,
            };

            // Cambiar estado factura a pagada
            factura.Estado = true;

            _context.Cobranzas.Add(cobranza);
            await _context.SaveChangesAsync();

            return Ok(new { mensaje = "Pago realizado y factura marcada como pagada." });
        }

    }
}

