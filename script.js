const submitBtn = document.getElementById('submit');
const messageDiv = document.querySelector('.message');
const cells = document.querySelectorAll('.cell');
let p1, p2, currentPlayer, currentMarker;
let boardState = Array(9).fill(null);

submitBtn.addEventListener('click', () => {
  p1 = document.getElementById('player-1').value || "Player 1";
  p2 = document.getElementById('player-2').value || "Player 2";
  
  currentPlayer = p1;
  currentMarker = 'x';
  
  document.getElementById('setup').style.display = 'none';
  document.getElementById('game-screen').style.display = 'block';
  updateMessage();
});

function updateMessage() {
  messageDiv.innerText = `${currentPlayer}, you're up`;
}

cells.forEach(cell => {
  cell.addEventListener('click', (e) => {
    const id = e.target.id - 1;
    
    // Prevent clicking occupied cells
    if (boardState[id]) return;

    boardState[id] = currentMarker;
    e.target.innerText = currentMarker;

    if (checkWin()) {
      messageDiv.innerText = `${currentPlayer}, congratulations you won!`;
      // Stop further clicks
      boardState.fill('finished'); 
      return;
    }

    // Switch turns
    currentPlayer = (currentPlayer === p1) ? p2 : p1;
    currentMarker = (currentMarker === 'x') ? 'o' : 'x';
    updateMessage();
  });
});

function checkWin() {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8], // Rows
    [0,3,6], [1,4,7], [2,5,8], // Cols
    [0,4,8], [2,4,6]           // Diagonals
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
      // Highlight winning cells purple as per image_e17966
      [a, b, c].forEach(index => document.getElementById(index + 1).classList.add('winner'));
      return true;
    }
    return false;
  });
}