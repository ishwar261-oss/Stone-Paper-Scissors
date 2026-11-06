let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');

const userScorePara = document.querySelector('#user-score');
const computerScorePara = document.querySelector('#computer-score');

const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScore += 1;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win :) Your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = 'green';
    } else {
        computerScore += 1;
        computerScorePara.innerText = computerScore;
        msg.innerText = `You Lose :( ${computerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = 'red';
    }
}
const drawGame = () => {
    msg.innerText = 'Game was Draw. Play Again :(';
}
const genrateCompChoice = () => {
    let options = ['rock', 'paper', 'scissors'];
    const randomChoice = Math.floor(Math.random() * 3);

    return options[randomChoice];
}
const playGame = (userChoice) => {

    const computerChoice = genrateCompChoice();
    console.log(computerChoice);

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === 'rock') {
            userWin = computerChoice === 'paper' ? false : true;
        } else if (userChoice == 'paper') {
            userWin = computerChoice === 'scissors' ? false : true;
        } else {
            userWin = computerChoice === 'rock' ? false : true;
        }

        showWinner(userWin, userChoice, computerChoice);
    }
}
choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');

        console.log(userChoice);

        playGame(userChoice);
    });
});