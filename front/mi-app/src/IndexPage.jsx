"use client"

import { Typography, Box, Container, Button, AppBar, Toolbar } from "@mui/material"
import { useNavigate } from "react-router-dom"
import cafeImg from './cafe.png'; 
import fondoCafe  from './fondoCafe.jpg';


import { IconButton, Divider 
} from "@mui/material"
import { 
  ShoppingCart, TrendingUp, People, Inventory, Person, 
  Facebook, Instagram, Twitter, Email, Phone, LocationOn 
} from "@mui/icons-material"

// Paleta de colores de café
export const colors = {
  background: "#F5E8D7", // Crema claro
  heading: "#6F4E37", // Marron cafe
  accent: "#C19A6B", // Marron claro
  text: "#3E2723", // Marron oscuro
  button: "#8B5A2B", // Marron boton
  buttonHover: "#6F4E37", // Marron oscuro para hover
  navbar: "#3E2723", // Marron oscuro muy oscuro
  navbarText: "#F5E8D7", // Color claro para texto en navbar oscuro
}

const IndexPage = () => {

  const navigate = useNavigate()

  const verProd = () => {
    navigate('/VistaProducto');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navbar Section */}
      <AppBar
        position="static"
        sx={{
          bgcolor: colors.navbar,
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: colors.navbarText,
              fontWeight: 600,
              fontSize: { xs: "1.2rem", md: "1.5rem" },
              cursor: "pointer",
              fontFamily: "'Italianno', cursive",
              letterSpacing: "3px",

            }}
            onClick={() => navigate("/")}
          >
            Café el Mejor
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              onClick={() => navigate("/Login")}
              sx={{
                backgroundColor: colors.button,
                color: "white",
                fontSize: { xs: "0.8rem", md: "0.9rem" },
                padding: { xs: "6px 12px", md: "8px 16px" },
                borderRadius: "6px",
                textTransform: "none",
                fontWeight: 600,
                boxShadow: "0 2px 8px rgba(139, 90, 43, 0.3)",
                "&:hover": {
                  backgroundColor: colors.buttonHover,
                },
              }}
            >
              Iniciar sesión
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content Section */}
      <Box
        sx={{
          py: 6,
          px: { xs: 2, md: 4 },
          flex: 1,
          backgroundImage: `linear-gradient(rgba(245, 232, 215, 0.9), rgba(245, 232, 215, 0.9)), url(${fondoCafe})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    alignItems: "center",
        }}
      >
        <Container maxWidth={false}>
         <Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: "center", 
    justifyContent: "space-between",
    gap: { xs: 3, md: 4 },
    height: "100%", 
  }}
>
            <Box
              sx={{
                textAlign: "left",
                mb: { xs: 2, md: 0 },
                flex: "1",
                maxWidth: { md: "48%" },
                mt: { md: 7 },
              }}
            >
 <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  color: colors.heading,
                  fontWeight: 600,
                  fontSize: { xs: "2.5rem", md: "3.5rem", lg: "6rem" },
                  lineHeight: 1.2,
                  mb: 3,
                 fontFamily: "'Italianno', cursive",
                 letterSpacing: "3px",


                }}
              >

                ¡Café el Mejor!
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: colors.text,
                  fontSize: { xs: "1rem", md: "1.2rem", lg: "1.4rem" },
                  mb: 4,
                }}
              >
                Descubrí el verdadero sabor del café artesanal. Seleccionamos granos de origen y los llevamos directo del
                productor a tu taza, conservando su aroma, frescura y calidad en cada sorbo.
              </Typography>
              <Box
                sx={{
                  width: "100px",
                  height: "4px",
                  backgroundColor: colors.accent,
                  mb: 4,
                }}
              />

              <Button onClick={verProd}
                variant="contained"
                sx={{
                  backgroundColor: colors.button,
                  color: "white",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  padding: "12px 30px",
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(139, 90, 43, 0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: colors.buttonHover,
                    boxShadow: "0 6px 16px rgba(139, 90, 43, 0.4)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Ver productos
              </Button>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                flex: "1",
                maxWidth: { md: "55%" },
                position: "relative",
                height: { xs: "300px", md: "450px", lg: "550px" },
              }}
            >
              <Box
                component="img"
                src={cafeImg}
                alt="Imagen de Café"
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 12px 24px rgba(111, 78, 55, 0.3))",
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Footer Section */}
      <Box
        sx={{
          py: 1.5,
          px: { xs: 2, md: 4 },
          bgcolor: colors.navbar,
          borderTop: `1px solid ${colors.accent}`,
        }}
      >
        <Container maxWidth={false}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 2, md: 3 },
            }}
          >
            {/* 1. Café El Mejor */}
            <Box sx={{ flex: '1 1 22%', minWidth: 200, textAlign: 'left' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 0.5, color: colors.navbarText }}>
                ¡Café El Mejor!
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', opacity: 0.9, color: colors.navbarText }}>
                Seleccionamos granos de origen y los llevamos desde el productor a tu taza, conservando su aroma y calidad.
              </Typography>
            </Box>

            {/* 2. Integrantes */}
            <Box sx={{ flex: '1 1 22%', minWidth: 200, textAlign: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 0.5, color: colors.navbarText }}>
                Integrantes
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.3, fontSize: '0.7rem', color: colors.navbarText }}>
                <Typography sx={{ fontSize: '0.7rem' }}>Rocio Villafane</Typography>
                <Typography sx={{ fontSize: '0.7rem' }}>David Sepulveda</Typography>
                <Typography sx={{ fontSize: '0.7rem' }}>Lujan Gomez</Typography>
                <Typography sx={{ fontSize: '0.7rem' }}>Miranda Guerra</Typography>
              </Box>
            </Box>

            {/* 3. Síguenos */}
            <Box sx={{ flex: '1 1 22%', minWidth: 200, textAlign: 'left' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 0.5, color: colors.navbarText }}>
                Síguenos
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton
                  href="#"
                  sx={{
                    color: colors.navbarText,
                    fontSize: '0.9rem',
                    padding: 0.3,
                    '&:hover': { opacity: 0.75 }
                  }}
                >
                  <Twitter sx={{ fontSize: '0.9rem' }} />
                </IconButton>
                <IconButton
                  href="#"
                  sx={{
                    color: colors.navbarText,
                    fontSize: '0.9rem',
                    padding: 0.3,
                    '&:hover': { opacity: 0.75 }
                  }}
                >
                  <Facebook sx={{ fontSize: '0.9rem' }} />
                </IconButton>
                <IconButton
                  href="#"
                  sx={{
                    color: colors.navbarText,
                    fontSize: '0.9rem',
                    padding: 0.3,
                    '&:hover': { opacity: 0.75 }
                  }}
                >
                  <Instagram sx={{ fontSize: '0.9rem' }} />
                </IconButton>
                <IconButton
                  href="#"
                  sx={{
                    color: colors.navbarText,
                    fontSize: '0.9rem',
                    padding: 0.3,
                    '&:hover': { opacity: 0.75 }
                  }}
                >
                  <Email sx={{ fontSize: '0.9rem' }} />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

export default IndexPage