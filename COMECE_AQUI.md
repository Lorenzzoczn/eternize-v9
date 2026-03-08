# 🚀 COMECE AQUI - ETERNIZE DEMO

## ⚡ Início Rápido (30 segundos)

1. **Abra o arquivo `index.html` no seu navegador**
2. **Pronto!** A demo está funcionando

Ou use um servidor local:

```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000

# Acesse
http://localhost:8000
```

---

## 🎯 O Que Você Vai Ver

### 4 Páginas Completas

1. **Página Principal** (`index.html`)
   - Visão geral da demo
   - 3 eventos de exemplo
   - Links para todas as seções

2. **Evento ao Vivo** (`evento-demo.html`)
   - Fotos aparecendo automaticamente a cada 3-8 segundos
   - Galeria em tempo real
   - Estatísticas atualizando

3. **Presets de Convites** (`convite-demo.html`)
   - 10 modelos profissionais
   - Visualização de cada design

4. **Dashboard** (`dashboard-demo.html`)
   - Gerenciamento de eventos
   - Estatísticas completas
   - Ações rápidas

---

## 🎬 Roteiro de Demonstração (5 minutos)

### 1. Página Principal (30s)
```
1. Abra index.html
2. Role a página
3. Veja os 3 eventos demo
4. Clique em "Ver Evento Demo"
```

### 2. Evento ao Vivo (2min)
```
1. Veja as fotos aparecendo automaticamente
2. Observe as notificações no topo
3. Veja as estatísticas atualizando
4. Teste os filtros (Todas, Recentes, Populares)
5. Clique em uma foto para abrir o lightbox
6. Use as setas ← → para navegar
7. Pressione Esc para fechar
8. Clique em "Pausar Simulação" para parar
9. Clique em "Continuar" para retomar
```

### 3. Presets de Convites (1min 30s)
```
1. Volte e clique em "Criar Convite"
2. Veja os 10 presets diferentes
3. Clique em alguns para ver detalhes
4. Observe os diferentes estilos
```

### 4. Dashboard (1min)
```
1. Clique em "Dashboard"
2. Veja as estatísticas gerais
3. Veja a lista de eventos
4. Teste os filtros (Todos, Ativos, Passados)
5. Clique em "Ver Evento" em algum evento
6. Explore as ações rápidas
```

---

## 🎮 Controles Principais

### Simulação de Uploads
- **⏸️ Pausar**: Para a adição automática de fotos
- **▶️ Continuar**: Retoma a adição automática
- **🔄 Resetar**: Limpa todos os dados e reinicia

### Galeria
- **Click na foto**: Abre lightbox
- **← →**: Navega entre fotos
- **Esc**: Fecha lightbox

### Filtros
- **Todas**: Mostra todas as fotos
- **Recentes**: Últimos 5 minutos
- **Populares**: Top 10 fotos

---

## 💡 Dicas Importantes

### ✅ O Que Funciona
- Simulação automática de uploads
- Galeria em tempo real
- Filtros e lightbox
- Navegação entre páginas
- Estatísticas ao vivo
- Notificações
- Persistência de dados (localStorage)

### ⚠️ O Que É Simulado
- Upload de fotos (usa fotos do Unsplash)
- Nomes de pessoas (aleatórios)
- Mensagens (pré-definidas)
- Timestamps (gerados automaticamente)

### 🔄 Como Resetar
```javascript
// No console do navegador (F12)
resetDemo()

// Ou clique no botão "🔄 Resetar" em qualquer página
```

---

## 📁 Estrutura Simples

```
eternize-demo/
├── index.html              ← Comece aqui!
├── evento-demo.html        ← Simulação ao vivo
├── convite-demo.html       ← 10 presets
├── dashboard-demo.html     ← Gerenciamento
├── css/                    ← Estilos
├── js/                     ← Scripts
└── *.md                    ← Documentação
```

---

## 🎨 Eventos Disponíveis

### 1. Casamento Ana & Lucas
- **Token**: `casamento001`
- **Tema**: Princesas (rosa e lilás)
- **Fotos**: 6 iniciais + simulação

