
import { NextResponse } from 'next/server';

/**
 * @file Rota de API para histórico de atividades.
 * @summary Retorna um histórico de exemplo para o usuário logado.
 */

// Dados de exemplo para o histórico de um usuário.
const userHistory = [
  { id: 1, date: '2024-07-29T10:00:00Z', action: 'Login no sistema', details: 'IP: 192.168.1.1' },
  { id: 2, date: '2024-07-29T10:05:00Z', action: 'Consultou o contato "João da Silva"', details: '' },
  { id: 3, date: '2024-07-28T15:30:00Z', action: 'Atualizou o ramal do "Setor Financeiro"', details: 'Ramal alterado de 1245 para 1255' },
];

/**
 * @swagger
 * /api/historic:
 *   get:
 *     summary: Retorna o histórico de atividades do usuário.
 *     description: Endpoint para obter o log de ações importantes realizadas pelo usuário logado.
 *     responses:
 *       200:
 *         description: Uma lista de eventos do histórico.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   date:
 *                     type: string
 *                     format: date-time
 *                   action:
 *                     type: string
 *                   details:
 *                     type: string
 */
export async function GET(request: Request) {
  // Lógica futura: obter o ID do usuário e buscar seu histórico de ações no banco.

  // O Status Code (ex: 200 para sucesso) é definido no segundo argumento do NextResponse.json()
  return NextResponse.json(userHistory, { status: 200 });
}
