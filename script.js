/* ======================================================
   SCHOOL GAME APP
   SCRIPT PRINCIPAL
====================================================== */

"use strict";


/* ======================================================
   ELEMENTOS
====================================================== */

const btnEntrar = document.getElementById("btnEntrar");
const inicio = document.getElementById("inicio");
const principal = document.getElementById("principal");


/* ======================================================
   DADOS DO ALUNO
====================================================== */

let xp = Number(localStorage.getItem("xp")) || 0;

let perguntas =
    Number(localStorage.getItem("perguntas")) || 0;

let acertos =
    Number(localStorage.getItem("acertos")) || 0;

let erros =
    Number(localStorage.getItem("erros")) || 0;

let nome =
    localStorage.getItem("nome") || "Jogador";

let serie =
    localStorage.getItem("serie") || "";

let nivel =
    calcularNivel(xp);

let conquistasDesbloqueadas = [];


try {

    conquistasDesbloqueadas =
        JSON.parse(
            localStorage.getItem("conquistas")
        ) || [];

} catch {

    conquistasDesbloqueadas = [];

}


/* ======================================================
   NÍVEL
====================================================== */

function calcularNivel(valorXP) {

    return Math.floor(valorXP / 100) + 1;

}


function atualizarNivel() {

    const novoNivel =
        calcularNivel(xp);

    const xpAtual =
        xp % 100;

    const progresso =
        document.getElementById("progresso");

    const elementoNivel =
        document.getElementById("nivel");

    const nivelAnterior =
        nivel;

    nivel = novoNivel;


    if (progresso) {

        progresso.style.width =
            `${xpAtual}%`;

    }


    if (elementoNivel) {

        elementoNivel.textContent =
            nivel;

    }


    if (
        novoNivel > nivelAnterior &&
        nivelAnterior > 0
    ) {

        alert(
            `🎉 PARABÉNS!\n\nVocê alcançou o nível ${novoNivel}!`
        );

    }


    localStorage.setItem(
        "nivel",
        nivel
    );

}


/* ======================================================
   INTERFACE
====================================================== */

function atualizarInterface() {

    const usuario =
        document.getElementById("usuario");

    const elementoXP =
        document.getElementById("xp");

    const contador =
        document.getElementById("contador");

    const elementoNivel =
        document.getElementById("nivel");


    if (usuario) {

        usuario.textContent =
            nome;

    }


    if (elementoXP) {

        elementoXP.textContent =
            `⭐ XP: ${xp}`;

    }


    if (contador) {

        contador.textContent =
            `❓ Perguntas: ${perguntas}`;

    }


    if (elementoNivel) {

        elementoNivel.textContent =
            nivel;

    }


    atualizarNivel();

    atualizarPerfil();

    mostrarConquistas();

    atualizarGameStatus();

}


/* ======================================================
   ENTRAR
====================================================== */

if (btnEntrar) {

    btnEntrar.addEventListener(
        "click",
        function () {

            if (!nome || nome === "Jogador") {

                abrirCadastroInicial();

            }


            if (inicio) {

                inicio.style.display =
                    "none";

            }


            if (principal) {

                principal.style.display =
                    "block";

            }


            mostrarArea("materias");

            atualizarInterface();

        }
    );

}


/* ======================================================
   CADASTRO INICIAL
====================================================== */

function abrirCadastroInicial() {

    const nomeDigitado =
        prompt(
            "👋 Bem-vindo ao School Game App!\n\nDigite seu nome:"
        );


    if (
        nomeDigitado &&
        nomeDigitado.trim()
    ) {

        nome =
            nomeDigitado.trim();

    } else {

        nome =
            "Jogador";

    }


    localStorage.setItem(
        "nome",
        nome
    );


    if (!serie) {

        const serieDigitada =
            prompt(
                "🎓 Informe sua série:\n\n" +
                "1 - 1º Ano do Ensino Médio\n" +
                "2 - 2º Ano do Ensino Médio\n" +
                "3 - 3º Ano do Ensino Médio"
            );


        if (
            ["1", "2", "3"]
                .includes(serieDigitada)
        ) {

            serie =
                serieDigitada;

        } else {

            serie =
                "1";

        }


        localStorage.setItem(
            "serie",
            serie
        );

    }

}


