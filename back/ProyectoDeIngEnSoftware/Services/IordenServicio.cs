using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public interface IordenServicio
    {
        Task<OrdenDeCompraResponse> Registrar(OrdenDeCompraRequest Orden);
        Task<OrdenDeCompraResponse> Consultar(string nombre);
        Task<OrdenDeCompraResponse> Eliminar(int id_Orden);
        Task<OrdenDeCompraResponse> Listar();
    }
}
