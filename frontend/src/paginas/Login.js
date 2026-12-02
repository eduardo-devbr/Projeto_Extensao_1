import Header from '../componentes/Header';
import { useNavigate } from "react-router-dom";

//terminar isso junto com o banco
const contas = [{user: "admin", senha: "admin"}, {user: "func", senha: "func"}]

const Login = ({setConta, conta}) => {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.currentTarget; const user = form.elements.user.value.trim(); const senha = form.elements.senha.value.trim();

        console.log(`${user} ${senha}`)
        const c = contas.find((conta) => conta.user === user)
        if (c && c.senha === senha) {
            if (c.user === 'admin') {setConta({nome: "nomeTeste", tipo:1}); alert("Autenticado! Redirecionando"); navigate("/livros");}
            if (c.user === 'func') {setConta({nome: "nomeTeste", tipo:2}); alert("Autenticado! Redirecionando"); navigate("/livros");}
        } else alert("Credenciais invalidas!")
    }

    return (
        <>
        <Header conta={conta} />
        <main className='page'>
            <form className='form-card form2 form-login' onSubmit={handleLogin} style={{width: "40%", justifySelf: "center", marginTop: "10vh"}}>
                <div className='mb10'><label for="user" >Usuário <br/><input type="text" size={40} name='user' required/> </label> </div>
                <div style={{marginBottom: "20px"}}><label for="senha">Senha <br/><input type="password" name='senha' size={40} required/></label></div>
                <div><button className='primary-btn' type='submit'>Autenticar</button></div>
            </form>
        </main>
        </>
    )
}

export default Login;