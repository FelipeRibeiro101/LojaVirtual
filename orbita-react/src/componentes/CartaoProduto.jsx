import React from "react";
import { formatarPreco } from "../servicos/carrinho.js";
import { obterImagem } from "../imagens.js";

export default function CartaoProduto({ produto, aoAdicionar, aoVerDetalhe }) {
  const semEstoque = produto.estoque < 1;
  const imagem = obterImagem(produto);

  return (
    <article className="cartao">
      {imagem && (
        <img className="cartao-foto" src={imagem} alt={produto.nome} loading="lazy" />
      )}
      <p className="cartao-categoria">{produto.categoria}</p>
      <h3>{produto.nome}</h3>
      <p className="cartao-preco">{formatarPreco(produto.preco_centavos)}</p>
      <p className="cartao-estoque">
        {semEstoque ? "Sem estoque" : `${produto.estoque} em estoque`}
      </p>
      <div className="acoes cartao-acoes">
        <button
          className="botao botao-secundario"
          onClick={() => aoVerDetalhe(produto)}
          aria-label={`Ver detalhes de ${produto.nome}`}
        >
          Detalhes
        </button>
        <button
          className="botao"
          disabled={semEstoque}
          onClick={() => aoAdicionar(produto)}
          aria-label={`Adicionar ${produto.nome} à sacola`}
        >
          {semEstoque ? "Indisponível" : "Adicionar"}
        </button>
      </div>
    </article>
  );
}