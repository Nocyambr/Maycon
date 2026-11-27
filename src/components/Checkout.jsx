import React, { useEffect, useState } from 'react';
import './Checkout.css';

function parseBrl(precoStr) {
  const match = String(precoStr || '').match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return null;
  const parsed = Number.parseFloat(match[1].replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

function formatBrl(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function Checkout({ produto, fechar, aoFinalizarSucesso }) {
  const [pedidoConcluido, setPedidoConcluido] = useState(false);
  const [quantidade, setQuantidade] = useState(1);
  const finalizarSucesso = typeof aoFinalizarSucesso === 'function' ? aoFinalizarSucesso : fechar;

  useEffect(() => {
    if (!produto) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape' && !pedidoConcluido) {
        fechar();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fechar, pedidoConcluido, produto]);

  useEffect(() => {
    if (!pedidoConcluido) return undefined;

    const tempoSucesso = setTimeout(() => {
      setPedidoConcluido(false);
      finalizarSucesso();
    }, 3000);

    return () => clearTimeout(tempoSucesso);
  }, [finalizarSucesso, pedidoConcluido]);

  if (!produto) return null;

  const precoUnitario = parseBrl(produto.preco);
  const totalFormatado =
    precoUnitario !== null ? formatBrl(precoUnitario * quantidade) : produto.preco;

  function handleFechar() {
    setPedidoConcluido(false);
    fechar();
  }

  function handleConfirmar(e) {
    e.preventDefault();
    setPedidoConcluido(true);
  }

  if (pedidoConcluido) {
    return (
      <div className="sucessoOverlay" role="status" aria-live="polite">
        <div className="sucessoConteudo">
          <div className="sucessoIcone">✓</div>
          <h2>Compra confirmada!</h2>
          <p>
            {quantidade}x {produto.nome} · Seu pedido já está sendo preparado.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="modalOverlay" onClick={handleFechar}>
      <div className="modalConteudo" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="botaoFechar" aria-label="Fechar checkout" onClick={handleFechar}>
          &times;
        </button>

        <div className="checkoutCorpo">
          <img src={produto.imagem} alt={produto.nome} className="imgCheckout" />

          <div className="infoCheckout">
            <h2>Finalizar Pedido</h2>
            <h3>{produto.nome}</h3>
            <p className="precoCheckout">{totalFormatado}</p>

            <div className="qtdRow">
              <span>Quantidade:</span>
              <div className="qtdControls">
                <button
                  type="button"
                  aria-label="Diminuir quantidade"
                  onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{quantidade}</span>
                <button
                  type="button"
                  aria-label="Aumentar quantidade"
                  onClick={() => setQuantidade((q) => Math.min(20, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <form className="formCheckout" onSubmit={handleConfirmar}>
              <input type="text" placeholder="Seu nome completo" required />
              <input type="text" placeholder="Endereço de Entrega (Rua, Número, Bairro)" required />

              <select required defaultValue="">
                <option value="" disabled>Selecione a Forma de Pagamento</option>
                <option value="cartao">Cartão de Crédito / Débito</option>
                <option value="pix">Pix</option>
                <option value="dinheiro">Dinheiro</option>
              </select>

              <button type="submit" className="botaoConfirmar">
                Confirmar Pedido ({totalFormatado})
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
