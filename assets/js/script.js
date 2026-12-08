// Menu mobile, copiar e-mail, ano atual e fade-in ao rolar.
// Sem efeito de digitação: o título já está no HTML.

document.addEventListener("DOMContentLoaded", function () {

    // Fade-in suave ao rolar
    var itensFade = document.querySelectorAll(".fade-in");

    if ("IntersectionObserver" in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 });

        itensFade.forEach(function (item) {
            observador.observe(item);
        });
    } else {
        itensFade.forEach(function (item) {
            item.classList.add("visivel");
        });
    }

    // Menu mobile
    var toggle = document.querySelector(".navbar-toggle");
    var navbar = document.querySelector(".navbar");

    if (toggle && navbar) {
        toggle.addEventListener("click", function () {
            var aberto = navbar.classList.toggle("menu-aberto");
            toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
            toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        });

        // Fecha o menu ao clicar em um link
        var links = navbar.querySelectorAll(".navbar-links a");
        links.forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("menu-aberto");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Copiar e-mail
    var btnCopiar = document.getElementById("btn-copiar-email");
    var emailTexto = document.getElementById("email-texto");

    if (btnCopiar && emailTexto) {
        btnCopiar.addEventListener("click", function () {
            var email = emailTexto.textContent.trim();
            var textoOriginal = btnCopiar.textContent;

            function mostrarCopiado() {
                btnCopiar.textContent = "Copiado";
                setTimeout(function () {
                    btnCopiar.textContent = textoOriginal;
                }, 2000);
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(mostrarCopiado);
            } else {
                // Fallback para navegadores sem clipboard API
                var input = document.createElement("input");
                input.value = email;
                document.body.appendChild(input);
                input.select();
                document.execCommand("copy");
                document.body.removeChild(input);
                mostrarCopiado();
            }
        });
    }

    // Ano atual no rodapé
    var ano = document.getElementById("ano-atual");
    if (ano) {
        ano.textContent = new Date().getFullYear();
    }

});
