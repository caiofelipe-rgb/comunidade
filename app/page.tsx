"use client";
import React, { useMemo, useState } from "react";

type MenuKey =
  | "inicio"
  | "novidades"
  | "explorar"
  | "mensagens"
  | "comunidades"
  | "destaques"
  | "jornada"
  | "ideias"
  | "ajuda";

type SortMode = "recentes" | "relevantes";
type ExploreTab = "topicos" | "pessoas" | "conteudos";
type ReactionType = "curtir" | "inspirador" | "util";
type CommunityTab = "conversas" | "membros" | "sobre";
type NotificationType =
  | "curtida"
  | "comentario"
  | "mencao"
  | "ideia"
  | "evento"
  | "comunidade";
type PostType = "post" | "evento";

type Comment = {
  id: number;
  name: string;
  text: string;
  time: string;
  likes: number;
  likedByMe: boolean;
};

type PostEvent = {
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  attendingByMe: boolean;
};

type Post = {
  id: number;
  type: PostType;
  avatar: string;
  name: string;
  role: string;
  time: string;
  content: string;
  tag?: string;
  reactions: {
    curtir: number;
    inspirador: number;
    util: number;
  };
  myReaction: ReactionType | null;
  savedByMe: boolean;
  comments: Comment[];
  hasImage?: boolean;
  imageType?: "blue" | "purple" | "green";
  createdAt: number;
  event?: PostEvent;
};

type Poll = {
  id: number;
  question: string;
  options: {
    id: number;
    label: string;
    votes: number;
  }[];
  votedOptionId: number | null;
};

type CommunityMember = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  badge?: string;
};

type Community = {
  id: number;
  name: string;
  members: string;
  description: string;
  messages: {
    id: number;
    author: string;
    text: string;
    time: string;
  }[];
  membersList: CommunityMember[];
  about: string;
  rules: string[];
};

type Idea = {
  id: number;
  title: string;
  description: string;
  votes: number;
  votedByMe: boolean;
  status: "Nova" | "Em análise" | "Planejada";
};

type Toast = {
  id: number;
  message: string;
};

type SuggestedPerson = {
  id: number;
  avatar: string;
  name: string;
  role: string;
  followedByMe: boolean;
};

type AppNotification = {
  id: number;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
};

type UserProfile = {
  name: string;
  role: string;
  bio: string;
  location: string;
  avatar: string;
  badges: string[];
  stats: {
    publicacoes: number;
    comunidades: number;
    conexoes: number;
  };
};

const BASE_TIME = 1717000000000;

const initialProfile: UserProfile = {
  name: "Juliana Martins",
  role: "Eventos acadêmicos",
  bio: "Apaixonada por experiências memoráveis, comunidades e tecnologia aplicada a eventos.",
  location: "Recife, PE",
  avatar: "https://i.pravatar.cc/100?img=5",
  badges: ["Top voz", "Colaboradora ativa", "Mentora"],
  stats: {
    publicacoes: 24,
    comunidades: 8,
    conexoes: 142,
  },
};

const initialSuggestedPeople: SuggestedPerson[] = [
  {
    id: 1,
    avatar: "https://i.pravatar.cc/100?img=48",
    name: "Marina Alves",
    role: "Produtora de eventos",
    followedByMe: false,
  },
  {
    id: 2,
    avatar: "https://i.pravatar.cc/100?img=60",
    name: "Lucas Mendes",
    role: "Tecnologia e inovação",
    followedByMe: false,
  },
  {
    id: 3,
    avatar: "https://i.pravatar.cc/100?img=22",
    name: "Comunidade RH Summit",
    role: "Comunidade",
    followedByMe: true,
  },
  {
    id: 4,
    avatar: "https://i.pravatar.cc/100?img=45",
    name: "Fernanda Lima",
    role: "Especialista em produção",
    followedByMe: false,
  },
  {
    id: 5,
    avatar: "https://i.pravatar.cc/100?img=28",
    name: "Bruno Castro",
    role: "Marketing e divulgação",
    followedByMe: false,
  },
];

const initialNotifications: AppNotification[] = [
  {
    id: 1,
    type: "comentario",
    title: "Carlos Lima comentou sua publicação",
    description: "“Tomara que venha melhoria nas notificações.”",
    time: "há 8 min",
    read: false,
  },
  {
    id: 2,
    type: "curtida",
    title: "Marina Alves reagiu ao seu post",
    description: "Ela marcou como inspirador 🔥",
    time: "há 20 min",
    read: false,
  },
  {
    id: 3,
    type: "comunidade",
    title: "Nova atividade em Organizadores de Eventos",
    description: "3 novas mensagens foram publicadas.",
    time: "há 1 hora",
    read: false,
  },
  {
    id: 4,
    type: "ideia",
    title: "Sua ideia recebeu novos votos",
    description: "“Criar filtros mais avançados na busca” ganhou tração.",
    time: "há 2 horas",
    read: true,
  },
  {
    id: 5,
    type: "evento",
    title: "Evento começando em breve",
    description: "Webinar de Engajamento em Comunidades amanhã às 19h.",
    time: "há 3 horas",
    read: true,
  },
];

const initialPosts: Post[] = [
  {
    id: 1,
    type: "post",
    avatar: "https://i.pravatar.cc/100?img=12",
    name: "Rafael Costa",
    role: "Organizador de eventos • São Paulo",
    time: "há 1 hora",
    content:
      "Hoje finalizamos a programação do nosso próximo evento e estou muito feliz com o resultado. Quem aí também está organizando evento esse mês? #EventosCorporativos #Planejamento",
    reactions: {
      curtir: 54,
      inspirador: 21,
      util: 9,
    },
    myReaction: null,
    savedByMe: false,
    comments: [
      {
        id: 1,
        name: "Marina Alves",
        text: "Parabéns! Também estou na reta final do meu 🙌",
        time: "há 40 min",
        likes: 3,
        likedByMe: false,
      },
      {
        id: 2,
        name: "Lucas Mendes",
        text: "Boa! Depois compartilha como estruturou a programação.",
        time: "há 18 min",
        likes: 1,
        likedByMe: false,
      },
    ],
    hasImage: true,
    imageType: "blue",
    createdAt: BASE_TIME - 1000 * 60 * 60,
  },
  {
    id: 2,
    type: "evento",
    avatar: "https://i.pravatar.cc/100?img=24",
    name: "Comunidade Even3",
    role: "Perfil oficial",
    time: "há 2 horas",
    content:
      "Abrimos as inscrições para nosso próximo encontro online sobre engajamento em comunidades. Vai ter boas práticas, exemplos reais e espaço para perguntas. #Eventos #Comunidade",
    tag: "EVENTO",
    reactions: {
      curtir: 44,
      inspirador: 18,
      util: 10,
    },
    myReaction: null,
    savedByMe: false,
    comments: [
      {
        id: 1,
        name: "Juliana Martins",
        text: "Já confirmei presença!",
        time: "há 1 hora",
        likes: 2,
        likedByMe: false,
      },
    ],
    hasImage: true,
    imageType: "green",
    createdAt: BASE_TIME - 1000 * 60 * 60 * 2,
    event: {
      title: "Webinar: Engajamento em Comunidades",
      date: "25 Jun 2026",
      time: "19:00",
      location: "Online • YouTube Live",
      attendees: 186,
      attendingByMe: false,
    },
  },
  {
    id: 3,
    type: "post",
    avatar: "https://i.pravatar.cc/100?img=32",
    name: "Camila Rocha",
    role: "Marketing de eventos",
    time: "há 3 horas",
    content:
      "Testei uma nova estratégia de divulgação com conteúdo curto e o alcance foi bem maior do que eu imaginava. Alguém mais já fez isso? #MarketingDeEventos #ConteudoCurto",
    reactions: {
      curtir: 38,
      inspirador: 11,
      util: 7,
    },
    myReaction: null,
    savedByMe: false,
    comments: [
      {
        id: 1,
        name: "Ana Souza",
        text: "Sim! Shorts e Reels têm ajudado bastante aqui.",
        time: "há 2 horas",
        likes: 4,
        likedByMe: false,
      },
    ],
    hasImage: false,
    createdAt: BASE_TIME - 1000 * 60 * 60 * 3,
  },
  {
    id: 4,
    type: "post",
    avatar: "https://i.pravatar.cc/100?img=24",
    name: "Comunidade Even3",
    role: "Perfil oficial",
    time: "há 5 horas",
    content:
      "Estamos ouvindo vocês! Em breve teremos novidades para melhorar a experiência dentro da comunidade 🚀 #Novidades #Comunidade",
    tag: "OFICIAL",
    reactions: {
      curtir: 92,
      inspirador: 34,
      util: 16,
    },
    myReaction: null,
    savedByMe: false,
    comments: [
      {
        id: 1,
        name: "Juliana Martins",
        text: "Ansiosa para ver as novidades 👀",
        time: "há 4 horas",
        likes: 5,
        likedByMe: false,
      },
      {
        id: 2,
        name: "Carlos Lima",
        text: "Tomara que venha melhoria nas notificações.",
        time: "há 3 horas",
        likes: 2,
        likedByMe: false,
      },
    ],
    hasImage: true,
    imageType: "purple",
    createdAt: BASE_TIME - 1000 * 60 * 60 * 5,
  },
  {
    id: 5,
    type: "post",
    avatar: "https://i.pravatar.cc/100?img=15",
    name: "Juliana Martins",
    role: "Eventos acadêmicos",
    time: "há 8 horas",
    content:
      "Quais ferramentas vocês usam para credenciamento? Estou buscando opções mais rápidas e integradas. #Credenciamento #EventosAcademicos",
    reactions: {
      curtir: 19,
      inspirador: 6,
      util: 8,
    },
    myReaction: null,
    savedByMe: false,
    comments: [],
    hasImage: false,
    createdAt: BASE_TIME - 1000 * 60 * 60 * 8,
  },
];

