import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './IndexPage';
import Login from './Login';
import Inicio from './Inicio';
import InicioEmpleado from "./InicioEmpleado";
import CafeCatalog from "./VistaProductos";
import Factura from './Factura';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndexPage />} /> 
        <Route path="/Login" element={<Login />} /> 
        <Route path="/Inicio" element={<Inicio />} /> 
        <Route path="/InicioEmpleado" element= {<InicioEmpleado/>}  />
        <Route path="/VistaProducto" element = {<CafeCatalog/>}/>
        <Route path='/Factu' element={<Factura/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;


