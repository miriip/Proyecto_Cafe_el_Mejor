using System.ComponentModel.DataAnnotations.Schema;

namespace ProyectoDeIngEnSoftware.Models
{
    public partial class Factura
    {
        public int Id_numeroFactura { get; set; }
        public string Fecha_emision { get; set; }
        public string Metodo_pago { get; set; }
        public int CantidadProduct { get; set; }
        public float Precio_total { get; set; }
        public float Iva { get; set; }

        public int ClienteId { get; set; }
        [ForeignKey("ClienteId")]
        public Cliente Cliente { get; set; }

        public List<DetalleFactura> Detalles { get; set; }
        public List<Cobranza> Cobranzas { get; set; }
        public bool Estado { get; set; } = false;
    }
}