/* ======================================================
   ÁREAS
====================================================== */

function mostrarArea(id) {

    const areas =
        document.querySelectorAll(".area");


    areas.forEach(
        area => {

            area.style.display =
                "none";

        }
    );


    const areaSelecionada =
        document.getElementById(id);


    if (areaSelecionada) {

        areaSelecionada.style.display =
            "block";

    }

}


/* ======================================================
   XP
====================================================== */

function atualizarXP(valor) {

    valor =
        Number(valor) || 0;

    xp += valor;


    if (xp < 0) {

        xp = 0;

    }


    localStorage.setItem(
        "xp",
        xp
    );


    atualizarNivel();

    verificarConquistas();

    atualizarPerfil();

    atualizarGameStatus();


    const elementoXP =
        document.getElementById("xp");


    if (elementoXP) {

        elementoXP.textContent =
            `⭐ XP: ${xp}`;

    }

}


/* ======================================================
   IA ESCOLAR
====================================================== */

/*
    IMPORTANTE:

    Não coloque uma chave secreta de API aqui.

    Este tutor funciona localmente como demonstração.
    Para usar uma IA real, faça a chamada através
    de um backend/servidor.
*/


const respostasIA = [

    {
        palavras: [
            "fotossintese",
            "fotossíntese"
        ],

        resposta:
            "🌱 A fotossíntese é o processo pelo qual as plantas produzem seu próprio alimento usando luz solar, água e gás carbônico. Como resultado, elas produzem glicose e liberam oxigênio."
    },


    {
        palavras: [
            "maior planeta",
            "maior planeta do sistema solar"
        ],

        resposta:
            "🪐 O maior planeta do Sistema Solar é Júpiter."
    },


    {
        palavras: [
            "maior oceano"
        ],

        resposta:
            "🌊 O maior oceano do planeta é o Oceano Pacífico."
    },


    {
        palavras: [
            "formula da agua",
            "fórmula da água",
            "formula agua"
        ],

        resposta:
            "💧 A fórmula química da água é H₂O."
    },


    {
        palavras: [
            "independencia do brasil",
            "independência do brasil"
        ],

        resposta:
            "🇧🇷 A Independência do Brasil foi proclamada em 7 de setembro de 1822."
    },


    {
        palavras: [
            "capital do brasil"
        ],

        resposta:
            "🏛️ A capital do Brasil é Brasília."
    },


    {
        palavras: [
            "7x8",
            "8x7",
            "7 vezes 8",
            "8 vezes 7"
        ],

        resposta:
            "🧮 7 × 8 = 56."
    },


    {
        palavras: [
            "coracao",
            "coração"
        ],

        resposta:
            "❤️ O coração é um órgão muscular responsável por bombear o sangue pelo corpo."
    }

];


function normalizarTexto(texto) {

    return String(texto)
        .toLowerCase()
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .trim();

}


function obterRespostaIA(texto) {

    const pergunta =
        normalizarTexto(texto);


    const resultado =
        respostasIA.find(
            item =>
                item.palavras.some(
                    palavra =>
                        pergunta.includes(
                            normalizarTexto(palavra)
                        )
                )
        );


    if (resultado) {

        return resultado.resposta;

    }


    return (
        "🤖 Ainda não tenho uma resposta cadastrada para essa pergunta.\n\n" +
        "Experimente perguntar sobre Matemática, História, Geografia, Biologia ou Ciências."
    );

}


function exibirMensagem(texto, tipo) {

    const box =
        document.getElementById(
            "chatMessages"
        );


    if (!box) {

        return;

    }


    const mensagem =
        document.createElement("div");


    mensagem.className =
        `msg ${tipo}`;


    mensagem.textContent =
        texto;


    box.appendChild(
        mensagem
    );


    box.scrollTop =
        box.scrollHeight;

}


