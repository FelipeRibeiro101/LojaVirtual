const BASE = import.meta.env.VITE_ENDERECO_API;

async function requisitar(caminho, opcoes = {}) {
  const resposta = await fetch(`${BASE}${caminho}`, opcoes);
  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    throw new Error(dados?.mensagem || `Erro HTTP ${resposta.status}`);
  }
  return dados;
}

export function listarProdutos() {
  return requisitar("/api/produtos.php");
}

export function buscarProduto(id) {
  return requisitar(`/api/produtos.php?id=${id}`);
}


export function criarPedido({ nome, email, itens }) {
  return requisitar("/api/pedidos.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nome,
      email,
      itens: itens.map((i) => ({
        produto_id: Number(i.produto.id),
        quantidade: Number(i.quantidade),
      })),
    }),
  });
}


export function simularPagamento(codigo, resultado) {
  return requisitar(`/api/pagamentos.php?codigo=${encodeURIComponent(codigo)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resultado }),
  });
}