using System.ComponentModel.DataAnnotations.Schema;

namespace ProyectoDeIngEnSoftware.Models
{
    public partial class OrdenDeCompra
    {
        public int IdOrdenDeCompra{ get; set; }
        public string direccion { get; set; }
        public string ciudad { get; set; }
        public string fecha { get; set; }
        public int cantidad { get; set; }
        public float subtotal { get;set; }



        public int IdProveedor { get; set; }
        [ForeignKey("IdProveedor")]
        public Proveedor Proveedor { get; set; }

        public List<DetalleOrdenCompra> Detalles { get; set; }

    }
}
