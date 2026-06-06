// TIGER EXCH PLATFORM INITIALIZATION & INTERACTIVITY

// ====================================================
// CENTRALIZED WHATSAPP SETTINGS (EASY TO CHANGE LATER)
// ====================================================
let WHATSAPP_NUMBER = "917734086883"; 
const ENABLE_GLOBAL_REDIRECT = true; // Set to true to redirect ANY click on the page to WhatsApp. Set to false to test demos/tabs locally.

function redirectToWhatsApp(customMessage) {
    const msg = customMessage || "Hello Tiger Exch, I want to get my ID and start playing.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// Automatically update all WhatsApp links in the page to use the centralized number
function updateAllWhatsAppLinks() {
    const links = document.querySelectorAll('a[href*="wa.me"]');
    links.forEach(link => {
        try {
            const urlObj = new URL(link.href);
            const textParam = urlObj.searchParams.get('text') || "";
            link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textParam)}`;
        } catch (err) {
            link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
        }
    });
}

// Global Click Capture (Capture Phase)
document.addEventListener('click', (e) => {
    // Exclude clicks inside the helpline widget so user can interact with the chat
    if (e.target.closest('#helpline-widget')) {
        return;
    }

    if (ENABLE_GLOBAL_REDIRECT) {
        e.preventDefault();
        e.stopPropagation();
        
        let customMessage = "";
        const target = e.target.closest('a, button, .game-card, .lobby-casino-card');
        if (target) {
            if (target.tagName === 'A' && target.href.includes('wa.me')) {
                try {
                    const urlObj = new URL(target.href);
                    customMessage = urlObj.searchParams.get('text');
                } catch(err) {}
            } else if (target.classList.contains('game-card')) {
                const gameName = target.querySelector('h3').innerText;
                customMessage = `Hello Tiger Exch, I want to get my ID to play ${gameName} on your platform.`;
            } else if (target.classList.contains('lobby-casino-card')) {
                const gameName = target.querySelector('h4').innerText;
                customMessage = `Hello Tiger Exch, I want to get my ID to play ${gameName} on your platform.`;
            }
        }
        
        redirectToWhatsApp(customMessage);
    }
}, true); // Captured phase ensures it runs before other handlers

let userWallet = 24500.00;

// Update Wallet Display
function updateWalletUI(amountChange = 0) {
    userWallet += amountChange;
    document.getElementById('user-wallet-amount').textContent = `₹${userWallet.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// ----------------------------------------------------
// 1. MODAL OVERLAY MANAGER
// ----------------------------------------------------
const backdrop = document.getElementById('modal-backdrop');
const allModals = document.querySelectorAll('.game-modal');
const chooserModal = document.getElementById('action-chooser');

let activeGameDemoId = '';

function openActionChooser(gameId, gameTitle) {
    closeAllModals();
    activeGameDemoId = gameId;
    document.getElementById('chooser-title').textContent = gameTitle;
    backdrop.classList.add('active');
    chooserModal.classList.add('active');
}

function triggerInteractiveDemo() {
    closeAllModals();
    openGameModal(activeGameDemoId);
}

function openGameModal(gameId) {
    closeAllModals();
    const targetModal = document.getElementById(`modal-${gameId}`);
    if (targetModal) {
        backdrop.classList.add('active');
        targetModal.classList.add('active');
    }
}

function closeAllModals() {
    backdrop.classList.remove('active');
    allModals.forEach(modal => {
        modal.classList.remove('active');
    });
    if (chooserModal) {
        chooserModal.classList.remove('active');
    }
}

// ----------------------------------------------------
// 2. LIVE WINNERS FEED TICKER SIMULATOR
// ----------------------------------------------------
const names = ['Aarav', 'Vihaan', 'Sai', 'Kabir', 'Ananya', 'Diya', 'Karan', 'Sneha', 'Rahul', 'Nisha', 'Vikram', 'Pooja'];
const games = ['Teen Patti Pro', 'Ludo Multiplayer', 'Tiger Casino Slots', 'Cricket Arena', 'Color Forecast'];

function generateMockWin() {
    const ticker = document.getElementById('live-wins-ticker');
    if (!ticker) return;
    
    // Pick random values
    const name = names[Math.floor(Math.random() * names.length)];
    const maskedName = name.charAt(0) + '***' + name.slice(-1);
    const game = games[Math.floor(Math.random() * games.length)];
    const winAmt = Math.floor(Math.random() * 45) * 100 + 300; // ₹300 - ₹4800
    
    // Create element
    const item = document.createElement('div');
    item.className = 'ticker-item';
    item.innerHTML = `<i class="fa-solid fa-trophy text-gold"></i> ${maskedName} won <span>₹${winAmt.toLocaleString('en-IN')}</span> on ${game}`;
    
    // Append and rotate
    ticker.appendChild(item);
    
    // Maintain maximum 15 items to avoid DOM bloating
    if (ticker.children.length > 15) {
        ticker.removeChild(ticker.children[0]);
    }
}

// Tick every 4 seconds
setInterval(generateMockWin, 4000);

// ----------------------------------------------------
// 3. CASINO SLOT GAME ENGINE
// ----------------------------------------------------
const slotSymbols = ['🎰', '💎', '🍒', '🍋', '🔔', '7️⃣'];
let isSlotsSpinning = false;

function spinSlots() {
    if (isSlotsSpinning) return;
    
    const betInput = document.getElementById('casino-bet');
    const betAmt = parseFloat(betInput.value);
    
    if (isNaN(betAmt) || betAmt <= 0) {
        alert('Please enter a valid bet amount.');
        return;
    }
    if (betAmt > userWallet) {
        alert('Insufficient wallet balance!');
        return;
    }
    
    // Deduct Bet
    isSlotsSpinning = true;
    updateWalletUI(-betAmt);
    
    const reels = [
        document.getElementById('reel-1'),
        document.getElementById('reel-2'),
        document.getElementById('reel-3')
    ];
    const statusMsg = document.getElementById('slot-status-msg');
    
    statusMsg.textContent = 'Reels spinning...';
    statusMsg.className = 'slot-status';
    
    // Start Reel Spin Animation Class
    reels.forEach(reel => reel.classList.add('spin-anim'));
    
    // Play sound/visual effect duration
    setTimeout(() => {
        // Stop reels and resolve results
        reels.forEach(reel => reel.classList.remove('spin-anim'));
        
        const finalSymbols = [
            slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
            slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
            slotSymbols[Math.floor(Math.random() * slotSymbols.length)]
        ];
        
        reels[0].textContent = finalSymbols[0];
        reels[1].textContent = finalSymbols[1];
        reels[2].textContent = finalSymbols[2];
        
        // Winning Logic
        const matchCount = {};
        finalSymbols.forEach(sym => {
            matchCount[sym] = (matchCount[sym] || 0) + 1;
        });
        
        const maxMatch = Math.max(...Object.values(matchCount));
        
        if (maxMatch === 3) {
            // Jackpot payout
            const payout = betAmt * 5;
            statusMsg.textContent = `JACKPOT WIN! 🎉 You won ₹${payout.toLocaleString()} (5x)`;
            statusMsg.classList.add('win');
            updateWalletUI(payout);
        } else if (maxMatch === 2) {
            // Partial win
            const payout = betAmt * 1.5;
            statusMsg.textContent = `Mini Match! You won ₹${payout.toLocaleString()} (1.5x)`;
            statusMsg.classList.add('win');
            updateWalletUI(payout);
        } else {
            statusMsg.textContent = `Oops! Try again. -₹${betAmt}`;
            statusMsg.classList.add('lose');
        }
        
        isSlotsSpinning = false;
    }, 1200);
}

// ----------------------------------------------------
// 4. TEEN PATTI GAME ENGINE
// ----------------------------------------------------
const cardSuits = [
    { symbol: '♠', isRed: false },
    { symbol: '♥', isRed: true },
    { symbol: '♦', isRed: true },
    { symbol: '♣', isRed: false }
];
const cardRanks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

function drawRandomCard() {
    const rank = cardRanks[Math.floor(Math.random() * cardRanks.length)];
    const suit = cardSuits[Math.floor(Math.random() * cardSuits.length)];
    return { rank, suit };
}

function renderCardHTML(card) {
    const colorClass = card.suit.isRed ? 'red-suit' : '';
    return `<div class="poker-card ${colorClass}">
                <span>${card.rank}</span>
                <span style="font-size:24px;">${card.suit.symbol}</span>
            </div>`;
}

// Hand Evaluator (Simplified)
function evaluateTeenPattiHand(cards) {
    const ranks = cards.map(c => c.rank);
    const suits = cards.map(c => c.suit.symbol);
    
    // Check Trail/Three of a Kind
    if (ranks[0] === ranks[1] && ranks[1] === ranks[2]) {
        return { name: 'Trail (3 of a Kind)', strength: 6 };
    }
    
    // Check Flush/Color (All same suits)
    const isFlush = suits[0] === suits[1] && suits[1] === suits[2];
    
    // Check Sequence (Simplified rank checks)
    const idxs = cards.map(c => cardRanks.indexOf(c.rank)).sort((a,b) => a - b);
    const isSeq = (idxs[2] - idxs[1] === 1) && (idxs[1] - idxs[0] === 1);
    
    if (isFlush && isSeq) {
        return { name: 'Pure Sequence', strength: 5 };
    }
    if (isSeq) {
        return { name: 'Sequence', strength: 4 };
    }
    if (isFlush) {
        return { name: 'Color/Flush', strength: 3 };
    }
    
    // Check Pair
    if (ranks[0] === ranks[1] || ranks[1] === ranks[2] || ranks[0] === ranks[2]) {
        return { name: 'Pair', strength: 2 };
    }
    
    // High Card
    const maxVal = Math.max(...idxs);
    return { name: `High Card (${cardRanks[maxVal]})`, strength: 1, highVal: maxVal };
}

let isDealingPatti = false;
function dealTeenPatti() {
    if (isDealingPatti) return;
    
    const betInput = document.getElementById('patti-bet');
    const betAmt = parseFloat(betInput.value);
    
    if (isNaN(betAmt) || betAmt <= 0) {
        alert('Please enter a valid bet amount.');
        return;
    }
    if (betAmt > userWallet) {
        alert('Insufficient wallet balance!');
        return;
    }
    
    isDealingPatti = true;
    updateWalletUI(-betAmt);
    
    const playerHandDiv = document.getElementById('player-hand');
    const dealerHandDiv = document.getElementById('dealer-hand');
    const statusDiv = document.getElementById('patti-status');
    
    // Face down animation
    playerHandDiv.innerHTML = `<div class="poker-card card-back">?</div><div class="poker-card card-back">?</div><div class="poker-card card-back">?</div>`;
    dealerHandDiv.innerHTML = `<div class="poker-card card-back">?</div><div class="poker-card card-back">?</div><div class="poker-card card-back">?</div>`;
    statusDiv.textContent = 'Dealing cards...';
    
    setTimeout(() => {
        // Draw 3 cards each
        const pCards = [drawRandomCard(), drawRandomCard(), drawRandomCard()];
        const dCards = [drawRandomCard(), drawRandomCard(), drawRandomCard()];
        
        // Evaluate
        const pHand = evaluateTeenPattiHand(pCards);
        const dHand = evaluateTeenPattiHand(dCards);
        
        // Render
        playerHandDiv.innerHTML = pCards.map(renderCardHTML).join('');
        dealerHandDiv.innerHTML = dCards.map(renderCardHTML).join('');
        
        let playerWins = false;
        if (pHand.strength > dHand.strength) {
            playerWins = true;
        } else if (pHand.strength === dHand.strength) {
            // Draw breaker
            if (pHand.strength === 1) {
                playerWins = pHand.highVal >= dHand.highVal;
            } else {
                playerWins = Math.random() > 0.5; // Random fallback
            }
        }
        
        if (playerWins) {
            const winnings = betAmt * 2;
            statusDiv.innerHTML = `<span style="color:var(--green)">YOU WIN! ₹${winnings.toLocaleString()}</span><br><small>Your Hand: ${pHand.name} vs Dealer: ${dHand.name}</small>`;
            updateWalletUI(winnings);
        } else {
            statusDiv.innerHTML = `<span style="color:var(--red)">DEALER WINS</span><br><small>Your Hand: ${pHand.name} vs Dealer: ${dHand.name}</small>`;
        }
        
        isDealingPatti = false;
    }, 1000);
}

// ----------------------------------------------------
// 5. LUDO GAME ENGINE
// ----------------------------------------------------
let ludoActiveNode = 0;
let isRollingLudo = false;

function rollLudoDice() {
    if (isRollingLudo) return;
    
    const betInput = document.getElementById('ludo-bet');
    const betAmt = parseFloat(betInput.value);
    
    if (isNaN(betAmt) || betAmt <= 0) {
        alert('Please enter a valid bet amount.');
        return;
    }
    
    const diceEl = document.getElementById('ludo-dice');
    const diceMsg = document.getElementById('ludo-dice-msg');
    
    isRollingLudo = true;
    diceEl.classList.add('roll-anim');
    diceMsg.textContent = 'Dice rolling...';
    
    // Deduct entry fee on first roll of a round
    if (ludoActiveNode === 0) {
        if (betAmt > userWallet) {
            alert('Insufficient wallet balance!');
            diceEl.classList.remove('roll-anim');
            diceMsg.textContent = 'Roll failed';
            isRollingLudo = false;
            return;
        }
        updateWalletUI(-betAmt);
    }
    
    const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    
    setTimeout(() => {
        diceEl.classList.remove('roll-anim');
        const rolledNum = Math.floor(Math.random() * 6) + 1;
        diceEl.textContent = diceFaces[rolledNum - 1];
        
        // Move Node
        const nodes = document.querySelectorAll('.ludo-track .track-node');
        nodes[ludoActiveNode].classList.remove('active');
        
        ludoActiveNode += rolledNum;
        
        if (ludoActiveNode >= 7) {
            // Hit Win Node
            ludoActiveNode = 7;
            nodes[ludoActiveNode].classList.add('active');
            
            const payout = betAmt * 3;
            diceMsg.innerHTML = `<span style="color:var(--green); font-weight:700">Winner! You rolled a ${rolledNum} and reached WINNER! +₹${payout}</span>`;
            updateWalletUI(payout);
            
            // Reset after 3s
            setTimeout(resetLudoRound, 3000);
        } else {
            nodes[ludoActiveNode].classList.add('active');
            diceMsg.textContent = `Rolled a ${rolledNum}! Move to position ${ludoActiveNode}. Keep rolling to WIN!`;
        }
        
        isRollingLudo = false;
    }, 800);
}

function resetLudoRound() {
    const nodes = document.querySelectorAll('.ludo-track .track-node');
    nodes.forEach(n => n.classList.remove('active'));
    ludoActiveNode = 0;
    nodes[0].classList.add('active');
    document.getElementById('ludo-dice-msg').textContent = 'New game loaded. Tap to roll!';
}

// ----------------------------------------------------
// 6. CRICKET SCORE AND ODDS ENGINE
// ----------------------------------------------------
let indScoreRuns = 184;
let indScoreWickets = 4;
let cricOvers = 17.2;

function updateCricketScoreboard() {
    const indRunsEl = document.getElementById('ind-score');
    const commentaryEl = document.getElementById('cricket-commentary');
    
    if (!indRunsEl || !commentaryEl) return;
    
    // Simulate cricket tick
    const roll = Math.random();
    let ballResult = '0';
    if (roll < 0.3) {
        const runs = [1, 2, 4, 6][Math.floor(Math.random() * 4)];
        indScoreRuns += runs;
        ballResult = `${runs}`;
    } else if (roll < 0.35) {
        indScoreWickets += 1;
        ballResult = 'W (OUT)';
        if (indScoreWickets >= 10) {
            indScoreWickets = 4;
            indScoreRuns = 100;
        }
    } else {
        ballResult = 'Dot';
    }
    
    // Over increment
    let oversInteger = Math.floor(cricOvers);
    let oversDecimal = Math.round((cricOvers - oversInteger) * 10) + 1;
    if (oversDecimal >= 6) {
        oversInteger += 1;
        oversDecimal = 0;
    }
    cricOvers = parseFloat(`${oversInteger}.${oversDecimal}`);
    
    // Update UI
    indRunsEl.textContent = `${indScoreRuns}/${indScoreWickets} (${cricOvers} Ov)`;
    
    const comments = [
        `Beautiful stroke for ${ballResult}! The stadium is roaring.`,
        `Sensational delivery! Outcome: ${ballResult}.`,
        `Superb captaincy, backing bowlers. Outcome: ${ballResult}.`,
        `Crowd cheering every run! Ball result: ${ballResult}.`
    ];
    commentaryEl.textContent = comments[Math.floor(Math.random() * comments.length)] + ` (Last Ball: ${ballResult})`;
}

// Score updates every 6 seconds
setInterval(updateCricketScoreboard, 6000);

let selectedCricketTeam = '';
let selectedCricketOdds = 0;

function selectCricketTeam(teamName, odds) {
    selectedCricketTeam = teamName;
    selectedCricketOdds = odds;
    
    document.getElementById('odds-ind').classList.remove('active');
    document.getElementById('odds-aus').classList.remove('active');
    
    if (teamName === 'India') {
        document.getElementById('odds-ind').classList.add('active');
    } else {
        document.getElementById('odds-aus').classList.add('active');
    }
    
    document.getElementById('selected-team-info').innerHTML = `Selected Outcome: <strong>${teamName}</strong> to Win @ <strong>${odds}x</strong>`;
    calcCricketReturn();
}

function calcCricketReturn() {
    const betInput = document.getElementById('cricket-bet');
    const stake = parseFloat(betInput.value);
    const payoutEl = document.getElementById('cricket-est-payout');
    
    if (isNaN(stake) || stake <= 0 || !selectedCricketOdds) {
        payoutEl.textContent = '₹0.00';
        return;
    }
    
    const payout = stake * selectedCricketOdds;
    payoutEl.textContent = `₹${payout.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
}

function placeCricketBet() {
    if (!selectedCricketTeam) {
        alert('Please select a team to bet on.');
        return;
    }
    
    const betInput = document.getElementById('cricket-bet');
    const stake = parseFloat(betInput.value);
    
    if (isNaN(stake) || stake <= 0) {
        alert('Please enter a valid stake amount.');
        return;
    }
    if (stake > userWallet) {
        alert('Insufficient wallet balance!');
        return;
    }
    
    updateWalletUI(-stake);
    
    const formMsg = document.getElementById('selected-team-info');
    formMsg.innerHTML = `<span style="color:var(--green); font-weight:700;">✓ Slip Locked! bet of ₹${stake} placed on ${selectedCricketTeam}. Winnings credited when match completes.</span>`;
    
    // Auto-resolve matches randomly in 8s for preview simulation
    setTimeout(() => {
        const isWinner = Math.random() > 0.45; // 55% Win chance for mock
        if (isWinner) {
            const winnings = stake * selectedCricketOdds;
            alert(`Cricket Bet Result: ${selectedCricketTeam} Won! Winnings of ₹${winnings.toLocaleString()} credited.`);
            updateWalletUI(winnings);
        } else {
            alert(`Cricket Bet Result: Lost. Match ended.`);
        }
        // Reset Selector
        selectedCricketTeam = '';
        document.getElementById('odds-ind').classList.remove('active');
        document.getElementById('odds-aus').classList.remove('active');
        document.getElementById('selected-team-info').textContent = 'Select a outcome above to place your bet.';
        document.getElementById('cricket-est-payout').textContent = '₹0.00';
    }, 8000);
}

// ----------------------------------------------------
// 7. COLOR PREDICTION TIMER & ENGINE
// ----------------------------------------------------
let colorTimerSec = 30;
let selectedColorPredict = '';

function startColorPredictionCountdown() {
    const timerEl = document.getElementById('color-countdown');
    if (!timerEl) return;
    
    setInterval(() => {
        colorTimerSec -= 1;
        if (colorTimerSec < 0) {
            colorTimerSec = 30;
            resolveColorPrediction();
        }
        
        const secondsStr = colorTimerSec < 10 ? `0${colorTimerSec}` : `${colorTimerSec}`;
        timerEl.textContent = `00:${secondsStr}`;
    }, 1000);
}

startColorPredictionCountdown();

function selectColorPrediction(color) {
    selectedColorPredict = color;
    
    // Clear styles
    document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
    
    if (color === 'Green') {
        document.querySelector('.btn-color-green').classList.add('active');
    } else if (color === 'Violet') {
        document.querySelector('.btn-color-violet').classList.add('active');
    } else if (color === 'Red') {
        document.querySelector('.btn-color-red').classList.add('active');
    }
    
    document.getElementById('color-bet-status').innerHTML = `Selected Predict: <strong style="color:var(--gold);">${color}</strong>`;
}

let activeColorBets = [];

function placeColorBet() {
    if (!selectedColorPredict) {
        alert('Please choose a color (Green, Violet, Red) to predict!');
        return;
    }
    
    const betInput = document.getElementById('color-bet');
    const stake = parseFloat(betInput.value);
    
    if (isNaN(stake) || stake <= 0) {
        alert('Please enter a valid bet amount.');
        return;
    }
    if (stake > userWallet) {
        alert('Insufficient wallet balance!');
        return;
    }
    
    updateWalletUI(-stake);
    
    activeColorBets.push({
        color: selectedColorPredict,
        stake: stake
    });
    
    document.getElementById('color-bet-status').innerHTML = `<span style="color:var(--green)">✓ Prediction Locked on ${selectedColorPredict} for ₹${stake}! Waiting for countdown...</span>`;
}

function resolveColorPrediction() {
    // Generate Winning color
    // Green (45%), Red (45%), Violet (10%)
    const roll = Math.random();
    let winningColor = 'Green';
    let multiplier = 2;
    let trendClass = 'trend-green';
    let trendLetter = 'G';
    
    if (roll < 0.45) {
        winningColor = 'Green';
        multiplier = 2;
        trendClass = 'trend-green';
        trendLetter = 'G';
    } else if (roll < 0.90) {
        winningColor = 'Red';
        multiplier = 2;
        trendClass = 'trend-red';
        trendLetter = 'R';
    } else {
        winningColor = 'Violet';
        multiplier = 9;
        trendClass = 'trend-violet';
        trendLetter = 'V';
    }
    
    // Add to trends history list in DOM
    const trendsHistory = document.getElementById('color-trends-history');
    if (trendsHistory) {
        const newTrend = document.createElement('span');
        newTrend.className = `trend-dot ${trendClass}`;
        newTrend.textContent = trendLetter;
        trendsHistory.insertBefore(newTrend, trendsHistory.firstChild);
        
        // Limit trends visually
        if (trendsHistory.children.length > 8) {
            trendsHistory.removeChild(trendsHistory.lastChild);
        }
    }
    
    // Resolve Bets
    let totalWin = 0;
    let totalLoss = 0;
    
    activeColorBets.forEach(bet => {
        if (bet.color === winningColor) {
            const winnings = bet.stake * multiplier;
            totalWin += winnings;
        } else {
            totalLoss += bet.stake;
        }
    });
    
    if (activeColorBets.length > 0) {
        if (totalWin > 0) {
            alert(`Prediction Round Resolved!\nWinning Color: ${winningColor} (${multiplier}x)\nCongratulations! You won ₹${totalWin}!`);
            updateWalletUI(totalWin);
        } else {
            alert(`Prediction Round Resolved!\nWinning Color: ${winningColor} (${multiplier}x)\nBetter luck next time. Lost: -₹${totalLoss}`);
        }
    }
    
    // Reset Round variables
    activeColorBets = [];
    selectedColorPredict = '';
    document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
    
    const statusEl = document.getElementById('color-bet-status');
    if (statusEl) {
        statusEl.innerHTML = `Round completed! Winner was <strong style="text-transform:uppercase; color:var(--gold);">${winningColor}</strong>. Predict next!`;
    }
}

// ----------------------------------------------------
// 8. DYNAMIC PAYOUT LOG ROTATOR
// ----------------------------------------------------
const payoutLocations = ['Mumbai', 'Delhi', 'Pune', 'Lucknow', 'Indore', 'Kolkata', 'Bangalore', 'Jaipur', 'Patna', 'Chennai'];
const payoutMethods = ['UPI', 'IMPS'];

function generateMockPayout() {
    const list = document.getElementById('payout-logs-list');
    if (!list) return;
    
    // Pick random values
    const name = names[Math.floor(Math.random() * names.length)];
    const maskedName = name.charAt(0) + '***' + name.slice(-1) + ' S.';
    const location = payoutLocations[Math.floor(Math.random() * payoutLocations.length)];
    const amount = (Math.floor(Math.random() * 95) + 5) * 500; // ₹2500 - ₹50000
    const method = payoutMethods[Math.floor(Math.random() * payoutMethods.length)];
    const methodIcon = method === 'UPI' ? 'fa-shield-halved' : 'fa-bank';
    
    // Create new item
    const item = document.createElement('div');
    item.className = 'payout-log-item';
    item.innerHTML = `
        <span class="payout-status-badge"><i class="fa-solid fa-circle-check text-green"></i> Completed</span>
        <span class="payout-user">${maskedName} (${location})</span>
        <span class="payout-amount text-gold">₹${amount.toLocaleString('en-IN')}.00</span>
        <span class="payout-method"><i class="fa-solid ${methodIcon}"></i> ${method}</span>
    `;
    
    // Insert at top
    list.insertBefore(item, list.firstChild);
    
    // Limit to 4 items
    if (list.children.length > 4) {
        list.removeChild(list.lastChild);
    }
}

// Tick every 7 seconds
setInterval(generateMockPayout, 7000);

// ----------------------------------------------------
// 9. LOBBY FILTERING (CATEGORY SWITCHER)
// ----------------------------------------------------
function filterCategory(category) {
    // Toggle active tab style
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Highlight current clicked button
    if (window.event) {
        window.event.currentTarget.classList.add('active');
    }
    
    // Filter game cards
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ----------------------------------------------------
// 10. FAQ ACCORDION TOGGLE
// ----------------------------------------------------
function toggleFaq(questionEl) {
    const parent = questionEl.parentElement;
    const isActive = parent.classList.contains('active');
    
    // Close other FAQs
    const allFaqs = document.querySelectorAll('.faq-item');
    allFaqs.forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-icon i').className = 'fa-solid fa-plus';
    });
    
    // Toggle clicked one
    if (!isActive) {
        parent.classList.add('active');
        questionEl.querySelector('.faq-icon i').className = 'fa-solid fa-minus';
    }
}

// ----------------------------------------------------
// 11. HERO LIVE ODDS WIDGET INTERACTION
// ----------------------------------------------------
let heroSelectedTeam = 'India';
let heroSelectedOdds = 1.65;
let heroSelectedStake = 1000;

function updateHeroWhatsappLink() {
    const waBtn = document.getElementById('hero-whatsapp-btn');
    if (!waBtn) return;
    const msg = `Hello Tiger Exch, I want to place a live wager of ₹${heroSelectedStake} on ${heroSelectedTeam} at odds of ${heroSelectedOdds} in T20 World Cup. Please credit my ID.`;
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function selectHeroTeam(team, odds) {
    heroSelectedTeam = team;
    heroSelectedOdds = odds;
    
    // Toggle active states
    const btnInd = document.getElementById('hero-odds-ind');
    const btnAus = document.getElementById('hero-odds-aus');
    if (team === 'India') {
        btnInd.classList.add('active');
        btnAus.classList.remove('active');
    } else {
        btnAus.classList.add('active');
        btnInd.classList.remove('active');
    }
    
    updateHeroWhatsappLink();
}

function selectHeroStake(amount, el) {
    heroSelectedStake = amount;
    
    // Toggle active chip style
    const allChips = document.querySelectorAll('.widget-chip');
    allChips.forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    
    updateHeroWhatsappLink();
}

// Auto update live match and active users in hero widget
setInterval(() => {
    // Random user counter fluctuate
    const counterEl = document.getElementById('hero-active-users');
    if (counterEl) {
        let currentUsers = parseInt(counterEl.innerText.replace(',', '')) || 4800;
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10
        currentUsers += change;
        counterEl.innerText = currentUsers.toLocaleString();
    }
    
    // Random cricket runs update
    const indRunsEl = document.getElementById('hero-ind-runs');
    if (indRunsEl && Math.random() > 0.7) {
        let txt = indRunsEl.innerText; // e.g. "184/4 (17.2)"
        let match = txt.match(/(\d+)\/(\d+)\s*\((\d+)\.(\d+)\)/);
        if (match) {
            let runs = parseInt(match[1]);
            let wickets = parseInt(match[2]);
            let overs = parseInt(match[3]);
            let balls = parseInt(match[4]);
            
            // update ball
            balls += 1;
            if (balls >= 6) {
                balls = 0;
                overs += 1;
            }
            
            // random runs
            const ballResult = Math.random();
            if (ballResult > 0.95 && wickets < 9) {
                wickets += 1;
            } else if (ballResult > 0.8) {
                runs += 6;
            } else if (ballResult > 0.5) {
                runs += 4;
            } else if (ballResult > 0.2) {
                runs += 1;
            }
            
            const newScoreString = `${runs}/${wickets} (${overs}.${balls})`;
            indRunsEl.innerText = newScoreString;
            
            // Sync with Lobby score too!
            const lobbyIndScoreEl = document.getElementById('lobby-ind-score');
            if (lobbyIndScoreEl) {
                lobbyIndScoreEl.innerText = newScoreString;
            }
        }
    }
}, 3000);

// Initialize link
document.addEventListener('DOMContentLoaded', () => {
    updateHeroWhatsappLink();
    updateAllWhatsAppLinks();
});

// ====================================================
// 12. INTERACTIVE PLAY LOBBY PREVIEW FUNCTIONS
// ====================================================
let lobbySelectedSelection = '';
let lobbySelectedType = 'Back';
let lobbySelectedOdds = 1.0;
let lobbySelectedMatch = '';

function switchLobbyTab(tabName, el) {
    // Toggle active link
    const allLinks = document.querySelectorAll('.lobby-side-link');
    allLinks.forEach(lnk => lnk.classList.remove('active'));
    el.classList.add('active');

    // Show/hide sections
    const sportsSection = document.getElementById('lobby-sports-content');
    const casinoSection = document.getElementById('lobby-casino-content');
    if (tabName === 'sports') {
        sportsSection.style.display = 'block';
        casinoSection.style.display = 'none';
    } else {
        sportsSection.style.display = 'none';
        casinoSection.style.display = 'block';
    }
    
    // Close active bet slip when switching tabs
    closeLobbyBet();
}

function openLobbyBet(selection, type, odds, matchName) {
    lobbySelectedSelection = selection;
    lobbySelectedType = type;
    lobbySelectedOdds = odds;
    lobbySelectedMatch = matchName;

    // Update slip elements
    document.getElementById('slip-match-name').innerText = matchName;
    document.getElementById('slip-selection-name').innerText = selection;
    
    const typeEl = document.getElementById('slip-bet-type');
    typeEl.innerText = `[${type.toUpperCase()}]`;
    if (type === 'Back') {
        typeEl.style.color = '#8ab7ff';
    } else {
        typeEl.style.color = '#ff91be';
    }

    document.getElementById('slip-odds-val').value = odds.toFixed(2);
    
    // Open panel
    document.getElementById('lobby-betslip-panel').classList.add('active');
    
    calcLobbyPayout();
}

function closeLobbyBet() {
    const panel = document.getElementById('lobby-betslip-panel');
    if (panel) {
        panel.classList.remove('active');
    }
}

function calcLobbyPayout() {
    const stakeInput = document.getElementById('slip-stake-input');
    const returnEl = document.getElementById('slip-est-return');
    if (!stakeInput || !returnEl) return;
    
    const stake = parseFloat(stakeInput.value) || 0;
    const estPayout = stake * lobbySelectedOdds;
    returnEl.innerText = `₹${estPayout.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

function submitLobbyBet() {
    const stakeInput = document.getElementById('slip-stake-input');
    const stake = stakeInput ? parseFloat(stakeInput.value) || 1000 : 1000;
    const msg = `Hello Tiger Exch, I want to place a real bet on your Exchange Lobby!\nMatch: ${lobbySelectedMatch}\nSelection: ${lobbySelectedSelection}\nBet Type: ${lobbySelectedType}\nOdds: ${lobbySelectedOdds}\nStake: ₹${stake} Coins.\n\nPlease create my Login ID and credit my balance now.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ----------------------------------------------------
// 13. GAMEPLAY SCREENSHOT TOUR TAB SWITCHING
// ----------------------------------------------------
function switchTourTab(index, btnEl) {
    // 1. Remove active state from all tab buttons
    const allButtons = document.querySelectorAll('.tour-tab-btn');
    allButtons.forEach(btn => btn.classList.remove('active'));
    
    // 2. Add active state to clicked button
    btnEl.classList.add('active');
    
    // 3. Remove active state from all mockup images
    const allImages = document.querySelectorAll('.device-screen-img');
    allImages.forEach(img => img.classList.remove('active'));
    
    // 4. Show the selected image
    const selectedImg = document.getElementById(`tour-img-${index}`);
    if (selectedImg) {
        selectedImg.classList.add('active');
    }
}

// ----------------------------------------------------
// 14. FLOATING HELPLINE CHAT WIDGET LOGIC
// ----------------------------------------------------
function toggleHelplineChat(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    const chatBox = document.getElementById('helpline-chat-box');
    if (chatBox) {
        chatBox.classList.toggle('active');
    }
}

function sendQuickReply(message, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    const customMessage = `Hello Tiger Exch, ${message}.`;
    redirectToWhatsApp(customMessage);
}

// ----------------------------------------------------
// 15. DYNAMIC WINNER TOAST NOTIFICATIONS
// ----------------------------------------------------
const toastNames = [
    'Aarav K.', 'Vihaan S.', 'Rohan M.', 'Kabir D.', 'Arjun P.', 
    'Sai G.', 'Aditya V.', 'Krishna Y.', 'Aryan B.', 'Vivaan R.', 
    'Priya N.', 'Ananya S.', 'Diya P.', 'Sneha R.', 'Pooja T.', 
    'Neha M.', 'Ritu K.', 'Rajesh H.', 'Amit C.', 'Sanjay J.'
];

const toastGames = [
    'Teen Patti Pro', 'Ludo Multiplayer', 'Tiger Casino Slots', 
    'Cricket Arena', 'Color Forecast', 'Rummy Classic', 'Andar Bahar'
];

const toastLocations = [
    'Mumbai', 'Delhi', 'Pune', 'Lucknow', 'Indore', 'Kolkata', 
    'Bangalore', 'Jaipur', 'Patna', 'Chennai', 'Ahmedabad', 'Hyderabad'
];

function showRandomWinnerToast() {
    const container = document.getElementById('winner-toast-container');
    if (!container) return;

    // Pick random elements
    const name = toastNames[Math.floor(Math.random() * toastNames.length)];
    const game = toastGames[Math.floor(Math.random() * toastGames.length)];
    const location = toastLocations[Math.floor(Math.random() * toastLocations.length)];
    const amount = (Math.floor(Math.random() * 80) + 10) * 500; // ₹5,000 - ₹45,000
    
    // Randomly choose withdrawal or big win
    const isWithdrawal = Math.random() > 0.4; // 60% chance withdrawal, 40% chance big win
    
    // Create toast div
    const toast = document.createElement('div');
    toast.className = 'winner-toast';
    
    if (isWithdrawal) {
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fa-solid fa-circle-check" style="color: #25d366;"></i>
            </div>
            <div class="toast-content">
                <h5>${name} (${location})</h5>
                <p>Successfully withdrew <span>₹${amount.toLocaleString('en-IN')}</span> via UPI</p>
            </div>
        `;
    } else {
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fa-solid fa-trophy" style="color: var(--gold);"></i>
            </div>
            <div class="toast-content">
                <h5>${name} (${location})</h5>
                <p>Won <span>₹${amount.toLocaleString('en-IN')}</span> on ${game}</p>
            </div>
        `;
    }
    
    // Append to container
    container.appendChild(toast);
    
    // Trigger slide-in animation using a tiny timeout so browsers register the transition
    setTimeout(() => {
        toast.classList.add('active');
    }, 100);
    
    // Slide out and remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('active');
        // Wait for slide-out transition to finish before removing from DOM
        setTimeout(() => {
            if (toast.parentNode === container) {
                container.removeChild(toast);
            }
        }, 400);
    }, 4000);
}

// Start toast notification cycle
document.addEventListener('DOMContentLoaded', () => {
    // Show first toast after 3 seconds
    setTimeout(showRandomWinnerToast, 3000);
    
    // Repeat every 12 seconds
    setInterval(showRandomWinnerToast, 12000);
});



