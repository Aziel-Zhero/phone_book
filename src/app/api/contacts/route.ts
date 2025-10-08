
import { NextResponse } from 'next/server';

/**
 * @file Rota de API para gerenciar contatos.
 * @summary Fornece endpoints para buscar, criar, atualizar e deletar contatos no banco de dados.
 */

// TODO: No futuro, substituir estes dados mocados pela conexão com o banco Oracle.
const mockContacts = [
  { id: 1, nome: 'Aziel Asaffe', setor: 'Tecnologia da Informação', ramal1: '2001' },
  { id: 2, nome: 'Danilo Brito', setor: 'Tecnologia da Informação', ramal1: '2002' },
];

/**
 * @summary Busca contatos, com suporte a filtro por query.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const area = searchParams.get('area'); // Ex: /api/contacts?area=1
    const queryParam = searchParams.get('q')?.toLowerCase();

    // TODO: Implementar a lógica de conexão com o banco de dados Oracle aqui.
    // 1. Obter a conexão.
    // 2. Montar a query com base nos parâmetros (area, q).
    //    const query = `
    //      SELECT NRREGISTRO, TXNOME, TXSOBRENOME, TXTELEFONE1, CDTIPO, TXOBSERVACAO
    //      FROM WEB.TELEFONE
    //      WHERE CDTIPO = :area AND (LOWER(TXNOME) LIKE :query OR LOWER(TXOBSERVACAO) LIKE :query)
    //      ORDER BY TXNOME
    //    `;
    // 3. Executar com bind variables.
    //    const result = await connection.execute(query, { area, query: `%${queryParam}%` });
    // 4. Retornar os resultados.
    //    return NextResponse.json(result.rows, { status: 200 });

    // Lógica de simulação
    let filteredContacts = mockContacts;
    if (queryParam) {
      filteredContacts = mockContacts.filter(c => c.nome.toLowerCase().includes(queryParam));
    }
    return NextResponse.json(filteredContacts, { status: 200 });

  } catch (error) {
    console.error('Erro ao buscar contatos:', error);
    return NextResponse.json({ message: 'Ocorreu um erro no servidor.' }, { status: 500 });
  }
}

/**
 * @summary Cria um novo contato.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, sobrenome, tel1, area, observacao } = body;

    // TODO: Implementar a lógica de INSERT no banco de dados Oracle aqui.
    //    const query = `
    //      INSERT INTO WEB.TELEFONE (NRREGISTRO, TXNOME, TXSOBRENOME, TXTELEFONE1, CDTIPO, TXOBSERVACAO, DTCADASTRO)
    //      VALUES (WEB.SQ_TELEFONE.NEXTVAL, :nome, :sobrenome, :tel1, :area, :observacao, SYSDATE)
    //    `;
    //    await connection.execute(query, { nome, sobrenome, tel1, area, observacao }, { autoCommit: true });
    //    return NextResponse.json({ message: 'Contato criado com sucesso' }, { status: 201 });

    console.log("Novo contato (simulado):", body);
    return NextResponse.json({ message: 'Contato criado com sucesso (simulado)' }, { status: 201 });

  } catch (error) {
    console.error('Erro ao criar contato:', error);
    return NextResponse.json({ message: 'Ocorreu um erro no servidor.' }, { status: 500 });
  }
}
