import { useState, useEffect } from 'react';
import Header from '../componentes/Header';
import Rcmd from '../componentes/Rcmd'
import { Link } from 'react-router-dom';
import holder from '../assets/holder.jpg';
import { listarLivros, listarClientes } from '../api';
 
const naoCadastrado = () => {const form = document.getElementById("form"); form.elements.cliente.disabled = form.elements.scliente.checked; if (form.elements.scliente.checked) form.elements.cliente.value = ""}
 
const Venda = ({conta}) =>{
    const [livros, setLivros] = useState([]);
    const [clientes, setClientes] = useState([]);
 
    /*busca cliente*/
    const [buscaCliente, setBuscaCliente] = useState('');
    const [inputFocoC, setFococ] = useState(false);
    const [mouseNoC, setMouseNoc] = useState(false);
    const listacVisivel = inputFocoC || mouseNoC;

    /*busca livro*/
    const [buscaLivro, setBuscaLivro] = useState('');
    const [inputFocol, setFocol] = useState(false);
    const [mouseNol, setMouseNol] = useState(false);
    const listalVisivel = inputFocol || mouseNol;
    const [livrosAdicionados, setAdicionados] = useState([])

    useEffect(() => {
    listarLivros()
      .then(setLivros)
      .catch(() => console.log('Não foi possível carregar os livros.'));
    listarClientes()
      .then(setClientes)
      .catch(() => console.log('Não foi possível carregar os clientes.'));
    }, []);

    const salvar = (e) =>{
        e.preventDefault();
        
        //simulando, terminar com banco
        alert("Venda registrada!"); setBuscaCliente(""); setBuscaLivro(""); setAdicionados([])
    }

    const livrosFiltrados = () =>{
        let filt = [];
        if (buscaLivro.trim().length >= 2 && livros.length > 0){
            filt = livros.filter((livro) => 
            `${livro.titulo} ${livro.autor}`.toLowerCase()
            .includes(buscaLivro.trim().toLowerCase()));
        };
        return filt;
    }
    const clientesFiltrados = () =>{
        let filt = []
        if (buscaCliente.length >= 2 && clientes.length > 0) filt = clientes.filter((c) => c.nome.toLowerCase().includes(buscaCliente.trim().toLowerCase()));
        return filt;
    }
 
    const escolherCliente = (c) =>{
        const form = document.getElementById("form"); form.elements.cliente.value = c.nome;
        setBuscaCliente(c.nome); setMouseNoc(false);
    }
 
    const semCadastro = () =>{naoCadastrado(); setBuscaCliente('');}
 
    const adicionar = (id) =>{
        setAdicionados((livrosAdicionados) => [...livrosAdicionados, livros.find((l) => l.id === id)]);
        setBuscaLivro('');
        setMouseNol(false)
    }
    const remover = (id) => {
        setAdicionados((livrosAdicionados) => {
        const idx = livrosAdicionados.findIndex((l) => l.id === id);
        if (idx === -1) return livrosAdicionados;

        // JS moderno (ES2023+): retorna novo array sem alterar o original
        return livrosAdicionados.toSpliced(idx, 1);
        });
    };
 
    return(
    <>
    <Header conta={conta}/>
    <main className="page">
        <div className="page-heading">
          <div>
            <span className="eyebrow">VENDAS</span>
            <h1>Nova venda</h1>
            <p>Registre o exercicio de uma nova venda.</p>
          </div>
        </div>
 
        <div className="venda-layout">
            <form className="form-card form2" id='form' onSubmit={salvar}>
                <div className='mb10 flexr' style={{gap: "8px"}}>
                    <div style={{flex: "0 0 70%", position: listacVisivel ? "relative" : "static"}}>
                        <label>Cliente<br/> <input type="text" placeholder="Digite para buscar..." name='cliente' onChange={() => {setBuscaCliente(document.getElementById("form").elements.cliente.value)}} onFocus={() => {setFococ(true)}} onBlur={() => {setFococ(false)}} className='w100' /> </label>
                        <div className='busca busca-cliente' style={{ display: listacVisivel ? "flex" : "none"}}>
                        {clientesFiltrados().map((c) => (<div key={c.id} onClick={() => escolherCliente(c)} onMouseEnter={() => setMouseNoc(true)} onMouseLeave={() => setMouseNoc(false)}><p>{c.nome}</p></div>))}
                        </div>
                    </div>
 
                    <div style={{alignItems: "center", flex: "0 0 30%", display: "flex", justifyContent: "center", gap: "5px", paddingTop:"30px"}} ><input type='checkbox' name='scliente' style={{transform: "scale(1.6)"}} onChange={semCadastro}/> <label>cliente não cadastrado</label></div>
                </div>
 
                <div className='mb10'><label>Pagamento<br/> <select required name='senha' className='w100'><option value={"cash"}>Dinheiro</option> <option value={"pix"}>Pix</option> <option value={"cred"}>Cartão(crédito)</option> <option value={"deb"}>Cartão(débito)</option> </select> </label></div>
 
                <div className='flexr' style={{gap: "8px"}}>
                    <div style={{flex: "0 0 80%", position: listalVisivel ? "relative" : "static"}}>
                        <label>Livros<br/> <input name='livro' className='w100' placeholder="Digite nome ou autor..." value={buscaLivro} onChange={e => setBuscaLivro(e.target.value)} onFocus={() => {setFocol(true)}} onBlur={() => {setFocol(false)}}/> </label>
                        <div className='busca busca-livro' style={{marginTop: "-10px", display: listalVisivel ? "flex" : "none"}} onMouseEnter={() => setMouseNol(true)}onMouseLeave={() => setMouseNol(false)}>
                        {livrosFiltrados().map((l) => (<div key={l.id} onClick={() => adicionar(l.id)}><p>{l.titulo}</p></div>))}
                    </div>

                    </div>
                    <div style={{flex: "0 0 20%", justifyItems:"center"}}>
                    <h3 style={{marginTop:"33px"}}>R$ {livrosAdicionados.length === 0 ? ("00,00") : livrosAdicionados.reduce((total, livro) => total + Number(livro.preco || 0), 0).toFixed(2)}</h3></div>
                </div>
 
                <fieldset> <legend style={{fontSize: "12px", fontWeight: "700"}}>selecionados</legend> <section className='venda-box'> 
                {livrosAdicionados.map(l => (<div className='venda-item' key={l.id}><img src={l.imagem || holder} alt='imagem livro' /> <button className='primary-btn' type="button" onClick={() => remover(l.id)} style={{fontSize: "9px", padding: "6px", borderRadius: "0"}}>X</button> </div>))} 
                {livrosAdicionados.length === 0 && (<div style={{width: "100%", alignContent:"center", justifyItems:"center"}}><h3 className='vazio'>Adicione um livro</h3></div>)} </section></fieldset>
 
                <div className="form-actions">
                    <Link to="/livros" className="back-link">Cancelar</Link>
                    <button className="primary-btn" type="submit">Registrar</button>
                </div>
            </form>

            {/* Rcmd - recomendações */}
            <Rcmd adicionar={adicionar} campoCliente={buscaCliente} clientes={clientes} livros={livros}/>
        </div>
    </main>
    </>
    )
}
 
export default Venda;