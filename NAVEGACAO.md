# 🗺️ GUIA DE NAVEGAÇÃO - ETERNIZE DEMO

## 📄 Páginas Disponíveis

### 1. 🏠 Página Principal
**Arquivo:** `index.html`  
**URL:** Abra diretamente no navegador

**O que tem:**
- Visão geral da demo
- Lista de 3 eventos demo
- Links para todas as seções
- Informações sobre funcionalidades
- Preview dos 10 presets

**Navegação:**
- Ver Evento Demo → `evento-demo.html`
- Criar Convite → `convite-demo.html`
- Dashboard → `dashboard-demo.html`

---

### 2. 🎉 Página do Evento (com Simulação)
**Arquivo:** `evento-demo.html`  
**URL:** `evento-demo.html?token=casamento001`

**O que tem:**
- Simulação automática de uploads (fotos a cada 3-8s)
- Galeria em tempo real
- Filtros (Todas, Recentes, Populares)
- Lightbox para visualização
- Estatísticas ao vivo
- Notificações quando nova foto chega
- Controles: Pausar/Continuar/Resetar

**Tokens disponíveis:**
- `casamento001` - Casamento Ana & Lucas
- `aniversario15` - Aniversário 15 Anos Maria
- `empresaxyz24` - Confraternização Empresa XYZ

**Navegação:**
- ← Voltar → `index.html`
- Ver Dashboard → `dashboard-demo.html`

---

### 3. 🎨 Presets de Convites
**Arquivo:** `convite-demo.html`  
**URL:** Abra diretamente no navegador

**O que tem:**
- 10 presets profissionais
- Visualização de cada modelo
- Descrição e características
- Informações sobre personalização
- Animações de entrada

**Presets disponíveis:**
1. Minimalista Elegante
2. Casamento Clássico
3. Moderno Clean
4. Romântico Floral
5. Estilo Polaroid
6. Estilo Festa
7. Minimal Dark
8. Estilo Vintage
9. Elegante Premium
10. Criativo com Moldura

**Navegação:**
- ← Voltar → `index.html`
- Ver Dashboard → `dashboard-demo.html`
- Ver Todos os Recursos → `index.html`

---

### 4. 📊 Dashboard do Organizador
**Arquivo:** `dashboard-demo.html`  
**URL:** Abra diretamente no navegador

**O que tem:**
- Estatísticas gerais (eventos, fotos, contribuidores, média)
- Lista de eventos com filtros
- Detalhes de cada evento
- Ações rápidas (criar evento, convite, QR codes, etc.)
- Navegação para eventos e galerias

**Filtros:**
- Todos os eventos
- Apenas ativos
- Apenas passados

**Ações rápidas:**
- ➕ Novo Evento
- 🎨 Criar Convite
- 📱 Ver QR Codes
- ⬇️ Baixar Fotos
- 📊 Estatísticas
- ⚙️ Configurações

**Navegação:**
- ← Voltar → `index.html`
- Ver Evento → `evento-demo.html?token=XXX`
- Galeria → `evento-demo.html?token=XXX#gallery`
- Criar Convite → `convite-demo.html`

---

## 🎯 Fluxo de Navegação Recomendado

### Para Demonstração Completa (5 minutos)

```
1. index.html (30s)
   ↓
2. evento-demo.html (2min)
   - Ver simulação automática
   - Testar filtros
   - Abrir lightbox
   ↓
3. convite-demo.html (1min 30s)
   - Ver os 10 presets
   - Clicar em alguns modelos
   ↓
4. dashboard-demo.html (1min)
   - Ver estatísticas
   - Listar eventos
   - Testar filtros
   ↓
5. Voltar para index.html
   - Resetar demo
```

### Para Teste Rápido (2 minutos)

```
1. index.html (20s)
   ↓
2. evento-demo.html (1min)
   - Ver simulação
   ↓
3. convite-demo.html (40s)
   - Ver presets
```

### Para Foco em Funcionalidade Específica

**Upload e Galeria:**
```
index.html → evento-demo.html
```

**Convites:**
```
index.html → convite-demo.html
```

**Gerenciamento:**
```
index.html → dashboard-demo.html
```

---

## 🔗 Links Diretos

### Eventos Demo
- Casamento: `evento-demo.html?token=casamento001`
- Aniversário: `evento-demo.html?token=aniversario15`
- Corporativo: `evento-demo.html?token=empresaxyz24`

### Seções Específicas
- Galeria: `evento-demo.html?token=casamento001#gallery`
- Funcionalidades: `index.html#funcionalidades`
- Eventos Demo: `index.html#eventos-demo`
- Como Usar: `index.html#como-usar`

---

## 🎮 Controles e Interações

### Página do Evento
- **⏸️ Pausar Simulação**: Para a adição automática de fotos
- **▶️ Continuar Simulação**: Retoma a adição automática
- **🔄 Resetar**: Limpa todos os dados e reinicia
- **Filtros**: Clique para filtrar fotos (Todas/Recentes/Populares)
- **Foto**: Clique para abrir lightbox
- **Lightbox**: Use ← → ou clique nas setas para navegar

### Dashboard
- **Filtros**: Todos/Ativos/Passados
- **👁️ Ver Evento**: Abre página do evento
- **🖼️ Galeria**: Abre galeria do evento
- **Ações Rápidas**: Clique para ver informações

### Presets
- **Clique no preset**: Mostra informações sobre personalização

---

## 💾 Dados Salvos

Todos os dados são salvos no **localStorage** do navegador:

```javascript
// Ver dados salvos
console.log(localStorage.getItem('demo_eventos'));
console.log(localStorage.getItem('demo_fotos'));

// Resetar tudo
resetDemo();

// Ou limpar manualmente
localStorage.clear();
```

---

## 🐛 Solução de Problemas

### Página não carrega
1. Verifique se todos os arquivos estão na pasta
2. Abra o console do navegador (F12)
3. Procure por erros

### Fotos não aparecem
1. Verifique conexão com internet (fotos do Unsplash)
2. Limpe o cache do navegador
3. Resetar demo: `resetDemo()`

### Simulação não funciona
1. Recarregue a página
2. Verifique console por erros
3. Tente outro navegador

### localStorage cheio
```javascript
localStorage.clear();
window.location.reload();
```

---

## 📱 Compatibilidade

### Navegadores Testados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iPhone, Android)

### Recursos Necessários
- JavaScript habilitado
- localStorage disponível
- Conexão com internet (para fotos do Unsplash)

---

## 🎬 Atalhos de Teclado

### Lightbox
- `←` Foto anterior
- `→` Próxima foto
- `Esc` Fechar lightbox

### Geral
- `F5` Recarregar página
- `Ctrl + Shift + R` Recarregar sem cache
- `F12` Abrir console do desenvolvedor

---

## 📞 Ajuda

### Documentação
- **README Principal**: `README_DEMO.md`
- **Versão Completa**: `../eternize-v3/README.md`

### Console do Navegador
Abra o console (F12) e digite:

```javascript
// Ver eventos
getDemoEventos()

// Ver fotos
getDemoFotos()

// Ver fotos de um evento
getDemoFotos('casamento001')

// Ver estatísticas
getDemoStats('casamento001')

// Resetar
resetDemo()
```

---

*Eternize Demo - Guia de Navegação v1.0*
