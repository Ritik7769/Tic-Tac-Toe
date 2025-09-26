const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const result = document.getElementById('result');
const restart = document.getElementById('restart');

let turn = 'X';
let boardState = Array(9).fill('');

const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkWin() {
    for (let combo of winningCombos) {
        const [a,b,c] = combo;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return boardState[a];
        }
    }
    return boardState.includes('') ? null : 'Draw';
}

function handleClick(e) {
    const idx = e.target.dataset.index;
    if (boardState[idx] !== '') return;

    boardState[idx] = turn;
    e.target.textContent = turn;
    e.target.classList.add(turn);

    const winner = checkWin();
    if (winner) {
        if (winner === 'Draw') {
            result.textContent = "It's a Draw!";
        } else {
            result.textContent = `${winner} Wins!`;
        }
        cells.forEach(cell => cell.removeEventListener('click', handleClick));
    } else {
        turn = turn === 'X' ? 'O' : 'X';
    }
}

cells.forEach(cell => cell.addEventListener('click', handleClick));

restart.addEventListener('click', () => {
    boardState = Array(9).fill('');
    turn = 'X';
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('X','O');
        cell.addEventListener('click', handleClick);
    });
    result.textContent = '';
});
