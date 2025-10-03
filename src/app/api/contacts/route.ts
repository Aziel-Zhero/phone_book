
import { NextResponse } from 'next/server';
import { contacts } from '@/lib/contacts-data';
import type { Contact } from '@/lib/contacts-data';

/**
 * @file Rota de API para obter contatos.
 * @summary Retorna uma lista de contatos, com suporte a filtro por query.
 * Em um cenário real, aqui você faria a conexão com o seu banco de dados (Oracle, MySQL, etc.)
 * e buscaria os dados.
 */

// Exemplo de como a função de busca no banco de dados poderia ser:
//
// import oracledb from 'oracledb';
//
// async function getOracleData() {
//   let connection;
//   try {
//     connection = await oracledb.getConnection({
//       user: process.env.DB_USER,
//       password: process.env.DB_PASSWORD,
//       connectString: process.env.DB_CONNECT_STRING // Equivalente ao seu $banco
//     });
//     const result = await connection.execute('SELECT * FROM contatos');
//     return result.rows;
//   } catch (err) {
//     console.error(err);
//     return [];
//   } finally {
//     if (connection) {
//       try {
//         await connection.close();
//       } catch (err) {
//         console.error(err);
//       }
//     }
//   }
// }


export async function GET(request: Request) {
  // Por enquanto, estamos retornando os dados mocados do arquivo.
  // No futuro, substituiríamos a linha abaixo pela chamada à função que busca do banco.
  // const data = await getOracleData();
  const data: Contact[] = contacts;

  // A busca/filtro que hoje está no frontend, pode ser movida para cá
  // para otimizar a performance, passando parâmetros na URL.
  // Ex: /api/contacts?q=joao
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.toLowerCase();

  let filteredContacts = data;

  if (query) {
    filteredContacts = data.filter(contact =>
      contact.nome.toLowerCase().includes(query) ||
      contact.setor.toLowerCase().includes(query) ||
      (contact.ramal && contact.ramal.toString().toLowerCase().includes(query))
    );
  }

  // O Status Code (ex: 200 para sucesso, 404 para não encontrado)
  // é definido no segundo argumento do NextResponse.json()
  return NextResponse.json(filteredContacts, { status: 200 });
}
