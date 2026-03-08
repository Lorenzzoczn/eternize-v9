// ===== CONVITE DEMO SCRIPT =====

function selectPreset(presetNumber) {
    // Mostrar mensagem de demo
    showPresetModal(presetNumber);
}

function showPresetModal(presetNumber) {
    const presetNames = {
        1: 'Minimalista Elegante',
        2: 'Casamento Clássico',
        3: 'Moderno Clean',
        4: 'Romântico Floral',
        5: 'Estilo Polaroid',
        6: 'Estilo Festa',
        7: 'Minimal Dark',
        8: 'Estilo Vintage',
        9: 'Elegante Premium',
        10: 'Criativo com Moldura'
    };

    const message = `
🎨 Preset ${presetNumber}: ${presetNames[presetNumber]}

Na versão completa, você pode:
✅ Personalizar cores e fontes
✅ Adicionar sua foto do evento
✅ Editar mensagens
✅ Gerar QR Code real
✅ Baixar em alta qualidade (PNG/PDF)
✅ Imprimir e colocar no evento

Este é o modo demonstração. Explore os outros presets!
    `.trim();

    alert(message);
}

// Adicionar animação de entrada aos cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.preset-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
