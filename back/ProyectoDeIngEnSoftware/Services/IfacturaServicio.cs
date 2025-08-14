using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public interface IfacturaServicio
    {
        Task<FacturaResponse> Registrar(FacturaRequest Factura);
        Task<FacturaResponse> Consultar(string nombre, string apellido);
        Task<FacturaResponse> Eliminar(int id_factura);
        Task<FacturaResponse> Listar();

    }
}
