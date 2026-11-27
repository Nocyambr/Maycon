import React from 'react';
import './Header.css';
import logoImg from '../assets/logo.png';

function Header({ mudarPagina, paginaAtual, termoBusca, setTermoBusca }) {
  return (
    <header className="headerContainer">
      <div className="logoArea" onClick={() => mudarPagina('inicio')} style={{ cursor: 'pointer' }}>
        <img src={logoImg} alt="Logo P.R.I.M.O.S" className="logoImagem" />

        <div>
          <h1 className="logoTitulo">P.R.I.M.O.S</h1>
          <p className="logoSubtitulo">A Melhor Pastelaria</p>
        </div>
      </div>

      <nav className="navMenu" aria-label="Navegação principal">
        <button
          type="button"
          className={`navLink ${paginaAtual === 'inicio' ? 'navLinkAtivo' : ''}`}
          onClick={() => mudarPagina('inicio')}
        >
          Início
        </button>
        <button
          type="button"
          className={`navLink ${paginaAtual === 'cardapio' ? 'navLinkAtivo' : ''}`}
          onClick={() => mudarPagina('cardapio')}
        >
          Cardápio
        </button>
        <button
          type="button"
          className={`navLink ${paginaAtual === 'sobre' ? 'navLinkAtivo' : ''}`}
          onClick={() => mudarPagina('sobre')}
        >
          Sobre Nós
        </button>
      </nav>

      <div className="buscaContainer">
        <input
          type="text"
          placeholder="Qual pastel você deseja?"
          className="buscaInput"
          aria-label="Buscar pastel no cardápio"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
        />
        <button
          type="button"
          className="buscaBotao"
          aria-label="Ir para o cardápio"
          onClick={() => {
            if (paginaAtual !== 'cardapio') mudarPagina('cardapio');
          }}
        >
          🔍
        </button>
      </div>
    </header>
  );
}

export default Header;
