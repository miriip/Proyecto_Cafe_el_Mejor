import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  AppBar,
  Toolbar,
} from "@mui/material";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import CakeIcon from "@mui/icons-material/Cake";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import FreeBreakfastIcon from "@mui/icons-material/FreeBreakfast";
import EmojiFoodBeverageIcon from "@mui/icons-material/EmojiFoodBeverage";
import SpaIcon from "@mui/icons-material/Spa";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { AUTH_URL } from "./axios.js";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";


const colors = {
  background: "#F8F4E3",
  paper: "#795548",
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
  sinTACC: "#4CAF50",
};

const sectionBackgrounds = {
  Cafes: "#A1887F",
  Tes: "#A1887F",
  Postres: "#A1887F",
  Sandwiches: "#A1887F",
  Bebidas: "#A1887F",
  Tostadas: "#A1887F",
  "Sin TACC": "#A1887F",
  Diabéticos: "#A1887F",
  Vegano: "#A1887F",
};

const sectionIcons = {
  Cafes: <LocalCafeIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Tes: <EmojiFoodBeverageIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Postres: <CakeIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Sandwiches: <LunchDiningIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Bebidas: <LocalDrinkIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Tostadas: <FreeBreakfastIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  "Sin TACC": <SpaIcon sx={{ color: colors.sinTACC, mr: 1, fontSize: 28 }} />,
  Diabéticos: <FavoriteIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
  Vegano: <FavoriteIcon sx={{ color: colors.paper, mr: 1, fontSize: 28 }} />,
};

const getSectionIcon = (section) => sectionIcons[section] || null;
const getSectionBackground = (section) => sectionBackgrounds[section] || "#D7CCC8";

const CafeCatalog = () => {
  const [productos, setProductos] = useState({});

  useEffect(() => {
    axios
      .get(`${AUTH_URL}/Producto`)
      .then((response) => {
        console.log("Productos recibidos:", response.data);
        const agrupados = {};
        response.data.forEach((producto) => {
          const { categoria, nombre, imagen, stockActual } = producto;
          if (!agrupados[categoria]) {
            agrupados[categoria] = [];
          }
          agrupados[categoria].push({
            name: nombre,
            image: imagen,
            stock: stockActual,
            price: producto.precio,
          });
        });
        setProductos(agrupados);
      })
      .catch((error) => {
        console.error("Error al obtener productos:", error);
      });
  }, []);

  if (Object.keys(productos).length === 0) {
    return (
      <Typography sx={{ textAlign: "center", mt: 4 }}>
        Cargando productos...
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        pb: 6,
        backgroundImage:
          "url('https://i.pinimg.com/736x/06/a7/e9/06a7e953f0446b6be8d37da79f7f7a84.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <AppBar
        position="static"
        sx={{ backgroundColor: colors.navbar, boxShadow: "none" }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            sx={{
              flexGrow: 1,
              fontFamily: "Georgia, cursive",
              color: colors.navbarText,
            }}
          >
            Café: El Mejor
          </Typography>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          px: 4,
          py: 3,
          textAlign: "center",
          borderRadius: 3,
          mx: 2,
          my: 4,
          bgcolor: "rgb(237, 229, 218)",
          backdropFilter: "blur(6px)",
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            fontFamily: "Georgia, cursive",
            color: colors.heading,
            mb: 1,
          }}
        >
          Nuestra Carta
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ fontFamily: "Georgia, cursive", color: colors.textLight }}
        >
          Una selección elegante de nuestros sabores más destacados
        </Typography>
      </Box>

      {Object.entries(productos).map(([section, items]) => (
        <Box key={section} sx={{ mb: 5, mx: 2 }}>
          <Box
            sx={{
              backgroundColor: getSectionBackground(section),
              color: section === "Sin TACC" ? colors.sinTACC : colors.paper,
              fontWeight: "bold",
              fontFamily: "Georgia, cursive",
              display: "flex",
              alignItems: "center",
              px: 3,
              py: 1.5,
              borderRadius: 2,
              mb: 3,
              userSelect: "none",
              boxShadow: "0 2px 4px rgba(255, 0, 0, 0.15)",
            }}
          >
            {getSectionIcon(section)}
            <Typography variant="h5">{section}</Typography>
          </Box>

          <Grid container spacing={4} justifyContent="center">
            {items.map((item, idx) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
                <Card
                  sx={{
                    transition: "transform 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: 6,
                    },
                    textAlign: "center",
                    borderRadius: 3,
                    width: "100%",
                    backgroundColor:
                      section === "Sin TACC" ? "#E8F5E9" : "#fff",
                  }}
                  elevation={3}
                >
                  <CardMedia
                    component="img"
                    height="180"
                    image={
                      item.image
                        ? `/images/${item.image}`
                        : "https://via.placeholder.com/180"
                    }
                    alt={item.name}
                    sx={{ objectFit: "cover" }}
                  />
<CardContent>
  <Typography
    variant="subtitle1"
    sx={{
      fontWeight: 1000,
      fontFamily: "Georgia, cursive",
      color: colors.text,
    }}
  >
    {item.name}
  </Typography>

  {/* Precio */}
  <Typography
    variant="body2"
    sx={{
      fontFamily: "Georgia, cursive",
      color: colors.textLight,
      mt: 0.5,
    }}
  >
    Precio: ${item.price?.toFixed(2)}
  </Typography>

  {/* Estado de disponibilidad con ícono */}
  <Box display="flex" justifyContent="center" alignItems="center" mt={0.5}>
    {item.stock >= 1 ? (
      <>
        <CheckCircleIcon sx={{ color: "green", mr: 1 }} />
        <Typography
        variant="caption"
          sx={{
            color: "green",
            fontFamily: "Georgia, cursive",
            fontWeight: 600,
          }}
        >
          Disponible
        </Typography>
      </>
    ) : (
      <>
        <CancelIcon sx={{ color: "red", mr: 1 }} />
        <Typography
        variant="caption"
          sx={{
            color: "red",
            fontFamily: "Georgia, cursive",
            fontWeight: 600,
          }}
        >
          No disponible
        </Typography>
      </>
    )}
  </Box>
</CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}
    </Box>
  );
};

export default CafeCatalog;