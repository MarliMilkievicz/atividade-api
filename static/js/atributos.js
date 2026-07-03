const imagem = document.querySelector("#imagem");

document
.querySelector("#btnImagem")
.addEventListener("click", () => {

    imagem.src = "...static/img/nuvem.jpg";
    imagem.alt = "Nova imagem";

});

document
.querySelector("#btnLink")
.addEventListener("click", () => {

    const link = document.querySelector("#link");

    link.href = "https://youtube.com";

    link.textContent = "YouTube";

});