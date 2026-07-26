// =================================
// NAVEGAÇÃO ENTRE MÓDULOS
// =================================


function irModulo2(){

    const modulo = document.getElementById("modulo2");

    if(modulo){

        modulo.scrollIntoView({
            behavior:"smooth"
        });

    }

}




function irModulo3(){

    const modulo = document.getElementById("modulo3");

    if(modulo){

        modulo.scrollIntoView({
            behavior:"smooth"
        });

    }

}





function irModulo4(){

    const modulo = document.getElementById("modulo4");

    if(modulo){

        modulo.scrollIntoView({
            behavior:"smooth"
        });

    }

}





function irModulo5(){

    const modulo = document.getElementById("modulo5");

    if(modulo){

        modulo.scrollIntoView({
            behavior:"smooth"
        });

    }

}





// =================================
// FINALIZAÇÃO DO CURSO
// =================================


function finalizarCurso(){


    localStorage.setItem(
        "cursoConcluido",
        "true"
    );


    alert(
        "Parabéns! Você concluiu o curso IA para Ganhar Dinheiro na Internet."
    );


    window.location.href="index.html";


}







// =================================
// LOGIN
// =================================


function entrar(){


    let email = document.getElementById("email");

    let senha = document.getElementById("senha");



    if(!email || !senha){

        return;

    }



    if(
        email.value === "" ||
        senha.value === ""
    ){

        alert(
            "Preencha todos os campos."
        );

        return;

    }




    localStorage.setItem(
        "usuarioLogado",
        "true"
    );



    window.location.href="pagamento.html";



}







// =================================
// PAGAMENTO
// =================================


function liberarCurso(){



    localStorage.setItem(
        "cursoComprado",
        "true"
    );



    alert(
        "Compra confirmada! Seu acesso ao curso foi liberado."
    );



    window.location.href="aula.html";


}







// =================================
// PROTEÇÃO DA ÁREA DE AULAS
// =================================


function verificarAcesso(){


    let comprado =
    localStorage.getItem("cursoComprado");



    if(comprado !== "true"){


        alert(
            "Você precisa comprar o curso para acessar as aulas."
        );


        window.location.href="curso.html";


    }



}







// =================================
// SALVAR RESPOSTAS
// =================================


function salvarResposta(id, texto){


    localStorage.setItem(
        id,
        texto
    );


    alert(
        "Resposta salva com sucesso!"
    );


}