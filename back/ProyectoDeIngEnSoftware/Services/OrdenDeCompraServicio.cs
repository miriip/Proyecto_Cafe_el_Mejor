using Azure.Core;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public class OrdenDeCompraServicio:IordenServicio
    {
        private readonly DbpruebaContext _context;
        public OrdenDeCompraServicio(DbpruebaContext context)
        {
            _context = context;
        }


        public async Task<OrdenDeCompraResponse> Registrar(OrdenDeCompraRequest ordenRequest)
        {
            var proveedorDb = await _context.Proveedores.FirstOrDefaultAsync(c => c.Cuit == ordenRequest.ProveedorCuit);

            if (proveedorDb == null)
            {
                return new OrdenDeCompraResponse
                {
                    resultado = false,
                    mensaje = "El proveedor no existe."
                };
            }

            var ordenCompra = new OrdenDeCompra
            {
                IdProveedor = proveedorDb.IdProveedor,
                fecha = ordenRequest.fecha,
                direccion = ordenRequest.direccion,
                ciudad = ordenRequest.ciudad,
                subtotal = ordenRequest.subtotal,
                cantidad = ordenRequest.cantidad,
                Detalles = new List<DetalleOrdenCompra>()
            };

            foreach (var item in ordenRequest.Productos)
            {
                var productoDb = await _context.Productos.FindAsync(item.IdProducto);

                if (productoDb == null)
                {
                    return new OrdenDeCompraResponse
                    {
                        resultado = false,
                        mensaje = $"Producto con ID {item.IdProducto} no existe."
                    };
                }

                // Aumentar stock
                productoDb.StockActual += item.Cantidad;

                var detalle = new DetalleOrdenCompra
                {
                    IdProduct = item.IdProducto,
                    cantidad = item.Cantidad,
                    precio_unitario = productoDb.Precio
                };

                ordenCompra.Detalles.Add(detalle);
            }

            _context.Compras.Add(ordenCompra);
            await _context.SaveChangesAsync();

            return new OrdenDeCompraResponse
            {
                resultado = true,
                mensaje = "Orden de compra registrada correctamente.",
                orden = ordenCompra
            };
        }



        public async Task<OrdenDeCompraResponse> Eliminar(int id_Orden)
        {
            var ord = await _context.Compras.FindAsync(id_Orden);

            if (ord == null)
            {
                return new OrdenDeCompraResponse
                {
                    resultado = false,
                    mensaje = "La orden fue econtrada"
                };
            }

            _context.Compras.Remove(ord);
            var result = await _context.SaveChangesAsync();

            if (result > 0)
            {
                return new OrdenDeCompraResponse
                {
                    resultado = true,
                    mensaje = "Orden de Compra eliminada exitosamente."
                };
            }

            return new OrdenDeCompraResponse
            {
                resultado = false,
                mensaje = "Error al eliminar la Orden de compra."
            };

        }



        public async Task<OrdenDeCompraResponse> Listar()
        {
            var OrdenesConProveedor = await _context.Compras
                .Include(f => f.Proveedor)  // Trae la info completa del cliente
                .ToListAsync();

            return new OrdenDeCompraResponse
            {
                resultado = true,
                OrdenDeCompras = OrdenesConProveedor
            };
        }


        [HttpGet("BuscarPorProveedor")]
        public async Task<OrdenDeCompraResponse> Consultar(string nombre)
        {
            var ordenes = await _context.Compras
                .Include(f => f.Proveedor) // Incluimos los datos del cliente
                .Where(f => f.Proveedor.Nombre.ToLower().Contains(nombre.ToLower()))
                .ToListAsync();

            if (ordenes == null || ordenes.Count == 0)
            {
                return new OrdenDeCompraResponse
                {
                    resultado = false,
                    mensaje = "No se encontraron ordenes de compra para el proveedor indicado."
                };
            }

            return new OrdenDeCompraResponse
            {
                resultado = true,
                mensaje = $"Se encontraron {ordenes.Count} orden(es) para el proveedor.",
                OrdenDeCompras = ordenes
            };
        }

    }
}