function enviarMensagemIA() {

    const input =
        document.getElementById(
            "iaInput"
        );


    if (!input) {

        return;

    }


    const texto =
        input.value.trim();


    if (!texto) {

        return;

    }


    exibirMensagem(
        texto,
        "user"
    );


    input.value = "";


    const idTemp =
        `temp-${Date.now()}`;


    const box =
        document.getElementById(
            "chatMessages"
        );


    const temp =
        document.createElement("div");


    temp.className =
        "msg bot-temp";


    temp.id =
        idTemp;


    temp.textContent =
        "🧠 Pensando...";


    box.appendChild(
        temp
    );


    box.scrollTop =
        box.scrollHeight;


    setTimeout(
        function () {

            const mensagemTemp =
                document.getElementById(
                    idTemp
                );


            if (mensagemTemp) {

                mensagemTemp.remove();

            }


            const resposta =
                obterRespostaIA(texto);


            exibirMensagem(
                resposta,
                "bot"
            );

        },
        600
    );

}


const btnEnviarIA =
    document.getElementById(
        "btnEnviarIA"
    );


if (btnEnviarIA) {

    btnEnviarIA.addEventListener(
        "click",
        enviarMensagemIA
    );

}


const iaInput =
    document.getElementById(
        "iaInput"
    );


if (iaInput) {

    iaInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                enviarMensagemIA();

            }

        }
    );

}


/* ======================================================
   BANCO DE PERGUNTAS
====================================================== */

