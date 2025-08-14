using System.ComponentModel.DataAnnotations.Schema;

namespace ProyectoDeIngEnSoftware.Models
{
    public class DetalleFactura
    {
        public int id_detalle_factura { get; set; }
        public int cantidad { get; set; }
        public double precio_unitario { get; set; }

        public int Id_numeroFactura { get; set; }
        [ForeignKey("Id_numeroFactura")]
        public Factura Factura { get; set; }

        public int IdProduct { get; set; }
        [ForeignKey("IdProduct")]
        public Producto Producto { get; set; }
    }
}
