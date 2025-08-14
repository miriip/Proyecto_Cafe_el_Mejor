using System.ComponentModel.DataAnnotations.Schema;

namespace ProyectoDeIngEnSoftware.Models
{
    public class DetalleOrdenCompra
    {
        public int id_detalle_compra { get; set; }
        public int cantidad { get; set; }
        public double precio_unitario { get; set; }


        public int IdOrdenDeCompra { get; set; }
        [ForeignKey("IdOrdenDeCompra")]
        public OrdenDeCompra OrdenDeCompra { get; set; }

        public int IdProduct { get; set; }
        [ForeignKey("IdProduct")]
        public Producto Producto { get; set; }
    }
}
