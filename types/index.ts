export interface Usuario {
  id: string;
  nome: string;
  dataNascimento: string;
  ajudAmigos: string[]; // IDs of friends
  status: 'Ativo' | 'Pausado';
  imagem: string | null;
  ajudaFrase: string | null;
  authId: string; // From Google Auth
}

export interface Mensagem {
  id: string;
  texto: string;
  imagem?: string;
}

export interface Ajudinha {
  id: string;
  data: string;
  mensagem: Mensagem;
  usuario: {
    id: string;
    nome: string;
    imagem: string | null;
  };
}

export interface Ajuda {
  id: string;
  titulo: string;
  data: string;
  mensagem: Mensagem;
  ajudinhas: Ajudinha[];
  abracos: number;
  bocejos: number;
  concluido: boolean;
  usuario: {
    id: string;
    nome: string;
    imagem: string | null;
  };
}
