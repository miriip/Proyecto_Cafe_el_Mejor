using Microsoft.AspNetCore.Authentication;

namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class AutorizacionRequest
    {
        public string NombreUsuario { get; set; }
        public string Clave { get; set; }
    }
}
