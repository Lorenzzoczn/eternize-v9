// ===== DEMO DATA =====
// Dados de demonstração pré-carregados

const DEMO_DATA = {
    eventos: [
        {
            id: 'demo_event_1',
            nome_evento: 'Casamento Ana & Lucas',
            data_evento: '2024-12-15',
            descricao: 'Celebre conosco este momento especial! Compartilhe suas fotos e faça parte da nossa história.',
            anfitrioes: 'Ana Silva & Lucas Santos',
            token: 'casamento001',
            tema: 'princesas',
            cores: {
                primaria: '#FFB6C1',
                secundaria: '#DDA0DD'
            },
            criado_em: '2024-01-15T10:00:00Z',
            ativo: true
        },
        {
            id: 'demo_event_2',
            nome_evento: 'Aniversário 15 Anos Maria',
            data_evento: '2024-11-20',
            descricao: 'Meus 15 anos! Vamos eternizar cada momento desta festa incrível.',
            anfitrioes: 'Maria Oliveira',
            token: 'aniversario15',
            tema: 'toy-story',
            cores: {
                primaria: '#FFD700',
                secundaria: '#FF0000'
            },
            criado_em: '2024-02-10T14:30:00Z',
            ativo: true
        },
        {
            id: 'demo_event_3',
            nome_evento: 'Confraternização Empresa XYZ',
            data_evento: '2024-12-20',
            descricao: 'Celebrando mais um ano de conquistas! Compartilhe os melhores momentos.',
            anfitrioes: 'Empresa XYZ',
            token: 'empresaxyz24',
            tema: 'neutro',
            cores: {
                primaria: '#E4D9B6',
                secundaria: '#FFD1DC'
            },
            criado_em: '2024-03-05T09:00:00Z',
            ativo: true
        }
    ],

    fotos: [
        // Casamento Ana & Lucas
        {
            id: 'photo_demo_1',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
            uploaded_by: 'João Silva',
            message: 'Momento lindo! Parabéns aos noivos! 💕',
            criado_em: '2024-12-15T18:30:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_2',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400',
            uploaded_by: 'Maria Santos',
            message: 'Que festa maravilhosa! ❤️',
            criado_em: '2024-12-15T19:15:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_3',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400',
            uploaded_by: 'Pedro Costa',
            message: 'Decoração perfeita! 🌸',
            criado_em: '2024-12-15T19:45:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_4',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400',
            uploaded_by: 'Ana Paula',
            message: 'Momento emocionante! 😍',
            criado_em: '2024-12-15T20:00:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_5',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400',
            uploaded_by: 'Carlos Mendes',
            message: 'Felicidades ao casal! 🎉',
            criado_em: '2024-12-15T20:30:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_6',
            evento_id: 'demo_event_1',
            token: 'casamento001',
            url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400',
            uploaded_by: 'Juliana Lima',
            message: 'Que lindo! 💐',
            criado_em: '2024-12-15T21:00:00Z',
            aprovado: true
        },

        // Aniversário 15 Anos
        {
            id: 'photo_demo_7',
            evento_id: 'demo_event_2',
            token: 'aniversario15',
            url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
            uploaded_by: 'Camila Souza',
            message: 'Festa incrível! Parabéns Maria! 🎂',
            criado_em: '2024-11-20T20:00:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_8',
            evento_id: 'demo_event_2',
            token: 'aniversario15',
            url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
            uploaded_by: 'Rafael Alves',
            message: 'Que festa! 🎉',
            criado_em: '2024-11-20T20:30:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_9',
            evento_id: 'demo_event_2',
            token: 'aniversario15',
            url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400',
            uploaded_by: 'Beatriz Costa',
            message: 'Decoração linda! ✨',
            criado_em: '2024-11-20T21:00:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_10',
            evento_id: 'demo_event_2',
            token: 'aniversario15',
            url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400',
            uploaded_by: 'Lucas Ferreira',
            message: 'Momento especial! 🎈',
            criado_em: '2024-11-20T21:30:00Z',
            aprovado: true
        },

        // Evento Corporativo
        {
            id: 'photo_demo_11',
            evento_id: 'demo_event_3',
            token: 'empresaxyz24',
            url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400',
            uploaded_by: 'Equipe Marketing',
            message: 'Time unido! 💼',
            criado_em: '2024-12-20T19:00:00Z',
            aprovado: true
        },
        {
            id: 'photo_demo_12',
            evento_id: 'demo_event_3',
            token: 'empresaxyz24',
            url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800',
            thumbnail: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400',
            uploaded_by: 'Equipe Vendas',
            message: 'Celebrando conquistas! 🏆',
            criado_em: '2024-12-20T19:30:00Z',
            aprovado: true
        }
    ]
};

