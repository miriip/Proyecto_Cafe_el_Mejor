namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class OrdenDeCompraResponse
    {
        public bool resultado { get; set; }
        public string mensaje { get; set; }

        public List<OrdenDeCompra> OrdenDeCompras { get; set; }
        public OrdenDeCompra orden { get; set; }
    }
}
