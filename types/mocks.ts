import { Ajuda } from './index';

export const MOCK_POSTS: Ajuda[] = [
    {
        id: 'mock-1',
        titulo: 'Preciso de alguém para praticar Inglês',
        data: '2024-02-14T10:00:00.000Z', // Static date to avoid hydration mismatch
        mensagem: {
            id: 'm1',
            texto: 'Estou me preparando para uma entrevista internacional e adoraria conversar por 30 minutos em inglês. Alguém disponível para uma call rápida?',
            imagem: 'https://images.unsplash.com/photo-1543269664-76bc3997d9ea?q=80&w=2070&auto=format&fit=crop'
        },
        ajudinhas: [
            {
                id: 'aj-1',
                data: '2024-02-14T11:00:00.000Z',
                mensagem: { id: 'm1-1', texto: 'Eu posso te ajudar! Sou professor de inglês.' },
                usuario: { id: 'u-profe', nome: 'Breno Alencar', imagem: 'https://i.pravatar.cc/150?u=breno' }
            }
        ],
        abracos: 24,
        bocejos: 2,
        concluido: false,
        usuario: {
            id: 'u-user1',
            nome: 'Mariana Costa',
            imagem: 'https://i.pravatar.cc/150?u=mariana'
        }
    },
    {
        id: 'mock-2',
        titulo: 'Doação de Cesta Básica para família vizinha',
        data: '2024-02-14T09:00:00.000Z',
        mensagem: {
            id: 'm2',
            texto: 'Conheço uma família aqui no bairro que está passando por dificuldades. Queria montar uma cesta básica reforçada. Alguém pode contribuir com algum item?',
        },
        ajudinhas: [],
        abracos: 56,
        bocejos: 0,
        concluido: true,
        usuario: {
            id: 'u-user2',
            nome: 'Rodrigo Soares',
            imagem: 'https://i.pravatar.cc/150?u=rodrigo'
        }
    },
    {
        id: 'mock-3',
        titulo: 'Indicação de veterinário popular',
        data: '2024-02-14T08:00:00.000Z',
        mensagem: {
            id: 'm3',
            texto: 'Meu gatinho não está bem e estou com pouco orçamento este mês. Alguém conhece um veterinário bom e barato na região da Zona Sul?',
            imagem: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop'
        },
        ajudinhas: [
            {
                id: 'aj-2',
                data: '2024-02-14T08:30:00.000Z',
                mensagem: { id: 'm3-1', texto: 'Tem o VetPopular no centro, eles são excelentes!' },
                usuario: { id: 'u-user3', nome: 'Clara Nunes', imagem: 'https://i.pravatar.cc/150?u=clara' }
            }
        ],
        abracos: 12,
        bocejos: 1,
        concluido: false,
        usuario: {
            id: 'u-user4',
            nome: 'Felipe Melo',
            imagem: 'https://i.pravatar.cc/150?u=felipe'
        }
    }
];