// Função para inicializar dados demo no localStorage
function initDemoData() {
    // Verificar se já existem dados
    const existingEvents = localStorage.getItem('demo_eventos');
    
    if (!existingEvents) {
        // Salvar dados demo
        localStorage.setItem('demo_eventos', JSON.stringify(DEMO_DATA.eventos));
        localStorage.setItem('demo_fotos', JSON.stringify(DEMO_DATA.fotos));
        console.log('✅ Dados demo inicializados');
    } else {
        console.log('ℹ️ Dados demo já existem');
    }
}

// Função para resetar demo
function resetDemo() {
    if (confirm('Tem certeza que deseja resetar todos os dados da demo?')) {
        localStorage.removeItem('demo_eventos');
        localStorage.removeItem('demo_fotos');
        localStorage.removeItem('demo_user_uploads');
        initDemoData();
        alert('✅ Demo resetada com sucesso!');
        window.location.reload();
    }
}

// Função para obter eventos demo
function getDemoEventos() {
    const eventos = localStorage.getItem('demo_eventos');
    return eventos ? JSON.parse(eventos) : DEMO_DATA.eventos;
}

// Função para obter fotos demo
function getDemoFotos(token = null) {
    const fotos = localStorage.getItem('demo_fotos');
    const allFotos = fotos ? JSON.parse(fotos) : DEMO_DATA.fotos;
    
    if (token) {
        return allFotos.filter(f => f.token === token && f.aprovado);
    }
    
    return allFotos;
}

// Função para obter evento por token
function getDemoEvento(token) {
    const eventos = getDemoEventos();
    return eventos.find(e => e.token === token);
}

// Função para adicionar foto demo
function addDemoFoto(fotoData) {
    const fotos = getDemoFotos();
    fotos.push(fotoData);
    localStorage.setItem('demo_fotos', JSON.stringify(fotos));
}

// Função para obter estatísticas
function getDemoStats(token) {
    const fotos = getDemoFotos();
    const eventoFotos = fotos.filter(f => f.token === token);
    
    return {
        total: eventoFotos.length,
        aprovadas: eventoFotos.filter(f => f.aprovado).length,
        pendentes: eventoFotos.filter(f => !f.aprovado).length,
        contribuidores: new Set(eventoFotos.map(f => f.uploaded_by)).size
    };
}

// Função de ajuda
function help() {
    console.log(`
🎯 ETERNIZE DEMO - COMANDOS DISPONÍVEIS

📊 DADOS:
  getDemoEventos()              - Lista todos os eventos
  getDemoFotos()                - Lista todas as fotos
  getDemoFotos('token')         - Fotos de um evento específico
  getDemoEvento('token')        - Detalhes de um evento
  getDemoStats('token')         - Estatísticas de um evento

🔧 AÇÕES:
  resetDemo()                   - Resetar todos os dados
  initDemoData()                - Reinicializar dados padrão

💾 STORAGE:
  localStorage.getItem('demo_eventos')
  localStorage.getItem('demo_fotos')
  localStorage.clear()          - Limpar tudo

📝 EXEMPLOS:
  getDemoEventos()
  getDemoFotos('casamento001')
  getDemoStats('casamento001')
  resetDemo()

Digite help() novamente para ver esta mensagem.
    `);
}

// Inicializar dados ao carregar
if (typeof window !== 'undefined') {
    initDemoData();
    window.DEMO_DATA = DEMO_DATA;
    window.getDemoEventos = getDemoEventos;
    window.getDemoFotos = getDemoFotos;
    window.getDemoEvento = getDemoEvento;
    window.addDemoFoto = addDemoFoto;
    window.getDemoStats = getDemoStats;
    window.resetDemo = resetDemo;
    window.help = help;
    
    // Mostrar mensagem de boas-vindas
    console.log('%c🎯 Eternize Demo', 'font-size: 20px; font-weight: bold; color: #E4D9B6;');
    console.log('%cDigite help() para ver comandos disponíveis', 'font-size: 14px; color: #666;');
}
