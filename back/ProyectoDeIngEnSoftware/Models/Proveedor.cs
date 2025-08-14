using System.Reflection.Metadata;

namespace ProyectoDeIngEnSoftware.Models
{
    public partial class Proveedor
    {
        public int IdProveedor { get; set; }

        public string Nombre { get; set;  }

        public long Cuit { get; set; }

        public string Direccion { get; set; }

        public string Correo { get; set; }

        public string Localidad { get; set; }


    }
}
