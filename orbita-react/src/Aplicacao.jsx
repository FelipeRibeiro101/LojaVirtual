import React, { useEffect, useMemo, useState } from "react";
import { listarProdutos, buscarProduto, criarPedido, simularPagamento } from "./servicos/api.js";
import { adicionarItem, alterarQuantidade, removerItem } from "./servicos/carrinho.js";
import { LOJA } from "./config.js";
import Cabecalho from "./componentes/Cabecalho.jsx";
import Filtros from "./componentes/Filtros.jsx";
import CartaoProduto from "./componentes/CartaoProduto.jsx";
import Detalhe from "./componentes/Detalhe.jsx";
import Sacola from "./componentes/Sacola.jsx";
import Pagamento from "./componentes/Pagamento.jsx";

export default function Aplicacao() {
  const [produtos, definirProdutos] = useState([]);
  const [carregando, definirCarregando] = useState(true);
  const [erro, definirErro] = useState("");
  const [busca, definirBusca] = useState("");
  const [categoria, definirCategoria] = useState("todas");
  const [itens, definirItens] = useState([]);
  const [nome, definirNome] = useState("");
  const [email, definirEmail] = useState("");
  const [pedido, definirPedido] = useState(null);
  const [ocupado, definirOcupado] = useState(false);
  const [aviso, definirAviso] = useState("");

  // Detalhe do produto
  const [detalheAberto, definirDetalheAberto] = useState(false);
  const [detalhe, definirDetalhe] = useState(null);
  const [detalheCarregando, definirDetalheCarregando] = useState(false);
  const [detalheErro, definirDetalheErro] = useState("");

  async function carregar() {
    try {
      definirCarregando(true);
      definirErro("");
      definirProdutos(await listarProdutos());
    } catch (e) {
      definirErro(e.message);
    } finally {
      definirCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function abrirDetalhe(produto) {
    definirDetalheAberto(true);
    definirDetalhe(null);
    definirDetalheErro("");
    definirDetalheCarregando(true);
    try {
      definirDetalhe(await buscarProduto(produto.id));
    } catch (e) {
      definirDetalheErro(e.message);
    } finally {
      definirDetalheCarregando(false);
    }
  }

  function fecharDetalhe() {
    definirDetalheAberto(false);
  }

  const categorias = useMemo(
    () => ["todas", ...new Set(produtos.map((p) => p.categoria))],
    [produtos]
  );

  const filtrados = produtos.filter(
    (p) =>
      (categoria === "todas" || p.categoria === categoria) &&
      p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const quantidadeNaSacola = itens.reduce((soma, i) => soma + i.quantidade, 0);

  function adicionar(produto) {
    definirItens((atual) => adicionarItem(atual, produto));
  }

  async function finalizar(e) {
    e.preventDefault();
    try {
      definirOcupado(true);
      definirAviso("");
      definirPedido(await criarPedido({ nome, email, itens }));
    } catch (err) {
      definirAviso(err.message);
    } finally {
      definirOcupado(false);
    }
  }

  async function pagar(resultado) {
    try {
      definirOcupado(true);
      definirAviso("");
      const atualizado = await simularPagamento(pedido.codigo, resultado);
      definirPedido(atualizado);
      if (atualizado.status === "pago") {
        definirItens([]);
        carregar();
      }
    } catch (err) {
      definirAviso(err.message);
    } finally {
      definirOcupado(false);
    }
  }

  function novaCompra() {
    definirPedido(null);
    definirItens([]);
    definirAviso("");
  }

  return (
    <>
      <Cabecalho nome={LOJA.nome} descricao={LOJA.descricao} quantidade={quantidadeNaSacola} />

      <div className="layout">
        <main>
          <Filtros
            busca={busca}
            aoBuscar={definirBusca}
            categoria={categoria}
            categorias={categorias}
            aoMudarCategoria={definirCategoria}
          />

          {carregando && <p role="status">Carregando produtos...</p>}
          {erro && (
            <p role="alert" className="aviso">
              Não foi possível carregar: {erro}{" "}
              <button className="botao-link" onClick={carregar}>
                Tentar de novo
              </button>
            </p>
          )}
          {!carregando && !erro && filtrados.length === 0 && (
            <p className="vazio">Nenhum produto encontrado.</p>
          )}

          <section className="grade" aria-label="Produtos">
            {filtrados.map((p) => (
              <CartaoProduto key={p.id} produto={p} aoAdicionar={adicionar} aoVerDetalhe={abrirDetalhe} />
            ))}
          </section>
        </main>

        <aside id="sacola" className="painel" aria-label="Sacola e pagamento">
          <h2>{pedido ? "Seu pedido" : "Sacola"}</h2>
          {pedido ? (
            <Pagamento pedido={pedido} ocupado={ocupado} aoPagar={pagar} aoNovaCompra={novaCompra} />
          ) : (
            <Sacola
              itens={itens}
              nome={nome}
              email={email}
              ocupado={ocupado}
              aoMudarNome={definirNome}
              aoMudarEmail={definirEmail}
              aoAlterar={(id, q) => definirItens((a) => alterarQuantidade(a, id, q))}
              aoRemover={(id) => definirItens((a) => removerItem(a, id))}
              aoEnviar={finalizar}
            />
          )}
          {aviso && (
            <p role="alert" className="aviso">
              {aviso}
            </p>
          )}
        </aside>
      </div>

      {detalheAberto && (
        <Detalhe
          produto={detalhe}
          carregando={detalheCarregando}
          erro={detalheErro}
          aoFechar={fecharDetalhe}
          aoAdicionar={adicionar}
        />
      )}

      <footer className="rodape">{LOJA.rodape}</footer>
    </>
  );
}