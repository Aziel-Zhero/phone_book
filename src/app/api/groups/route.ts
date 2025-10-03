
import { NextResponse } from 'next/server';

/**
 * @file Rota de API para grupos de usuários.
 * @summary Retorna uma lista de grupos de usuários disponíveis no sistema (atualmente com dados mocados).
 */

// No futuro, estes dados viriam do seu banco de dados Oracle.
const groups = [
  { id: '1', name: 'Administradores', description: 'Acesso total ao sistema' },
  { id: '2', name: 'Médicos', description: 'Acesso a funcionalidades médicas' },
  { id: '3', name: 'Atendimento', description: 'Acesso a cadastro e agendamento' },
  { id: '4', name: 'Financeiro', description: 'Acesso a relatórios financeiros' },
];

/**
 * @swagger
 * /api/groups:
 *   get:
 *     summary: Retorna a lista de grupos de usuários.
 *     description: Endpoint para obter todos os grupos de usuários cadastrados no sistema.
 *     responses:
 *       200:
 *         description: Uma lista de grupos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: O ID do grupo.
 *                   name:
 *                     type: string
 *                     description: O nome do grupo.
 *                   description:
 *                     type: string
 *                     description: Uma breve descrição do grupo.
 */
export async function GET(request: Request) {
  // Aqui iria a lógica para buscar os grupos do banco de dados.
  // const data = await getGroupsFromOracleDB();

  // O Status Code (ex: 200 para sucesso) é definido no segundo argumento do NextResponse.json()
  return NextResponse.json(groups, { status: 200 });
}
