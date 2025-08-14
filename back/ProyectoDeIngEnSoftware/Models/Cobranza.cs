using System.ComponentModel.DataAnnotations.Schema;

namespace ProyectoDeIngEnSoftware.Models
{
    public partial class Cobranza
    {
        public int IdCobranza { get; set; }
        public int Id_numeroFactura { get; set; }
        [ForeignKey("Id_numeroFactura")]
        public Factura Factura { get; set; }
        public decimal Monto { get; set; }
        public string Descripcion { get; set; }
    }
}