const initialPolls: Poll[] = [
  {
    id: 1,
    question: "Você gostaria de testar o novo painel de relatórios?",
    options: [
      { id: 1, label: "Sim, quero testar", votes: 76 },
      { id: 2, label: "Ainda não", votes: 24 },
    ],
    votedOptionId: null,
  },
  {
    id: 2,
    question: "Qual melhoria você quer primeiro?",
    options: [
      { id: 1, label: "Mais notificações", votes: 42 },
      { id: 2, label: "Busca melhor", votes: 31 },
      { id: 3, label: "Mais integrações", votes: 27 },
    ],
    votedOptionId: null,
  },
];

const initialCommunities: Community[] = [
  {
    id: 1,
    name: "Organizadores de Eventos",
    members: "2.340 membros",
    description: "Troca de experiências entre organizadores.",
    about:
      "Espaço para troca de experiências entre pessoas que planejam, executam e avaliam eventos de diferentes portes e formatos.",
    rules: [
      "Respeite os participantes.",
      "Compartilhe experiências reais e úteis.",
      "Evite spam e autopromoção excessiva.",
    ],
    membersList: [
      {
        id: 1,
        name: "Marina Alves",
        role: "Moderadora",
        avatar: "https://i.pravatar.cc/100?img=48",
        badge: "Top voz",
      },
      {
        id: 2,
        name: "Carlos Lima",
        role: "Membro ativo",
        avatar: "https://i.pravatar.cc/100?img=14",
        badge: "Colaborador",
      },
      {
        id: 3,
        name: "Juliana Martins",
        role: "Membro",
        avatar: "https://i.pravatar.cc/100?img=5",
        badge: "Mentora",
      },
    ],
    messages: [
      {
        id: 1,
        author: "Marina",
        text: "Alguém tem dica de credenciamento?",
        time: "09:10",
      },
      {
        id: 2,
        author: "Carlos",
        text: "Usei QR Code no último evento e foi ótimo.",
        time: "09:14",
      },
      {
        id: 3,
        author: "Juliana",
        text: "Também quero sugestões para check-in rápido.",
        time: "09:18",
      },
    ],
  },
  {
    id: 2,
    name: "Tecnologia & Inovação",
    members: "1.120 membros",
    description: "Discussões sobre ferramentas e tendências.",
    about:
      "Comunidade para debater ferramentas, automações, inteligência artificial e tendências que impactam eventos e experiências digitais.",
    rules: [
      "Dê contexto ao compartilhar ferramentas.",
      "Seja construtivo nas críticas.",
      "Valorize exemplos práticos.",
    ],
    membersList: [
      {
        id: 1,
        name: "Lucas Mendes",
        role: "Moderador",
        avatar: "https://i.pravatar.cc/100?img=60",
        badge: "Especialista",
      },
      {
        id: 2,
        name: "Ana Souza",
        role: "Membro",
        avatar: "https://i.pravatar.cc/100?img=39",
        badge: "Pesquisadora",
      },
    ],
    messages: [
      {
        id: 1,
        author: "Lucas",
        text: "Vocês já testaram IA para atendimento?",
        time: "10:02",
      },
      {
        id: 2,
        author: "Ana",
        text: "Estou estudando automação para eventos híbridos.",
        time: "10:05",
      },
    ],
  },
  {
    id: 3,
    name: "Marketing de Eventos",
    members: "980 membros",
    description: "Campanhas, estratégias e divulgação.",
    about:
      "Voltada para profissionais de marketing e divulgação que querem trocar aprendizados sobre campanhas, criativos, mídia e alcance.",
    rules: [
      "Compartilhe aprendizados, não apenas resultados.",
      "Explique a estratégia por trás da ação.",
      "Respeite visões diferentes.",
    ],
    membersList: [
      {
        id: 1,
        name: "Camila Rocha",
        role: "Moderadora",
        avatar: "https://i.pravatar.cc/100?img=32",
        badge: "Especialista",
      },
      {
        id: 2,
        name: "Rafael Costa",
        role: "Membro",
        avatar: "https://i.pravatar.cc/100?img=12",
        badge: "Top voz",
      },
    ],
    messages: [
      {
        id: 1,
        author: "Camila",
        text: "Reels tem dado muito resultado por aqui.",
        time: "11:20",
      },
      {
        id: 2,
        author: "Rafael",
        text: "Também percebi aumento no alcance com vídeo curto.",
        time: "11:27",
      },
    ],
  },
];

const initialIdeas: Idea[] = [
  {
    id: 1,
    title: "Criar filtros mais avançados na busca",
    description:
      "Permitir busca por tipo de evento, região, público e tags.",
    votes: 48,
    votedByMe: false,
    status: "Em análise",
  },
  {
    id: 2,
    title: "Melhorar as notificações da comunidade",
    description:
      "Receber alertas mais claros sobre respostas, menções e novidades.",
    votes: 63,
    votedByMe: false,
    status: "Planejada",
  },
  {
    id: 3,
    title: "Badges por participação em discussões",
    description:
      "Reconhecer membros mais ativos com selos por contribuição.",
    votes: 31,
    votedByMe: false,
    status: "Nova",
  },
];