const bancoPerguntas = {

    "1": {

        matematica: [

            {
                pergunta: "Quanto é 8 × 7?",
                alternativas: [
                    "48",
                    "56",
                    "64",
                    "72"
                ],
                correta: 1
            },

            {
                pergunta: "Qual é o resultado de 15 + 27?",
                alternativas: [
                    "32",
                    "40",
                    "42",
                    "45"
                ],
                correta: 2
            },

            {
                pergunta: "Quanto é 9 × 6?",
                alternativas: [
                    "45",
                    "54",
                    "63",
                    "72"
                ],
                correta: 1
            }

        ],


        portugues: [

            {
                pergunta: "Qual palavra é um substantivo?",
                alternativas: [
                    "Correr",
                    "Bonito",
                    "Escola",
                    "Rapidamente"
                ],
                correta: 2
            },

            {
                pergunta: "Qual é o plural de 'animal'?",
                alternativas: [
                    "Animals",
                    "Animais",
                    "Animalis",
                    "Animãos"
                ],
                correta: 1
            }

        ],


        historia: [

            {
                pergunta: "Em que ano ocorreu a Independência do Brasil?",
                alternativas: [
                    "1500",
                    "1750",
                    "1822",
                    "1889"
                ],
                correta: 2
            },

            {
                pergunta: "Quem proclamou a Independência do Brasil?",
                alternativas: [
                    "Tiradentes",
                    "Dom Pedro I",
                    "Getúlio Vargas",
                    "Marechal Deodoro"
                ],
                correta: 1
            }

        ],


        geografia: [

            {
                pergunta: "Qual é a capital do Brasil?",
                alternativas: [
                    "São Paulo",
                    "Rio de Janeiro",
                    "Brasília",
                    "Salvador"
                ],
                correta: 2
            }

        ],


        biologia: [

            {
                pergunta: "Qual órgão bombeia o sangue?",
                alternativas: [
                    "Pulmão",
                    "Fígado",
                    "Coração",
                    "Rim"
                ],
                correta: 2
            }

        ],


        quimica: [

            {
                pergunta: "Qual é a fórmula da água?",
                alternativas: [
                    "CO₂",
                    "H₂O",
                    "O₂",
                    "NaCl"
                ],
                correta: 1
            }

        ],


        fisica: [

            {
                pergunta: "Qual unidade mede a força no Sistema Internacional?",
                alternativas: [
                    "Joule",
                    "Watt",
                    "Newton",
                    "Volt"
                ],
                correta: 2
            }

        ],


        ingles: [

            {
                pergunta: "Qual é a tradução de 'book'?",
                alternativas: [
                    "Caneta",
                    "Livro",
                    "Caderno",
                    "Mesa"
                ],
                correta: 1
            }

        ]

    },


    "2": {

        matematica: [

            {
                pergunta: "Qual é o resultado de 5²?",
                alternativas: [
                    "10",
                    "15",
                    "20",
                    "25"
                ],
                correta: 3
            },

            {
                pergunta: "Qual é o valor de x em 2x + 6 = 16?",
                alternativas: [
                    "3",
                    "5",
                    "8",
                    "10"
                ],
                correta: 1
            }

        ],


        portugues: [

            {
                pergunta: "Qual figura de linguagem compara duas ideias usando 'como'?",
                alternativas: [
                    "Metáfora",
                    "Comparação",
                    "Ironia",
                    "Hipérbole"
                ],
                correta: 1
            }

        ],


        historia: [

            {
                pergunta: "Qual evento marcou o início da Revolução Francesa?",
                alternativas: [
                    "Queda da Bastilha",
                    "Independência dos EUA",
                    "Revolução Industrial",
                    "Tratado de Versalhes"
                ],
                correta: 0
            }

        ],


        geografia: [

            {
                pergunta: "Qual é o maior país da América do Sul em território?",
                alternativas: [
                    "Argentina",
                    "Brasil",
                    "Chile",
                    "Peru"
                ],
                correta: 1
            }

        ],


        biologia: [

            {
                pergunta: "Qual organela produz grande parte da energia celular?",
                alternativas: [
                    "Ribossomo",
                    "Mitocôndria",
                    "Núcleo",
                    "Lisossomo"
                ],
                correta: 1
            }

        ],


        quimica: [

            {
                pergunta: "Qual é o símbolo químico do oxigênio?",
                alternativas: [
                    "Ox",
                    "O",
                    "Og",
                    "X"
                ],
                correta: 1
            }

        ],


        fisica: [

            {
                pergunta: "Qual é a unidade de energia no SI?",
                alternativas: [
                    "Newton",
                    "Joule",
                    "Pascal",
                    "Ampere"
                ],
                correta: 1
            }

        ],


        ingles: [

            {
                pergunta: "Qual é a tradução de 'school'?",
                alternativas: [
                    "Casa",
                    "Escola",
                    "Livro",
                    "Professor"
                ],
                correta: 1
            }

        ]

    },


    "3": {

        matematica: [

            {
                pergunta: "Qual é a solução de x² - 9 = 0?",
                alternativas: [
                    "x = 3",
                    "x = -3",
                    "x = ±3",
                    "x = 9"
                ],
                correta: 2
            }

        ],


        portugues: [

            {
                pergunta: "Qual é a principal função de um texto dissertativo-argumentativo?",
                alternativas: [
                    "Contar uma história",
                    "Defender uma ideia com argumentos",
                    "Descrever uma paisagem",
                    "Criar personagens"
                ],
                correta: 1
            }

        ],


        historia: [

            {
                pergunta: "Em que ano foi proclamada a República no Brasil?",
                alternativas: [
                    "1822",
                    "1850",
                    "1889",
                    "1930"
                ],
                correta: 2
            }

        ],


        geografia: [

            {
                pergunta: "Qual é o bioma predominante na região amazônica?",
                alternativas: [
                    "Caatinga",
                    "Cerrado",
                    "Amazônia",
                    "Pampa"
                ],
                correta: 2
            }

        ],


        biologia: [

            {
                pergunta: "Qual molécula armazena a informação genética?",
                alternativas: [
                    "ATP",
                    "DNA",
                    "Glicose",
                    "Água"
                ],
                correta: 1
            }

        ],


        quimica: [

            {
                pergunta: "Qual é o pH de uma solução neutra a 25 °C?",
                alternativas: [
                    "0",
                    "5",
                    "7",
                    "14"
                ],
                correta: 2
            }

        ],


        fisica: [

            {
                pergunta: "Qual é a velocidade aproximada da luz no vácuo?",
                alternativas: [
                    "300 km/s",
                    "3.000 km/s",
                    "300.000 km/s",
                    "3.000.000 km/s"
                ],
                correta: 2
            }

        ],


        ingles: [

            {
                pergunta: "Qual é o passado de 'go'?",
                alternativas: [
                    "Goed",
                    "Went",
                    "Gone",
                    "Going"
                ],
                correta: 1
            }

        ]

    }

};


