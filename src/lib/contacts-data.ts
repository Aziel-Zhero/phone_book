
export type Contact = {
  id: number;
  nome: string;
  setor: string;
  ramal: string;
  telefone: string;
  email: string;
  observacoes: string;
  cargo: string;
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
        "ramal": "",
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
        "ramal": "",
        "telefone": "",
        "email": "beatriz.lima@unimed.com.br",
        "observacoes": "Gerente de Projetos",
        "cargo": "Gerente de Projetos"
    },
    {
        "id": 9,
        "nome": "Fernando Almeida",
        "setor": "Infraestrutura",
        "ramal": "",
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
        "ramal": "",
        "telefone": "",
        "email": "ricardo.souza@unimed.com.br",
        "observacoes": "Desenvolvedor Backend",
        "cargo": "Desenvolvedor Backend"
    },
    {
        "id": 12,
        "nome": "Fernanda Costa",
        "setor": "Recursos Humanos",
        "ramal": "",
        "telefone": "",
        "email": "fernanda.costa@unimed.com.br",
        "observacoes": "Analista de Recrutamento",
        "cargo": "Recrutadora"
    },
    {
        "id": 13,
        "nome": "Marcos Ribeiro",
        "setor": "Suporte Técnico",
        "ramal": "",
        "telefone": "",
        "email": "marcos.ribeiro@unimed.com.br",
        "observacoes": "Atendimento Nível 1",
        "cargo": "Suporte Nível 1"
    },
    {
        "id": 14,
        "nome": "Aline Pereira",
        "setor": "Financeiro",
        "ramal": "",
        "telefone": "",
        "email": "aline.pereira@unimed.com.br",
        "observacoes": "Contas a Pagar",
        "cargo": "Financeiro"
    },
    {
        "id": 15,
        "nome": "Gustavo Lima",
        "setor": "Vendas",
        "ramal": "",
        "telefone": "",
        "email": "gustavo.lima@unimed.com.br",
        "observacoes": "Executivo de Vendas",
        "cargo": "Vendedor"
    },
    {
        "id": 16,
        "nome": "Larissa Fernandes",
        "setor": "Design",
        "ramal": "",
        "telefone": "",
        "email": "larissa.fernandes@unimed.com.br",
        "observacoes": "Web Designer",
        "cargo": "Web Designer"
    },
    {
        "id": 17,
        "nome": "Thiago Martins",
        "setor": "Desenvolvimento",
        "ramal": "1250",
        "telefone": "",
        "email": "thiago.martins@unimed.com.br",
        "observacoes": "Desenvolvedor Frontend",
        "cargo": "Desenvolvedor Frontend"
    },
    {
        "id": 18,
        "nome": "Bruna Gonçalves",
        "setor": "Marketing",
        "ramal": "",
        "telefone": "",
        "email": "bruna.goncalves@unimed.com.br",
        "observacoes": "Analista de Conteúdo",
        "cargo": "Analista de Conteúdo"
    },
    {
        "id": 19,
        "nome": "Rafael Azevedo",
        "setor": "Infraestrutura",
        "ramal": "",
        "telefone": "",
        "email": "rafael.azevedo@unimed.com.br",
        "observacoes": "Administrador de Sistemas",
        "cargo": "SysAdmin"
    },
    {
        "id": 20,
        "nome": "Patrícia Nogueira",
        "setor": "Projetos",
        "ramal": "",
        "telefone": "",
        "email": "patricia.nogueira@unimed.com.br",
        "observacoes": "Scrum Master",
        "cargo": "Scrum Master"
    }
];


