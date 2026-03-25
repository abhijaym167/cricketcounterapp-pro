let totalRuns = 0, totalWickets = 0, totalBalls = 0, target = 0, innings = 1;
let t1 = "Team 1", t2 = "Team 2", recentBalls = [];

function startMatch() {
    t1 = document.getElementById('team1Input').value || "Team 1";
    t2 = document.getElementById('team2Input').value || "Team 2";
    document.getElementById('setupBox').style.display = 'none';
    document.getElementById('matchTitle').innerText = `${t1} vs ${t2}`;
    updateDisplay();
}

function addRun(runs) {
    totalRuns += runs; totalBalls++;
    logBall(runs);
    updateDisplay(); checkStatus();
}

function addExtra(type) {
    totalRuns += 1;
    logBall(type);
    updateDisplay();
}

function addWicket() {
    totalWickets++; totalBalls++;
    logBall('W');
    if (totalWickets >= 10) {
        innings === 1 ? nextInnings() : saveAndReset();
    }
    updateDisplay(); checkStatus();
}

function logBall(val) {
    recentBalls.push(val);
    if (recentBalls.length > 6) recentBalls.shift(); // Keep only last 6
    
    let html = recentBalls.map(b => {
        let colorClass = (b === 4 || b === 6 || b === 'W' || b === 'WD' || b === 'NB') ? `ball-${b}` : '';
        return `<div class="ball-circle ${colorClass}">${b}</div>`;
    }).join('');
    
    document.getElementById('recentBalls').innerHTML = html;
}

function updateDisplay() {
    document.getElementById('totalScore').innerText = `${totalRuns} / ${totalWickets}`;
    let ov = Math.floor(totalBalls/6) + "." + (totalBalls%6);
    document.getElementById('oversDisplay').innerText = ov;
    
    let crr = totalBalls > 0 ? (totalRuns / (totalBalls/6)).toFixed(2) : "0.00";
    document.getElementById('crrDisplay').innerText = crr;
    document.getElementById('prrDisplay').innerText = Math.round(crr * 20);
}

function nextInnings() {
    alert(`Innings 1 Over! Target for ${t2}: ${totalRuns + 1}`);
    target = totalRuns + 1; innings = 2; totalRuns = 0; totalWickets = 0; totalBalls = 0;
    recentBalls = [];
    document.getElementById('recentBalls').innerHTML = "";
    document.getElementById('inningsLabel').innerText = "Innings 2";
    document.getElementById('targetRow').style.display = 'block';
    document.getElementById('targetDisplay').innerText = target;
    document.getElementById('prrRow').style.display = 'none';
    updateDisplay();
}

function checkStatus() {
    if (innings === 2 && totalRuns >= target) {
        alert(`${t2} WINS!`);
        saveAndReset();
    }
}

function shareScore() {
    let msg = `🏏 Match: ${t1} vs ${t2}\nScore: ${totalRuns}/${totalWickets}\nOvers: ${document.getElementById('oversDisplay').innerText}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
}

function saveAndReset() {
    if(confirm("Match ended. Reset for new game?")) {
        location.reload();
    }
}