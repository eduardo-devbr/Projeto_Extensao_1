import { Link, useLocation } from 'react-router-dom';

const Header = ({conta = {}}) => {
  const location = useLocation();

  return (
    <header className="header">
      <Link to="/livros" className="logo-link">
        <div className="logo">
          <span className="logo-mark">SC</span>
          <div>
            <strong>Sebo do Cesar</strong>
            <small>Livros usados e raridades</small>
          </div>
        </div>
      </Link>

      {/*1-admin , 2-funcionario*/}
      <nav className="nav-links">
        {Object.keys(conta).length > 0 ? (
          conta.tipo === 1 ? (
          <>
          <Link className={location.pathname === '/livros' || location.pathname === '/' ? 'active' : ''} to="/livros">Catálogo</Link>
          <Link className={location.pathname === '/dashboard' ? 'active' : ''} to="/dashboard">Dashboard</Link>
          <Link className={location.pathname === '/clientes' ? 'active' : ''} to="/clientes">Clientes</Link>
          <Link className={location.pathname === '/log' ? 'active' : ''} to="/log">Registros</Link>
          <Link className="nav-management" to="/livros/novo">+ Novo livro</Link>
          <Link className="nav-venda" to="/venda">+ Registrar venda</Link>
          </>
          ) 
          : conta.tipo === 2 ? (
          <>
          <Link className={location.pathname === '/livros' || location.pathname === '/' ? 'active' : ''} to="/livros">Catálogo</Link>
          <Link className={location.pathname === '/clientes' ? 'active' : ''} to="/clientes">Clientes</Link>
          <Link className="nav-management" to="/livros/novo">+ Novo livro</Link>
          <Link className="nav-venda" to="/venda">+ Registrar venda</Link>
          </>
          )
          : null
        ) : (
          <>
          <Link className={location.pathname === '/livros' || location.pathname === '/' ? 'active' : ''} to="/livros">Catálogo</Link>
          <Link className={location.pathname === '/login' ? 'active' : ''} to="/login">Gestao</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
