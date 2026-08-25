// ============================================
// PART 1: Variables, Initialization & UI Functions
// ============================================

// Animals data - with VERY BASIC hints only
// ============================================
// ANIMALS DATABASE (100 Animals)
// ============================================
const animals = [
    // ================== LAND MAMMALS (4 legs) ==================
    { emoji: '🦁', name: 'සිංහයා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐯', name: 'කොටියා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐘', name: 'අලියා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐴', name: 'අශ්වයා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐄', name: 'හරකා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐕', name: 'බල්ලා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐈', name: 'බළලා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐇', name: 'හාවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦓', name: 'සීබ්‍රා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦒', name: 'ජිරාෆ්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦛', name: 'හිපෝ', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦏', name: 'රයිනෝ', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐻', name: 'වලසා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐺', name: 'වෘකයා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦊', name: 'නරියා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦌', name: 'මුවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐏', name: 'බැටළුවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐐', name: 'එළුවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐖', name: 'ඌරා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐗', name: 'වල් ඌරා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐭', name: 'මීයා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐹', name: 'හැම්ස්ටර්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐿️', name: 'ලේනා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐼', name: 'පැන්ඩා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐨', name: 'කෝලා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦝', name: 'රකූන්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦫', name: 'බීවර්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐃', name: 'මීහරකා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐫', name: 'ඔටුවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦙', name: 'ලාමා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦘', name: 'කැන්ගරු', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦡', name: 'බැජර්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦦', name: 'ඔටර්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦥', name: 'ස්ලොත්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦔', name: 'හෙජ්ජෝග්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐒', name: 'වඳුරා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦍', name: 'ගෝරිල්ලා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦧', name: 'ඔරංඔටන්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐻‍❄️', name: 'හිම වලසා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦬', name: 'බයිසන්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🫏', name: 'බූරුවා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🦌', name: 'ඇන්ටිලෝප්', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },
    { emoji: '🐆', name: 'හිම කොටියා', hint: 'ගොඩබිම ජීවත් වෙනවා, කකුල් 4ක් තියෙනවා' },

    // ================== BIRDS (2 legs, wings) ==================
    { emoji: '🦅', name: 'රාජාලියා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦉', name: 'බකමූණා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦜', name: 'ගිරවා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦚', name: 'මොනරා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🕊️', name: 'පරෙවියා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦢', name: 'හංසයා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐓', name: 'කුකුළා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐔', name: 'කිකිළිය', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐦', name: 'කුරුල්ලා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐧', name: 'පෙන්ගුවින්', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦩', name: 'ෆ්ලැමින්ගෝ', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦃', name: 'ටර්කියා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦆', name: 'තාරාවා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦇', name: 'වවුලා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐤', name: 'කුකුළු පැටවා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐥', name: 'කිකිළි පැටවා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦅', name: 'උකුස්සා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦅', name: 'ගිජුලිහිණියා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦉', name: 'බස්සා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐧', name: 'කිං පෙන්ගුවින්', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦜', name: 'මැකෝ', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦚', name: 'කොළ මොනරා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🕊️', name: 'සුදු පරෙවියා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🦢', name: 'කළු හංසයා', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },
    { emoji: '🐓', name: 'කුකුළු පොර', hint: 'කකුල් 2ක්, පියාපත් තියෙනවා' },

    // ================== FLYING INSECTS (6 legs, wings) ==================
    { emoji: '🦋', name: 'සමනලයා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🐝', name: 'මී මැස්සා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🐞', name: 'ලේඩි බග්', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🦟', name: 'මදුරුවා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🦗', name: 'පළඟැටියා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🐝', name: 'බම්බල් බී', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🦋', name: 'රාත්‍රී සමනලයා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🪰', name: 'මැස්සා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🪲', name: 'කුරුමිණියා', hint: 'කකුල් 6ක්, පියාඹනවා' },
    { emoji: '🦗', name: 'ක්‍රිකට්', hint: 'කකුල් 6ක්, පියාඹනවා' },

    // ================== CRAWLING INSECTS (6 legs, crawls) ==================
    { emoji: '🐜', name: 'කුහුඹුවා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🐛', name: 'දළඹුවා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🪳', name: 'කැරපොත්තා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🪲', name: 'ගෝමරයා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🐞', name: 'කුඩිත්තා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🪳', name: 'ජපන් කැරපොත්තා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🐜', name: 'සුදු කුහුඹුවා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🪲', name: 'කුරුමිණියා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🐛', name: 'කොළ දළඹුවා', hint: 'කකුල් 6ක්, බඩගානවා' },
    { emoji: '🪳', name: 'අමෙරිකානු කැරපොත්තා', hint: 'කකුල් 6ක්, බඩගානවා' },

    // ================== ARACHNIDS (8 legs) ==================
    { emoji: '🕷️', name: 'මකුළුවා', hint: 'කකුල් 8ක් තියෙනවා' },
    { emoji: '🦂', name: 'ගෝනුස්සා', hint: 'කකුල් 8ක් තියෙනවා' },
    { emoji: '🕷️', name: 'ටාරන්ටුලා', hint: 'කකුල් 8ක් තියෙනවා' },
    { emoji: '🦂', name: 'කළු ගෝනුස්සා', hint: 'කකුල් 8ක් තියෙනවා' },

    // ================== REPTILES & AMPHIBIANS (4 legs, water/land) ==================
    { emoji: '🐊', name: 'කිඹුලා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🐢', name: 'ඉබ්බා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🐸', name: 'ගෙම්බා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🦎', name: 'කටුස්සා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🐊', name: 'ඇලිගේටර්', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🦎', name: 'චැමේලියන්', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🐢', name: 'කැස්බෑවා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },
    { emoji: '🦎', name: 'ඉගුවානා', hint: 'කකුල් 4ක්, ජලයේ සහ ගොඩබිම ජීවත් වෙනවා' },

    // ================== AQUATIC / FISH (No legs, water) ==================
    { emoji: '🐟', name: 'මාළුවා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐠', name: 'ට්රොපිකල් මාළු', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐡', name: 'පුම්ප මාළුවා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦈', name: 'මෝරා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐬', name: 'ඩොල්ෆින්', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐳', name: 'තල්මසා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐋', name: 'හම්ප්බැක් තල්මසා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦑', name: 'දැල්ලා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐙', name: 'බූවල්ලා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦐', name: 'ඉස්සා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦀', name: 'කකුළුවා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦞', name: 'පොකිරිස්සා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐠', name: 'ගෝල්ඩ් ෆිෂ්', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🐡', name: 'පෆර් ෆිෂ්', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },
    { emoji: '🦈', name: 'හැම්මර්හෙඩ් මෝරා', hint: 'ජලයේ ජීවත් වෙනවා, කකුල් නැහැ' },

    // ================== SNAKES & WORMS (No legs, crawl) ==================
    { emoji: '🐍', name: 'නාගයා', hint: 'කකුල් නැහැ, බඩගානවා' },
    { emoji: '🐍', name: 'පොළොංගා', hint: 'කකුල් නැහැ, බඩගානවා' },
    { emoji: '🐍', name: 'පිණුම් නාගයා', hint: 'කකුල් නැහැ, බඩගානවා' },
    { emoji: '🐍', name: 'ඇනකොන්ඩා', hint: 'කකුල් නැහැ, බඩගානවා' },
    { emoji: '🪱', name: 'පණුවා', hint: 'කකුල් නැහැ, බඩගානවා' }
];

let players = [];
let impostorIndex = null;
let viewedPlayers = [];
let currentAnimalIndex = null;
let previousAnimalIndex = null;
let gameStarted = false;
let allViewed = false;
let eliminatedPlayers = [];
let votes = {};
let gameOver = false;
let votingInProgress = false;

// ====== Step 2: Go to Names Input ======
function goToStep2() {
    const count = parseInt(document.getElementById('playerCount').value);
    if (count < 3 || count > 20) {
        alert('කරුණාකර 3-20 අතර ගණනක් ඇතුළත් කරන්න!');
        return;
    }
    
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    
    const container = document.getElementById('nameInputs');
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'name-input';
        input.placeholder = `සෙල්ලම්කාරයා ${i + 1} ගේ නම`;
        input.id = `name-${i}`;
        container.appendChild(input);
    }
}

// ====== Start Game ======
function startGame() {
    const count = parseInt(document.getElementById('playerCount').value);
    players = [];
    
    for (let i = 0; i < count; i++) {
        const nameInput = document.getElementById(`name-${i}`);
        const name = nameInput.value.trim() || `ක්‍රීඩක ${i + 1}`;
        players.push({ name });
    }
    
    impostorIndex = Math.floor(Math.random() * players.length);
    gameStarted = true;
    viewedPlayers = [];
    eliminatedPlayers = [];
    allViewed = false;
    gameOver = false;
    votingInProgress = false;
    previousAnimalIndex = null;
    currentAnimalIndex = getRandomAnimalIndex();
    
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'block';
    document.getElementById('resetAnimalBtnContainer').style.display = 'none';
    document.getElementById('voteBtnContainer').style.display = 'none';
    
    renderPlayers();
    document.getElementById('animalDisplay').innerHTML = '';
    document.getElementById('hintDisplay').innerHTML = '';
    updateGameStatus();
}

// ====== Get Random Animal (never repeats consecutively) ======
function getRandomAnimalIndex() {
    if (animals.length === 0) return 0;
    if (animals.length === 1) return 0;
    
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * animals.length);
    } while (newIndex === previousAnimalIndex);
    
    previousAnimalIndex = newIndex;
    return newIndex;
}

// ====== Render Players ======
function renderPlayers() {
    const container = document.getElementById('playerList');
    container.innerHTML = '';
    
    const activePlayers = players.filter((_, index) => !eliminatedPlayers.includes(index));
    
    if (activePlayers.length === 0) {
        container.innerHTML = '<div style="color:#e94560; font-size:20px;">සියලුම ක්‍රීඩකයන් ඉවත් වී ඇත!</div>';
        return;
    }
    
    activePlayers.forEach((player) => {
        const originalIndex = players.indexOf(player);
        const card = document.createElement('div');
        card.className = 'player-card';
        if (viewedPlayers.includes(originalIndex)) {
            card.classList.add('viewed');
        }
        if (eliminatedPlayers.includes(originalIndex)) {
            card.classList.add('eliminated');
        }
        card.textContent = player.name;
        
        card.addEventListener('click', () => {
            if (!gameStarted || gameOver || votingInProgress) return;
            if (eliminatedPlayers.includes(originalIndex)) {
                alert('⚠️ මේ කෙනා සෙල්ලමෙන් ඉවත් වෙලා!');
                return;
            }
            if (viewedPlayers.includes(originalIndex)) {
                alert('⚠️ මේ කෙනා දැනටමත් බලාගෙන ඉවරයි!');
                return;
            }
            showPopup(originalIndex);
        });
        
        container.appendChild(card);
    });
    
    const activeCount = players.filter((_, idx) => !eliminatedPlayers.includes(idx)).length;
    const canVote = activeCount >= 3;
    
    if (viewedPlayers.length === activeCount && viewedPlayers.length > 0 && !gameOver && !votingInProgress && canVote) {
        document.getElementById('voteBtnContainer').style.display = 'block';
        document.getElementById('gameStatus').innerHTML = '🗳️ දැන් ඡන්දය දෙන්න පුළුවන්!';
    } else if (activeCount === 0) {
        document.getElementById('gameStatus').innerHTML = '😵 සියලුම ක්‍රීඩකයන් ඉවත් වී ඇත!';
    } else if (activeCount <= 2 && !gameOver) {
        document.getElementById('gameStatus').innerHTML = '⚠️ Imposter සොයාගැනීමට නොහැකී උනා. Imposter දිනුම්';
        document.getElementById('voteBtnContainer').style.display = 'none';
    }
}

// ====== Update Game Status ======
function updateGameStatus() {
    const activeCount = players.filter((_, idx) => !eliminatedPlayers.includes(idx)).length;
    if (gameOver) return;
    if (votingInProgress) {
        document.getElementById('gameStatus').innerHTML = '🗳️ ඡන්ද විමසීම පවතී...';
        return;
    }
    if (activeCount === 0) {
        document.getElementById('gameStatus').innerHTML = '😵 සියලුම ක්‍රීඩකයන් ඉවත් වී ඇත!';
        return;
    }
    if (activeCount <= 2) {
        document.getElementById('gameStatus').innerHTML = '⚠️ ක්‍රීඩකයන් 2 දෙනෙක් පමණයි! ඡන්ද අවස්ථා නැත. "නැවත ආරම්භ කරන්න" ඔබන්න.';
        document.getElementById('voteBtnContainer').style.display = 'none';
        return;
    }
    
    const viewedCount = viewedPlayers.length;
    if (viewedCount < activeCount) {
        document.getElementById('gameStatus').innerHTML = `🔍 හැමෝම සතා බලනකම් ඉන්න... (${viewedCount}/${activeCount})`;
    } else if (viewedCount === activeCount && activeCount >= 3) {
        document.getElementById('gameStatus').innerHTML = '🗳️ දැන් ඡන්දය දෙන්න පුළුවන්!';
        document.getElementById('voteBtnContainer').style.display = 'block';
    }
}

// ====== Show Popup ======
function showPopup(index) {
    const popup = document.getElementById('popup');
    const content = document.getElementById('popupContent');
    
    const animal = animals[currentAnimalIndex];
    const player = players[index];
    
    let html = `<h2 style="color:#f5a623;">${player.name}</h2>`;
    
    if (index === impostorIndex) {
        html += `<div style="font-size:24px; margin:20px 0; color: #e94560;">❓ සතා අනුමාන කරන්න!</div>`;
        html += `<div class="impostor-badge">🎭 Impostor</div>`;
        html += `<div style="margin-top:20px;">`;
        html += `<div style="padding:20px; background:rgba(79,195,247,0.1); border-radius:20px; border:2px solid #4fc3f7;">`;
        html += `<div style="font-size:16px; color:#aaa;">🔍 හින්ට් එක:</div>`;
        html += `<div style="font-size:20px; margin-top:10px;">${animal.hint}</div>`;
        html += `</div></div>`;
    } else {
        html += `<div class="animal-icon">${animal.emoji}</div>`;
        html += `<div style="font-size:24px; margin:10px 0;">${animal.name}</div>`;
    }
    
    content.innerHTML = html;
    popup.style.display = 'block';
    
    if (!viewedPlayers.includes(index)) {
        viewedPlayers.push(index);
        renderPlayers();
        updateGameStatus();
    }
}

// ====== Close Popup ======
function closePopup() {
    document.getElementById('popup').style.display = 'none';
}

// ====== Close popup when clicking outside ======
window.onclick = function(event) {
    const popup = document.getElementById('popup');
    if (event.target === popup) {
        popup.style.display = 'none';
    }
    const voteModal = document.getElementById('voteModal');
    if (event.target === voteModal) {
        voteModal.style.display = 'none';
        votingInProgress = false;
        updateGameStatus();
    }
};
// ============================================
// PART 2: Voting & Reset Functions
// ============================================

// ====== Start Voting ======
function startVoting() {
    if (gameOver || votingInProgress) return;
    
    const activePlayers = players.filter((_, index) => !eliminatedPlayers.includes(index));
    if (activePlayers.length < 3) {
        alert('ඡන්දය දෙන්න අවම වශයෙන් ක්‍රීඩකයන් 3 දෙනෙක් විය යුතුය!');
        return;
    }
    
    votingInProgress = true;
    document.getElementById('voteBtnContainer').style.display = 'none';
    document.getElementById('voteModal').style.display = 'block';
    updateGameStatus();
    votes = {};
    showNextVoter();
}

// ====== Show Next Voter ======
function showNextVoter() {
    const activeVoters = players.filter((_, idx) => !eliminatedPlayers.includes(idx) && !votes.hasOwnProperty(idx));
    
    if (activeVoters.length === 0) {
        calculateVotes();
        return;
    }
    
    const currentVoterPlayer = activeVoters[0];
    const voterIndex = players.indexOf(currentVoterPlayer);
    document.getElementById('voterName').innerHTML = `👤 ${currentVoterPlayer.name} - ඔබේ ඡන්දය දෙන්න`;
    
    const container = document.getElementById('voteOptions');
    container.innerHTML = '';
    
    const candidates = players.filter((_, idx) => !eliminatedPlayers.includes(idx) && idx !== voterIndex);
    
    if (candidates.length === 0) {
        alert('ඡන්දය දෙන්න කිසිවෙක් නැත!');
        closeVoteModal();
        votingInProgress = false;
        updateGameStatus();
        return;
    }
    
    candidates.forEach((player) => {
        const originalIndex = players.indexOf(player);
        const btn = document.createElement('button');
        btn.className = 'vote-option';
        btn.textContent = player.name;
        btn.dataset.index = originalIndex;
        btn.addEventListener('click', function() {
            document.querySelectorAll('.vote-option').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
        container.appendChild(btn);
    });
}

// ====== Submit Vote ======
function submitVote() {
    const selected = document.querySelector('.vote-option.selected');
    if (!selected) {
        alert('කරුණාකර කෙනෙක් තෝරාගන්න!');
        return;
    }
    
    const activeVoters = players.filter((_, idx) => !eliminatedPlayers.includes(idx) && !votes.hasOwnProperty(idx));
    if (activeVoters.length === 0) {
        calculateVotes();
        return;
    }
    
    const voterIndex = players.indexOf(activeVoters[0]);
    const votedIndex = parseInt(selected.dataset.index);
    votes[voterIndex] = votedIndex;
    
    const activePlayers = players.filter((_, idx) => !eliminatedPlayers.includes(idx));
    if (Object.keys(votes).length === activePlayers.length) {
        calculateVotes();
    } else {
        alert('✅ ඔබේ ඡන්දය සටහන් විය!');
        document.getElementById('voteModal').style.display = 'none';
        setTimeout(() => {
            document.getElementById('voteModal').style.display = 'block';
            document.querySelectorAll('.vote-option').forEach(b => b.classList.remove('selected'));
            showNextVoter();
        }, 500);
    }
}

// ====== Calculate Votes ======
function calculateVotes() {
    const voteCount = {};
    let maxVotes = 0;
    let maxPlayer = null;
    let tie = false;
    
    Object.values(votes).forEach(votedIndex => {
        if (eliminatedPlayers.includes(votedIndex)) return;
        voteCount[votedIndex] = (voteCount[votedIndex] || 0) + 1;
        if (voteCount[votedIndex] > maxVotes) {
            maxVotes = voteCount[votedIndex];
            maxPlayer = votedIndex;
            tie = false;
        } else if (voteCount[votedIndex] === maxVotes) {
            tie = true;
        }
    });
    
    const resultModal = document.getElementById('resultModal');
    const title = document.getElementById('resultTitle');
    const content = document.getElementById('resultContent');
    
    let resultHtml = '<div style="margin:20px 0;"><h3 style="color:#f5a623;">📊 ඡන්ද ප්‍රතිඵල</h3>';
    if (Object.keys(voteCount).length === 0) {
        resultHtml += '<div style="padding:10px;">කිසිදු ඡන්දයක් ලැබී නැත!</div>';
    } else {
        for (const [index, count] of Object.entries(voteCount)) {
            if (!eliminatedPlayers.includes(parseInt(index))) {
                resultHtml += `<div style="padding:10px; margin:5px; background:rgba(255,255,255,0.1); border-radius:10px;">
                    ${players[parseInt(index)].name}: ${count} ඡන්ද</div>`;
            }
        }
    }
    resultHtml += '</div>';
    
    if (maxPlayer !== null && eliminatedPlayers.includes(maxPlayer)) {
        maxPlayer = null;
    }
    
    const activePlayers = players.filter((_, idx) => !eliminatedPlayers.includes(idx));
    
    if (!tie && maxPlayer !== null && maxVotes > 0) {
        if (maxPlayer === impostorIndex) {
            // ✅ IMPOSTOR CAUGHT! Crew wins
            title.textContent = '🎉 සෙල්ලම ජයයි!';
            title.style.color = '#4fc3f7';
            resultHtml += `<div style="font-size:24px; color:#4fc3f7;">✅ ඔබ Impostor එකා හොයාගත්තා!</div>`;
            resultHtml += `<div style="font-size:20px; margin-top:10px;">🎭 Impostor: ${players[impostorIndex].name}</div>`;
            gameOver = true;
            document.getElementById('voteBtnContainer').style.display = 'none';
            votingInProgress = false;
            document.getElementById('resetAnimalBtnContainer').style.display = 'none';
        } else {
            // ❌ Wrong person eliminated
            eliminatedPlayers.push(maxPlayer);
            title.textContent = '😢 වැරදි කෙනෙක් ඉවත් වුණා!';
            title.style.color = '#e94560';
            resultHtml += `<div style="font-size:20px; color:#e94560;">❌ ${players[maxPlayer].name} සෙල්ලමෙන් ඉවත් වුණා!</div>`;
            
            // Update player list to show elimination
            renderPlayers();
            updateGameStatus();
            
            const remainingPlayers = players.filter((_, idx) => !eliminatedPlayers.includes(idx));
            
            // Check game over conditions
            if (remainingPlayers.length === 1 && remainingPlayers[0] === players[impostorIndex]) {
                // ✅ IMPOSTOR WINS! (Only impostor left)
                gameOver = true;
                title.textContent = '🎭 Impostor ජයග්‍රහණය කළා!';
                title.style.color = '#e94560';
                resultHtml += `<div style="font-size:24px; color:#e94560;">😈 Impostor එකා ජයග්‍රහණය කළා!</div>`;
                document.getElementById('voteBtnContainer').style.display = 'none';
                document.getElementById('resetAnimalBtnContainer').style.display = 'none';
                votingInProgress = false;
            } else if (remainingPlayers.length <= 2) {
                // ✅ TIE - 2 players left, no more voting
                gameOver = true;
                title.textContent = '🤝 සෙල්ලම සමානයි! (Tie)';
                title.style.color = '#f5a623';
                resultHtml += `<div style="font-size:24px; color:#f5a623;">😐 Imposter සොයාගැනීමට නොහැකී උනා. Imposter දිනුම්.</div>`;
                resultHtml += `<div style="font-size:20px; margin-top:10px;">🎭 Impostor: ${players[impostorIndex].name}</div>`;
            gameOver = true;
                document.getElementById('voteBtnContainer').style.display = 'none';
                document.getElementById('resetAnimalBtnContainer').style.display = 'none';
                votingInProgress = false;
            } else if (remainingPlayers.length >= 3) {
                // ✅ NEW VOTING ROUND ONLY - NO ANIMAL CHANGE, NO IMPOSTOR CHANGE!
                votingInProgress = false;
                resultHtml += `<div style="font-size:18px; margin-top:10px;">🔄 ඉතිරි ක්‍රීඩකයින් ${remainingPlayers.length} දෙනෙක්. නව ඡන්ද වටයක් ආරම්භ වෙයි...</div>`;
                setTimeout(() => {
                    // ✅ This function: keeps animal, keeps impostor, resets only votes and viewed
                    resetForNewVotingRound();
                    closeResultModal();
                    closeVoteModal();
                }, 600000);
            }
        }
    } else {
        // Tie or no votes
        if (activePlayers.length >= 3) {
            title.textContent = '🤝 ඡන්ද ගණන සමානයි!';
            title.style.color = '#f5a623';
            resultHtml += `<div style="font-size:20px;">කිසිවෙකුත් ඉවත් නොවෙයි. නව ඡන්ද වටයක් ආරම්භ වෙයි...</div>`;
            votingInProgress = false;
            setTimeout(() => {
                // ✅ This function: keeps animal, keeps impostor, resets only votes and viewed
                resetForNewVotingRound();
                closeResultModal();
                closeVoteModal();
            }, 600000);
        } else {
            gameOver = true;
            title.textContent = '🤝 සෙල්ලම සමානයි! (Tie)';
            title.style.color = '#f5a623';
            resultHtml += `<div style="font-size:24px; color:#f5a623;">😐 ක්‍රීඩකයන් 2 දෙනෙක් පමණයි!</div>`;
            document.getElementById('voteBtnContainer').style.display = 'none';
            votingInProgress = false;
        }
    }
    
    content.innerHTML = resultHtml;
    resultModal.style.display = 'block';
    document.getElementById('voteModal').style.display = 'none';
    document.getElementById('voteBtnContainer').style.display = 'none';
}

// ======================================================
// ✅ resetForNewVotingRound() 
//    - NO ANIMAL CHANGE
//    - NO IMPOSTOR CHANGE
//    - ONLY resets votes and viewed players
//    - Called after elimination or tie (3+ players left)
// ======================================================
function resetForNewVotingRound() {
    // Reset viewed players (everyone needs to see the SAME animal again)
    viewedPlayers = [];
    allViewed = false;
    
    // ✅ KEEP eliminated players (they stay out)
    // eliminatedPlayers array stays as is
    
    // ✅ KEEP the SAME animal (NO CHANGE!)
    // currentAnimalIndex stays the same
    
    // ✅ KEEP the SAME impostor (NO CHANGE!)
    // impostorIndex stays the same
    
    // Reset votes only
    votes = {};
    votingInProgress = false;
    gameOver = false;
    
    // Reset UI - but KEEP animal display hidden
    document.getElementById('resetAnimalBtnContainer').style.display = 'none';
    document.getElementById('voteBtnContainer').style.display = 'none';
    document.getElementById('animalDisplay').innerHTML = '';
    document.getElementById('hintDisplay').innerHTML = '';
    document.getElementById('gameStatus').innerHTML = '';
    
    // Re-render players (shows remaining players, all as "viewed" status cleared)
    renderPlayers();
    updateGameStatus();
    
    // ✅ IMPORTANT: Since everyone already saw the animal,
    // we should auto-show the vote button if all active players are "viewed"
    const activeCount = players.filter((_, idx) => !eliminatedPlayers.includes(idx)).length;
    if (activeCount >= 3 && !gameOver) {
        // All players are considered "viewed" because they already saw the animal
        // So we can show vote button immediately
        viewedPlayers = players.map((_, idx) => idx).filter(idx => !eliminatedPlayers.includes(idx));
        renderPlayers();
        updateGameStatus();
    }
}

// ======================================================
// ✅ resetForNewRound() 
//    - BRINGS NEW ANIMAL
//    - BRINGS NEW IMPOSTOR
//    - BRINGS BACK all eliminated players
//    - Called ONLY by "නැවත ආරම්භ කරන්න" button
// ======================================================
function resetForNewRound() {
    // Reset viewed players
    viewedPlayers = [];
    allViewed = false;
    
    // ✅ BRING BACK all eliminated players
    eliminatedPlayers = [];
    
    // ✅ NEW random animal (different from previous)
    currentAnimalIndex = getRandomAnimalIndex();
    
    // ✅ NEW impostor from ALL players
    if (players.length > 0) {
        const randomIndex = Math.floor(Math.random() * players.length);
        impostorIndex = randomIndex;
    }
    
    // Reset votes
    votes = {};
    votingInProgress = false;
    gameOver = false;
    
    // Reset UI
    document.getElementById('resetAnimalBtnContainer').style.display = 'none';
    document.getElementById('voteBtnContainer').style.display = 'none';
    document.getElementById('animalDisplay').innerHTML = '';
    document.getElementById('hintDisplay').innerHTML = '';
    document.getElementById('gameStatus').innerHTML = '';
    
    // Re-render players
    renderPlayers();
    updateGameStatus();
}

// ====== Close Result Modal ======
function closeResultModal() {
    document.getElementById('resultModal').style.display = 'none';
}

// ====== Close Vote Modal ======
function closeVoteModal() {
    document.getElementById('voteModal').style.display = 'none';
    votingInProgress = false;
    updateGameStatus();
}

// ====== Reset Game with Warning - FULL RESET (Home button only) ======
function resetGameWithWarning() {
    if (confirm('⚠️ ඔබට සෙල්ලම සම්පූර්ණයෙන්ම නැවත ආරම්භ කරන්න ඕනද? සියලු ප්‍රගතිය නැති වෙයි!')) {
        players = [];
        impostorIndex = null;
        viewedPlayers = [];
        currentAnimalIndex = null;
        previousAnimalIndex = null;
        gameStarted = false;
        allViewed = false;
        eliminatedPlayers = [];
        votes = {};
        gameOver = false;
        votingInProgress = false;
        
        document.getElementById('step3').style.display = 'none';
        document.getElementById('step2').style.display = 'none';
        document.getElementById('step1').style.display = 'block';
        document.getElementById('resetAnimalBtnContainer').style.display = 'none';
        document.getElementById('voteBtnContainer').style.display = 'none';
        document.getElementById('playerCount').value = 3;
        document.getElementById('nameInputs').innerHTML = '';
        document.getElementById('playerList').innerHTML = '';
        document.getElementById('animalDisplay').innerHTML = '';
        document.getElementById('hintDisplay').innerHTML = '';
        document.getElementById('gameStatus').innerHTML = '';
        closePopup();
        closeVoteModal();
        closeResultModal();
    }
}

// ====== Go Home ======
function goHome() {
    if (confirm('🏠 හෝම් පිටුවට යන්න? සියලු දත්ත රීසෙට් වෙයි!')) {
        resetGameWithWarning();
    }
}
