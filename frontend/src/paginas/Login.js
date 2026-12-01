import Header from '../componentes/Header';

const handleLogin = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const user = form.elements.user.value.trim();
    const senha = form.elements.senha.value.trim();

    alert(`Dados recuperados:\n Usuário: ${user}\nSenha: ${senha}`);
}

const Login = () => {

    return (
        <>
        <Header />
        <main className='page'>
            <form className='form-card form2 form-login' onSubmit={handleLogin} style={{width: "40%", justifySelf: "center", marginTop: "10vh"}}>
                <div className='mb10'><label for="user" >Usuário <br/><input type="text" size={40} name='user'/> </label> </div>
                <div style={{marginBottom: "20px"}}><label for="senha">Senha <br/><input type="password" name='senha' size={40}/></label></div>
                <div><button className='primary-btn' type='submit'>Autenticar</button></div>
            </form>
        </main>
        </>
    )
}

export default Login;