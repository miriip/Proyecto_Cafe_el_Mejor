import axios from 'axios';

export const AUTH_URL = 'http://localhost:5085/api'; //Pongan https o http y el numero del local


export const login = async ({ nombreUsuario, clave }) => {
    const response = await axios.post(`${AUTH_URL}/Usuario/Autenticar`, {
        nombreUsuario,
        clave
    });
    return response.data;
};

export const getClientes = async () => {
    try {
        const response = await axios.get(`${AUTH_URL}/Cliente`);
        return response.data;
    } catch (error) {
        console.error('Error al obtener clientes:', error);
        throw error;
    }
};

// Obtener un cliente por ID
export const getClienteById = async (dni) => {
    try {
        const response = await axios.get(`${AUTH_URL}/Cliente/${dni}`);
        return response.data;
    } catch (error) {
        console.error(`Error al obtener cliente con ID ${dni}:`, error);
        throw error;
    }
};

// Crear un nuevo cliente
export const createCliente = async (cliente) => {
    try {
        const response = await axios.post(`${AUTH_URL}/Cliente`, cliente);
        return response.data;
    } catch (error) {
        console.error('Error al crear cliente:', error);
        throw error;
    }
};

// Actualizar un cliente existente
    export const updateCliente = async (dni, cliente) => {
    try {
        await axios.put(`${AUTH_URL}/Cliente/${dni}`, cliente);
    } catch (error) {
        console.error(`Error al actualizar cliente con ID ${dni}:`, error);
        throw error;
    }
};

// Eliminar un cliente
    export const deleteCliente = async (dni) => {
    try {
        await axios.delete(`${AUTH_URL}/Cliente/${dni}`);
    } catch (error) {
        console.error(`Error al eliminar cliente con ID ${dni}:`, error);
        throw error;
    }
    };