/* ======================================================
   ESTADO DO JOGO
====================================================== */

let jogoAtual = {

    serie: "",

    materia: "",

    perguntas: [],

    indice: 0,

    acertos: 0,

    erros: 0,

    vidas: 3,

    respondeu: false

};


/* ======================================================
   INICIAR JOGO
====================================================== */

function iniciarJogo(materia) {

    if (
        !["1", "2", "3"]
            .includes(serie)
    ) {

        alert(
            "⚠️ Informe sua série no Perfil antes de jogar."
        );

        mostrarArea("perfil");

        return;

    }


    const perguntasDisponiveis =
        bancoPerguntas[serie]?.[materia];


    if (
        !perguntasDisponiveis ||
        perguntasDisponiveis.length === 0
    ) {

        alert(
            "📚 Ainda não existem perguntas para essa matéria."
        );

        return;

    }


    jogoAtual = {

        serie,

        materia,

        perguntas:
            [...perguntasDisponiveis]
                .sort(
                    () => Math.random() - .5
                ),

        indice: 0,

        acertos: 0,

        erros: 0,

        vidas: 3,

        respondeu: false

    };


    document.getElementById(
        "selecaoMateria"
    ).style.display =
        "none";


    document.getElementById(
        "areaPergunta"
    ).style.display =
        "block";


    document.getElementById(
        "resultadoJogo"
    ).style.display =
        "none";


    atualizarGameStatus();

    mostrarQuestao();

}


/* ======================================================
   MOSTRAR QUESTÃO
====================================================== */

function mostrarQuestao() {

    const questao =
        jogoAtual.perguntas[
            jogoAtual.indice
        ];


    if (!questao) {

        finalizarJogo();

        return;

    }


    jogoAtual.respondeu =
        false;


    const numeroQuestao =
        document.getElementById(
            "numeroQuestao"
        );

    const vidas =
        document.getElementById(
            "vidas"
        );

    const categoria =
        document.getElementById(
            "categoriaPergunta"
        );

    const texto =
        document.getElementById(
            "textoPergunta"
        );

    const alternativas =
        document.getElementById(
            "alternativas"
        );

    const feedback =
        document.getElementById(
            "feedback"
        );

    const btnProxima =
        document.getElementById(
            "btnProxima"
        );


    numeroQuestao.textContent =
        `Questão ${jogoAtual.indice + 1}/${jogoAtual.perguntas.length}`;


    vidas.textContent =
        "❤️ ".repeat(
            jogoAtual.vidas
        );


    categoria.textContent =
        formatarMateria(
            jogoAtual.materia
        );


    texto.textContent =
        questao.pergunta;


    alternativas.innerHTML =
        "";


    questao.alternativas.forEach(
        function (alternativa, indice) {

            const botao =
                document.createElement(
                    "button"
                );


            botao.type =
                "button";


            botao.textContent =
                alternativa;


            botao.addEventListener(
                "click",
                () =>
                    responderQuestao(
                        indice
                    )
            );


            alternativas.appendChild(
                botao
            );

        }
    );


    feedback.style.display =
        "none";

    feedback.textContent =
        "";


    btnProxima.style.display =
        "none";

}


/* ======================================================
   RESPONDER
====================================================== */

