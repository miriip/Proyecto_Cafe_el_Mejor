namespace ProyectoDeIngEnSoftware.Models.Custom
{
    public class ProductoRequest
    {

            public int? Id { get; set; }
            public required string Nombre { get; set; }
            public int Precio { get; set; }
            public required string Descripcion { get; set; }
            public int StockActual { get; set; }
            public required string Imagen { get; set; }
            public required string Categoria { get; set; }
        
    }

}

