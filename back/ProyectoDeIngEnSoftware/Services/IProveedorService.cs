using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public interface IProveedorService
    {
        Task<ProveedorResponse> Listar(); 
        Task<ProveedorResponse> Consultar(int idProveedor); 
        Task<ProveedorResponse> Registar(ProveedorRequest proveedor); 
        Task<ProveedorResponse> Modificar(ProveedorRequest proveedor); 
        Task<ProveedorResponse> Eliminar(int idProveedor); 
    }
}
