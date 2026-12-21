
/* ===== JavaScript: comportamento da página ===== */

// Número de WhatsApp da Gigi (somente mensagem)
const WHATS_GIGI = "5591991158966";

// 1) Menu do celular: abre e fecha
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");
btnMenu.addEventListener("click", function () {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", aberto);
    btnMenu.textContent = aberto ? "✕" : "☰";
});
menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("aberto");
        btnMenu.textContent = "☰";
        btnMenu.setAttribute("aria-expanded", "false");
    });
});

// 2) Sombra no cabeçalho ao rolar a página
const cabecalho = document.getElementById("cabecalho");
window.addEventListener("scroll", function () {
    cabecalho.classList.toggle("com-sombra", window.scrollY > 10);
});

// 3) Botões dos planos: abrem o WhatsApp já com o plano escolhido
document.querySelectorAll(".btn-plano").forEach(function (botao) {
    botao.addEventListener("click", function () {
        const plano = botao.getAttribute("data-plano");
        const texto = "Olá! Quero assinar o " + plano + ". Pode me passar mais informações?";
        window.open("https://wa.me/" + WHATS_GIGI + "?text=" + encodeURIComponent(texto), "_blank");
    });
});

// 4) Consulta de cobertura: valida o endereço e abre o WhatsApp
const formCobertura = document.getElementById("formCobertura");
const campoEndereco = document.getElementById("campoEndereco");
const msgCobertura = document.getElementById("msgCobertura");
formCobertura.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const endereco = campoEndereco.value.trim();
    if (endereco.length < 3) {
        msgCobertura.textContent = "Digite seu bairro ou endereço para a gente consultar a cobertura.";
        msgCobertura.classList.add("erro");
        campoEndereco.focus();
        return;
    }
    msgCobertura.classList.remove("erro");
    msgCobertura.textContent = "Abrindo o WhatsApp para confirmar a cobertura de: " + endereco;
    const texto = "Olá, Gigi! Quero verificar a cobertura da Global no endereço: " + endereco;
    window.open("https://wa.me/" + WHATS_GIGI + "?text=" + encodeURIComponent(texto), "_blank");
});

// 5) Perguntas frequentes: abre uma e fecha as outras
document.querySelectorAll(".faq-item").forEach(function (item) {
    const pergunta = item.querySelector(".faq-pergunta");
    const resposta = item.querySelector(".faq-resposta");
    pergunta.addEventListener("click", function () {
        const estavaAberto = item.classList.contains("aberto");
        document.querySelectorAll(".faq-item").forEach(function (outro) {
            outro.classList.remove("aberto");
            outro.querySelector(".faq-resposta").style.maxHeight = null;
        });
        if (!estavaAberto) {
            item.classList.add("aberto");
            resposta.style.maxHeight = resposta.scrollHeight + "px";
        }
    });
});

// 6) Animação suave das seções ao rolar
const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach(function (el) { observador.observe(el); });

// 7) Ano atual no rodapé
document.getElementById("anoAtual").textContent = new Date().getFullYear();
