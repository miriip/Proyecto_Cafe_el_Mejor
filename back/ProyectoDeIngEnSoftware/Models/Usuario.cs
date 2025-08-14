using System;
using System.Collections.Generic;
using System.Threading;

namespace ProyectoDeIngEnSoftware.Models
{
    public partial class Usuario
    {
        public int IdUsuario { get; set; }

        public string NombreUsuario { get; set; }

        public string Clave { get; set; } 

        public long dni {set; get; }    

        public string Rol { get; set; } // ("Administrador" o "Empleado")
    }
}
