using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public interface IAutorizacionService
    {
        Task<AutorizacionResponse> DevolverToken(AutorizacionRequest autorizacion);
    }
}
