import axios from 'axios';

const API_URL = 'http://localhost:5230/api'; 

export const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' }
});

export const UsuarioService = {
    // Actualizamos esta función para que reciba y arme la URL con los filtros
    getUsuarios: (page = 1, pageSize = 10, searchField = '', searchTerm = '') => {
        let url = `/Usuarios?pageNumber=${page}&pageSize=${pageSize}`;
        
        // Dependiendo de lo que el usuario elija en la barra, mandamos el parámetro correcto
        if (searchTerm) {
            if (searchField === 'nombre') url += `&nombre=${searchTerm}`;
            if (searchField === 'email') url += `&email=${searchTerm}`;
            if (searchField === 'usId') url += `&usId=${searchTerm}`;
            if (searchField === 'empresaId') url += `&empresaId=${searchTerm}`;
        }
        
        return api.get(url);
    },
    getUsuarioById: (empresaId, usId) => api.get(`/Usuarios/${empresaId}/${usId}`),
    createUsuario: (data) => api.post('/Usuarios', data),
    updateUsuario: (empresaId, usId, data) => api.put(`/Usuarios/${empresaId}/${usId}`, data),
    deleteUsuario: (empresaId, usId) => api.delete(`/Usuarios/${empresaId}/${usId}`)
};