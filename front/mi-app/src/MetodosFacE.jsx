    "use client"
    import { useState } from "react"
    import {
    Box,
    TextField,
    IconButton,
    Typography,
    Card,
    CardContent,
    Stack,
    Divider,
    Tooltip,
    InputAdornment,
    Button,
    Backdrop,
    LinearProgress,
    Snackbar,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    } from "@mui/material"
    import DeleteIcon from "@mui/icons-material/Delete"
    import CoffeeIcon from "@mui/icons-material/LocalCafe"
    import ReceiptIcon from "@mui/icons-material/ReceiptLong"
    import SearchIcon from "@mui/icons-material/Search"
    import ClearIcon from "@mui/icons-material/Clear"
    import axios from "axios"
    import DownloadIcon from "@mui/icons-material/Download"
    import cafeImg from './cafe.png';
    import { AUTH_URL } from "./axios.js"
    import FacturaE from  "./FacturaE"; 

    const colors = {
    background: "#FAF5EF",
    paper: "#FFF8F0",
    heading: "#6F4E37",
    accent: "#A9746E",
    text: "#4E342E",
    button: "#7B4B3A",
    buttonHover: "#6B3E2A",
    selected: "#F5EBDD",
    border: "#D7BFAE",
    shadow: "rgba(123, 75, 58, 0.2)",
    }

    const ordenarPorId = (arr) => [...arr].sort((a, b) => a.id_numeroFactura - b.id_numeroFactura)

    const MostrarFacE = () => {
    const [facturas, setFacturas] = useState([])
    const [search, setSearch] = useState("")
    const [filtered, setFiltered] = useState([])
    const [cobrando, setCobrando] = useState(false)
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" })
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedFactura, setSelectedFactura] = useState(null)
    const [mostrarRegistrarFactura, setMostrarRegistrarFactura] = useState(false);
    

    const handleCloseSnackbar = () => {
        setSnackbar((prev) => ({ ...prev, open: false }))
    }

    const handleSearch = async () => {
        if (!search.trim()) return
        const partes = search.trim().split(" ")
        if (partes.length < 2) return
        const nombre = partes[0]
        const apellido = partes.slice(1).join(" ")

        try {
        const response = await axios.get(`${AUTH_URL}/Factura/ConsultarPorNombre`, {
            params: { nombre, apellido },
        })
        setFiltered(response.data?.facturas || [])
        console.log(response.data);
        } catch (error) {
        console.error("Error al buscar facturas:", error)
        setFiltered([])
        }
    }

    const handleListar = async () => {
        try {
        const response = await axios.get(`${AUTH_URL}/Factura/Listar`)
        if (response.data.resultado) {
            const ordenadas = ordenarPorId(response.data.facturas)
            setFacturas(ordenadas)
            setFiltered(ordenadas)
        } else {
            setFacturas([])
            setFiltered([])
        }
        } catch (error) {
        console.error("Error al obtener facturas:", error)
        setFacturas([])
        setFiltered([])
        }
    }

    const handleClear = () => {
        setSearch("")
        setFiltered(facturas)
    }

    const handleEliminar = async (id_numeroFactura) => {
        try {
        await axios.delete(`${AUTH_URL}/Factura/Eliminar/${id_numeroFactura}`)
        const nuevas = facturas.filter((f) => f.id_numeroFactura !== id_numeroFactura)
        const ordenadas = ordenarPorId(nuevas)
        setFacturas(ordenadas)
        setFiltered(ordenadas)
        } catch (error) {
        console.error("Error al eliminar la factura:", error)
        }
    }

    const handleCobrar = async (id_numeroFactura) => {
        setCobrando(true)
        try {
        await axios.post(`${AUTH_URL}/Cobranza/pagar`, { id_numeroFactura })

        // Actualizar estado local de facturas
        const actualizadas = filtered.map((f) => (f.id_numeroFactura === id_numeroFactura ? { ...f, estado: true } : f))
        setFiltered(actualizadas)
        setFacturas(actualizadas)

        await handleListar()

        // Esperamos 2 segundos (duración del loading)
        setTimeout(() => {
            setCobrando(false)
            setSnackbar({
            open: true,
            message: "Pago realizado correctamente",
            severity: "success",
            })
        }, 2000)
        } catch (error) {
        setTimeout(() => {
            setCobrando(false)
            setSnackbar({
            open: true,
            message: "Error al realizar el pago",
            severity: "error",
            })
        }, 2000)
        console.error("Error al cobrar factura:", error)
        }
    }
    

    const handleOpenInvoiceDetail = (factura) => {
        setSelectedFactura(factura)
        setModalOpen(true)
    }

    const handleCloseModal = () => {
        setModalOpen(false)
        setSelectedFactura(null)
    }

    if (mostrarRegistrarFactura) {
            return <FacturaE volver={() => setMostrarRegistrarFactura(false)} />;
        }
    
    return (
        <Box sx={{ p: 4, backgroundColor: colors.background, minHeight: "100vh" }}>
        <Backdrop open={cobrando} sx={{ color: "#fff", zIndex: 9999, flexDirection: "column" }}>
            <img
            src={cafeImg}
            alt="Cafe animado"
            width={80}
            height={80}
            style={{ marginBottom: 16 }}
            />
            <Typography variant="h6" sx={{ color: colors.button }}>
            Cobrando...
            </Typography>
            <Box sx={{ width: "50%", mt: 2 }}>
            <LinearProgress
                sx={{ backgroundColor: "#D7BFAE", "& .MuiLinearProgress-bar": { backgroundColor: colors.button } }}
            />
            </Box>
        </Backdrop>

        <Card sx={{ p: 3, boxShadow: `4px 4px 12px ${colors.shadow}`, borderRadius: 4, backgroundColor: colors.paper }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
            <CoffeeIcon sx={{ color: colors.heading, fontSize: 32 }} />
            <Typography variant="h4" sx={{ color: colors.heading, fontWeight: 700 }}>
                Lista de Facturas
            </Typography>
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
            <TextField
                label="Buscar por nombre y apellido del cliente"
                variant="outlined"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch()
                }}
                fullWidth
                sx={{ backgroundColor: "#fff", borderRadius: 2, boxShadow: `2px 2px 6px ${colors.shadow}` }}
                InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                    <IconButton onClick={handleSearch}>
                        <SearchIcon />
                    </IconButton>
                    {search && (
                        <IconButton onClick={handleClear}>
                        <ClearIcon />
                        </IconButton>
                    )}
                    </InputAdornment>
                ),
                }}
            />

            <Box
                sx={{
                display: "flex",
                gap: 2,
                backgroundColor: colors.paper,
                borderRadius: 3,
                padding: 1,
                boxShadow: `2px 2px 8px ${colors.shadow}`,
                }}
            >
                <Button
                onClick={() => setMostrarRegistrarFactura(true)}
                variant="contained"
                sx={{
                    backgroundColor: colors.accent,
                    "&:hover": { backgroundColor: colors.buttonHover },
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: "bold",
                    boxShadow: `2px 2px 6px ${colors.shadow}`,
                }}
                >
                Registrar factura
                </Button>
                <Button
                variant="contained"
                onClick={handleListar}
                sx={{
                    backgroundColor: colors.button,
                    "&:hover": { backgroundColor: colors.buttonHover },
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: "bold",
                    boxShadow: `2px 2px 6px ${colors.shadow}`,
                }}
                >
                Ver todas las facturas
                </Button>
            </Box>
            </Stack>

            <Divider sx={{ borderColor: colors.border, mb: 3 }} />

            <Box sx={{ backgroundColor: colors.selected, borderRadius: 3, p: 3, maxHeight: 500, overflowY: "auto" }}>
            {filtered.length === 0 ? (
                <Typography variant="body1" color="textSecondary">
                No hay facturas encontradas.
                </Typography>
            ) : (
                filtered.map((factura) => (
                <Card
                    key={factura.id_numeroFactura}
                    variant="outlined"
                    sx={{
                    mb: 2,
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: `2px 2px 6px ${colors.shadow}`,
                    }}
                >
                    <CardContent sx={{ p: 0 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <ReceiptIcon sx={{ color: colors.accent }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Factura #{factura.id_numeroFactura}
                        </Typography>
                    </Stack>
                    <Typography variant="body2">Fecha: {factura.fecha_emision}</Typography>
                    <Typography variant="body2">Método de pago: {factura.metodo_pago}</Typography>
                    <Typography variant="body2">Cantidad: {factura.cantidadProduct}</Typography>
                    <Typography variant="body2">Total: ${factura.precio_total}</Typography>
                    <Typography variant="body2" sx={{ color: colors.accent, mt: 1 }}>
                        Cliente: {factura.cliente?.nombre} {factura.cliente?.apellido}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        <strong>Pagado:</strong> {factura.estado ? "Sí" : "No"}
                    </Typography>
                    </CardContent>

                    <Stack spacing={1} alignItems="center">
                    {factura.estado ? (
                        <>
                        <Button
                            variant="contained"
                            disabled
                            sx={{ backgroundColor: "#a5a5a5", color: "#fff", cursor: "default", textTransform: "none" }}
                        >
                            Cobrado ✅
                        </Button>
                        <Tooltip title="Descargar detalle de factura">
                            <IconButton color="primary" onClick={() => handleOpenInvoiceDetail(factura)}>
                            <DownloadIcon />
                            </IconButton>
                        </Tooltip>
                        </>
                    ) : (
                        <Tooltip title="Cobrar factura">
                        <IconButton color="success" onClick={() => handleCobrar(factura.id_numeroFactura)}>
                            💲
                        </IconButton>
                        </Tooltip>
                    )}
                    <Tooltip title="Eliminar factura">
                        <IconButton color="error" onClick={() => handleEliminar(factura.id_numeroFactura)}>
                        <DeleteIcon />
                        </IconButton>
                    </Tooltip>
                    </Stack>
                </Card>
                ))
            )}
            </Box>
        </Card>

        <Snackbar
            open={snackbar.open}
            autoHideDuration={4000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
            <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
            {snackbar.message}
            </Alert>
        </Snackbar>
        <Dialog
            open={modalOpen}
            onClose={handleCloseModal}
            maxWidth="sm"
            fullWidth
            PaperProps={{
            sx: {
                backgroundColor: colors.paper,
                borderRadius: 3,
                boxShadow: `4px 4px 12px ${colors.shadow}`,
            },
            }}
        >
            <DialogTitle
            sx={{
                backgroundColor: colors.heading,
                color: "#fff",
                textAlign: "center",
                fontWeight: "bold",
            }}
            >
            <ReceiptIcon sx={{ mr: 1, verticalAlign: "middle" }} />
            Detalle de Factura
            </DialogTitle>

            <DialogContent sx={{ p: 3 }}>
            {selectedFactura && (
                <Box
                sx={{
                    backgroundColor: "#fff",
                    p: 3,
                    borderRadius: 2,
                    border: `2px dashed ${colors.border}`,
                    fontFamily: "monospace",
                }}
                >
                <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                    ═══════════════════════════
                </Typography>
                <Typography variant="h6" sx={{ textAlign: "center", mb: 2, fontWeight: "bold" }}>
                    TICKET DE COMPRA
                </Typography>
                <Typography variant="h6" sx={{ textAlign: "center", mb: 3, fontWeight: "bold" }}>
                    ═══════════════════════════
                </Typography>

                <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Factura #:</strong> {selectedFactura.id_numeroFactura}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Fecha:</strong> {selectedFactura.fecha_emision}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Cliente:</strong> {selectedFactura.cliente?.nombre} {selectedFactura.cliente?.apellido}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                    <strong>Método de pago:</strong> {selectedFactura.metodo_pago}
                </Typography>

                <Divider sx={{ my: 2, borderStyle: "dashed" }} />

                <Typography variant="body2" sx={{ mb: 2, fontWeight: "bold" }}>
                    PRODUCTOS:
                </Typography>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <span>Cantidad de productos:</span>
                    <span>{selectedFactura.cantidadProduct}</span>
                    </Typography>
                    <Typography variant="body2" sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <span>Precio unitario:</span>
                    <span>${(selectedFactura.precio_total / selectedFactura.cantidadProduct).toFixed(2)}</span>
                    </Typography>
                </Box>

                <Divider sx={{ my: 2, borderStyle: "dashed" }} />

                <Typography variant="h6" sx={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
                    <span>TOTAL:</span>
                    <span>${selectedFactura.precio_total}</span>
                </Typography>

                <Typography variant="body2" sx={{ textAlign: "center", mt: 2, color: colors.accent }}>
                    Estado: PAGADO ✅
                </Typography>

                <Typography variant="body2" sx={{ textAlign: "center", mt: 3, fontSize: "0.8rem" }}>
                    ═══════════════════════════
                </Typography>
                <Typography variant="body2" sx={{ textAlign: "center", fontSize: "0.8rem" }}>
                    ¡Gracias por su compra!
                </Typography>
                <Typography variant="body2" sx={{ textAlign: "center", fontSize: "0.8rem" }}>
                    ═══════════════════════════
                </Typography>
                </Box>
            )}
            </DialogContent>

            <DialogActions sx={{ p: 2, justifyContent: "center" }}>
            <Button
                onClick={handleCloseModal}
                variant="contained"
                sx={{
                backgroundColor: colors.button,
                "&:hover": { backgroundColor: colors.buttonHover },
                borderRadius: 2,
                px: 4,
                }}
            >
                Cerrar
            </Button>
            </DialogActions>
        </Dialog>
        </Box>
    )
    }

    export default MostrarFacE