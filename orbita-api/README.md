# Órbita API — Backend

Atividade Técnica de Felipe Ribeiro Menna  

## Sobre o projeto

Backend de uma loja virtual de periféricos e acessórios de tecnologia, desenvolvido em PHP com banco de dados MySQL. O pagamento é simulado; não são processadas cobranças reais nem dados financeiros.

## Requisitos

- PHP 8.1 ou superior, com PDO MySQL habilitado
- MySQL ou MariaDB
- XAMPP (Apache e MySQL)

## Como executar na escola

1. Copie a pasta `backend` para `C:\xampp\htdocs\backend`.
2. Abra o XAMPP e inicie Apache e MySQL.
3. Entre em `http://localhost/phpmyadmin`.
4. Importe `banco/estrutura.sql` e, em seguida, `banco/produtos.sql`.
5. Confira os dados de conexão em `config/configuracao.php`.
6. Acesse `http://localhost/backend/api/produtos.php` para testar a listagem de produtos.

A configuração padrão usa servidor `127.0.0.1`, porta `3306`, banco `orbita_simples`, usuário `root` e senha vazia. Ajuste esses valores se o XAMPP da escola usar outra configuração.

## Estrutura

- `api/`: endpoints HTTP para categorias, produtos, pedidos e pagamentos.
- `banco/`: estrutura SQL e dados iniciais.
- `classes/`: conexão, modelos, regras de pedidos e pagamento simulado.
- `config/`: configurações e inicialização da API.
- `index.php`: informações gerais da API.

## Endpoints

| Método | Endpoint | Função |
|---|---|---|
| GET | `api/categorias.php` | Lista categorias |
| GET | `api/categorias.php?id=1` | Consulta uma categoria |
| GET | `api/produtos.php` | Lista produtos |
| GET | `api/produtos.php?id=1` | Consulta um produto |
| GET | `api/produtos.php?categoria_id=1` | Filtra produtos por categoria |
| POST | `api/pedidos.php` | Cria um pedido |
| GET | `api/pedidos.php?codigo=CODIGO` | Consulta um pedido |
| POST | `api/pagamentos.php?codigo=CODIGO` | Simula o pagamento |

## Exemplo de criação de pedido

Envie JSON com `Content-Type: application/json` para `POST api/pedidos.php`:

```json
{
  "nome": "Aluno Exemplo",
  "email": "aluno@example.com",
  "itens": [
    { "produto_id": 1, "quantidade": 1 }
  ]
}
```

Para simular o pagamento, envie para `POST api/pagamentos.php?codigo=CODIGO`:

```json
{ "resultado": "aprovado" }
```

Também é possível enviar `"recusado"`. A aprovação atualiza o pedido e reduz o estoque conforme as regras implementadas.

## Observação

Este pacote contém o backend. A interface React da loja não está incluída. Produtos, preços e pagamentos são demonstrativos e devem ser usados apenas para fins de estudo.