function responderQuestao(indice) {

    if (jogoAtual.respondeu) {

        return;

    }


    const questao =
        jogoAtual.perguntas[
            jogoAtual.indice
        ];


    if (!questao) {

        return;

    }


    jogoAtual.respondeu =
        true;


    const botoes =
        document.querySelectorAll(
            "#alternativas button"
        );


    const feedback =
        document.getElementById(
            "feedback"
        );


    botoes.forEach(
        function (botao, i) {

            botao.disabled =
                true;


            if (
                i === questao.correta
            ) {

                botao.classList.add(
                    "resposta-correta"
                );

            }

        }
    );


    perguntas++;


    localStorage.setItem(
        "perguntas",
        perguntas
    );


    if (
        indice === questao.correta
    ) {

        jogoAtual.acertos++;

        acertos++;


        localStorage.setItem(
            "acertos",
            acertos
        );


        atualizarXP(20);


        feedback.style.display =
            "block";

        feedback.textContent =
            "✅ Resposta correta! +20 XP";

    } else {

        jogoAtual.erros++;

        erros++;


        localStorage.setItem(
            "erros",
            erros
        );


        jogoAtual.vidas--;


        if (botoes[indice]) {

            botoes[indice]
                .classList.add(
                    "resposta-errada"
                );

        }


        feedback.style.display =
            "block";

        feedback.textContent =
            "❌ Resposta incorreta!";


        const vidas =
            document.getElementById(
                "vidas"
            );


        vidas.textContent =
            "❤️ ".repeat(
                jogoAtual.vidas
            );

    }


    atualizarInterface();


    const btnProxima =
        document.getElementById(
            "btnProxima"
        );


    btnProxima.style.display =
        "block";

}


/* ======================================================
   PRÓXIMA
====================================================== */

function proximaQuestao() {

    if (
        jogoAtual.vidas <= 0
    ) {

        finalizarJogo();

        return;

    }


    jogoAtual.indice++;


    if (
        jogoAtual.indice >=
        jogoAtual.perguntas.length
    ) {

        finalizarJogo();

        return;

    }


    mostrarQuestao();

}


/* ======================================================
   FINALIZAR
====================================================== */

function finalizarJogo() {

    document.getElementById(
        "areaPergunta"
    ).style.display =
        "none";


    document.getElementById(
        "resultadoJogo"
    ).style.display =
        "block";


    const total =
        jogoAtual.acertos +
        jogoAtual.erros;


    const percentual =
        total > 0
            ? Math.round(
                (
                    jogoAtual.acertos /
                    total
                ) * 100
            )
            : 0;


    document.getElementById(
        "resultadoFinal"
    ).innerHTML = `

        <div class="resultado-estatistica">

            <div>
                <strong>${total}</strong>
                <span>Questões</span>
            </div>

            <div>
                <strong>${jogoAtual.acertos}</strong>
                <span>Acertos</span>
            </div>

            <div>
                <strong>${percentual}%</strong>
                <span>Aproveitamento</span>
            </div>

        </div>

        <p>
            ⭐ Você ganhou XP pelas respostas corretas.
        </p>
    `;


    verificarConquistas();

    atualizarPerfil();

}


/* ======================================================
   VOLTAR
====================================================== */

function voltarMiniGames() {

    document.getElementById(
        "resultadoJogo"
    ).style.display =
        "none";


    document.getElementById(
        "areaPergunta"
    ).style.display =
        "none";


    document.getElementById(
        "selecaoMateria"
    ).style.display =
        "block";


    jogoAtual = {

        serie,

        materia: "",

        perguntas: [],

        indice: 0,

        acertos: 0,

        erros: 0,

        vidas: 3,

        respondeu: false

    };


    atualizarGameStatus();

}


/* ======================================================
   MATÉRIA
====================================================== */

function formatarMateria(materia) {

    const nomes = {

        matematica: "Matemática",
        portugues: "Português",
        historia: "História",
        geografia: "Geografia",
        fisica: "Física",
        quimica: "Química",
        biologia: "Biologia",
        ingles: "Inglês"

    };


    return nomes[materia] ||
        materia;

}


