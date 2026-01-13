// 1. membuat pilihan komputer
function getComputerChoice() {
    const pcChoice = Math.random();
    if (pcChoice < 0.34) {
        return 'batu';
    } else if (pcChoice < 0.67) {
        return 'gunting';
    } else {
        return 'kertas';
    }
}

// 2. user input
function getHumanChoice() {
    let userInput = prompt("masukkan pilihanmu: batu, gunting, kertas");
    // to avoid typo letter
    return userInput.toLowerCase();
}

// 3. skor global scope
let humanScore = 0;
let computerScore = 0;

// 3. Fungsi Utama Permainan
function playGame() {
    // Skor dipindah ke dalam agar reset setiap game baru dimulai
    let humanScore = 0;
    let computerScore = 0;

    // Fungsi playRound dipindah ke dalam agar bisa akses skor di atas
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`Seri! Keduanya memilih ${humanChoice}`);
        } else if (
            (humanChoice === 'batu' && computerChoice === 'gunting') ||
            (humanChoice === 'kertas' && computerChoice === 'batu') ||
            (humanChoice === 'gunting' && computerChoice === 'kertas')
        ) {
            humanScore++;
            console.log(`Anda Menang ronde ini! ${humanChoice} mengalahkan ${computerChoice}`);
        } else {
            computerScore++;
            console.log(`Anda Kalah ronde ini! ${computerChoice} mengalahkan ${humanChoice}`);
        }
    }

    // Memutar 5 Ronde menggunakan Loop (Perulangan)
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Ronde ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(`Skor Sementara - Anda: ${humanScore}, Komputer: ${computerScore}`);
    }

    // Menentukan pemenang akhir
    console.log("=== HASIL AKHIR ===");
    if (humanScore > computerScore) {
        console.log(`Selamat! Anda memenangkan game dengan skor ${humanScore} - ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`Yah, Anda kalah. Skor akhir ${humanScore} - ${computerScore}`);
    } else {
        console.log(`Game berakhir Seri! Skor ${humanScore} - ${computerScore}`);
    }
}
// play the game
playGame();