using System;
using System.Collections.Generic;
using System.Linq;


namespace ProyectoDeIngEnSoftware.Models
{
    public class Producto
    {
        public int Id { get; set; }
        public required string Nombre { get; set; }
        public int Precio { get; set; }
        public required string Descripcion { get; set; }
        public int StockActual { get; set; }
        public int StockMinimo { get; set; }
        public List<DetalleFactura> Detalles { get; set; }
        public required string imagen { get; set; }

        public required string categoria { get; set; }



        // Constructor sin parámetros (necesario para EF Core)
        public Producto() { }

        // Constructor opcional para usar en tu lógica
        public Producto(int id, string nombre, int precio, string descripcion, int stockActual, int stockMinimo, string ima, string cate)
        {
            Id = id;
            Nombre = nombre;
            Precio = precio;
            Descripcion = descripcion;
            StockActual = stockActual;
            StockMinimo = stockMinimo;
            imagen = ima;
            categoria = cate;
        }
    }
}






   

