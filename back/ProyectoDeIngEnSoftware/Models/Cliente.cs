
namespace ProyectoDeIngEnSoftware.Models
{
    public class Cliente
    {
        public int ClienteId { get; set; }
        public string? Nombre { get; set; }
        public string? Apellido { get; set; }
        public int? Telefono { get; set; }
        public string? Correo { get; set; }
        public int dni { get; set; }
        public string localidad { get; set; }
        public string direccion { get; set; }
        public List<Factura> Factura { get; set; } =  new List<Factura>();
    }
}
