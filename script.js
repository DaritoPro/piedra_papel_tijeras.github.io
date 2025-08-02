let playerScore =0;
let computerScore = 0;

function play(choice){
    const choices = ['piedra', 'papel', 'tijera']
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    const resultDiv = document.getElementById('result')

    if (choice === computerChoice){
        resultDiv.textContent = 'empate! ambos eligieron ', choice
    } else if (
        (choice === 'piedra' && computerChoice === 'tijera') ||
        (choice ==='tijera' && computerChoice === 'papel') ||
        (choice === 'papel' && computerChoice === 'piedra')
    ){
        playerScore++;
            resultDiv.textContent = 'Ganaste!'
    } else {
        computerScore++;
        resultDiv.textContent = 'Perdiste :('
    }

    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;
}