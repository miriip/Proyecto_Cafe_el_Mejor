// useClientForm.js
import { useState } from "react"

export default function useClientForm() {
  const [formOpen, setFormOpen] = useState(false)
  const [clienteActual, setClienteEnEdicion] = useState(null)

  const openClientForm = (cliente = null) => {
    setClienteEnEdicion(cliente)
    setFormOpen(true)
  }
  const closeClientForm = () => {
    setFormOpen(false)
    setClienteEnEdicion(null)
  }

  return {
    formOpen,
    clienteActual,
    openClientForm,
    closeClientForm,
    setClienteEnEdicion,
  }
}