### 2. Aniversário 15 Anos Maria
- **Token**: `aniversario15`
- **Tema**: Toy Story (dourado e vermelho)
- **Fotos**: 4 iniciais + simulação

### 3. Confraternização Empresa XYZ
- **Token**: `empresaxyz24`
- **Tema**: Neutro (bege e rosa)
- **Fotos**: 2 iniciais + simulação

---

## 🔗 Links Diretos

### Acesso Rápido
- **Página Principal**: `index.html`
- **Casamento**: `evento-demo.html?token=casamento001`
- **Aniversário**: `evento-demo.html?token=aniversario15`
- **Corporativo**: `evento-demo.html?token=empresaxyz24`
- **Presets**: `convite-demo.html`
- **Dashboard**: `dashboard-demo.html`

---

## 🐛 Problemas Comuns

### Fotos não aparecem
**Solução**: Verifique sua conexão com internet (fotos vêm do Unsplash)

### Simulação não funciona
**Solução**: Recarregue a página (F5)

### Dados estranhos
**Solução**: Resetar demo
```javascript
resetDemo()
```

### localStorage cheio
**Solução**: Limpar cache
```javascript
localStorage.clear()
window.location.reload()
```

---

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iPhone, Android)

---

## 📚 Documentação Completa

### Arquivos de Ajuda
- **README_DEMO.md**: Documentação completa
- **NAVEGACAO.md**: Guia de navegação detalhado
- **CHECKLIST_DEMO.md**: Lista de funcionalidades
- **COMECE_AQUI.md**: Este arquivo

### Console do Navegador
Abra o console (F12) e experimente:

```javascript
// Ver todos os eventos
getDemoEventos()

// Ver todas as fotos
getDemoFotos()

// Ver fotos de um evento específico
getDemoFotos('casamento001')

// Ver estatísticas
getDemoStats('casamento001')

// Resetar tudo
resetDemo()
```

---

## 🎯 Próximos Passos

### Depois de Explorar a Demo

1. **Quer usar em produção?**
   - Veja `../eternize-v3/` para versão completa
   - Leia `../eternize-v3/README.md`
   - Siga `../eternize-v3/DEPLOY_HOSTINGER.md`

2. **Quer customizar a demo?**
   - Edite `js/demo-data.js` para adicionar eventos
   - Modifique `css/demo.css` para mudar cores
   - Adicione mais fotos ao pool

3. **Quer apresentar para clientes?**
   - Use o roteiro de 5 minutos acima
   - Destaque a simulação automática
   - Mostre os 10 presets
   - Demonstre o dashboard

---

## 💬 Perguntas Frequentes

### É necessário servidor?
**Não!** A demo roda 100% no navegador.

### Os dados são salvos?
**Sim**, no localStorage do navegador. Mas são locais, não compartilhados.

### Posso adicionar minhas fotos?
**Sim**, mas elas serão convertidas para Base64 e salvas no localStorage (limite de ~5-10MB).

### Funciona offline?
**Parcialmente**. A estrutura funciona, mas as fotos do Unsplash precisam de internet.

### Posso usar em produção?
**Não**. Esta é apenas uma demo. Use `../eternize-v3/` para produção.

---

## 🎉 Aproveite a Demo!

A demo está **100% pronta** para uso. Explore, teste e divirta-se!

### Sugestões de Uso

1. **Demonstração para clientes**
2. **Testes de funcionalidades**
3. **Apresentações comerciais**
4. **Prova de conceito**
5. **Treinamento de equipe**

---

## 📞 Precisa de Ajuda?

### Documentação
- Leia `README_DEMO.md` para detalhes completos
- Veja `NAVEGACAO.md` para guia de navegação
- Confira `CHECKLIST_DEMO.md` para lista de funcionalidades

### Console
- Abra o console do navegador (F12)
- Digite `help()` para ver comandos disponíveis
- Use `resetDemo()` se algo der errado

---

**🚀 Agora é só abrir `index.html` e começar!**

*Eternize Demo - Guia de Início Rápido v1.0*
