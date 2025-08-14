namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class ProveedorResponse
    {
        public bool Resultado { get; set; }
        public string Msg { get; set; }
        public Proveedor Proveedor { get; set; }
        public List<Proveedor> Proveedores { get; set; }
    }
}
