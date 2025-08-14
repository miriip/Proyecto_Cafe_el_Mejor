using Azure.Core;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using System.Threading;


namespace ProyectoDeIngEnSoftware.Services
{
    public class FacturaServicio:IfacturaServicio
    {
        private readonly DbpruebaContext _context;
        public FacturaServicio(DbpruebaContext context)
        {
            _context = context;
        }

        public async Task<FacturaResponse> Registrar(FacturaRequest facturaRequest)
        {
            // Validar que el cliente exista
            var clienteDb = await _context.Clientes.FirstOrDefaultAsync(c => c.dni == facturaRequest.Clientedni); // <- Aquí debe coincidir con tu propiedad

            if (clienteDb == null)
            {
                return new FacturaResponse
                {
                    resultado = false,
                    mensaje = "El cliente no existe."
                };
            }

            var factura = new Factura
            {
                ClienteId = clienteDb.ClienteId,
                Fecha_emision = facturaRequest.Fecha_emision,
                Metodo_pago = facturaRequest.Metodo_pago,
                Precio_total = facturaRequest.Precio_total,
                CantidadProduct = facturaRequest.CantidadProduct,
                Iva = facturaRequest.Iva,
                Estado = false,
                Detalles = new List<DetalleFactura>()
            };

            foreach (var item in facturaRequest.Productos)
            {
                var productoDb = await _context.Productos.FindAsync(item.IdProducto);

                if (productoDb == null || productoDb.StockActual < item.Cantidad)
                {
                    return new FacturaResponse
                    {
                        resultado = false,
                        mensaje = $"Producto con ID {item.IdProducto} no disponible o sin stock."
                    };
                }

                // Descontar stock
                productoDb.StockActual -= item.Cantidad;

                var detalle = new DetalleFactura
                {
                    IdProduct = item.IdProducto,
                    cantidad = item.Cantidad,
                    precio_unitario = productoDb.Precio
                };

                factura.Detalles.Add(detalle);
            }

            _context.Facturas.Add(factura);
            await _context.SaveChangesAsync();

            return new FacturaResponse
            {
                resultado = true,
                mensaje = "Factura registrada correctamente.",
                factura = factura
            };
        }




        public async Task<FacturaResponse> Eliminar(int Id_numeroFactura)
        {
            var fac = await _context.Facturas.FindAsync(Id_numeroFactura);

            if (fac == null)
            {
                return new FacturaResponse
                {
                    resultado = false,
                    mensaje = "La factura fue econtrada"
                };
            }

            _context.Facturas.Remove(fac);
            var result = await _context.SaveChangesAsync();

            if (result > 0)
            {
                return new FacturaResponse
                {
                    resultado = true,
                    mensaje = "Factura eliminada exitosamente."
                };
            }

            return new FacturaResponse
            {
                resultado = false,
                mensaje = "Error al eliminar la factura."
            };

        }
        


        public async Task<FacturaResponse> Listar()
        {
            var facturasConCliente = await _context.Facturas
                .Include(f => f.Cliente)  // Trae la info completa del cliente
                .ToListAsync();

            return new FacturaResponse
            {
                resultado = true,
                Facturas = facturasConCliente
            };
        }


       



        [HttpGet("BuscarPorCliente")]
        public async Task<FacturaResponse> Consultar(string nombre, string apellido)
        {
            var facturas = await _context.Facturas
                .Include(f => f.Cliente) // Incluimos los datos del cliente
                .Where(f => f.Cliente.Nombre.ToLower().Contains(nombre.ToLower()) &&
                            f.Cliente.Apellido.ToLower().Contains(apellido.ToLower()))
                .ToListAsync();

            if (facturas == null || facturas.Count == 0)
            {
                return new FacturaResponse
                {
                    resultado = false,
                    mensaje = "No se encontraron facturas para el cliente indicado."
                };
            }

            return new FacturaResponse
            {
                resultado = true,
                mensaje = $"Se encontraron {facturas.Count} factura(s) para el cliente.",
                Facturas = facturas
            };
        }
    }



}
