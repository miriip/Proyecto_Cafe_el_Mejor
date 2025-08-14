using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using System;

namespace ProyectoDeIngEnSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClienteController : ControllerBase
    {
        private readonly DbpruebaContext _context;

        public ClienteController(DbpruebaContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<List<ClienteRequest>>> GetClientes()
        {
            var clientes = await _context.Clientes.ToListAsync();

            var clienteResponses = clientes.Select(c => new ClienteRequest
            {
                Nombre = c.Nombre,
                Apellido = c.Apellido,
                Telefono = c.Telefono,
                Correo = c.Correo,
                dni = c.dni,
                localidad = c.localidad,
                direccion = c.direccion
            }).ToList();

            // Retorna la lista directamente; el framework la serializa como array JSON
            return clienteResponses;
        } 

        // GET: api/Clientes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Cliente>> GetCliente(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);

            if (cliente == null)
            {
                return NotFound();
            }

            return cliente;
        }

        // PUT: api/Clientes/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{dni}")]
        public async Task<IActionResult> PutCliente(int dni, ClienteRequest clienteRequest)
        {
            // Buscar cliente por DNI
            var cliente = await _context.Clientes.FirstOrDefaultAsync(c => c.dni == dni);
            if (cliente == null)
            {
                return NotFound();
            }

            // Actualizar campos manualmente desde el ClienteRequest
            cliente.Nombre = clienteRequest.Nombre;
            cliente.Apellido = clienteRequest.Apellido;
            cliente.Telefono = clienteRequest.Telefono;
            cliente.Correo = clienteRequest.Correo;
            cliente.localidad = clienteRequest.localidad;
            cliente.direccion = clienteRequest.direccion;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                return StatusCode(500, "Error de concurrencia al actualizar el cliente.");
            }

            return NoContent();
        }


        // POST: api/Clientes
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Cliente>> PostCliente(ClienteRequest clienteRequest)
        {
            // Validar existencia por DNI o correo
            var clienteExistente = await _context.Clientes
                .FirstOrDefaultAsync(c => c.dni == clienteRequest.dni || c.Correo == clienteRequest.Correo);

            if (clienteExistente != null)
            {
                return Conflict("Ya existe un cliente con el mismo DNI o correo electrónico.");
            }

            var cliente = new Cliente
            {
                Nombre = clienteRequest.Nombre,
                Apellido = clienteRequest.Apellido,
                Telefono = clienteRequest.Telefono,
                Correo = clienteRequest.Correo,
                dni = clienteRequest.dni,
                localidad = clienteRequest.localidad,
                direccion = clienteRequest.direccion
            };

            _context.Clientes.Add(cliente);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetCliente", new { id = cliente.ClienteId }, cliente);
        }

        [HttpDelete("{dni}")]
        public async Task<IActionResult> DeleteCliente(int dni)
        {
            var cliente = await _context.Clientes.FirstOrDefaultAsync(c => c.dni == dni);
            if (cliente == null)
            {
                return NotFound();
            }

            _context.Clientes.Remove(cliente);
            await _context.SaveChangesAsync();

            return NoContent();
        }


        private bool ClienteExists(int id)
        {
            return _context.Clientes.Any(e => e.ClienteId == id);
        }
    }


}
