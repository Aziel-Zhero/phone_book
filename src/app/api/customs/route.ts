
import { NextResponse } from 'next/server';

/**
 * @file Rota de API para contatos personalizados.
 * @summary Retorna uma lista de contatos personalizados para o usuário (atualmente com dados mocados).
 */

// Dados de exemplo para a lista de contatos personalizados de um usuário.
// No futuro, você buscaria isso do banco, provavelmente filtrando pelo ID do usuário logado.
const customContacts = [
  { id: 101, nome: 'Dr. House', setor: 'Clínica Pessoal', ramal: '9999', observacoes: 'Contato Pessoal' },
  { id: 102, nome: 'Laboratório Central', setor: 'Parceiros', ramal: '8888', observacoes: 'Resultados de Exames' },
];

/**
 * @swagger
 * /api/customs:
 *   get:
 *     summary: Retorna a lista de contatos personalizados do usuário.
 *     description: Endpoint para obter os contatos que o usuário marcou como personalizados.
 *     responses:
 *       200:
 *         description: Uma lista de contatos personalizados.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   nome:
 *                     type: string
 *                   setor:
 *                     type: string
 *                   ramal:
 *                     type: string
 *                   observacoes:
 *                     type: string
 */
export async function GET(request: Request) {
  // Lógica futura: obter o ID do usuário da sessão/token e buscar seus contatos personalizados.

  // O Status Code (ex: 200 para sucesso, 401 para não autorizado)
  // é definido no segundo argumento do NextResponse.json()
  return NextResponse.json(customContacts, { status: 200 });
}

// Você também poderia adicionar funções POST, PUT, DELETE aqui para gerenciar a lista personalizada.
