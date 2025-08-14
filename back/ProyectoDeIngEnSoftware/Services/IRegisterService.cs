using Microsoft.AspNetCore.Mvc;
using ProyectoDeIngEnSoftware.Models;
using ProyectoDeIngEnSoftware.Models.Custom;

namespace ProyectoDeIngEnSoftware.Services
{
    public interface IRegisterService
    {
        Task<RegisterResponse> RegistrarUsuario(RegisterRequest request);
        Task<RegisterResponse> ModificarUsuarioPorDni(int dni, RegisterRequest userRequest);
        Task<RegisterResponse> EliminarUsuario(int dni);
        Task<List<Usuario>> ListarUsuarios();
    }
}
