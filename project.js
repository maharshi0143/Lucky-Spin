// Slot Machine

// 1. Deposit the money.
// 2. Determine number of lines.
// 3. Place your bet.
// 4. Spin the wheel.
// 5. Check the results.
// 6. Win or lose.
// Play again

const prompt = require("prompt-sync")();

const rows = 3;
const cols = 3;

const symbol_count = {
    "A": 2,
    "B": 4,
    "C": 6,
    "D": 8
};

const symbol_values = {
    "A": 5,
    "B": 4,
    "C": 3,
    "D": 2
};

// 1. Deposit the money.
const deposit = () => {
    while (true) {
        const depositAmount = prompt("Enter your deposit amount: ");
        const numberDepositAmount = parseFloat(depositAmount);

        if (isNaN(numberDepositAmount) || numberDepositAmount <= 0) {
            console.log("Invalid deposit amount, try again.");
        } else {
            return numberDepositAmount;
        }
    }
};

// 2. Enter the number of lines.
const getNumberOfLines = () => {
    while (true) {
        const lines = prompt("Enter your number of lines (1-3): ");
        const numberOfLines = parseFloat(lines);

        if (isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3) {
            console.log("Invalid number of lines, try again.");
        } else {
            return numberOfLines;
        }
    }
};

// 3. Collect the bet amount.
const getBet = (balance, lines) => {
    while (true) {
        const bet = prompt("Enter the total bet: ");
        const numberBet = parseFloat(bet);

        if (isNaN(numberBet) || numberBet <= 0 || numberBet > balance / lines) {
            console.log("Invalid bet amount, try again.");
        } else {
            return numberBet;
        }
    }
};

// 4. Spin the slot machine
const spin = () => {
    const symbols = [];
    for (const [symbol, count] of Object.entries(symbol_count)) {
        for (let i = 0; i < count; i++) {
            symbols.push(symbol);
        }
    }

    const reels = [[], [], []];
    for (let i = 0; i < cols; i++) {
        const reelSymbols = [...symbols];
        for (let j = 0; j < rows; j++) {
            const randomIndex = Math.floor(Math.random() * reelSymbols.length);
            const selectedSymbol = reelSymbols[randomIndex];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(randomIndex, 1);
        }
    }
    return reels;
};

const transpose = (reels) => {
    const result = [];
    for (let i = 0; i < rows; i++) {
        result.push([]);
        for (let j = 0; j < cols; j++) {
            result[i].push(reels[j][i]);
        }
    }
    return result;
};

const printRows = (rows) => {
    for (const row of rows) {
        let rowString = "";
        for (const [i, symbol] of row.entries()) {
            rowString += symbol;
            if (i !== row.length - 1) {
                rowString += " | ";
            }
        }
        console.log(rowString);
    }
};

// 5. Check for the winner.
const getWinnings = (rows, bet, lines) => {
    let winnings = 0;

    for (let row = 0; row < lines; row++) {
        const symbols = rows[row];
        let allSame = true;

        for (const symbol of symbols) {
            if (symbol !== symbols[0]) {
                allSame = false;
                break;
            }
        }

        if (allSame) {
            winnings += symbol_values[symbols[0]] * bet;
        }
    }
    return winnings;
};

const game = () =>{
    let balance = deposit();

    while(true){
        console.log("Your balance is: $", balance.toString());
        const numberOfLines = getNumberOfLines();
        const bet = getBet(balance, numberOfLines);
        const reels = spin();
        const rowss = transpose(reels);
        printRows(rowss);
        const winnings = getWinnings(rowss, bet, numberOfLines);
        console.log("You won: $", winnings.toString());
        balance += winnings - bet;
        if (balance <= 0) {
            console.log("You ran out of money!");
            break;
        }

        const playAgain = prompt("Do you want to play again? (y/n): ");
        if (playAgain !== "y") {
            break;
        }
    }
};

game();

