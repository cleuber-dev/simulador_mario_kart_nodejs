const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const player_1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
}

const player_2 = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0
}

const player_3 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0
}

const player_4 = {
    nome: "Yoshi",
    velocidade: 3,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
}

const player_5 = {
    nome: "Bowser",
    velocidade: 2,
    manobrabilidade: 3,
    poder: 5,
    pontos: 0
}

const player_6 = {
    nome: "Donkey kong",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0
}

const players = [player_1, player_2, player_3, player_4, player_5, player_6]

async function rollDice(){
    return Math.floor(Math.random() * 6) + 1
}

async function getBlock(){
    let random = Math.random() * 100
    let result

    switch(true){
        case random < 33:
           result = "RETA"
           break
        case random < 66:
            result = "CURVA"
            break
        default:
            result = "BATALHA"
    }

    return result
}

async function resultRoll(character_name, block, dice_result, attribute){
    console.log(`${character_name} 🎲 rolou um dado para ${block} e o resultado foi: ${dice_result} + ${attribute} = ${dice_result + attribute}`)
}

function selectPlayer(){
    return new Promise((resolve) => {

        console.log("Escolha dois corredores:\n")

        players.forEach((p, index) => {
            console.log(`${index + 1} - ${p.nome}`)
        })
        rl.question("\nDigite o número do Player 1: ", (p1) => {
            rl.question("Digite o número do Player 2: ", (p2) => {

                const player1 = players[p1 - 1]
                const player2 = players[p2 - 1]

                if(!player1 || !player2 || p1 === p2){
                    console.log("\n❌ Escolha inválida! Tente novamente.\n")
                    resolve(escolherJogadores())
                } else {
                    resolve([player1, player2])
                }
            })
        })
    })
}

async function playRace(character_1, character_2){
    for(let round = 1; round <= 5; round++){
        console.log(`🏁 Rodada ${round}`)

        let block = await getBlock()
        console.log(`Rodada de ${block}`)

        let dice_result_1 = await rollDice()
        let dice_result_2 = await rollDice()

        let test_skill_1 = 0
        let test_skill_2 = 0

        if(block == "RETA"){
            test_skill_1 = dice_result_1 + character_1.velocidade
            test_skill_2 = dice_result_2 + character_2.velocidade

            await resultRoll(character_1.nome, "velocidade", dice_result_1, character_1.velocidade)
            await resultRoll(character_2.nome, "velocidade", dice_result_2, character_2.velocidade)

            if(test_skill_1 == test_skill_2){
                console.log(`${character_1.nome} e ${character_2.nome} ficaram no empate!`)
            }
        }
        if(block == "CURVA"){
            test_skill_1 = dice_result_1 + character_1.manobrabilidade
            test_skill_2 = dice_result_2 + character_2.manobrabilidade

            await resultRoll(character_1.nome, "manobrabilidade", dice_result_1, character_1.manobrabilidade)
            await resultRoll(character_2.nome, "manobrabilidade", dice_result_2, character_2.manobrabilidade)

            if(test_skill_1 == test_skill_2){
                console.log(`${character_1.nome} e ${character_2.nome} ficaram no empate!`)
            }
        }
        if(block == "BATALHA"){
            let power_result_1 = dice_result_1 + character_1.poder
            let power_result_2 = dice_result_2 + character_2.poder

            console.log(`${character_1.nome} confrontou ${character_2.nome} 🥊` )

            await resultRoll(character_1.nome, "poder", dice_result_1, character_1.poder)
            await resultRoll(character_2.nome, "poder", dice_result_2, character_2.poder)

            if(power_result_1 > power_result_2){
                console.log(`${character_1.nome} venceu a batalha e o ${character_2.nome} perdeu um ponto! 🐢`)
                if(character_2.pontos > 0){
                    character_2.pontos--                 
                }
            }
            if(power_result_2 > power_result_1){
                console.log(`${character_2.nome} venceu a batalha e o ${character_1.nome} perdeu um ponto! 🐢`)
                if(character_1.pontos > 0){
                    character_1.pontos--               
                }
            }
            if(power_result_1 === power_result_2){
                console.log("Batalha empatada!")
            }
        }

        if(test_skill_1 > test_skill_2){
            console.log(`${character_1.nome} venceu essa rodada e ganhou um ponto!`)
            character_1.pontos++
        }
        else if(test_skill_2 > test_skill_1){
            console.log(`${character_2.nome} venceu essa rodada e ganhou um ponto!`)
            character_2.pontos++
        }
        
        console.log("-------------------------------------")
    } 
}

async function declareWinner(character_1, character_2){
    console.log("----- RESULTADO FINAL -----\n")
    console.log(`${character_1.nome}: ${character_1.pontos} ponto(s)`)
    console.log(`${character_2.nome}: ${character_2.pontos} ponto(s)`)

    if(character_1.pontos > character_2.pontos){
        console.log(`\n${character_1.nome} venceu a corrida!!!!! 🏆\n`)
    }
    else if(character_2.pontos > character_1.pontos){
        console.log(`\n${character_2.nome} venceu a corrida!!!!! 🏆\n`)
    }
    else{
        console.log("A corrida terminou em empate!")
    }
}

async function mainFunction(){
    const [player_1, player_2] = await selectPlayer()
    console.log(
        `\n🚨 Corrida entre ${player_1.nome} e ${player_2.nome} começa... \n` 
    )

    await playRace(player_1,player_2)
    await declareWinner(player_1, player_2)

    rl.close()
}

mainFunction()
