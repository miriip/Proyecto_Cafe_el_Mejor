namespace ProyectoDeIngEnSoftware.Models.Custom
{
        public class OrdenDeCompraProductoRequest
        {
            public int IdProducto { get; set; }
            public int Cantidad { get; set; }
        }


        public class OrdenDeCompraRequest
        {
            public long ProveedorCuit { get; set; }

            public string direccion { get; set; }


            public string ciudad { get; set; }


            public int cantidad { get; set; }

            public string fecha { get; set; }

            public float subtotal { get; set; }

            public List<FacturaProductoRequest> Productos { get; set; }
        }
    
}