/* ======================================================
   STATUS DO JOGO
====================================================== */

function atualizarGameStatus() {

    const gameSerie =
        document.getElementById(
            "gameSerie"
        );

    const gameMateria =
        document.getElementById(
            "gameMateria"
        );

    const gameXP =
        document.getElementById(
            "gameXP"
        );


    if (gameSerie) {

        gameSerie.textContent =
            serie
                ? `${serie}º Ano`
                : "Série não definida";

    }


    if (gameMateria) {

        gameMateria.textContent =
            jogoAtual.materia
                ? formatarMateria(
                    jogoAtual.materia
                )
                : "Escolha uma matéria";

    }


    if (gameXP) {

        gameXP.textContent =
            `${xp} XP`;

    }

}


/* ======================================================
   CONQUISTAS
====================================================== */

const conquistas = [

    {
        id: "cem_xp",

        nome: "Primeiro Passo",

        descricao:
            "Alcance 100 XP.",

        icone: "⭐",

        verificar:
            () => xp >= 100
    },


    {
        id: "quinhentos_xp",

        nome: "Estudante Dedicado",

        descricao:
            "Alcance 500 XP.",

        icone: "🔥",

        verificar:
            () => xp >= 500
    },


    {
        id: "mil_xp",

        nome: "Mestre do Conhecimento",

        descricao:
            "Alcance 1000 XP.",

        icone: "🏆",

        verificar:
            () => xp >= 1000
    },


    {
        id: "dez_acertos",

        nome: "Boa Pontaria",

        descricao:
            "Acerte 10 questões.",

        icone: "🎯",

        verificar:
            () => acertos >= 10
    },


    {
        id: "cinquenta_perguntas",

        nome: "Estudioso",

        descricao:
            "Responda 50 perguntas.",

        icone: "📚",

        verificar:
            () => perguntas >= 50
    }

];


function verificarConquistas() {

    let mudou =
        false;


    conquistas.forEach(
        function (conquista) {

            const podeDesbloquear =
                conquista.verificar();


            const jaDesbloqueada =
                conquistasDesbloqueadas
                    .includes(
                        conquista.id
                    );


            if (
                podeDesbloquear &&
                !jaDesbloqueada
            ) {

                conquistasDesbloqueadas.push(
                    conquista.id
                );


                mudou =
                    true;


                alert(
                    `🏆 CONQUISTA DESBLOQUEADA!\n\n` +
                    `${conquista.icone} ${conquista.nome}\n\n` +
                    `${conquista.descricao}`
                );

            }

        }
    );


    if (mudou) {

        localStorage.setItem(
            "conquistas",
            JSON.stringify(
                conquistasDesbloqueadas
            )
        );

    }


    mostrarConquistas();

    atualizarPerfil();

}


function mostrarConquistas() {

    const container =
        document.getElementById(
            "listaConquistas"
        );


    if (!container) {

        return;

    }


    container.innerHTML =
        "";


    conquistas.forEach(
        function (conquista) {

            const desbloqueada =
                conquistasDesbloqueadas
                    .includes(
                        conquista.id
                    );


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                `conquista-card ${
                    desbloqueada
                        ? "conquista-desbloqueada"
                        : "conquista-bloqueada"
                }`;


            card.innerHTML = `

                <div class="conquista-icone">
                    ${
                        desbloqueada
                            ? conquista.icone
                            : "🔒"
                    }
                </div>

                <h3>
                    ${conquista.nome}
                </h3>

                <p>
                    ${conquista.descricao}
                </p>

                <strong>
                    ${
                        desbloqueada
                            ? "✅ Desbloqueada"
                            : "🔒 Bloqueada"
                    }
                </strong>
            `;


            container.appendChild(
                card
            );

        }
    );

}


/* ======================================================
   PERFIL
====================================================== */

