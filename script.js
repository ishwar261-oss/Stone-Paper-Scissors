
let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');

const userScorePara = document.querySelector('#user-score');
const computerScorePara = document.querySelector('#computer-score');

const computerPick = document.querySelector('#computer-pick');
const resetBtn = document.querySelector('#reset-btn');


const showWinner = (userWin, userChoice, computerChoice) => {

    if (userWin) {

        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText =
            `You Win! Your ${userChoice} beats ${computerChoice}`;

        msg.style.color = '#5be3a1';

    } else {

        computerScore++;
        computerScorePara.innerText = computerScore;

        msg.innerText =
            `You Lose! ${computerChoice} beats your ${userChoice}`;

        msg.style.color = '#ff7777';
    }
};

const drawGame = () => {

    msg.innerText = 'Game was Draw! Play Again.';
    msg.style.color = '#f5c76b';
};

const generateCompChoice = () => {

    let options = ['rock', 'paper', 'scissors'];

    const randomChoice = Math.floor(Math.random() * 3);

    return options[randomChoice];
};

const playGame = (userChoice) => {

    const computerChoice = generateCompChoice();

    computerPick.innerText = computerChoice;

    if (userChoice === computerChoice) {

        drawGame();

    } else {

        let userWin = true;

        if (userChoice === 'rock') {

            userWin = computerChoice === 'paper' ? false : true;

        } else if (userChoice === 'paper') {

            userWin = computerChoice === 'scissors' ? false : true;

        } else {

            userWin = computerChoice === 'rock' ? false : true;
        }

        showWinner(userWin, userChoice, computerChoice);
    }
};

choices.forEach((choice) => {

    choice.addEventListener('click', () => {

        const userChoice = choice.getAttribute('id');

        playGame(userChoice);

    });
});


resetBtn.addEventListener('click', () => {

    userScore = 0;
    computerScore = 0;

    userScorePara.innerText = 0;
    computerScorePara.innerText = 0;

    msg.innerText = 'Choose your move to start playing!';
    msg.style.color = '#c1c9dc';

    computerPick.innerText = '---';
});
