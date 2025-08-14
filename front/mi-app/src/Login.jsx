import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography } from "@mui/material";
import { jwtDecode } from 'jwt-decode';
import { AUTH_URL } from "./axios.js";

const Login = () => {
    const [UserName, setUserName] = useState("");
    const [Password, setPassword] = useState("");
    const [error, setError] = useState(""); // Estado para el mensaje de error
    const navigate = useNavigate();

    const handleLogin = async () => {
    try {
        const response = await axios.post(`${AUTH_URL}/Usuario/Autenticar`, {
            nombreUsuario: UserName,
            clave: Password
        });

        const data = response.data;

        if (data.resultado) {
            //Guarda el token que me da la base de datos
            localStorage.setItem("token", data.token);

            // Decodifica el token y se fija si en la base ese es administrador o empleado
            const decoded = jwtDecode(data.token);
            const rol = decoded.role;

            // guardo el rol localmente
            localStorage.setItem("usuario", JSON.stringify(({
                rol
            })));
            
            

            // Redirigir según el rol
            if (rol === "Administrador") {
                navigate("/Inicio");
            } else if (rol === "Empleado") {
                navigate("/InicioEmpleado");
            } else {
                alert("Rol no reconocido");
            }
        } else {
            setError("Usuario o contraseña incorrectos");
        }
    } catch (error) {
        if (error.response && error.response.status === 401) {
            setError("Usuario o contraseña incorrectos");
        } else {
            setError("Error al conectar con el servidor");
        }
        console.error("Error en login:", error);
    }
};


    return (
        <Box
            sx={{
                py: 6,
                px: { xs: 2, md: 4 },
                minHeight: "100vh",
                bgcolor: "#F5E8D7",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Box sx={{
                backgroundColor: "white",
                padding: 4,
                borderRadius: 2,
                boxShadow: 3,
                width: "80%",
                maxWidth: "400px",
                textAlign: "center",
                border: '1px solid #C9A27E',
            }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#6B4F3B' }}>
                    Sistema de compras
                </Typography>

                <Typography variant="body2" sx={{ color: '#8D6E63', mt: 1 }}>
                    Home &gt; Cliente &gt; Login
                </Typography>

                <Box sx={{ mt: 2 }}>
                    <TextField
                        label="Nombre"
                        variant="outlined"
                        value={UserName}
                        onChange={(e) => setUserName(e.target.value)}
                        fullWidth
                    />
                </Box>

                <Box sx={{ mt: 2 }}>
                    <TextField
                        label="Contraseña"
                        variant="outlined"
                        type="password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                        fullWidth
                    />
                </Box>

                <Box sx={{ mt: 3 }}>
                    <Button
                        onClick={handleLogin}
                        variant="contained"
                        size="large"
                        fullWidth
                        sx={{ backgroundColor: '#6B4F3B', color: "#fff" }}
                    >
                        Log in
                    </Button>
                </Box>

                {error && (
                    <Typography
                        variant="body2"
                        sx={{ color: "red", mt: 2, fontWeight: "bold" }}
                    >
                        {error}
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default Login;
