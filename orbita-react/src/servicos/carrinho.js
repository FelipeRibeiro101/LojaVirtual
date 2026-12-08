// Cada item do carrinho: { produto, quantidade }

export function adicionarItem(itens, produto) {
  const existente = itens.find((i) => i.produto.id === produto.id);
  if (existente) {
    // Não deixa passar do estoque.
    return itens.map((i) =>
      i.produto.id === produto.id
        ? { ...i, quantidade: Math.min(i.quantidade + 1, produto.estoque) }
        : i
    );
  }
  if (produto.estoque < 1) return itens; // sem estoque
  return [...itens, { produto, quantidade: 1 }];
}

export function alterarQuantidade(itens, produtoId, quantidade) {
  return itens
    .map((i) =>
      i.produto.id === produtoId
        ? { ...i, quantidade: Math.min(quantidade, i.produto.estoque) }
        : i
    )
    .filter((i) => i.quantidade > 0); // zero remove o item
}

export function removerItem(itens, produtoId) {
  return itens.filter((i) => i.produto.id !== produtoId);
}

export function totalCentavos(itens) {
  return itens.reduce((soma, i) => soma + i.produto.preco_centavos * i.quantidade, 0);
}

export function formatarPreco(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}