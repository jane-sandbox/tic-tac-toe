// Import game logic (in a real setup, this would use the package)
// For this demo, we'll include the logic directly
class TicTacToeGame {
  constructor() {
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.gameOver = false;
    this.winner = null;
  }

  makeMove(index) {
    if (this.board[index] || this.gameOver) {
      return false;
    }

    this.board[index] = this.currentPlayer;
    
    if (this.checkWinner()) {
      this.winner = this.currentPlayer;
      this.gameOver = true;
    } else if (this.board.every(cell => cell !== null)) {
      this.gameOver = true;
      this.winner = 'tie';
    } else {
      this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    return true;
  }

  checkWinner() {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6] // Diagonals
    ];

    return winPatterns.some(pattern => {
      const [a, b, c] = pattern;
      return this.board[a] && 
             this.board[a] === this.board[b] && 
             this.board[a] === this.board[c];
    });
  }

  getWinningCells() {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (this.board[a] && 
          this.board[a] === this.board[b] && 
          this.board[a] === this.board[c]) {
        return pattern;
      }
    }
    return [];
  }

  reset() {
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.gameOver = false;
    this.winner = null;
  }

  getGameState() {
    return {
      board: [...this.board],
      currentPlayer: this.currentPlayer,
      gameOver: this.gameOver,
      winner: this.winner
    };
  }
}

// Game UI Controller
class GameUI {
  constructor() {
    this.game = new TicTacToeGame();
    this.boardElement = document.getElementById('game-board');
    this.currentPlayerElement = document.getElementById('current-player');
    this.gameStatusElement = document.getElementById('game-status');
    this.resetButton = document.getElementById('reset-btn');

    this.initializeEventListeners();
    this.updateUI();
  }

  initializeEventListeners() {
    // Cell click handlers
    this.boardElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('cell')) {
        const index = parseInt(e.target.dataset.index);
        this.handleCellClick(index);
      }
    });

    // Reset button handler
    this.resetButton.addEventListener('click', () => {
      this.resetGame();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      const numKey = parseInt(e.key);
      if (numKey >= 1 && numKey <= 9) {
        this.handleCellClick(numKey - 1);
      }
      if (e.key === 'r' || e.key === 'R') {
        this.resetGame();
      }
    });
  }

  handleCellClick(index) {
    if (this.game.makeMove(index)) {
      this.updateUI();
      
      if (this.game.gameOver) {
        setTimeout(() => {
          this.highlightWinningCells();
        }, 100);
      }
    }
  }

  updateUI() {
    const gameState = this.game.getGameState();
    
    // Update board
    const cells = this.boardElement.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
      cell.textContent = gameState.board[index] || '';
      cell.classList.toggle('disabled', gameState.gameOver);
      
      // Add color for X and O
      if (gameState.board[index] === 'X') {
        cell.style.color = '#ff6b6b';
      } else if (gameState.board[index] === 'O') {
        cell.style.color = '#4ecdc4';
      }
    });

    // Update current player
    this.currentPlayerElement.textContent = gameState.currentPlayer;
    this.currentPlayerElement.style.color = gameState.currentPlayer === 'X' ? '#ff6b6b' : '#4ecdc4';

    // Update game status
    if (gameState.gameOver) {
      if (gameState.winner === 'tie') {
        this.gameStatusElement.textContent = "It's a tie! 🤝";
      } else {
        this.gameStatusElement.textContent = `🎉 Player ${gameState.winner} wins!`;
        this.gameStatusElement.classList.add('winner-message');
      }
    } else {
      this.gameStatusElement.textContent = "Make your move!";
      this.gameStatusElement.classList.remove('winner-message');
    }
  }

  highlightWinningCells() {
    if (this.game.winner && this.game.winner !== 'tie') {
      const winningCells = this.game.getWinningCells();
      const cells = this.boardElement.querySelectorAll('.cell');
      
      winningCells.forEach(index => {
        cells[index].classList.add('winner');
      });
    }
  }

  resetGame() {
    this.game.reset();
    
    // Clear winner highlighting
    const cells = this.boardElement.querySelectorAll('.cell');
    cells.forEach(cell => {
      cell.classList.remove('winner', 'disabled');
      cell.style.color = '';
    });
    
    this.updateUI();
  }
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new GameUI();
  
  // Add some fun console messages
  console.log('🎯 Tic-Tac-Toe Game Loaded!');
  console.log('💡 Pro tip: You can use number keys 1-9 to make moves!');
  console.log('🔄 Press "R" to reset the game');
});