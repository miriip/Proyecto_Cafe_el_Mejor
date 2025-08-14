namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class RegisterRequest
    {
        public string NombreUsuario { get; set; }
        public string Clave { get; set; }
        public long dni {get; set; }    
        public string Rol { get; set; }
    }
}
