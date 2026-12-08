import React from "react";

export default function Filtros({ busca, aoBuscar, categoria, categorias, aoMudarCategoria }) {
  return (
    <section className="filtros" aria-label="Filtros do catálogo">
      <label>
        Buscar
        <input
          type="search"
          placeholder="Nome do produto"
          value={busca}
          onChange={(e) => aoBuscar(e.target.value)}
        />
      </label>
      <label>
        Categoria
        <select value={categoria} onChange={(e) => aoMudarCategoria(e.target.value)}>
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c === "todas" ? "Todas" : c}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}