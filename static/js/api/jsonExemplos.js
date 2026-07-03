const btnJson = document.getElementById("btnJson");
const jsonExemplo = document.getElementById("jsonExemplo");



if (btnJson && jsonExemplo) {

    btnJson.addEventListener("click", mostrarJson);

}



function mostrarJson() {

    

    const usuário = {

        id: 1,
        nome: "Marli",
        idade: 40,
        curso: "JavaScript",
        cidade: "Porto Alegre"

    };


    

    const textoJson = JSON.stringify(usuário, null, 4);


    
    const objeto = JSON.parse(textoJson);


    console.log("Objeto JavaScript");

    console.log(usuário);

    console.log("--------------------------");

    console.log("Texto JSON");

    console.log(textoJson);

    console.log("--------------------------");

    console.log("Objeto novamente");

    console.log(objeto);


    

    jsonExemplo.textContent = textoJson;

}