export default function HomePage() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>("inicio");
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [polls, setPolls] = useState<Poll[]>(initialPolls);
  const [communities, setCommunities] =
    useState<Community[]>(initialCommunities);
  const [ideas, setIdeas] = useState<Idea[]>(initialIdeas);
  const [sortMode, setSortMode] = useState<SortMode>("recentes");
  const [selectedCommunityId, setSelectedCommunityId] = useState(1);
  const [selectedCommunityTab, setSelectedCommunityTab] =
    useState<CommunityTab>("conversas");
  const [selectedExploreTab, setSelectedExploreTab] =
    useState<ExploreTab>("topicos");
  const [newPostText, setNewPostText] = useState("");
  const [newPostHasImage, setNewPostHasImage] = useState(false);
  const [newPostImageType, setNewPostImageType] = useState<
    "blue" | "purple" | "green"
  >("blue");
  const [newCommunityMessage, setNewCommunityMessage] = useState("");
  const [newIdeaTitle, setNewIdeaTitle] = useState("");
  const [newIdeaDescription, setNewIdeaDescription] = useState("");
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [profile] = useState<UserProfile>(initialProfile);
  const [suggestedPeople, setSuggestedPeople] = useState<SuggestedPerson[]>(
    initialSuggestedPeople
  );
  const [notifications, setNotifications] =
    useState<AppNotification[]>(initialNotifications);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [activeHashtag, setActiveHashtag] = useState<string | null>(null);

  const unreadNotifications = notifications.filter((item) => !item.read).length;

  const sortedPosts = useMemo(() => {
    let filtered = [...posts];

    if (activeHashtag) {
      filtered = filtered.filter((post) =>
        post.content.toLowerCase().includes(activeHashtag.toLowerCase())
      );
    }

    if (sortMode === "recentes") {
      return filtered.sort((a, b) => b.createdAt - a.createdAt);
    }

    return filtered.sort((a, b) => {
      const totalA =
        a.reactions.curtir +
        a.reactions.inspirador +
        a.reactions.util +
        a.comments.length * 3;
      const totalB =
        b.reactions.curtir +
        b.reactions.inspirador +
        b.reactions.util +
        b.comments.length * 3;
      return totalB - totalA;
    });
  }, [posts, sortMode, activeHashtag]);

  function showToast(message: string) {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 2500);
  }

  function createNotification(
    type: NotificationType,
    title: string,
    description: string
  ) {
    const notification: AppNotification = {
      id: Date.now() + Math.random(),
      type,
      title,
      description,
      time: "agora",
      read: false,
    };
    setNotifications((prev) => [notification, ...prev]);
  }

  function publishPost() {
    if (!newPostText.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      type: "post",
      avatar: profile.avatar,
      name: profile.name,
      role: profile.role,
      time: "agora",
      content: newPostText.trim(),
      reactions: {
        curtir: 0,
        inspirador: 0,
        util: 0,
      },
      myReaction: null,
      savedByMe: false,
      comments: [],
      hasImage: newPostHasImage,
      imageType: newPostHasImage ? newPostImageType : undefined,
      createdAt: Date.now(),
    };

    setPosts((prev) => [newPost, ...prev]);
    setNewPostText("");
    setNewPostHasImage(false);
    setNewPostImageType("blue");
    setIsPublishModalOpen(false);
    setActiveMenu("inicio");

    showToast("Publicação criada com sucesso!");
    createNotification(
      "comunidade",
      "Sua publicação foi ao ar",
      "Agora ela já pode receber reações e comentários."
    );
  }

  function setReaction(postId: number, reaction: ReactionType) {
    setPosts((prev) =>
      prev.map((item) => {
        if (item.id !== postId) return item;

        const currentReaction = item.myReaction;
        const updatedReactions = { ...item.reactions };

        if (currentReaction === reaction) {
          updatedReactions[reaction] -= 1;
          return {
            ...item,
            reactions: updatedReactions,
            myReaction: null,
          };
        }

        if (currentReaction) {
          updatedReactions[currentReaction] -= 1;
        }

        updatedReactions[reaction] += 1;

        return {
          ...item,
          reactions: updatedReactions,
          myReaction: reaction,
        };
      })
    );
  }

  function addComment(postId: number, text: string) {
    if (!text.trim()) return;

    setPosts((prev) =>
      prev.map((item) =>
        item.id === postId
          ? {
              ...item,
              comments: [
                ...item.comments,
                {
                  id: item.comments.length + 1,
                  name: profile.name,
                  text: text.trim(),
                  time: "agora",
                  likes: 0,
                  likedByMe: false,
                },
              ],
            }
          : item
      )
    );

    showToast("Comentário publicado!");
    createNotification(
      "comentario",
      "Seu comentário foi publicado",
      "Você entrou na conversa com a comunidade."
    );
  }

  function toggleCommentLike(postId: number, commentId: number) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      likedByMe: !comment.likedByMe,
                      likes: comment.likedByMe
                        ? comment.likes - 1
                        : comment.likes + 1,
                    }
                  : comment
              ),
            }
          : post
      )
    );
  }

  function toggleSavePost(postId: number) {
    let saved = false;

    setPosts((prev) =>
      prev.map((item) => {
        if (item.id !== postId) return item;
        saved = !item.savedByMe;
        return {
          ...item,
          savedByMe: !item.savedByMe,
        };
      })
    );

    showToast(saved ? "Publicação salva!" : "Publicação removida dos salvos.");
  }

  async function sharePost(postId: number) {
    const url = `${window.location.origin}/post/${postId}`;

    try {
      await navigator.clipboard.writeText(url);
      showToast("Link da publicação copiado!");
    } catch {
      showToast("Não foi possível copiar o link.");
    }
  }

  function votePoll(pollId: number, optionId: number) {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id !== pollId || poll.votedOptionId) return poll;
        return {
          ...poll,
          votedOptionId: optionId,
          options: poll.options.map((option) =>
            option.id === optionId
              ? { ...option, votes: option.votes + 1 }
              : option
          ),
        };
      })
    );

    showToast("Seu voto foi registrado!");
  }

  function sendCommunityMessage() {
    if (!newCommunityMessage.trim()) return;

    setCommunities((prev) =>
      prev.map((community) =>
        community.id === selectedCommunityId
          ? {
              ...community,
              messages: [
                ...community.messages,
                {
                  id: community.messages.length + 1,
                  author: "Juliana",
                  text: newCommunityMessage.trim(),
                  time: "agora",
                },
              ],
            }
          : community
      )
    );

    setNewCommunityMessage("");
    showToast("Mensagem enviada para a comunidade!");
    createNotification(
      "comunidade",
      "Você participou da comunidade",
      "Sua mensagem foi enviada com sucesso."
    );
  }

  function voteIdea(ideaId: number) {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              votedByMe: !idea.votedByMe,
              votes: idea.votedByMe ? idea.votes - 1 : idea.votes + 1,
            }
          : idea
      )
    );
  }

  function submitIdea() {
    if (!newIdeaTitle.trim() || !newIdeaDescription.trim()) return;

    const newIdea: Idea = {
      id: Date.now(),
      title: newIdeaTitle.trim(),
      description: newIdeaDescription.trim(),
      votes: 0,
      votedByMe: false,
      status: "Nova",
    };

    setIdeas((prev) => [newIdea, ...prev]);
    setNewIdeaTitle("");
    setNewIdeaDescription("");

    showToast("Ideia enviada com sucesso!");
    createNotification(
      "ideia",
      "Nova ideia enviada",
      "Sua sugestão agora pode receber votos da comunidade."
    );
  }

  function toggleFollowPerson(personId: number) {
    let followed = false;

    setSuggestedPeople((prev) =>
      prev.map((person) => {
        if (person.id !== personId) return person;
        followed = !person.followedByMe;
        return {
          ...person,
          followedByMe: !person.followedByMe,
        };
      })
    );

    showToast(
      followed
        ? "Agora você está seguindo este perfil!"
        : "Você deixou de seguir este perfil."
    );
  }

  function toggleEventAttendance(postId: number) {
    let nextAttending = false;
    let eventTitle = "Evento da comunidade";

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || !post.event) return post;

        const attending = post.event.attendingByMe;
        nextAttending = !attending;
        eventTitle = post.event.title;

        return {
          ...post,
          event: {
            ...post.event,
            attendingByMe: !attending,
            attendees: attending
              ? post.event.attendees - 1
              : post.event.attendees + 1,
          },
        };
      })
    );

    showToast(
      nextAttending
        ? "Presença confirmada no evento!"
        : "Presença removida do evento."
    );

    createNotification(
      "evento",
      nextAttending
        ? "Você confirmou presença em um evento"
        : "Você saiu de um evento",
      eventTitle
    );
  }

  function markNotificationAsRead(notificationId: number) {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  function markAllNotificationsAsRead() {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
    showToast("Todas as notificações foram marcadas como lidas.");
  }

  function filterByHashtag(tag: string) {
    setActiveHashtag(tag);
    setActiveMenu("inicio");
    showToast(`Filtrando por ${tag}`);
  }

  function clearHashtagFilter() {
    setActiveHashtag(null);
    showToast("Filtro removido.");
  }

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#1f2a44]">
      <div className="pointer-events-none fixed right-6 top-6 z-[60] space-y-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto min-w-[260px] rounded-2xl bg-[#101828] px-4 py-3 text-sm text-white shadow-xl"
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="flex">
        <aside className="min-h-screen w-[260px] border-r border-[#e6ecf5] bg-white px-5 py-6">
          <div className="mb-10">
            <h1 className="leading-none text-[#2563eb]">
              <span className="font-logo text-4xl">Even3</span>{" "}
              <span className="text-xl font-medium text-[#2563eb]">
                comunidade
              </span>
            </h1>
          </div>

          <nav className="space-y-2">
            <MenuItem
              icon="🏠"
              label="Início"
              active={activeMenu === "inicio"}
              onClick={() => setActiveMenu("inicio")}
            />
            <MenuItem
              icon="📰"
              label="Novidades"
              active={activeMenu === "novidades"}
              onClick={() => setActiveMenu("novidades")}
            />
            <MenuItem
              icon="🌍"
              label="Explorar"
              active={activeMenu === "explorar"}
              onClick={() => setActiveMenu("explorar")}
            />
            <MenuItem
              icon="💬"
              label="Mensagens"
              active={activeMenu === "mensagens"}
              onClick={() => setActiveMenu("mensagens")}
            />
            <MenuItem
              icon="👥"
              label="Comunidades"
              active={activeMenu === "comunidades"}
              onClick={() => setActiveMenu("comunidades")}
            />
            <MenuItem
              icon="🏆"
              label="Destaques"
              active={activeMenu === "destaques"}
              onClick={() => setActiveMenu("destaques")}
            />
            <MenuItem
              icon="🎮"
              label="Jornada"
              active={activeMenu === "jornada"}
              onClick={() => setActiveMenu("jornada")}
            />
            <MenuItem
              icon="💡"
              label="Portal de Ideias"
              active={activeMenu === "ideias"}
              onClick={() => setActiveMenu("ideias")}
            />
            <MenuItem
              icon="❓"
              label="Central de Ajuda"
              active={activeMenu === "ajuda"}
              onClick={() => setActiveMenu("ajuda")}
            />
          </nav>

          <button
            onClick={() => setIsPublishModalOpen(true)}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563eb] px-4 py-4 text-white shadow-md transition hover:bg-[#1d4ed8]"
          >
            <span className="text-lg">＋</span>
            Nova publicação
          </button>

          <div className="mt-8 rounded-3xl border border-[#e6ecf5] bg-[#f8fbff] p-4">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${profile.avatar}')` }}
              />
              <div>
                <p className="font-semibold text-[#101828]">{profile.name}</p>
                <p className="text-sm text-[#667085]">{profile.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#475467]">{profile.bio}</p>
            <p className="mt-2 text-xs text-[#667085]">📍 {profile.location}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#2563eb]"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-2xl bg-white px-2 py-3">
                <p className="font-bold text-[#101828]">
                  {profile.stats.publicacoes}
                </p>
                <p className="text-[#667085]">Posts</p>
              </div>
              <div className="rounded-2xl bg-white px-2 py-3">
                <p className="font-bold text-[#101828]">
                  {profile.stats.comunidades}
                </p>
                <p className="text-[#667085]">Comun.</p>
              </div>
              <div className="rounded-2xl bg-white px-2 py-3">
                <p className="font-bold text-[#101828]">
                  {profile.stats.conexoes}
                </p>
                <p className="text-[#667085]">Conexões</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#e6ecf5] bg-white px-8 py-5">
            <div>
              <h2 className="text-2xl font-bold text-[#1d2b53]">
                {getPageTitle(activeMenu)}
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                {getPageSubtitle(activeMenu)}
              </p>
            </div>

            <div className="relative flex items-center gap-6">
              <button className="text-xl text-[#344054]">💬</button>

              <button
                onClick={() => setIsNotificationsOpen((prev) => !prev)}
                className="relative text-xl text-[#344054]"
              >
                🔔
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#2563eb] text-xs text-white">
                  {unreadNotifications}
                </span>
              </button>

              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover bg-center" />
                <span className="font-medium">Juliana Martins</span>
              </div>

              {isNotificationsOpen && (
                <NotificationsPanel
                  notifications={notifications}
                  unreadCount={unreadNotifications}
                  onClose={() => setIsNotificationsOpen(false)}
                  onMarkAsRead={markNotificationAsRead}
                  onMarkAllAsRead={markAllNotificationsAsRead}
                />
              )}
            </div>
          </header>

          <div className="px-8 py-6">
            {renderContent({
              activeMenu,
              posts: sortedPosts,
              sortMode,
              setSortMode,
              newPostText,
              setNewPostText,
              newPostHasImage,
              setNewPostHasImage,
              newPostImageType,
              setNewPostImageType,
              publishPost,
              setReaction,
              addComment,
              toggleCommentLike,
              toggleSavePost,
              sharePost,
              polls,
              votePoll,
              communities,
              selectedCommunityId,
              setSelectedCommunityId,
              newCommunityMessage,
              setNewCommunityMessage,
              sendCommunityMessage,
              selectedExploreTab,
              setSelectedExploreTab,
              ideas,
              voteIdea,
              newIdeaTitle,
              setNewIdeaTitle,
              newIdeaDescription,
              setNewIdeaDescription,
              submitIdea,
              profile,
              suggestedPeople,
              toggleFollowPerson,
              activeHashtag,
              clearHashtagFilter,
              onHashtagClick: filterByHashtag,
              selectedCommunityTab,
              setSelectedCommunityTab,
              onToggleEventAttendance: toggleEventAttendance,
            })}
          </div>
        </section>
      </div>

      {isPublishModalOpen && (
        <PublishModal
          text={newPostText}
          setText={setNewPostText}
          hasImage={newPostHasImage}
          setHasImage={setNewPostHasImage}
          imageType={newPostImageType}
          setImageType={setNewPostImageType}
          onClose={() => setIsPublishModalOpen(false)}
          onPublish={publishPost}
        />
      )}
    </main>
  );
}

