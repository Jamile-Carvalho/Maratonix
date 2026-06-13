const inputBusca = document.getElementById("buscarserie");
const resultado = document.getElementById("resultado");
const btnBuscar = document.getElementById("btnBuscar");

btnBuscar.addEventListener("click", () =>{
    buscarSerie();
});

async function buscarSerie(serie) {
    
    const nome = inputBusca.value;

    if(nome === ""){
        resultado.innerHTML = `
        <p>Digite o nome de uma série.</p>
        `;
        return;
    }

    resultado.innerHTML = `
        <p>Carregando...</p>
        `;

    try{
        const resposta = await fetch(
             `https://api.tvmaze.com/search/shows?q=${nome}`
        );

        const dados = await resposta.json();
        console.log(dados);
       
        if(dados.length === 0){
            resultado.innerHTML = `
            <p>Série não encontrada.</p>
            `;
            return;
        }

        mostrarResultado(dados[0].show);

    } catch (erro) {
        resultado.innerHTML = "<p> Série não encontrada. </p>";
    }
}

function mostrarResultado(serie){
    
        resultado.innerHTML =  `
         <div class="card-serie">

            ${serie.image ? 
        `
         <img class="imagem-serie" src="${serie.image.medium}">
        `
       :
       `
      <p>Imagem não disponível</p>
      `
      }

            <h2>${serie.name}</h2>

            <p>Nota:
            ${serie.rating.average || "Sem Nota!"}
            </p>

            <p>Gêneros:
            ${traduzirGeneros(serie.genres)}
            </p>

            <p>Estreia:
            ${serie.premiered || "Não Informado!"}
            </p>

            <p>
            ${serie.summary || "Sem Descrição!"}
            </p>

         </div>  
        `;
         
}


function traduzirGeneros(generos){
    if(!generos || generos.length === 0){
        return "Não Informado!";
    }

    const traducao = {
        "Drama" : "Drama",
        "Comedy": "Comédia",
        "Horror": "Horror",
        "Romance": "Romance",
        "Action" : "Ação",
        "Adventure" : "Aventura", 
        "Fantasy" : "Fantasia",
        "Thriller" : "Suspense",
        "Science-Fiction": "Ficção Científica"
    };

    return generos.map(genero => traducao[genero] || genero).join(", ");
}