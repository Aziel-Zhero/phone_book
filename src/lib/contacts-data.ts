
export type Contact = {
  id: number;
  nome: string;
  setor: string;
  ramal: string;
  telefone: string;
  email: string;
  observacoes: string;
  cargo: string;
  celular?: string;
};

export const contacts: Contact[] = [
    {
        "id": 1,
        "nome": "João da Silva",
        "setor": "Vendas",
        "ramal": "1234",
        "telefone": "(12) 3333-1111",
        "email": "joao.silva@unimed.com.br",
        "observacoes": "Gerente de Contas Chave",
        "cargo": "Gerente de Contas"
    },
    {
        "id": 2,
        "nome": "Maria Oliveira",
        "setor": "Marketing",
        "ramal": "1235",
        "telefone": "",
        "email": "maria.oliveira@unimed.com.br",
        "observacoes": "Especialista em Mídias Sociais",
        "cargo": "Especialista em Mídias"
    },
    {
        "id": 3,
        "nome": "Carlos Pereira",
        "setor": "Desenvolvimento",
        "ramal": "1236 / 1237 / 1238 / 1239",
        "telefone": "(12) 3333-2222 / (12) 3333-2223",
        "email": "carlos.pereira@unimed.com.br",
        "observacoes": "Desenvolvedor Full Stack Sênior",
        "cargo": "Desenvolvedor Sênior"
    },
    {
        "id": 4,
        "nome": "Ana Costa",
        "setor": "Recursos Humanos",
        "ramal": "1240",
        "telefone": "",
        "email": "ana.costa@unimed.com.br",
        "observacoes": "Gerente de RH",
        "cargo": "Gerente de RH"
    },
    {
        "id": 5,
        "nome": "Pedro Santos",
        "setor": "Design",
        "ramal": "1241",
        "telefone": "(12) 3333-4444",
        "email": "pedro.santos@unimed.com.br",
        "observacoes": "UI/UX Designer",
        "cargo": "UI/UX Designer"
    },
    {
        "id": 6,
        "nome": "Juliana Ferreira",
        "setor": "Financeiro",
        "ramal": "1245",
        "telefone": "",
        "email": "juliana.ferreira@unimed.com.br",
        "observacoes": "Analista Financeiro",
        "cargo": "Analista Financeiro"
    },
    {
        "id": 7,
        "nome": "Lucas Gomes",
        "setor": "Suporte Técnico",
        "ramal": "1242 / 1243",
        "telefone": "",
        "email": "lucas.gomes@unimed.com.br",
        "observacoes": "Atendimento Nível 2",
        "cargo": "Suporte Nível 2"
    },
    {
        "id": 8,
        "nome": "Beatriz Lima",
        "setor": "Projetos",
        "ramal": "1246",
        "telefone": "",
        "email": "beatriz.lima@unimed.com.br",
        "observacoes": "Gerente de Projetos",
        "cargo": "Gerente de Projetos"
    },
    {
        "id": 9,
        "nome": "Fernando Almeida",
        "setor": "Infraestrutura",
        "ramal": "1247",
        "telefone": "",
        "email": "fernando.almeida@unimed.com.br",
        "observacoes": "Engenheiro de Redes",
        "cargo": "Engenheiro de Redes"
    },
    {
        "id": 10,
        "nome": "Camila Martins",
        "setor": "Marketing",
        "ramal": "1244",
        "telefone": "",
        "email": "camila.martins@unimed.com.br",
        "observacoes": "Especialista em SEO",
        "cargo": "Especialista em SEO"
    },
    {
        "id": 11,
        "nome": "Ricardo Souza",
        "setor": "Desenvolvimento",
        "ramal": "1248",
        "telefone": "",
        "email": "ricardo.souza@unimed.com.br",
        "observacoes": "Desenvolvedor Backend",
        "cargo": "Desenvolvedor Backend"
    },
    {
        "id": 12,
        "nome": "Fernanda Costa",
        "setor": "Recursos Humanos",
        "ramal": "1249",
        "telefone": "",
        "email": "fernanda.costa@unimed.com.br",
        "observacoes": "Analista de Recrutamento",
        "cargo": "Recrutadora"
    }
];
