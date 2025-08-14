using Azure.Core;
using Microsoft.EntityFrameworkCore;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;
using System.Threading;



namespace ProyectoDeIngEnSoftware.Services
{
    public class ProveedorService: IProveedorService
    {
        private readonly DbpruebaContext _context;

        public ProveedorService(DbpruebaContext context)
        {
            _context = context;
        }



        public async Task<ProveedorResponse> Listar() 
        {
            var proveedores = await _context.Proveedores.ToListAsync();

            return new ProveedorResponse
            {
                Resultado = true,
                Proveedores = proveedores
            };
        }


        public async Task<ProveedorResponse> Consultar(int idProveedor) 
        {
            var prove = await _context.Proveedores.FirstOrDefaultAsync(t => t.IdProveedor == idProveedor);

            if (prove == null)
            {
                return new ProveedorResponse
                {
                    Resultado = false,
                    Msg = "Proveedor no encontrado."
                };
            }

            return new ProveedorResponse
            {
                Resultado = true,
                Proveedor = prove,
            };
        }



        public async Task<ProveedorResponse> Registar(ProveedorRequest proveedor) 
        {
            var prove = new Proveedor
            {

                Nombre = proveedor.Nombre,
                Cuit = proveedor.Cuit,
                Direccion = proveedor.Direccion,
                Correo = proveedor.Correo,
                Localidad = proveedor.Localidad,
            };

            _context.Proveedores.Add(prove);
            var result = await _context.SaveChangesAsync();

            if (result > 0)
            {
                return new ProveedorResponse
                {
                    Resultado = true,
                    Msg = "Proveedor agregada exitosamente.",
                    Proveedor = prove
                };
            }

            return new ProveedorResponse
            {
                Resultado = false,
                Msg = "Error al agregar la tarea."
            };
        }



        public async Task<ProveedorResponse> Modificar(ProveedorRequest proveedor) 
        {
            var prove = await _context.Proveedores.FindAsync(proveedor.IdProveedor);

            if (prove == null)
            {
                return new ProveedorResponse
                {
                    Resultado = false,
                    Msg = "Proveedor no encontrada."
                };
            }

            prove.Nombre = proveedor.Nombre;
            prove.Localidad = proveedor.Localidad;
            prove.Direccion = proveedor.Direccion;
            prove.Correo = proveedor.Correo;
            prove.Cuit = proveedor.Cuit;



            _context.Proveedores.Update(prove);
            var result = await _context.SaveChangesAsync();

            if (result > 0)
            {
                return new ProveedorResponse
                {
                    Resultado = true,
                    Msg = "Proveedor modificada exitosamente.",
                    Proveedor = prove
                };
            }

            return new ProveedorResponse
            {
                Resultado = false,
                Msg = "Error al modificar Proveedor."
            };
        }


        public async Task<ProveedorResponse> Eliminar(int idProveedor) 
        {
            
            var prove = await _context.Proveedores.FindAsync(idProveedor);

            if (prove == null)
            {
                return new ProveedorResponse
                {
                    Resultado = false,
                    Msg = "El proveedor no fue encontrado."
                };
            }

            _context.Proveedores.Remove(prove);
            var result = await _context.SaveChangesAsync();

            if (result > 0)
            {
                return new ProveedorResponse
                {
                    Resultado = true,
                    Msg = "Tarea eliminada exitosamente."
                };
            }

            return new ProveedorResponse
            {
                Resultado = false,
                Msg = "Error al eliminar la tarea."
            };
        }

        


    }
}