function getPageTitle(activeMenu: MenuKey) {
  switch (activeMenu) {
    case "inicio":
      return "Início";
    case "novidades":
      return "Novidades";
    case "explorar":
      return "Explorar";
    case "mensagens":
      return "Mensagens";
    case "comunidades":
      return "Comunidades";
    case "destaques":
      return "Destaques";
    case "jornada":
      return "Jornada";
    case "ideias":
      return "Portal de Ideias";
    case "ajuda":
      return "Central de Ajuda";
    default:
      return "Início";
  }
}

function getPageSubtitle(activeMenu: MenuKey) {
  switch (activeMenu) {
    case "inicio":
      return "Veja as publicações de pessoas e comunidades que você segue.";
    case "novidades":
      return "Acompanhe anúncios, atualizações e participe das enquetes.";
    case "explorar":
      return "Descubra pessoas, temas e conteúdos clicando nas categorias.";
    case "mensagens":
      return "Converse com outros membros da comunidade.";
    case "comunidades":
      return "Entre em comunidades e acompanhe as conversas.";
    case "destaques":
      return "Veja os membros, conteúdos e comunidades em evidência.";
    case "jornada":
      return "Acompanhe sua evolução, níveis e conquistas.";
    case "ideias":
      return "Envie, vote e acompanhe sugestões da comunidade.";
    case "ajuda":
      return "Encontre respostas, suporte e orientações.";
    default:
      return "";
  }
}

function renderContent({
  activeMenu,
  posts,
  sortMode,
  setSortMode,
  newPostText,
  setNewPostText,
  newPostHasImage,
  setNewPostHasImage,
  newPostImageType,
  setNewPostImageType,
  publishPost,
  setReaction,
  addComment,
  toggleCommentLike,
  toggleSavePost,
  sharePost,
  polls,
  votePoll,
  communities,
  selectedCommunityId,
  setSelectedCommunityId,
  newCommunityMessage,
  setNewCommunityMessage,
  sendCommunityMessage,
  selectedExploreTab,
  setSelectedExploreTab,
  ideas,
  voteIdea,
  newIdeaTitle,
  setNewIdeaTitle,
  newIdeaDescription,
  setNewIdeaDescription,
  submitIdea,
  profile,
  suggestedPeople,
  toggleFollowPerson,
  activeHashtag,
  clearHashtagFilter,
  onHashtagClick,
  selectedCommunityTab,
  setSelectedCommunityTab,
  onToggleEventAttendance,
}: {
  activeMenu: MenuKey;
  posts: Post[];
  sortMode: SortMode;
  setSortMode: React.Dispatch<React.SetStateAction<SortMode>>;
  newPostText: string;
  setNewPostText: React.Dispatch<React.SetStateAction<string>>;
  newPostHasImage: boolean;
  setNewPostHasImage: React.Dispatch<React.SetStateAction<boolean>>;
  newPostImageType: "blue" | "purple" | "green";
  setNewPostImageType: React.Dispatch<
    React.SetStateAction<"blue" | "purple" | "green">
  >;
  publishPost: () => void;
  setReaction: (postId: number, reaction: ReactionType) => void;
  addComment: (postId: number, text: string) => void;
  toggleCommentLike: (postId: number, commentId: number) => void;
  toggleSavePost: (postId: number) => void;
  sharePost: (postId: number) => void | Promise<void>;
  polls: Poll[];
  votePoll: (pollId: number, optionId: number) => void;
  communities: Community[];
  selectedCommunityId: number;
  setSelectedCommunityId: React.Dispatch<React.SetStateAction<number>>;
  newCommunityMessage: string;
  setNewCommunityMessage: React.Dispatch<React.SetStateAction<string>>;
  sendCommunityMessage: () => void;
  selectedExploreTab: ExploreTab;
  setSelectedExploreTab: React.Dispatch<React.SetStateAction<ExploreTab>>;
  ideas: Idea[];
  voteIdea: (ideaId: number) => void;
  newIdeaTitle: string;
  setNewIdeaTitle: React.Dispatch<React.SetStateAction<string>>;
  newIdeaDescription: string;
  setNewIdeaDescription: React.Dispatch<React.SetStateAction<string>>;
  submitIdea: () => void;
  profile: UserProfile;
  suggestedPeople: SuggestedPerson[];
  toggleFollowPerson: (personId: number) => void;
  activeHashtag: string | null;
  clearHashtagFilter: () => void;
  onHashtagClick: (tag: string) => void;
  selectedCommunityTab: CommunityTab;
  setSelectedCommunityTab: React.Dispatch<React.SetStateAction<CommunityTab>>;
  onToggleEventAttendance: (postId: number) => void;
}) {
  switch (activeMenu) {
    case "inicio":
      return (
        <InicioContent
          posts={posts}
          sortMode={sortMode}
          setSortMode={setSortMode}
          newPostText={newPostText}
          setNewPostText={setNewPostText}
          newPostHasImage={newPostHasImage}
          setNewPostHasImage={setNewPostHasImage}
          newPostImageType={newPostImageType}
          setNewPostImageType={setNewPostImageType}
          publishPost={publishPost}
          setReaction={setReaction}
          addComment={addComment}
          toggleCommentLike={toggleCommentLike}
          toggleSavePost={toggleSavePost}
          sharePost={sharePost}
          profile={profile}
          suggestedPeople={suggestedPeople}
          toggleFollowPerson={toggleFollowPerson}
          activeHashtag={activeHashtag}
          clearHashtagFilter={clearHashtagFilter}
          onHashtagClick={onHashtagClick}
          onToggleEventAttendance={onToggleEventAttendance}
        />
      );
    case "novidades":
      return <NovidadesContent polls={polls} votePoll={votePoll} />;
    case "explorar":
      return (
        <ExplorarContent
          selectedExploreTab={selectedExploreTab}
          setSelectedExploreTab={setSelectedExploreTab}
          suggestedPeople={suggestedPeople}
          toggleFollowPerson={toggleFollowPerson}
          onHashtagClick={onHashtagClick}
        />
      );
    case "mensagens":
      return <MensagensContent />;
    case "comunidades":
      return (
        <ComunidadesContent
          communities={communities}
          selectedCommunityId={selectedCommunityId}
          setSelectedCommunityId={setSelectedCommunityId}
          newCommunityMessage={newCommunityMessage}
          setNewCommunityMessage={setNewCommunityMessage}
          sendCommunityMessage={sendCommunityMessage}
          selectedCommunityTab={selectedCommunityTab}
          setSelectedCommunityTab={setSelectedCommunityTab}
        />
      );
    case "destaques":
      return <DestaquesContent />;
    case "jornada":
      return <JornadaContent profile={profile} />;
    case "ideias":
      return (
        <IdeiasContent
          ideas={ideas}
          voteIdea={voteIdea}
          newIdeaTitle={newIdeaTitle}
          setNewIdeaTitle={setNewIdeaTitle}
          newIdeaDescription={newIdeaDescription}
          setNewIdeaDescription={setNewIdeaDescription}
          submitIdea={submitIdea}
        />
      );
    case "ajuda":
      return <AjudaContent />;
    default:
      return null;
  }
}

