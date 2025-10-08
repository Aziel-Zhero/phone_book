
import { NextResponse } from 'next/server';

/**
 * @file Rota de API para gerenciar um contato específico.
 * @summary Fornece endpoints para atualizar e deletar um contato pelo seu ID.
 */

type RouteContext = {
  params: {
    id: string;
  };
};

/**
 * @summary Atualiza um contato existente.
 */
export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const { id } = params;
    const body = await request.json();
    const { nome, sobrenome, tel1, area, observacao } = body;

    // TODO: Implementar a lógica de UPDATE no banco de dados Oracle aqui.
    //    const query = `
    //      UPDATE WEB.TELEFONE SET
    //        TXNOME = :nome,
    //        TXSOBRENOME = :sobrenome,
    //        TXTELEFONE1 = :tel1,
    //        CDTIPO = :area,
    //        TXOBSERVACAO = :observacao,
    //        DTALTERACAO = SYSDATE
    //      WHERE NRREGISTRO = :id
    //    `;
    //    await connection.execute(query, { nome, sobrenome, tel1, area, observacao, id }, { autoCommit: true });
    //    return NextResponse.json({ message: 'Contato atualizado com sucesso' });

    console.log(`Contato ${id} atualizado (simulado) com:`, body);
    return NextResponse.json({ message: `Contato ${id} atualizado com sucesso (simulado)` });

  } catch (error) {
    console.error(`Erro ao atualizar contato ${params.id}:`, error);
    return NextResponse.json({ message: 'Ocorreu um erro no servidor.' }, { status: 500 });
  }
}

/**
 * @summary Deleta um contato existente.
 */
export async function DELETE(request: Request, { params }: RouteContext) {
  try {
    const { id } = params;

    // TODO: Implementar a lógica de DELETE no banco de dados Oracle aqui.
    //    const query = "DELETE FROM WEB.TELEFONE WHERE NRREGISTRO = :id";
    //    await connection.execute(query, { id }, { autoCommit: true });
    //    return NextResponse.json({ message: 'Contato deletado com sucesso' });
    
    console.log(`Contato ${id} deletado (simulado)`);
    return NextResponse.json({ message: `Contato ${id} deletado com sucesso (simulado)` });

  } catch (error) {
    console.error(`Erro ao deletar contato ${params.id}:`, error);
    return NextResponse.json({ message: 'Ocorreu um erro no servidor.' }, { status: 500 });
  }
}

/**
 * @summary Busca um contato específico pelo ID.
 */
export async function GET(request: Request, { params }: RouteContext) {
    try {
        const { id } = params;
        
        // TODO: Implementar a lógica de SELECT por ID no Oracle.
        // const query = "SELECT * FROM WEB.TELEFONE WHERE NRREGISTRO = :id";
        // const result = await connection.execute(query, { id });
        // if (result.rows.length > 0) {
        //   return NextResponse.json(result.rows[0]);
        // } else {
        //   return NextResponse.json({ message: "Contato não encontrado" }, { status: 404 });
        // }

        const mockContact = { id, nome: "Contato Simulado", setor: "Setor Simulado", ramal1: "1234" };
        return NextResponse.json(mockContact);

    } catch (error) {
        console.error(`Erro ao buscar contato ${params.id}:`, error);
        return NextResponse.json({ message: 'Ocorreu um erro no servidor.' }, { status: 500 });
    }
}
