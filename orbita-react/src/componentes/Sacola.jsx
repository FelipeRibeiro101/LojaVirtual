import React from "react";
import { formatarPreco, totalCentavos } from "../servicos/carrinho.js";

export default function Sacola({
  itens,
  nome,
  email,
  ocupado,
  aoMudarNome,
  aoMudarEmail,
  aoAlterar,
  aoRemover,
  aoEnviar,
}) {
  if (itens.length === 0) {
    return <p className="vazio">Sua sacola está vazia.</p>;
  }

  return (
    <>
      <ul className="lista-sacola">
        {itens.map((i) => (
          <li key={i.produto.id}>
            <div>
              <strong>{i.produto.nome}</strong>
              <span>{formatarPreco(i.produto.preco_centavos)}</span>
            </div>
            <div className="quantidade">
              <button
                className="botao-pequeno"
                aria-label={`Diminuir quantidade de ${i.produto.nome}`}
                onClick={() => aoAlterar(i.produto.id, i.quantidade - 1)}
              >
                −
              </button>
              <span aria-live="polite">{i.quantidade}</span>
              <button
                className="botao-pequeno"
                aria-label={`Aumentar quantidade de ${i.produto.nome}`}
                onClick={() => aoAlterar(i.produto.id, i.quantidade + 1)}
              >
                +
              </button>
              <button className="botao-link" onClick={() => aoRemover(i.produto.id)}>
                Remover
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p className="total">
        Total: <strong>{formatarPreco(totalCentavos(itens))}</strong>
      </p>

      <form onSubmit={aoEnviar} className="formulario">
        <label>
          Nome
          <input required maxLength={100} value={nome} onChange={(e) => aoMudarNome(e.target.value)} />
        </label>
        <label>
          E-mail
          <input
            required
            type="email"
            maxLength={150}
            value={email}
            onChange={(e) => aoMudarEmail(e.target.value)}
          />
        </label>
        <button className="botao" type="submit" disabled={ocupado}>
          {ocupado ? "Enviando..." : "Criar pedido"}
        </button>
      </form>
    </>
  );
}