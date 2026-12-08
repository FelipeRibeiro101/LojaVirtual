import React from "react";
import { formatarPreco } from "../servicos/carrinho.js";

export default function Pagamento({ pedido, ocupado, aoPagar, aoNovaCompra }) {
  return (
    <div className="pedido" role="status">
      <p>
        Pedido <code>{pedido.codigo}</code>
      </p>
      <p>
        Situação: <strong className={`status status-${pedido.status}`}>{pedido.status}</strong>
      </p>
      <ul>
        {pedido.itens.map((i) => (
          <li key={i.produto_id}>
            {i.quantidade}x {i.nome}
          </li>
        ))}
      </ul>
      <p className="total">
        Total: <strong>{formatarPreco(pedido.total_centavos)}</strong>
      </p>

      {pedido.status === "pago" ? (
        <>
          <p>Pagamento aprovado. Obrigado pela compra!</p>
          <button className="botao" onClick={aoNovaCompra}>
            Nova compra
          </button>
        </>
      ) : (
        <>
          {pedido.status === "recusado" && (
            <p className="aviso">Pagamento recusado. Você pode tentar novamente.</p>
          )}
          <p className="nota">Simulação: nenhum dado de cartão é usado.</p>
          <div className="acoes">
            <button className="botao" disabled={ocupado} onClick={() => aoPagar("aprovado")}>
              Simular aprovação
            </button>
            <button className="botao botao-secundario" disabled={ocupado} onClick={() => aoPagar("recusado")}>
              Simular recusa
            </button>
          </div>
        </>
      )}
    </div>
  );
}