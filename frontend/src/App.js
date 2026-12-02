import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Livros from './paginas/Livros';
import Dashboard from './paginas/Dashboard';
import Clientes from './paginas/Clientes';
import CadastroLivro from './paginas/CadastroLivro';
import EditarLivro from './paginas/EditarLivro';
import Log from "./paginas/Log"
import Login from './paginas/Login';
import Venda from './paginas/Venda';
import FormCliente from './paginas/FormCliente';
import { useState } from 'react';

function App() {
  const [conta, setConta] = useState({})

  {/* atualmente todas as páginas precisam do props 'conta' por conta do login mas qualquer coisa pra colocar o header aqui ao invés de todas as páginas*/}
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Livros conta={conta} />} />
        <Route path="/login" element={<Login setConta={setConta} conta={conta}/>} />
        <Route path="/venda" element={<Venda conta={conta} />} />
        <Route path="/log" element={<Log conta={conta} />} />
        <Route path="/livros" element={<Livros conta={conta} />} />
        <Route path="/dashboard" element={<Dashboard conta={conta} />} />
        <Route path="/clientes" element={<Clientes conta={conta} />} />
        <Route path="/clientes/novo" element={<FormCliente conta={conta} />} />
        <Route path="/clientes/:id/editar" element={<FormCliente conta={conta} />} />
        <Route path="/livros/novo" element={<CadastroLivro conta={conta} />} />
        <Route path="/livros/:id/editar" element={<EditarLivro conta={conta} />} />
        <Route path="*" element={<Navigate to="/livros" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;