using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using ProyectoDeIngEnSoftware.Services;
using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProveedorController : ControllerBase
    {
        private readonly IProveedorService _proveedorService;

        public ProveedorController(IProveedorService proveedorService)
        {
            _proveedorService = proveedorService;
        }


        [HttpPost]
        [Route("Registrar")]
        public async Task<IActionResult> RegistrarProveedor([FromBody] ProveedorRequest request)
        {
            var response = await _proveedorService.Registar(request);

            if (!response.Resultado)
                return BadRequest(response.Msg);

            return Ok(response); 
        }


        [HttpPut("{idProveedor}")]
        public async Task<IActionResult> PutProveedor(int idProveedor, [FromBody] ProveedorRequest proveedorRequest)
        {
            // Sobrescribimos el ID para asegurar que coincida con el parámetro de ruta
            proveedorRequest.IdProveedor = idProveedor;

            var response = await _proveedorService.Modificar(proveedorRequest);

            if (!response.Resultado)
            {
                return NotFound(response);
            }

            return Ok(response);
        }

        [HttpGet("Listar")]
        public async Task<IActionResult> ListarProveedores()
        {
            var proveedores = await _proveedorService.Listar();
            return Ok(proveedores);
        }


        [HttpGet("Consultar/{idProveedor}")]
        public async Task<IActionResult> ConsultarProveedor(int idProveedor)
        {
            var response = await _proveedorService.Consultar(idProveedor);

            if (!response.Resultado || response.Proveedor == null)
                return BadRequest(response.Msg);

            return Ok(response);
        }

        [HttpDelete("Eliminar/{idProveedor}")]
        public async Task<IActionResult> EliminarProveedor(int idProveedor)
        {
            var response = await _proveedorService.Eliminar(idProveedor);

            if (!response.Resultado)
                return BadRequest(response.Msg);

            return Ok(response);
        }



    }
}
