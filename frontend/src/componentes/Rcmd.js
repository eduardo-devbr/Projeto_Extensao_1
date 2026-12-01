/* Rcmd - Recomendacao*/
import { useEffect, useState } from 'react';
import holder from '../assets/holder.jpg';

const buscar3livros = (livros) => {
        if (!Array.isArray(livros) || livros.length === 0) return [];

        const livrosEscolhidos = [];
        const limite = Math.min(3, livros.length);

        while (livrosEscolhidos.length < limite) {
            for (const l of livros) {
                const random = Math.floor(Math.random() * 11);

                if (random >= 6 && !livrosEscolhidos.includes(l)) {
                    livrosEscolhidos.push(l);
                    if (livrosEscolhidos.length === limite) break;
                }
            }
        }

        return livrosEscolhidos;
    }

const Rcmd = ({campoCliente, clientes, adicionar, livros=[]}) => {
    const [escolhidos, setEscolhidos] = useState([])
    const valido = () =>{
        let check = false;
        for (const c of clientes) { if (campoCliente === c.nome) { check = true; break; } } 
        return check;
    }

    useEffect(() => {
        if (livros.length > 0) {
        // roda assim que `livros` deixa de estar vazio
        const sorteadas = buscar3livros(livros);
        setEscolhidos(sorteadas);
        }
    }, [livros]);

    return(
        <section className='rcmd' style={{alignSelf: "flex-end", marginBottom: "90px"}}>
            {valido() ? (<div className='rcmd-imgs flexc'><span style={{flex: "0 0 20%"}}>sugestões para o cliente</span><div style={{flex: "0 0 80%"}}> {escolhidos.map((l) => (<img key={l.id} src={holder} alt='' onClick={() => {adicionar(l.id)}}/>))}</div></div>) 
            : (<div className='rcmd-vazio'><h3>Sem sugestões</h3><span>Digite um nome válido de cliente registrado</span></div>)}
        </section>
    )
}

export default Rcmd;