import React, { useEffect } from "react";
import { formatarPreco } from "../servicos/carrinho.js";
import { obterImagem } from "../imagens.js";

export default function Detalhe({ produto, carregando, erro, aoFechar, aoAdicionar }) {
  useEffect(() => {
    function aoTeclar(e) {
      if (e.key === "Escape") aoFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aoFechar]);

  const semEstoque = produto && produto.estoque < 1;
  const imagem = produto ? obterImagem(produto) : null;

  return (
    <div className="fundo-modal" onClick={aoFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Detalhe do produto"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-fechar" onClick={aoFechar} aria-label="Fechar detalhe">
          ×
        </button>

        {carregando && <p role="status">Carregando detalhe...</p>}
        {erro && <p role="alert" className="aviso">{erro}</p>}

        {produto && (
          <>
            {imagem && <img className="detalhe-foto" src={imagem} alt={produto.nome} />}
            <p className="cartao-categoria">{produto.categoria}</p>
            <h2>{produto.nome}</h2>
            {produto.descricao && <p>{produto.descricao}</p>}
            <p className="cartao-preco">{formatarPreco(produto.preco_centavos)}</p>
            <p className="cartao-estoque">
              {semEstoque ? "Sem estoque" : `${produto.estoque} unidade(s) em estoque`}
            </p>
            <div className="acoes">
              <button
                className="botao"
                disabled={semEstoque}
                onClick={() => {
                  aoAdicionar(produto);
                  aoFechar();
                }}
              >
                {semEstoque ? "Indisponível" : "Adicionar à sacola"}
              </button>
              <button className="botao botao-secundario" onClick={aoFechar}>
                Voltar ao catálogo
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}