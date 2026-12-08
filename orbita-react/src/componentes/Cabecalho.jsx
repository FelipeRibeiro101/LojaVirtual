import React from "react";

export default function Cabecalho({ nome, descricao, quantidade }) {
  return (
    <header className="cabecalho">
      <div>
        <h1>{nome}</h1>
        <p>{descricao}</p>
      </div>
      <a className="sacola-resumo" href="#sacola" aria-label={`Ir para a sacola, ${quantidade} item(ns)`}>
        Sacola <span>{quantidade}</span>
      </a>
    </header>
  );
}