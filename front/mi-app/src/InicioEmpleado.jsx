"use client"


import { Menu, MenuItem } from "@mui/material"
import { useState } from "react"
import { useEffect } from "react"
import { Box, AppBar, Toolbar, Typography, IconButton, Avatar, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material"
import { ShoppingCart, People, Person } from "@mui/icons-material"
import { Snackbar, Alert } from "@mui/material"
import axios from "axios"
import ClientListE from "./ClienteListE"
import ClientFormE from "./ClientFormE"
import { useNavigate } from "react-router-dom";
import FacturaE from "./FacturaE";
import { AUTH_URL } from "./axios.js"
import fondoCafe from './fondoCafe.jpg'; 

// Colores para usar en todo el proyecto
export const colors = {
  background: "#F8F4E3",
  paper: "#FFFFFF",
  heading: "#5D4037",
  accent: "#8D6E63",
  text: "#3E2723",
  textLight: "#7D6E6A",
  button: "#795548",
  buttonHover: "#6D4C41",
  navbar: "#5D4037",
  navbarText: "#F5F5F5",
  selected: "#EFEBE9",
  border: "#D7CCC8",
}

const drawerWidth = 240

// Variables y funciones exportadas para controlar estado y compartir con otros componentes
export let isFormOpen = false
export let openClientForm = null
export let closeClientForm = null
export let saveClient = null

const InicioEmpleado = () => {
  // Mantenga el estado y lista de clientes en Inicio.jsx, para que todo esté centralizado.
  const [clienteActual, setClienteEnEdicion] = useState(null)
  const [activeSection, setActiveSection] = useState("Inicio")
  const [clientes, setClientes] = useState([])
  const [formOpen, setFormOpen] = useState(false)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState("")
  const [snackbarSeverity, setSnackbarSeverity] = useState("success") // o "error"

  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null)
  const menuOpen = Boolean(anchorEl)
  
const handleEditarCliente = (cliente) => {
  const clienteConDNIEstandarizado = {
    ...cliente,
    dni: cliente.dni ?? cliente.dni,
  };
  setClienteEnEdicion(clienteConDNIEstandarizado);
  setFormOpen(true);
};

const cargarClientes = async () => {
  try {
    const response = await axios.get(`${AUTH_URL}/Cliente`);
    console.log("Respuesta de la API:", response.data);
    setClientes(response.data)
  } catch (error) {
    console.error("Error al cargar los clientes:", error);
  }
};



  useEffect(() => {
    cargarClientes();
  const fetchClientes = async () => {
    try {
      const response = await fetch(`${AUTH_URL}/Cliente`)
      const data = await response.json()
      console.log("Clientes cargados:", data)
      setClientes(data)
    } catch (error) {
      console.error("Error al obtener los clientes:", error)
    }
  }

  fetchClientes()
}, [])



  // Sincronizar variables exportadas con estado local
  isFormOpen = formOpen

  openClientForm = () => {
    setFormOpen(true)
  }

  closeClientForm = () => {
    setFormOpen(false)
  }

  saveClient = () => {
    setFormOpen(false)
  }

  const handleNavClick = (section) => {
    setActiveSection(section)
  }



  const handleAvatarClick = (event) => {
  setAnchorEl(event.currentTarget)
}

const handleMenuClose = () => {
  setAnchorEl(null)
}

const handleLogout = () => {
  handleMenuClose()
  navigate("/");
}



  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: colors.background }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: colors.navbar,
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1, color: colors.navbarText, fontWeight: 500 }}>
            Panel de Control
          </Typography>
          <IconButton
        sx={{ ml: 1, color: colors.navbarText }}
        onClick={handleAvatarClick}
        >
        <Avatar sx={{ width: 32, height: 32, bgcolor: colors.accent, border: `2px solid ${colors.navbarText}` }}>
            <Person />
        </Avatar>
        </IconButton>
        <Menu
  anchorEl={anchorEl}
  open={menuOpen}
  onClose={handleMenuClose}
  anchorOrigin={{
    vertical: "bottom",
    horizontal: "right",
  }}
  transformOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
>
  <MenuItem onClick={handleLogout}>Cerrar sesión</MenuItem>
</Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: colors.paper,
            borderRight: `1px solid ${colors.border}`,
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto", py: 2 }}>
          <List>
            {[
              { label: "Ventas", icon: <ShoppingCart />, key: "ventas" },
              { label: "Clientes", icon: <People />, key: "clients" },
              
            ].map(({ label, icon, key }) => (
              <ListItem key={key} disablePadding>
                <ListItemButton
                  onClick={() => handleNavClick(key)}
                  selected={activeSection === key}
                  sx={{
                    py: 1,
                    "&.Mui-selected": {
                      backgroundColor: colors.selected,
                      "&:hover": { backgroundColor: colors.selected },
                    },
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                    },
                  }}
                >
                  <ListItemIcon>{icon}</ListItemIcon>
                  <ListItemText
                    primary={label}
                    primaryTypographyProps={{
                      sx: {
                        color: colors.text,
                        fontWeight: activeSection === key ? 500 : 400,
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: { xs: 2, sm: 3 },
               backgroundImage: `linear-gradient(rgba(245, 232, 215, 0.8), rgba(245, 232, 215, 0.8)), url(${fondoCafe})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: colors.text,
          overflow: "auto",
          position: "relative",
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
            >
        <Toolbar />
        <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
          {activeSection === "clients" && (
            <>
              <ClientListE
                clientes={clientes}
                setClientes={setClientes}
                onAgregarClick={() => {
                  setClienteEnEdicion(null) // Nueva alta: vacía el cliente en edición
                  setFormOpen(true)
                }}
                onEditarCliente={handleEditarCliente}
                cargarClientes={cargarClientes}
              />

              <ClientFormE
                open={formOpen}
                onClose={() => {
                  setFormOpen(false)
                  setClienteEnEdicion(null)
                }}
                cliente={clienteActual}
                onClienteAgregado={async () => {
                  await cargarClientes(); // vuelve a traer todos los clientes actualizados
                  setFormOpen(false);
                  setClienteEnEdicion(null);
                }}
                setSnackbarOpen={setSnackbarOpen}
                setSnackbarMessage={setSnackbarMessage}
                setSnackbarSeverity={setSnackbarSeverity}
              />

            </>
          )}
          {activeSection === "ventas" && 
          <Box>
              <FacturaE/>
          </Box>}
          {activeSection === "Inicio" && (
            <Box sx={{ p: 3, textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  color: colors.heading,
                  mb: 4,
                  fontWeight: 700,
                  fontSize: "3rem",
                  letterSpacing: "0.5px",
                }}>
                Café
              </Typography>
              
              <Typography sx={{ color: colors.text, mt: 3, fontSize: "1.1rem", fontWeight: 600 }}>
                Desde este sistema podrás usar las herramientas necesarias para tu trabajo. ¡Bienvenido!
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default InicioEmpleado



