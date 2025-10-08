
export type Contact = {
  id: number;
  nome: string; // Mantido como 'nome' para compatibilidade interna, mas rotulado como 'Usuário'
  setor: string;
  ramal1?: string;
  ramal2?: string;
  ramal3?: string;
  telefone1?: string;
  telefone2?: string;
  celular?: string;
  observacoes?: string;
};

export const contacts: Contact[] = [
    {
        "id": 1,
        "nome": "Aziel Asaffe",
        "setor": "Tecnologia da Informação",
        "ramal1": "2001",
        "observacoes": "Desenvolvimento de Sistemas",
    },
    {
        "id": 2,
        "nome": "Danilo Brito",
        "setor": "Tecnologia da Informação",
        "ramal1": "2002",
        "observacoes": "Análise de Negócios e Requisitos",
    },
    {
        "id": 3,
        "nome": "Edmilson Braz",
        "setor": "Tecnologia da Informação",
        "ramal1": "2003",
        "observacoes": "Coordenação da equipe de TI",
    },
    {
        "id": 4,
        "nome": "Mirian Barros",
        "setor": "Tecnologia da Informação",
        "ramal1": "2004",
        "observacoes": "Análise de Negócios e Requisitos",
    },
    {
        "id": 5,
        "nome": "Naomi",
        "setor": "Tecnologia da Informação",
        "ramal1": "2005",
        "observacoes": "Desenvolvimento de Sistemas",
    },
    {
        "id": 6,
        "nome": "Guilherme Massarent",
        "setor": "Tecnologia da Informação",
        "ramal1": "2006",
        "observacoes": "Gerenciamento de Infraestrutura",
    },
    {
        "id": 7,
        "nome": "Caio Humberto",
        "setor": "Tecnologia da Informação",
        "ramal1": "2007",
        "observacoes": "Gerenciamento de Infraestrutura",
    },
    {
        "id": 8,
        "nome": "Adriano Silverio",
        "setor": "Tecnologia da Informação",
        "ramal1": "2008",
        "observacoes": "Gerenciamento de Infraestrutura",
    },
    {
        "id": 9,
        "nome": "Elivelton",
        "setor": "Tecnologia da Informação",
        "ramal1": "2009",
        "observacoes": "Análise de Sistemas",
    },
    {
        "id": 10,
        "nome": "Evertom",
        "setor": "Tecnologia da Informação",
        "ramal1": "2010",
        "observacoes": "Gerenciamento de Infraestrutura",
    }
];
