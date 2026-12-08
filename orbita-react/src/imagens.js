// Cada foto é ligada ao produto pela palavra no nome (sem acento, sem maiúsculas).
// A ordem importa: "essencial" vem antes de "fone".
const FOTOS = [
  ["essencial", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0U8f7PMtYLu7mTXcTEk341CJ-rXosIuPpQds9AThnSQ&s=10"],
  ["fone", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYuJFaJYWrb3EZGO8SxAvHg7XIBIEqQSNUo6claJ9diQ&s=10"],
  ["teclado", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3_Es-BP1Od0o-BNwQm4BQjLKHDwHVQIoarHnimKgtSw&s=10"],
  ["mouse", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdxL5ICrZQypD-CQ7Ge5cIDWEN4dNuOK2B6lgXiFI1QQ&s=10"],
  ["caixa", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqPpnir99jBOI8XBacKtL9QAp7YQSP-xSSOFpWR0L1Dg&s=10"],
  ["luminaria", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyGlVN8-5JKrPVlch_3jG4kzxs_i_O4K6jX5rYTldHxg&s=10"],
  ["monitor", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScF3kVsszv0DE4O2NIVpKzrxzvsqDRuMAdTKt44yyh1A&s"],
  ["camera", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzwq2ihUyc3BQ3pQI0CzDa-x-hOj8PGUATps6t1Sf4ew&s=10"],
  ["hub", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaBVqYKP1SweqDQcbnyNwzeAgeWu4nC0NW-l4LBMa3uw&s=10"],
  ["suporte", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhhbdr7vKnEvkXFffIRcqEA9YXRmwZHoVzvI9PE7ckcA&s=10"],
];

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function obterImagem(produto) {
  const nome = normalizar(produto.nome);
  const achado = FOTOS.find(([palavra]) => nome.includes(palavra));
  return achado ? achado[1] : null;
}