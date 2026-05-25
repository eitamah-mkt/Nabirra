// ============================================
// Sistema de Tradução - Nabirra Acário Confeitaria
// Alta Confeitaria · Le Cordon Bleu
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    
    let isAnimating = false;
    let typingTimeout = null;
    
    // Configura delays das bolhas para efeito cascata
    function setupBubbleAnimations() {
        const activeContainer = document.querySelector('.language-content.active');
        if (!activeContainer) return;
        const bubbles = activeContainer.querySelectorAll('.bubble');
        bubbles.forEach((bubble, idx) => {
            bubble.style.setProperty('--i', idx);
        });
    }
    
    // Efeito de digitação no título
    function startTypingEffect() {
        if (typingTimeout) clearTimeout(typingTimeout);
        
        const activeTitle = document.querySelector('.language-content.active h1');
        if (!activeTitle) return;
        
        const originalText = activeTitle.innerText.trim() || "NABIRRA ACÁRIO";
        activeTitle.innerHTML = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                activeTitle.textContent = originalText.substring(0, i + 1);
                i++;
                typingTimeout = setTimeout(typeWriter, 65);
            } else {
                activeTitle.innerHTML = originalText + '<span class="typing-cursor"></span>';
                typingTimeout = null;
            }
        }
        
        typingTimeout = setTimeout(typeWriter, 120);
    }
    
    // Função para mudar idioma
    function changeLanguage(lang) {
        if (isAnimating) return;
        
        const currentBtn = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
        if (currentBtn && currentBtn.classList.contains('active')) return;
        
        isAnimating = true;
        
        // Remove active de todos os conteúdos e botões
        document.querySelectorAll('.language-content, .lang-btn').forEach(el => {
            el.classList.remove('active');
        });
        
        // Ativa novo conteúdo e botão
        const activeContent = document.getElementById(`content-${lang}`);
        const activeBtn = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
        
        if (activeContent && activeBtn) {
            setTimeout(() => {
                activeContent.classList.add('active');
                activeBtn.classList.add('active');
                
                // Configura animações para o novo conteúdo
                setTimeout(() => {
                    setupBubbleAnimations();
                    startTypingEffect();
                    isAnimating = false;
                }, 200);
            }, 30);
        } else {
            isAnimating = false;
        }
        
        // Salva preferência no localStorage
        localStorage.setItem('nabirra-language', lang);
    }
    
    // Eventos nos botões de idioma
    document.querySelectorAll('.lang-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
    
    // Carrega idioma salvo ou inicia em PT
    const savedLang = localStorage.getItem('nabirra-language') || 'pt';
    
    // Inicialização
    setTimeout(() => {
        const ptContent = document.getElementById('content-pt');
        const ptButton = document.querySelector('.lang-btn[data-lang="pt"]');
        
        document.querySelectorAll('.language-content, .lang-btn').forEach(el => {
            el.classList.remove('active');
        });
        
        if (ptContent && ptButton) {
            ptContent.classList.add('active');
            ptButton.classList.add('active');
            
            setTimeout(() => {
                setupBubbleAnimations();
                startTypingEffect();
            }, 200);
        }
        
        if (savedLang && savedLang !== 'pt') {
            setTimeout(() => {
                changeLanguage(savedLang);
            }, 1000);
        }
    }, 100);
    
    document.addEventListener('touchstart', function() {}, {passive: true});
});