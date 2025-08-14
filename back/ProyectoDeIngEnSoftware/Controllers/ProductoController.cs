using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductoController : ControllerBase
    {
        private readonly DbpruebaContext _context;

        public ProductoController(DbpruebaContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<List<ProductoRequest>>> GetProductos()
        {
            var productos = await _context.Productos.ToListAsync();

            var productoResponses = productos.Select(c => new ProductoRequest
            {
                Id = c.Id,
                Nombre = c.Nombre,
                Precio = c.Precio,
                Descripcion = c.Descripcion,
                StockActual = c.StockActual,
                Imagen = c.imagen,
                Categoria = c.categoria,
            }).ToList();

            // Retorna la lista directamente; el framework la serializa como array JSON
            return productoResponses;
        }

        // GET: api/Producto/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Producto>> GetProducto(int id)
        {
            var producto = await _context.Productos.FindAsync(id);

            if (producto == null)
            {
                return NotFound();
            }

            return producto;
        }

        // PUT: api/Producto/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProducto(int id, ProductoRequest productoRequest)
        {
            if (productoRequest.Id.HasValue && id != productoRequest.Id.Value)
            {
                return BadRequest("El ID en la URL no coincide con el del cuerpo de la solicitud.");
            }

            var producto = await _context.Productos.FindAsync(id);
            if (producto == null)
            {
                return NotFound();
            }

            // Mapear los valores desde ProductoRequest a la entidad Producto
            producto.Nombre = productoRequest.Nombre;
            producto.Precio = productoRequest.Precio;
            producto.Descripcion = productoRequest.Descripcion;
            producto.StockActual = productoRequest.StockActual;
            producto.imagen = productoRequest.Imagen;
            producto.categoria = productoRequest.Categoria;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        private bool ProductoExists(int id)
        {
            return _context.Productos.Any(p => p.Id == id);
        }

        // POST: api/Producto
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Producto>> PostProducto(ProductoRequest request)
        {
            var producto = new Producto
            {
                Nombre = request.Nombre,
                Precio = request.Precio,
                Descripcion = request.Descripcion,
                StockActual = request.StockActual,
                imagen = request.Imagen,
                categoria = request.Categoria,
                Detalles = new List<DetalleFactura>() // vacío al crearse
            };

            _context.Productos.Add(producto);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetProducto", new { id = producto.Id }, producto);
        }

        // DELETE: api/Producto/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProducto(int id)
        {
            var producto = await _context.Productos.FindAsync(id);
            if (producto == null)
            {
                return NotFound();
            }

            _context.Productos.Remove(producto);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        
    }
}
