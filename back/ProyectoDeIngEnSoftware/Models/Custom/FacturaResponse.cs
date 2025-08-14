namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class FacturaResponse
    {
        public bool resultado { get; set; }
        public string mensaje { get; set; }

        public List<Factura> Facturas { get; set; }
        public Factura factura { get; set; }
    }
}
