"use client"

import { Menu, MenuItem } from "@mui/material"
import { useState, useEffect } from "react"
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from "@mui/material"
import { ShoppingCart, TrendingUp, People, Inventory, Person, PeopleAlt } from "@mui/icons-material"
import MenuOpenIcon from "@mui/icons-material/Menu"
import axios from "axios"
import ClientList from "./ClienteList"
import ClientForm from "./ClienteForm"
import { useNavigate } from "react-router-dom"
import Factura from "./Factura"
import OrdenCompra from "./OrdenDeCompra"
import ProductList from "./ProductosStock"
import ProveedorList from "./ProveedorList"
import UsuarioList from "./Usuario"
import UsuarioForm from "./UsuarioForm"
import { AUTH_URL } from "./axios.js"
import fondoCafe from './fondoCafe.jpg'; 

export const openProveedorForm = () => {
  const evento = new CustomEvent("abrirProveedorForm")
  window.dispatchEvent(evento)
}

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

export let isFormOpen = false
export let openClientForm = null
export let closeClientForm = null
export let saveClient = null

const Inicio = () => {
  const [clienteActual, setClienteEnEdicion] = useState(null)
  const [activeSection, setActiveSection] = useState("Inicio")
  const [clientes, setClientes] = useState([])
  const [productos, setProductos] = useState([])
  const [formOpen, setFormOpen] = useState(false)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState("")
  const [usuarios, setUsuarios] = useState([])
  const [snackbarSeverity, setSnackbarSeverity] = useState("success")
  const [formUsuarioOpen, setFormUsuarioOpen] = useState(false)
  const [usuarioActual, setUsuarioActual] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState(null)
  const menuOpen = Boolean(anchorEl)

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleEditarCliente = (cliente) => {
    const clienteConDNIEstandarizado = {
      ...cliente,
      dni: cliente.dni ?? cliente.dni,
    }
    setClienteEnEdicion(clienteConDNIEstandarizado)
    setFormOpen(true)
  }

  const cargarClientes = async () => {
    try {
      const response = await axios.get(`${AUTH_URL}/Cliente`)
      console.log("Respuesta de la API:", response.data)
      setClientes(response.data)
    } catch (error) {
      console.error("Error al cargar los clientes:", error)
    }
  }

  const cargarProductos = async () => {
    try {
      const response = await axios.get(`${AUTH_URL}/Producto`)
      console.log("Productos cargados:", response.data)
      setProductos(response.data)
    } catch (error) {
      console.error("Error al cargar los productos:", error)
    }
  }

  const cargarUsuarios = async () => {
    try {
      const response = await axios.get(`${AUTH_URL}/Usuario`)
      console.log("Usuarios cargados:", response.data)
      setUsuarios(response.data)
    } catch (error) {
      console.error("Error al cargar los usuarios:", error)
    }
  }

  useEffect(() => {
    cargarClientes()
    cargarProductos()
    cargarUsuarios()
  }, [])

  isFormOpen = formOpen
  openClientForm = () => setFormOpen(true)
  closeClientForm = () => setFormOpen(false)
  saveClient = () => setFormOpen(false)

  const handleNavClick = (section) => {
    setActiveSection(section)
    if (isMobile) {
      setMobileOpen(false)
    }
  }

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    handleMenuClose()
    navigate("/")
  }

  const handleEditarUsuario = (usuario) => {
    setUsuarioActual(usuario)
    setFormUsuarioOpen(true)
  }

  const handleEliminarUsuario = (id) => {
    setUsuarios((prev) => prev.filter((u) => u.id !== id))
    setSnackbarMessage("Usuario eliminado correctamente")
    setSnackbarSeverity("success")
    setSnackbarOpen(true)
  }

  const handleGuardarUsuario = (usuarioNuevo) => {
    setUsuarios((prev) => {
      const index = prev.findIndex((u) => u.id === usuarioNuevo.id)

      if (index !== -1) {
        const nuevos = [...prev]
        nuevos[index] = usuarioNuevo
        return nuevos
      } else {
        const nuevoId = prev.length > 0 ? Math.max(...prev.map((u) => u.id)) + 1 : 1
        return [...prev, { ...usuarioNuevo, id: nuevoId }]
      }
    })
    cargarUsuarios()
  }

  const drawer = (
    <Box>
      <Toolbar />
      <Box sx={{ overflow: "auto", py: 2 }}>
        <List>
          {[
            { label: "Ventas", icon: <ShoppingCart />, key: "ventas" },
            { label: "Compras", icon: <TrendingUp />, key: "compras" },
            { label: "Clientes", icon: <People />, key: "clients" },
            { label: "Proveedores", icon: <Person />, key: "proveedores" },
            { label: "Productos", icon: <Inventory />, key: "productos" },
            { label: "Usuarios", icon: <PeopleAlt />, key: "usuarios" },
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
                  "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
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
    </Box>
  )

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
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuOpenIcon />
            </IconButton>
          )}
          <Typography
            variant="h6"
            noWrap
            sx={{
              flexGrow: 1,
              color: colors.navbarText,
              fontWeight: 500,
              fontSize: { xs: "1rem", sm: "1.25rem" },
            }}
          >
            Panel de Control
          </Typography>
          <IconButton sx={{ ml: 1, color: colors.navbarText }} onClick={handleAvatarClick}>
            <Avatar
              sx={{
                width: { xs: 28, sm: 32 },
                height: { xs: 28, sm: 32 },
                bgcolor: colors.accent,
                border: `2px solid ${colors.navbarText}`,
              }}
            >
              <Person />
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleLogout}>Cerrar sesión</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backgroundColor: colors.paper,
              borderRight: `1px solid ${colors.border}`,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backgroundColor: colors.paper,
              borderRight: `1px solid ${colors.border}`,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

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
              <ClientList
                clientes={clientes}
                setClientes={setClientes}
                onAgregarClick={() => {
                  setClienteEnEdicion(null)
                  setFormOpen(true)
                }}
                onEditarCliente={handleEditarCliente}
                cargarClientes={cargarClientes}
              />
              <ClientForm
                open={formOpen}
                onClose={() => {
                  setFormOpen(false)
                  setClienteEnEdicion(null)
                }}
                cliente={clienteActual}
                onClienteAgregado={async () => {
                  await cargarClientes()
                  setFormOpen(false)
                  setClienteEnEdicion(null)
                }}
                setSnackbarOpen={setSnackbarOpen}
                setSnackbarMessage={setSnackbarMessage}
                setSnackbarSeverity={setSnackbarSeverity}
              />
            </>
          )}
          {activeSection === "ventas" && (
            
            <Box
    sx={{
      minHeight: '100vh',            // ocupa toda la altura de la pantalla
      display: 'flex',
      justifyContent: 'center',      // centra horizontalmente
      alignItems: 'center',          // centra verticalmente
      backgroundColor: 'transparent' // o el fondo que necesites
    }}
  >
    <Factura cargarProductos={cargarProductos} />
  </Box>
            
          )}
          {activeSection === "compras" && (
            <Box
    sx={{
      minHeight: '100vh',            // ocupa toda la altura de la pantalla
      display: 'flex',
      justifyContent: 'center',      // centra horizontalmente
      alignItems: 'center',          // centra verticalmente
      backgroundColor: 'transparent' // o el fondo que necesites
    }}
  >
              <OrdenCompra cargarProductos={cargarProductos} />
            </Box>
          )}
          {activeSection === "productos" && (
            <Box>
              <ProductList productos={productos} setProductos={setProductos} cargarProductos={cargarProductos} />
            </Box>
          )}
          {activeSection === "proveedores" && (
            <Box>
              <ProveedorList />
            </Box>
          )}
          {activeSection === "usuarios" && (
            <Box>
              <UsuarioList
                usuarios={usuarios}
                setUsuarios={setUsuarios}
                onEditarUsuario={handleEditarUsuario}
                cargarUsuarios={cargarUsuarios}
                onEliminarUsuario={handleEliminarUsuario}
                openUserForm={() => {
                  setUsuarioActual(null)
                  setFormUsuarioOpen(true)
                }}
              />
              <UsuarioForm
                open={formUsuarioOpen}
                onClose={() => {
                  setFormUsuarioOpen(false)
                  setUsuarioActual(null)
                }}
                usuarioEditando={usuarioActual}
                onGuardar={handleGuardarUsuario}
              />
            </Box>
          )}
          {activeSection === "Inicio" && (
            <Box sx={{ p: { xs: 2, sm: 3 }, textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  color: colors.heading,
                  mb: 4,
                  fontWeight: 700,
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  letterSpacing: "0.5px",
                }}
              >
                Café
              </Typography>
              <Typography
                sx={{
                  color: colors.text,
                  mt: 3,
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  fontWeight: 600,
                  px: { xs: 1, sm: 0 },
                }}
              >
                Desde este sistema podrás usar las herramientas necesarias para tu trabajo. ¡Bienvenido!
              </Typography>
            </Box>
          )}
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
    </Box>
  )
}

export default Inicio
