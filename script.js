// Aguarda todo o HTML da página carregar antes de executar o script
document.addEventListener("DOMContentLoaded", () => {
    
    const header = document.getElementById("main-header");
    const navContainer = document.querySelector(".nav-container");
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    /* ==========================================================================
       1. Efeito de Rolagem (Scroll) no Cabeçalho
       ========================================================================== */
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            // Aplica espaçamentos menores ao rolar a página para baixo
            navContainer.style.padding = "10px 0";
            header.style.backgroundColor = "rgba(255, 255, 255, 0.98)";
            header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.08)";
        } else {
            // Retorna ao estado inicial quando volta ao topo
            navContainer.style.padding = "20px 0";
            header.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
            header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
        }
    });

    /* ==========================================================================
       2. Menu Responsivo (Hambúrguer) para Celulares
       ========================================================================== */
    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        
        // Alterna o ícone entre as barras de menu e o 'X' para fechar
        const icon = mobileMenuBtn.querySelector("i");
        if (navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });

    // Fecha o menu móvel automaticamente ao clicar em qualquer link
    const links = document.querySelectorAll(".nav-links a");
    links.forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                mobileMenuBtn.querySelector("i").classList.replace("fa-xmark", "fa-bars");
            }
        });
    });
});