function InicioContent({
  posts,
  sortMode,
  setSortMode,
  newPostText,
  setNewPostText,
  newPostHasImage,
  setNewPostHasImage,
  newPostImageType,
  setNewPostImageType,
  publishPost,
  setReaction,
  addComment,
  toggleCommentLike,
  toggleSavePost,
  sharePost,
  profile,
  suggestedPeople,
  toggleFollowPerson,
  activeHashtag,
  clearHashtagFilter,
  onHashtagClick,
  onToggleEventAttendance,
}: {
  posts: Post[];
  sortMode: SortMode;
  setSortMode: React.Dispatch<React.SetStateAction<SortMode>>;
  newPostText: string;
  setNewPostText: React.Dispatch<React.SetStateAction<string>>;
  newPostHasImage: boolean;
  setNewPostHasImage: React.Dispatch<React.SetStateAction<boolean>>;
  newPostImageType: "blue" | "purple" | "green";
  setNewPostImageType: React.Dispatch<
    React.SetStateAction<"blue" | "purple" | "green">
  >;
  publishPost: () => void;
  setReaction: (postId: number, reaction: ReactionType) => void;
  addComment: (postId: number, text: string) => void;
  toggleCommentLike: (postId: number, commentId: number) => void;
  toggleSavePost: (postId: number) => void;
  sharePost: (postId: number) => void | Promise<void>;
  profile: UserProfile;
  suggestedPeople: SuggestedPerson[];
  toggleFollowPerson: (personId: number) => void;
  activeHashtag: string | null;
  clearHashtagFilter: () => void;
  onHashtagClick: (tag: string) => void;
  onToggleEventAttendance: (postId: number) => void;
}) {
  return (
    <div className="grid grid-cols-[1fr_360px] gap-6">
      <div className="space-y-6">
        {activeHashtag && (
          <div className="flex items-center justify-between rounded-3xl border border-[#cfe0ff] bg-[#eef4ff] px-5 py-4">
            <div>
              <p className="text-sm text-[#667085]">Filtro ativo</p>
              <p className="font-semibold text-[#2563eb]">{activeHashtag}</p>
            </div>
            <button
              onClick={clearHashtagFilter}
              className="rounded-xl bg-white px-4 py-2 text-sm text-[#2563eb] hover:bg-[#f8fbff]"
            >
              Limpar filtro
            </button>
          </div>
        )}

        <div className="rounded-3xl border border-[#e6ecf5] bg-white p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div
              className="h-12 w-12 rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url('${profile.avatar}')` }}
            />
            <div className="flex-1">
              <textarea
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder="Compartilhe algo com sua rede... use #hashtags"
                className="min-h-[110px] w-full resize-none rounded-2xl border border-[#d8e1f0] px-5 py-4 outline-none placeholder:text-[#98a2b3] focus:border-[#2563eb]"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setNewPostHasImage((prev) => !prev)}
                  className={`rounded-xl px-4 py-2 text-sm transition ${
                    newPostHasImage
                      ? "bg-[#eef4ff] font-medium text-[#2563eb]"
                      : "border border-[#d8e1f0] text-[#475467]"
                  }`}
                >
                  🖼️ {newPostHasImage ? "Com imagem" : "Adicionar imagem"}
                </button>

                {newPostHasImage && (
                  <select
                    value={newPostImageType}
                    onChange={(e) =>
                      setNewPostImageType(
                        e.target.value as "blue" | "purple" | "green"
                      )
                    }
                    className="rounded-xl border border-[#d8e1f0] px-3 py-2 text-sm outline-none"
                  >
                    <option value="blue">Imagem azul</option>
                    <option value="purple">Imagem roxa</option>
                    <option value="green">Imagem verde</option>
                  </select>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#eef2f7] pt-4">
            <div className="flex items-center gap-2 text-sm text-[#475467]">
              <ActionItem icon="📝" label="Texto" />
              <ActionItem icon="📊" label="Enquete" />
              <ActionItem icon="📅" label="Evento" />
              <ActionItem icon="📰" label="Artigo" />
            </div>

            <button
              onClick={publishPost}
              className="rounded-2xl bg-[#2563eb] px-5 py-3 font-medium text-white hover:bg-[#1d4ed8]"
            >
              Publicar
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-3xl border border-[#e6ecf5] bg-white px-5 py-4 shadow-sm">
          <h3 className="text-lg font-bold text-[#1d2b53]">Seu feed</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSortMode("recentes")}
              className={`rounded-xl px-4 py-2 text-sm ${
                sortMode === "recentes"
                  ? "bg-[#eef4ff] font-medium text-[#2563eb]"
                  : "text-[#667085] hover:bg-[#f8fafc]"
              }`}
            >
              Mais recentes
            </button>
            <button
              onClick={() => setSortMode("relevantes")}
              className={`rounded-xl px-4 py-2 text-sm ${
                sortMode === "relevantes"
                  ? "bg-[#eef4ff] font-medium text-[#2563eb]"
                  : "text-[#667085] hover:bg-[#f8fafc]"
              }`}
            >
              Mais relevantes
            </button>
          </div>
        </div>

        {posts.length > 0 ? (
          posts.map((post) => (
            <FeedPost
              key={post.id}
              post={post}
              onReact={(reaction) => setReaction(post.id, reaction)}
              onAddComment={(text) => addComment(post.id, text)}
              onToggleCommentLike={(commentId) =>
                toggleCommentLike(post.id, commentId)
              }
              onToggleSave={() => toggleSavePost(post.id)}
              onShare={() => sharePost(post.id)}
              onHashtagClick={onHashtagClick}
              onToggleEventAttendance={() => onToggleEventAttendance(post.id)}
            />
          ))
        ) : (
          <Card title="Nenhuma publicação encontrada">
            <p className="text-[#667085]">
              Não encontramos posts com esse filtro. Tente outra hashtag.
            </p>
          </Card>
        )}
      </div>

      <div className="space-y-6">
        <SideCard title="Seu perfil">
          <div className="rounded-2xl bg-[#f8fbff] p-4">
            <div className="flex items-center gap-3">
              <div
                className="h-14 w-14 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${profile.avatar}')` }}
              />
              <div>
                <p className="font-semibold text-[#101828]">{profile.name}</p>
                <p className="text-sm text-[#667085]">{profile.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#475467]">{profile.bio}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#2563eb]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </SideCard>

        <SideCard title="Sugestões para seguir">
          <div className="space-y-4">
            {suggestedPeople.slice(0, 3).map((person) => (
              <SuggestedProfile
                key={person.id}
                avatar={person.avatar}
                name={person.name}
                role={person.role}
                followedByMe={person.followedByMe}
                onToggleFollow={() => toggleFollowPerson(person.id)}
              />
            ))}
          </div>
        </SideCard>

        <SideCard title="Assuntos em alta">
          <div className="space-y-3 text-sm text-[#475467]">
            {[
              "#EventosCorporativos",
              "#ExperiênciaDoParticipante",
              "#MarketingDeEventos",
              "#TecnologiaEmEventos",
              "#Credenciamento",
            ].map((tag) => (
              <button
                key={tag}
                onClick={() => onHashtagClick(tag)}
                className="block text-left transition hover:text-[#2563eb]"
              >
                {tag}
              </button>
            ))}
          </div>
        </SideCard>
      </div>
    </div>
  );
}

function FeedPost({
  post,
  onReact,
  onAddComment,
  onToggleCommentLike,
  onToggleSave,
  onShare,
  onHashtagClick,
  onToggleEventAttendance,
}: {
  post: Post;
  onReact: (reaction: ReactionType) => void;
  onAddComment: (text: string) => void;
  onToggleCommentLike: (commentId: number) => void;
  onToggleSave: () => void;
  onShare: () => void | Promise<void>;
  onHashtagClick: (tag: string) => void;
  onToggleEventAttendance: () => void;
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const totalReactions =
    post.reactions.curtir + post.reactions.inspirador + post.reactions.util;

  function handleCommentSubmit() {
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText("");
    setShowComments(true);
  }

  return (
    <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div
            className="h-12 w-12 rounded-full bg-cover bg-center"
            style={{ backgroundImage: `url('${post.avatar}')` }}
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-[#101828]">{post.name}</h4>
              {post.tag && (
                <span className="rounded-full bg-[#eef4ff] px-2 py-1 text-xs font-semibold text-[#2563eb]">
                  {post.tag}
                </span>
              )}
            </div>
            <p className="text-sm text-[#667085]">{post.role}</p>
            <p className="text-sm text-[#667085]">{post.time}</p>
          </div>
        </div>

        <button
          onClick={onToggleSave}
          className={`rounded-xl px-3 py-2 text-sm transition ${
            post.savedByMe
              ? "bg-[#fff7ed] text-[#c2410c]"
              : "text-[#98a2b3] hover:bg-[#f8fafc]"
          }`}
        >
          {post.savedByMe ? "🔖 Salvo" : "🔖 Salvar"}
        </button>
      </div>

      <div className="mt-4 leading-7 text-[#475467]">
        <RichTextWithHashtags
          text={post.content}
          onHashtagClick={onHashtagClick}
        />
      </div>

      {post.type === "evento" && post.event && (
        <EventCard
          event={post.event}
          onToggleAttendance={onToggleEventAttendance}
        />
      )}

      {post.hasImage && <PostImage imageType={post.imageType || "blue"} />}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#667085]">
        <div className="flex items-center gap-3">
          <span>{totalReactions} reações</span>
          <span>💬 {post.comments.length} comentários</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-[#f8fafc] px-2 py-1">
            ❤️ {post.reactions.curtir}
          </span>
          <span className="rounded-full bg-[#f8fafc] px-2 py-1">
            🔥 {post.reactions.inspirador}
          </span>
          <span className="rounded-full bg-[#f8fafc] px-2 py-1">
            💡 {post.reactions.util}
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-[#eef2f7] pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <ReactionButton
            icon="❤️"
            label="Curtir"
            active={post.myReaction === "curtir"}
            onClick={() => onReact("curtir")}
          />
          <ReactionButton
            icon="🔥"
            label="Inspirador"
            active={post.myReaction === "inspirador"}
            onClick={() => onReact("inspirador")}
          />
          <ReactionButton
            icon="💡"
            label="Útil"
            active={post.myReaction === "util"}
            onClick={() => onReact("util")}
          />
          <button
            onClick={() => setShowComments((prev) => !prev)}
            className="rounded-xl px-4 py-2 text-sm text-[#667085] transition hover:bg-[#f8fafc]"
          >
            💬 Comentar
          </button>
          <button
            onClick={onShare}
            className="rounded-xl px-4 py-2 text-sm text-[#667085] transition hover:bg-[#f8fafc]"
          >
            ↗ Compartilhar
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          showComments
            ? "mt-5 max-h-[1200px] border-t border-[#eef2f7] pt-5"
            : "max-h-0"
        }`}
      >
        <div className="space-y-4">
          {post.comments.length > 0 ? (
            post.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <div className="h-10 w-10 rounded-full bg-[url('https://i.pravatar.cc/100?img=8')] bg-cover bg-center" />
                <div className="flex-1 rounded-2xl bg-[#f8fafc] px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-[#101828]">{comment.name}</p>
                    <span className="text-xs text-[#98a2b3]">
                      {comment.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#475467]">{comment.text}</p>
                  <button
                    onClick={() => onToggleCommentLike(comment.id)}
                    className={`mt-3 rounded-xl px-3 py-2 text-xs transition ${
                      comment.likedByMe
                        ? "bg-[#eef4ff] font-medium text-[#2563eb]"
                        : "text-[#667085] hover:bg-white"
                    }`}
                  >
                    {comment.likedByMe ? "♥ Curtido" : "♡ Curtir"} •{" "}
                    {comment.likes}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#98a2b3]">
              Ainda não há comentários. Seja o primeiro a comentar.
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover bg-center" />
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escreva um comentário..."
            className="flex-1 rounded-2xl border border-[#d8e1f0] px-4 py-3 outline-none placeholder:text-[#98a2b3] focus:border-[#2563eb]"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleCommentSubmit();
              }
            }}
          />
          <button
            onClick={handleCommentSubmit}
            className="rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-medium text-white hover:bg-[#1d4ed8]"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

function EventCard({
  event,
  onToggleAttendance,
}: {
  event: PostEvent;
  onToggleAttendance: () => void;
}) {
  return (
    <div className="mt-5 rounded-3xl border border-[#dbe7ff] bg-[#f8fbff] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#2563eb]">
            Evento
          </p>
          <h4 className="mt-1 text-xl font-bold text-[#1d2b53]">
            {event.title}
          </h4>
          <div className="mt-3 space-y-2 text-sm text-[#475467]">
            <p>📅 {event.date}</p>
            <p>🕒 {event.time}</p>
            <p>📍 {event.location}</p>
            <p>👥 {event.attendees} pessoas confirmadas</p>
          </div>
        </div>
        <button
          onClick={onToggleAttendance}
          className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
            event.attendingByMe
              ? "bg-[#dcfce7] text-[#166534]"
              : "bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
          }`}
        >
          {event.attendingByMe ? "Presença confirmada ✓" : "Confirmar presença"}
        </button>
      </div>
    </div>
  );
}

function ReactionButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-4 py-2 text-sm transition ${
        active
          ? "bg-[#eef4ff] font-medium text-[#2563eb]"
          : "text-[#667085] hover:bg-[#f8fafc]"
      }`}
    >
      {icon} {label}
    </button>
  );
}

function RichTextWithHashtags({
  text,
  onHashtagClick,
}: {
  text: string;
  onHashtagClick: (tag: string) => void;
}) {
  const parts = text.split(/(#[\wÀ-ÿ]+)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (/^#[\wÀ-ÿ]+$/.test(part)) {
          return (
            <button
              type="button"
              key={`${part}-${index}`}
              onClick={() => onHashtagClick(part)}
              className="inline font-medium text-[#2563eb] hover:underline"
            >
              {part}
            </button>
          );
        }

        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </>
  );
}

function NotificationsPanel({
  notifications,
  unreadCount,
  onClose,
  onMarkAsRead,
  onMarkAllAsRead,
}: {
  notifications: AppNotification[];
  unreadCount: number;
  onClose: () => void;
  onMarkAsRead: (notificationId: number) => void;
  onMarkAllAsRead: () => void;
}) {
  return (
    <div className="absolute right-0 top-14 z-50 w-[380px] rounded-3xl border border-[#e6ecf5] bg-white p-4 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#1d2b53]">Notificações</h3>
          <p className="text-sm text-[#667085]">{unreadCount} não lidas</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onMarkAllAsRead}
            className="rounded-xl px-3 py-2 text-sm text-[#2563eb] hover:bg-[#f8fbff]"
          >
            Marcar todas
          </button>
          <button
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm text-[#667085] hover:bg-[#f8fafc]"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="max-h-[420px] space-y-3 overflow-auto pr-1">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => onMarkAsRead(notification.id)}
            className={`w-full rounded-2xl p-4 text-left transition ${
              notification.read
                ? "bg-[#fafcff]"
                : "border border-[#dbe7ff] bg-[#eef4ff]"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-[#101828]">
                  {notification.title}
                </p>
                <p className="mt-1 text-sm text-[#667085]">
                  {notification.description}
                </p>
                <p className="mt-2 text-xs text-[#98a2b3]">
                  {notification.time}
                </p>
              </div>
              {!notification.read && (
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function NovidadesContent({
  polls,
  votePoll,
}: {
  polls: Poll[];
  votePoll: (pollId: number, optionId: number) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        <h3 className="text-3xl font-bold text-[#1d2b53]">Últimas novidades</h3>
        <p className="mt-2 text-[#667085]">
          Fique por dentro das atualizações da plataforma e participe das
          enquetes.
        </p>
      </div>

      {polls.map((poll) => {
        const totalVotes = poll.options.reduce(
          (acc, option) => acc + option.votes,
          0
        );

        return (
          <div
            key={poll.id}
            className="rounded-3xl border border-[#edf2f7] bg-white p-5 shadow-sm"
          >
            <span className="inline-block rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#2563eb]">
              ENQUETE
            </span>
            <h4 className="mt-4 text-2xl font-bold text-[#101828]">
              {poll.question}
            </h4>

            <div className="mt-5 space-y-4">
              {poll.options.map((option) => {
                const percentage =
                  totalVotes > 0
                    ? Math.round((option.votes / totalVotes) * 100)
                    : 0;

                return (
                  <button
                    key={option.id}
                    onClick={() => votePoll(poll.id, option.id)}
                    disabled={!!poll.votedOptionId}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      poll.votedOptionId === option.id
                        ? "border-[#2563eb] bg-[#eef4ff]"
                        : "border-[#e6ecf5] hover:bg-[#f8fafc]"
                    } ${poll.votedOptionId ? "cursor-default" : ""}`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-medium text-[#101828]">
                        {option.label}
                      </span>
                      <span className="text-sm text-[#667085]">
                        {percentage}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#e8eef7]">
                      <div
                        className="h-2 rounded-full bg-[#2563eb]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-sm text-[#667085]">
              {totalVotes} votos{" "}
              {poll.votedOptionId ? "• Seu voto foi registrado" : ""}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function ExplorarContent({
  selectedExploreTab,
  setSelectedExploreTab,
  suggestedPeople,
  toggleFollowPerson,
  onHashtagClick,
}: {
  selectedExploreTab: ExploreTab;
  setSelectedExploreTab: React.Dispatch<React.SetStateAction<ExploreTab>>;
  suggestedPeople: SuggestedPerson[];
  toggleFollowPerson: (personId: number) => void;
  onHashtagClick: (tag: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <button
          onClick={() => setSelectedExploreTab("topicos")}
          className={`rounded-3xl border p-6 text-left shadow-sm transition ${
            selectedExploreTab === "topicos"
              ? "border-[#2563eb] bg-[#eef4ff]"
              : "border-[#e6ecf5] bg-white hover:bg-[#f8fafc]"
          }`}
        >
          <div className="text-3xl">🔥</div>
          <h3 className="mt-3 text-xl font-bold text-[#1d2b53]">
            Tópicos em alta
          </h3>
          <p className="mt-2 text-[#667085]">
            Descubra os assuntos mais comentados do momento.
          </p>
        </button>

        <button
          onClick={() => setSelectedExploreTab("pessoas")}
          className={`rounded-3xl border p-6 text-left shadow-sm transition ${
            selectedExploreTab === "pessoas"
              ? "border-[#2563eb] bg-[#eef4ff]"
              : "border-[#e6ecf5] bg-white hover:bg-[#f8fafc]"
          }`}
        >
          <div className="text-3xl">👤</div>
          <h3 className="mt-3 text-xl font-bold text-[#1d2b53]">
            Pessoas para seguir
          </h3>
          <p className="mt-2 text-[#667085]">
            Veja membros que podem interessar você.
          </p>
        </button>

        <button
          onClick={() => setSelectedExploreTab("conteudos")}
          className={`rounded-3xl border p-6 text-left shadow-sm transition ${
            selectedExploreTab === "conteudos"
              ? "border-[#2563eb] bg-[#eef4ff]"
              : "border-[#e6ecf5] bg-white hover:bg-[#f8fafc]"
          }`}
        >
          <div className="text-3xl">📚</div>
          <h3 className="mt-3 text-xl font-bold text-[#1d2b53]">
            Conteúdos recomendados
          </h3>
          <p className="mt-2 text-[#667085]">
            Encontre publicações e materiais relevantes.
          </p>
        </button>
      </div>

      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        {selectedExploreTab === "topicos" && (
          <div>
            <h4 className="text-2xl font-bold text-[#1d2b53]">
              Tópicos em alta
            </h4>
            <div className="mt-4 space-y-3">
              {[
                "#EventosCorporativos",
                "#MarketingDeEventos",
                "#TecnologiaEmEventos",
              ].map((tag) => (
                <button
                  key={tag}
                  onClick={() => onHashtagClick(tag)}
                  className="w-full rounded-2xl bg-[#f8fbff] p-4 text-left hover:bg-[#eef4ff]"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedExploreTab === "pessoas" && (
          <div>
            <h4 className="text-2xl font-bold text-[#1d2b53]">
              Pessoas para seguir
            </h4>
            <div className="mt-4 space-y-4">
              {suggestedPeople.map((person) => (
                <SuggestedProfile
                  key={person.id}
                  avatar={person.avatar}
                  name={person.name}
                  role={person.role}
                  followedByMe={person.followedByMe}
                  onToggleFollow={() => toggleFollowPerson(person.id)}
                />
              ))}
            </div>
          </div>
        )}

        {selectedExploreTab === "conteudos" && (
          <div>
            <h4 className="text-2xl font-bold text-[#1d2b53]">
              Conteúdos recomendados
            </h4>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-[#f8fbff] p-4">
                <p className="font-semibold">Como melhorar o credenciamento</p>
                <p className="text-sm text-[#667085]">
                  Estratégias para entrada mais rápida e eficiente.
                </p>
              </div>
              <div className="rounded-2xl bg-[#f8fbff] p-4">
                <p className="font-semibold">
                  5 ideias para engajar participantes
                </p>
                <p className="text-sm text-[#667085]">
                  Dicas práticas para gerar mais interação.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MensagensContent() {
  return (
    <div className="grid grid-cols-[320px_1fr] gap-6">
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-4 shadow-sm">
        <h3 className="mb-4 text-xl font-bold">Conversas</h3>
        <div className="space-y-3">
          <ChatPreview name="Ana Souza" message="Oi! Tudo bem?" active />
          <ChatPreview name="Carlos Lima" message="Vamos alinhar isso?" />
          <ChatPreview name="Equipe Even3" message="Tem novidade no ar 👀" />
        </div>
      </div>
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        <h3 className="text-xl font-bold">Ana Souza</h3>
        <div className="mt-6 space-y-4">
          <MessageBubble text="Oi! Tudo bem?" />
          <MessageBubble text="Sim! Vamos conversar sobre a comunidade?" mine />
        </div>
      </div>
    </div>
  );
}

function ComunidadesContent({
  communities,
  selectedCommunityId,
  setSelectedCommunityId,
  newCommunityMessage,
  setNewCommunityMessage,
  sendCommunityMessage,
  selectedCommunityTab,
  setSelectedCommunityTab,
}: {
  communities: Community[];
  selectedCommunityId: number;
  setSelectedCommunityId: React.Dispatch<React.SetStateAction<number>>;
  newCommunityMessage: string;
  setNewCommunityMessage: React.Dispatch<React.SetStateAction<string>>;
  sendCommunityMessage: () => void;
  selectedCommunityTab: CommunityTab;
  setSelectedCommunityTab: React.Dispatch<React.SetStateAction<CommunityTab>>;
}) {
  const selectedCommunity =
    communities.find((community) => community.id === selectedCommunityId) ??
    communities[0];

  if (!selectedCommunity) {
    return (
      <Card title="Comunidades">
        <p className="text-[#667085]">Nenhuma comunidade encontrada.</p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-[320px_1fr] gap-6">
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-4 shadow-sm">
        <h3 className="mb-4 text-xl font-bold text-[#1d2b53]">Comunidades</h3>
        <div className="space-y-3">
          {communities.map((community) => (
            <button
              key={community.id}
              onClick={() => setSelectedCommunityId(community.id)}
              className={`w-full rounded-2xl p-4 text-left transition ${
                selectedCommunityId === community.id
                  ? "bg-[#eef4ff]"
                  : "hover:bg-[#f8fafc]"
              }`}
            >
              <p className="font-semibold text-[#101828]">{community.name}</p>
              <p className="mt-1 text-sm text-[#667085]">{community.members}</p>
              <p className="mt-2 text-sm text-[#475467]">
                {community.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        <div className="border-b border-[#eef2f7] pb-4">
          <h3 className="text-2xl font-bold text-[#1d2b53]">
            {selectedCommunity.name}
          </h3>
          <p className="mt-1 text-sm text-[#667085]">
            {selectedCommunity.members} • {selectedCommunity.description}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 border-b border-[#eef2f7] pb-4">
          <CommunityTabButton
            label="Conversas"
            active={selectedCommunityTab === "conversas"}
            onClick={() => setSelectedCommunityTab("conversas")}
          />
          <CommunityTabButton
            label="Membros"
            active={selectedCommunityTab === "membros"}
            onClick={() => setSelectedCommunityTab("membros")}
          />
          <CommunityTabButton
            label="Sobre"
            active={selectedCommunityTab === "sobre"}
            onClick={() => setSelectedCommunityTab("sobre")}
          />
        </div>

        {selectedCommunityTab === "conversas" && (
          <>
            <div className="mt-6 space-y-4">
              {selectedCommunity.messages.map((message) => (
                <div key={message.id} className="flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-[url('https://i.pravatar.cc/100?img=18')] bg-cover bg-center" />
                  <div className="flex-1 rounded-2xl bg-[#f8fafc] px-4 py-3">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-[#101828]">
                        {message.author}
                      </p>
                      <span className="text-xs text-[#98a2b3]">
                        {message.time}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#475467]">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[#eef2f7] pt-4">
              <div className="h-10 w-10 rounded-full bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover bg-center" />
              <input
                type="text"
                value={newCommunityMessage}
                onChange={(e) => setNewCommunityMessage(e.target.value)}
                placeholder="Enviar mensagem para a comunidade..."
                className="flex-1 rounded-2xl border border-[#d8e1f0] px-4 py-3 outline-none placeholder:text-[#98a2b3] focus:border-[#2563eb]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendCommunityMessage();
                  }
                }}
              />
              <button
                onClick={sendCommunityMessage}
                className="rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-medium text-white"
              >
                Enviar
              </button>
            </div>
          </>
        )}

        {selectedCommunityTab === "membros" && (
          <div className="mt-6 space-y-4">
            {selectedCommunity.membersList.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between rounded-2xl bg-[#f8fafc] p-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${member.avatar}')` }}
                  />
                  <div>
                    <p className="font-medium text-[#101828]">{member.name}</p>
                    <p className="text-sm text-[#667085]">{member.role}</p>
                  </div>
                </div>
                {member.badge && (
                  <span className="rounded-full bg-white px-3 py-1 text-xs text-[#2563eb]">
                    {member.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {selectedCommunityTab === "sobre" && (
          <div className="mt-6 space-y-5">
            <div>
              <h4 className="font-semibold text-[#101828]">
                Sobre a comunidade
              </h4>
              <p className="mt-2 text-sm text-[#667085]">
                {selectedCommunity.about}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#101828]">Regras</h4>
              <div className="mt-2 space-y-2">
                {selectedCommunity.rules.map((rule, index) => (
                  <p key={index} className="text-sm text-[#667085]">
                    • {rule}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DestaquesContent() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <Card title="Membro em destaque">
        <p className="font-semibold">Rafael Costa</p>
        <p className="text-[#667085]">Top 1 em engajamento da semana</p>
      </Card>
      <Card title="Comunidade em destaque">
        <p className="font-semibold">Organizadores de Eventos</p>
        <p className="text-[#667085]">Espaço com maior atividade este mês</p>
      </Card>
    </div>
  );
}

function JornadaContent({ profile }: { profile: UserProfile }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#60a5fa] text-3xl text-white">
            ⭐
          </div>
          <div className="flex-1">
            <p className="font-semibold">Nível 12</p>
            <p className="text-sm text-[#667085]">Próximo nível: 750 XP</p>
            <div className="mt-3 h-2 rounded-full bg-[#e5e7eb]">
              <div className="h-2 w-[62%] rounded-full bg-[#2563eb]" />
            </div>
            <p className="mt-2 text-right text-sm text-[#667085]">
              1.250 / 2.000 XP
            </p>
          </div>
        </div>
      </div>

      <Card title="Conquistas recentes">
        <div className="space-y-3">
          {profile.badges.map((badge) => (
            <div
              key={badge}
              className="flex items-center justify-between rounded-2xl bg-[#f8fbff] px-4 py-3"
            >
              <span className="font-medium">{badge}</span>
              <span className="text-sm text-[#667085]">Desbloqueado</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function IdeiasContent({
  ideas,
  voteIdea,
  newIdeaTitle,
  setNewIdeaTitle,
  newIdeaDescription,
  setNewIdeaDescription,
  submitIdea,
}: {
  ideas: Idea[];
  voteIdea: (ideaId: number) => void;
  newIdeaTitle: string;
  setNewIdeaTitle: React.Dispatch<React.SetStateAction<string>>;
  newIdeaDescription: string;
  setNewIdeaDescription: React.Dispatch<React.SetStateAction<string>>;
  submitIdea: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-bold text-[#1d2b53]">Envie sua ideia</h3>
        <div className="mt-4 space-y-4">
          <input
            value={newIdeaTitle}
            onChange={(e) => setNewIdeaTitle(e.target.value)}
            type="text"
            placeholder="Título da ideia"
            className="w-full rounded-2xl border border-[#d8e1f0] px-4 py-3 outline-none focus:border-[#2563eb]"
          />
          <textarea
            value={newIdeaDescription}
            onChange={(e) => setNewIdeaDescription(e.target.value)}
            placeholder="Descreva sua sugestão..."
            className="min-h-[120px] w-full rounded-2xl border border-[#d8e1f0] px-4 py-3 outline-none focus:border-[#2563eb]"
          />
          <button
            onClick={submitIdea}
            className="rounded-2xl bg-[#2563eb] px-5 py-3 font-medium text-white hover:bg-[#1d4ed8]"
          >
            Enviar ideia
          </button>
        </div>
      </div>

      {ideas.map((idea) => (
        <div
          key={idea.id}
          className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="text-xl font-bold text-[#1d2b53]">{idea.title}</h4>
              <p className="mt-2 text-[#667085]">{idea.description}</p>
            </div>
            <span className="rounded-full bg-[#f8fbff] px-3 py-1 text-sm text-[#2563eb]">
              {idea.status}
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm text-[#667085]">{idea.votes} votos</p>
            <button
              onClick={() => voteIdea(idea.id)}
              className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                idea.votedByMe
                  ? "bg-[#eef4ff] text-[#2563eb]"
                  : "border border-[#2563eb] text-[#2563eb] hover:bg-[#eff6ff]"
              }`}
            >
              {idea.votedByMe ? "Votado ✓" : "Votar"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function AjudaContent() {
  return (
    <div className="space-y-5">
      <Card title="Como entrar em uma comunidade?">
        <p className="text-[#667085]">
          Vá até a seção Comunidades e clique em uma comunidade para abrir a
          conversa.
        </p>
      </Card>
      <Card title="Como enviar uma ideia?">
        <p className="text-[#667085]">
          Acesse o Portal de Ideias, preencha o título e a descrição e clique em
          “Enviar ideia”.
        </p>
      </Card>
      <Card title="Como interagir com publicações?">
        <p className="text-[#667085]">
          No início, você pode reagir, comentar, compartilhar, salvar e também
          publicar novos conteúdos.
        </p>
      </Card>
    </div>
  );
}

function PostImage({ imageType }: { imageType: "blue" | "purple" | "green" }) {
  const className =
    imageType === "blue"
      ? "mt-5 h-72 rounded-2xl bg-gradient-to-br from-[#dbeafe] to-[#eff6ff]"
      : imageType === "purple"
      ? "mt-5 h-72 rounded-2xl bg-gradient-to-br from-[#ede9fe] to-[#f5f3ff]"
      : "mt-5 h-72 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4]";

  return <div className={className} />;
}

function PublishModal({
  text,
  setText,
  hasImage,
  setHasImage,
  imageType,
  setImageType,
  onClose,
  onPublish,
}: {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  hasImage: boolean;
  setHasImage: React.Dispatch<React.SetStateAction<boolean>>;
  imageType: "blue" | "purple" | "green";
  setImageType: React.Dispatch<
    React.SetStateAction<"blue" | "purple" | "green">
  >;
  onClose: () => void;
  onPublish: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-[#1d2b53]">Nova publicação</h3>
          <button
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-[#667085] hover:bg-[#f8fafc]"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 flex gap-4">
          <div className="h-12 w-12 rounded-full bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover bg-center" />
          <div className="flex-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="No que você está pensando? Experimente usar #hashtags"
              className="min-h-[160px] w-full resize-none rounded-2xl border border-[#d8e1f0] px-5 py-4 outline-none placeholder:text-[#98a2b3] focus:border-[#2563eb]"
            />
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={() => setHasImage((prev) => !prev)}
                className={`rounded-xl px-4 py-2 text-sm transition ${
                  hasImage
                    ? "bg-[#eef4ff] font-medium text-[#2563eb]"
                    : "border border-[#d8e1f0] text-[#475467]"
                }`}
              >
                🖼️ {hasImage ? "Com imagem" : "Adicionar imagem"}
              </button>

              {hasImage && (
                <select
                  value={imageType}
                  onChange={(e) =>
                    setImageType(e.target.value as "blue" | "purple" | "green")
                  }
                  className="rounded-xl border border-[#d8e1f0] px-3 py-2 text-sm outline-none"
                >
                  <option value="blue">Imagem azul</option>
                  <option value="purple">Imagem roxa</option>
                  <option value="green">Imagem verde</option>
                </select>
              )}
            </div>

            {hasImage && (
              <div className="mt-4">
                <PostImage imageType={imageType} />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-2xl border border-[#d8e1f0] px-5 py-3 text-[#475467]"
          >
            Cancelar
          </button>
          <button
            onClick={onPublish}
            className="rounded-2xl bg-[#2563eb] px-5 py-3 font-medium text-white hover:bg-[#1d4ed8]"
          >
            Publicar
          </button>
        </div>
      </div>
    </div>
  );
}

function SuggestedProfile({
  avatar,
  name,
  role,
  followedByMe,
  onToggleFollow,
}: {
  avatar: string;
  name: string;
  role: string;
  followedByMe?: boolean;
  onToggleFollow?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div
          className="h-11 w-11 rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url('${avatar}')` }}
        />
        <div>
          <p className="font-medium text-[#101828]">{name}</p>
          <p className="text-sm text-[#667085]">{role}</p>
        </div>
      </div>
      <button
        onClick={onToggleFollow}
        className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
          followedByMe
            ? "bg-[#eef4ff] text-[#2563eb]"
            : "border border-[#2563eb] text-[#2563eb] hover:bg-[#eff6ff]"
        }`}
      >
        {followedByMe ? "Seguindo" : "Seguir"}
      </button>
    </div>
  );
}

function CommunityTabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-4 py-2 text-sm transition ${
        active
          ? "bg-[#eef4ff] font-medium text-[#2563eb]"
          : "text-[#667085] hover:bg-[#f8fafc]"
      }`}
    >
      {label}
    </button>
  );
}

function MenuItem({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
        active
          ? "bg-[#eef4ff] font-medium text-[#2563eb]"
          : "text-[#475467] hover:bg-[#f8fafc]"
      }`}
    >
      <span className="w-5 text-center">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function ActionItem({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {
  return (
    <button className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-[#f8fafc]">
      <span className="text-[#2563eb]">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-xl font-bold text-[#1d2b53]">{title}</h3>
      {children}
    </div>
  );
}

function SideCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-[#e6ecf5] bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-lg font-bold text-[#1d2b53]">{title}</h3>
      {children}
    </div>
  );
}

function ChatPreview({
  name,
  message,
  active = false,
}: {
  name: string;
  message: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-3 ${
        active ? "bg-[#eef4ff]" : "hover:bg-[#f8fafc]"
      }`}
    >
      <p className="font-semibold">{name}</p>
      <p className="text-sm text-[#667085]">{message}</p>
    </div>
  );
}

function MessageBubble({
  text,
  mine = false,
}: {
  text: string;
  mine?: boolean;
}) {
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
          mine ? "bg-[#2563eb] text-white" : "bg-[#f2f4f7] text-[#1f2a44]"
        }`}
      >
        {text}
      </div>
    </div>
  );
}