function atualizarPerfil() {

    const elementos = {

        nome:
            document.getElementById(
                "perfilNome"
            ),

        serie:
            document.getElementById(
                "perfilSerie"
            ),

        nivel:
            document.getElementById(
                "perfilNivel"
            ),

        xp:
            document.getElementById(
                "perfilXP"
            ),

        xpAtual:
            document.getElementById(
                "xpAtual"
            ),

        perguntas:
            document.getElementById(
                "estatPerguntas"
            ),

        acertos:
            document.getElementById(
                "estatAcertos"
            ),

        erros:
            document.getElementById(
                "estatErros"
            ),

        conquistas:
            document.getElementById(
                "estatConquistas"
            )

    };


    if (elementos.nome) {

        elementos.nome.textContent =
            nome;

    }


    if (elementos.serie) {

        elementos.serie.textContent =
            obterNomeSerie(serie);

    }


    if (elementos.nivel) {

        elementos.nivel.textContent =
            nivel;

    }


    if (elementos.xp) {

        elementos.xp.textContent =
            xp;

    }


    if (elementos.xpAtual) {

        elementos.xpAtual.textContent =
            xp % 100;

    }


    if (elementos.perguntas) {

        elementos.perguntas.textContent =
            perguntas;

    }


    if (elementos.acertos) {

        elementos.acertos.textContent =
            acertos;

    }


    if (elementos.erros) {

        elementos.erros.textContent =
            erros;

    }


    if (elementos.conquistas) {

        elementos.conquistas.textContent =
            conquistasDesbloqueadas.length;

    }

}


/* ======================================================
   EDITAR PERFIL
====================================================== */

function editarPerfil() {

    const formulario =
        document.getElementById(
            "formPerfil"
        );

    const campoNome =
        document.getElementById(
            "nomePerfilInput"
        );

    const campoSerie =
        document.getElementById(
            "seriePerfilInput"
        );


    if (!formulario) {

        return;

    }


    campoNome.value =
        nome;

    campoSerie.value =
        serie;


    formulario.style.display =
        "block";

}


/* ======================================================
   SALVAR PERFIL
====================================================== */

function salvarPerfil() {

    const campoNome =
        document.getElementById(
            "nomePerfilInput"
        );

    const campoSerie =
        document.getElementById(
            "seriePerfilInput"
        );


    const novoNome =
        campoNome.value.trim();


    const novaSerie =
        campoSerie.value;


    if (!novoNome) {

        alert(
            "⚠️ Digite seu nome."
        );

        return;

    }


    if (
        !["1", "2", "3"]
            .includes(novaSerie)
    ) {

        alert(
            "🎓 Selecione sua série."
        );

        return;

    }


    nome =
        novoNome;

    serie =
        novaSerie;


    localStorage.setItem(
        "nome",
        nome
    );

    localStorage.setItem(
        "serie",
        serie
    );


    atualizarInterface();


    document.getElementById(
        "formPerfil"
    ).style.display =
        "none";


    alert(
        "✅ Perfil salvo com sucesso!"
    );

}


/* ======================================================
   NOME DA SÉRIE
====================================================== */

function obterNomeSerie(valor) {

    const nomes = {

        "1":
            "1º Ano do Ensino Médio",

        "2":
            "2º Ano do Ensino Médio",

        "3":
            "3º Ano do Ensino Médio"

    };


    return nomes[valor] ||
        "Não definida";

}


/* ======================================================
   RELÓGIO
====================================================== */

function atualizarRelogio() {

    const relogio =
        document.getElementById(
            "relogio"
        );


    if (!relogio) {

        return;

    }


    const agora =
        new Date();


    relogio.textContent =
        `🕒 ${agora.toLocaleTimeString("pt-BR")}`;

}


setInterval(
    atualizarRelogio,
    1000
);


/* ======================================================
   INICIALIZAÇÃO
====================================================== */

atualizarInterface();

atualizarRelogio();

mostrarConquistas();

atualizarPerfil();

atualizarGameStatus();