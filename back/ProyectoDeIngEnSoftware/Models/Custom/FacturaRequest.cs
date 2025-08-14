namespace ProyectoDeIngEnSoftware.Models.Custom
{

    public class FacturaProductoRequest
    {
        public int IdProducto { get; set; }
        public int Cantidad { get; set; }
    }


    public class FacturaRequest
    {
        public int Clientedni { get; set; }

        public string Fecha_emision { get; set; }

        
        public string Metodo_pago { get; set; }

        
        public int CantidadProduct { get; set; }

        
        public float Precio_total { get; set; }
        
        public float Iva { get; set; }

        public List<FacturaProductoRequest> Productos { get; set; }
    }
}
