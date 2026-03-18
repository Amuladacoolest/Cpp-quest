const realms = [
  {
    id: "hollow-terminal",
    name: "Hollow Terminal",
    icon: "☾",
    unlockLevel: 1,
    bossName: "The Echo Warden",
    summary: "Start from zero: output, syntax, variables, and simple input.",
    codex: [
      { term: "#include <iostream>", text: "Adds the input/output stream library so you can use cout and cin." },
      { term: "cout", text: "Prints output to the screen." },
      { term: "cin", text: "Reads input from the user." },
      { term: "int / double / string", text: "Common data types for whole numbers, decimals, and text." },
    ],
    lessons: [
      {
        id: "hello-output",
        title: "Speak to the Console",
        concept: "Printing text with cout",
        objective: "Write a line that prints text to the screen.",
        notes: [
          "C++ programs often begin with #include <iostream> and use std::cout for output.",
          "A statement usually ends with a semicolon.",
          "You can print words inside double quotes.",
        ],
        example: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, world!";\n  return 0;\n}',
        challenges: [
          {
            id: "hello-typed-1",
            type: "typed",
            prompt: "Type the exact line that prints Hello, adventurer!",
            starter: 'cout << "";'
,
            expected: 'cout << "Hello, adventurer!";',
            hint: "Use cout, <<, double quotes, and finish with a semicolon.",
            explain: "cout sends text to the screen. The text itself goes inside quotes.",
            xp: 12,
          },
          {
            id: "hello-typed-2",
            type: "typed",
            prompt: "Inside main(), write one line that prints C++ is fun",
            starter: '',
            expectedContains: ['cout', '"C++ is fun"', ';'],
            hint: "You do not need the whole program. Only the output line.",
            explain: "As long as the line contains cout, the text, and a semicolon, it is accepted.",
            xp: 14,
          },
          {
            id: "hello-mcq",
            type: "mcq",
            prompt: "What does cout do?",
            choices: ["Runs the whole program", "Prints output", "Creates a variable", "Checks if statements"],
            answer: 1,
            hint: "Think about what appears on the screen.",
            explain: "cout is used for output.",
            xp: 6,
          },
        ],
      },
      {
        id: "variables-basics",
        title: "Forge Your First Variables",
        concept: "Storing values in memory",
        objective: "Create and use int, double, and string variables.",
        notes: [
          "A variable gives a name to data so you can reuse it later.",
          "int stores whole numbers. double stores decimals. string stores text.",
          "You can declare a variable and assign a value at the same time.",
        ],
        example: 'int level = 1;\ndouble health = 92.5;\nstring hero = "Mira";\ncout << hero << " reached level " << level;',
        challenges: [
          {
            id: "var-typed-1",
            type: "typed",
            prompt: "Create an int variable named age and give it the value 18.",
            starter: '',
            expected: 'int age = 18;',
            hint: "Type, name, equals sign, value, semicolon.",
            explain: "This declares an integer called age with the value 18.",
            xp: 14,
          },
          {
            id: "var-typed-2",
            type: "typed",
            prompt: "Write one line that creates a string called city with the value Montreal.",
            starter: '',
            expectedContains: ['string', 'city', '"Montreal"', ';'],
            hint: "Text values must be in double quotes.",
            explain: "A string stores text, so Montreal needs quotes.",
            xp: 14,
          },
        ],
      },
    ],
  },
  {
    id: "branching-catacombs",
    name: "Branching Catacombs",
    icon: "⚚",
    unlockLevel: 2,
    bossName: "The Forked Judge",
    summary: "Decisions, comparisons, booleans, and if / else.",
    codex: [
      { term: "if", text: "Runs code only when a condition is true." },
      { term: "else", text: "Runs when the if condition is false." },
      { term: "==, !=, >, <", text: "Comparison operators used in conditions." },
    ],
    lessons: [
      {
        id: "if-basics",
        title: "Choose the Safe Path",
        concept: "if statements",
        objective: "Use conditions to control which code runs.",
        notes: [
          "An if statement checks whether a condition is true.",
          "Curly braces group the code that should run.",
          "You can compare numbers or variables with operators like > and ==.",
        ],
        example: 'if (score >= 10) {\n  cout << "Unlocked";\n} else {\n  cout << "Keep training";\n}',
        challenges: [
          {
            id: "if-typed-1",
            type: "typed",
            prompt: "Write an if statement that prints \"Adult\" if age is greater than or equal to 18.",
            starter: 'if () {\n  \n}',
            expectedContains: ['if', 'age >= 18', 'cout', '"Adult"'],
            hint: "Put the condition inside parentheses after if.",
            explain: "The condition age >= 18 checks whether the person is an adult.",
            xp: 18,
          },
          {
            id: "if-mcq",
            type: "mcq",
            prompt: "Which operator checks equality?",
            choices: ['=', '==', '!=', '>='],
            answer: 1,
            hint: "One equals sign assigns. Two compares.",
            explain: "== checks whether two values are equal.",
            xp: 6,
          },
        ],
      },
    ],
  },
  {
    id: "looping-woods",
    name: "Looping Woods",
    icon: "♲",
    unlockLevel: 3,
    bossName: "The Endless Stag",
    summary: "Repeat code with for and while loops.",
    codex: [
      { term: "for loop", text: "Best when you know how many times to repeat." },
      { term: "while loop", text: "Repeats while a condition stays true." },
      { term: "i++", text: "Adds 1 to a variable, often used in loops." },
    ],
    lessons: [
      {
        id: "for-loop",
        title: "March of Repetition",
        concept: "for loops",
        objective: "Repeat actions a fixed number of times.",
        notes: [
          "A for loop has setup, condition, and update parts.",
          "The loop keeps running while the condition stays true.",
          "Use a counter like i to track repetition.",
        ],
        example: 'for (int i = 0; i < 3; i++) {\n  cout << i;\n}',
        challenges: [
          {
            id: "for-typed-1",
            type: "typed",
            prompt: "Write a for loop that prints the numbers 1 to 3 using cout << i;",
            starter: 'for () {\n  \n}',
            expectedContains: ['for', 'int i = 1', 'i <= 3', 'i++', 'cout << i;'],
            hint: "Start at 1 and stop when i is 3.",
            explain: "The loop begins at 1 and repeats until i becomes greater than 3.",
            xp: 20,
          },
        ],
      },
    ],
  },
  {
    id: "function-forge",
    name: "Function Forge",
    icon: "⚒",
    unlockLevel: 4,
    bossName: "The Iron Caller",
    summary: "Create reusable functions and pass values to them.",
    codex: [
      { term: "function", text: "A reusable block of code that does a task." },
      { term: "parameter", text: "A variable in the function definition that receives a value." },
      { term: "return", text: "Sends a value back from a function." },
    ],
    lessons: [
      {
        id: "functions",
        title: "Call the Forge",
        concept: "functions",
        objective: "Write and call basic functions.",
        notes: [
          "Functions help organize code into reusable pieces.",
          "A function can take parameters as input.",
          "A function with an int return type must return an int value.",
        ],
        example: 'int add(int a, int b) {\n  return a + b;\n}',
        challenges: [
          {
            id: "func-typed-1",
            type: "typed",
            prompt: "Write a function header for a function named greet that returns nothing and takes no parameters.",
            starter: '',
            expectedContains: ['void greet()', '{'],
            hint: "A function that returns nothing uses void.",
            explain: "void greet() declares a function named greet that returns no value.",
            xp: 22,
          },
          {
            id: "func-typed-2",
            type: "typed",
            prompt: "Inside a function body, write the return statement that sends back the sum of a and b.",
            starter: '',
            expected: 'return a + b;',
            hint: "Use the return keyword.",
            explain: "return a + b; sends the result back to the caller.",
            xp: 20,
          },
        ],
      },
    ],
  },
  {
    id: "vector-vault",
    name: "Vector Vault",
    icon: "◫",
    unlockLevel: 5,
    bossName: "The Collector of Lists",
    summary: "Store many values with vectors and loop through them.",
    codex: [
      { term: "vector", text: "A dynamic array that can grow and shrink." },
      { term: "push_back", text: "Adds a new value to the end of a vector." },
      { term: "size()", text: "Returns how many items are in a vector." },
    ],
    lessons: [
      {
        id: "vectors",
        title: "The Living List",
        concept: "vectors",
        objective: "Create vectors, add items, and access elements.",
        notes: [
          "Vectors are useful when you want to store many values together.",
          "Include <vector> to use them.",
          "Index 0 is the first item.",
        ],
        example: 'vector<int> scores = {10, 20, 30};\nscores.push_back(40);\ncout << scores[0];',
        challenges: [
          {
            id: "vec-typed-1",
            type: "typed",
            prompt: "Write a line that creates a vector of int named scores.",
            starter: '',
            expectedContains: ['vector<int>', 'scores'],
            hint: "The type goes inside angle brackets.",
            explain: "vector<int> scores; creates an empty vector of integers.",
            xp: 24,
          },
        ],
      },
    ],
  },
  {
    id: "oath-hall",
    name: "Oath Hall",
    icon: "♜",
    unlockLevel: 6,
    bossName: "The Class Sovereign",
    summary: "Object-oriented programming: classes, objects, constructors.",
    codex: [
      { term: "class", text: "A blueprint for creating objects." },
      { term: "object", text: "An instance of a class." },
      { term: "constructor", text: "A special function that runs when an object is created." },
    ],
    lessons: [
      {
        id: "classes",
        title: "Forge a Class",
        concept: "classes and objects",
        objective: "Understand how classes group data and behavior together.",
        notes: [
          "A class can contain variables and functions.",
          "Objects are made from classes.",
          "public: lets other code access members below it.",
        ],
        example: 'class Player {\npublic:\n  string name;\n  void greet() {\n    cout << name;\n  }\n};',
        challenges: [
          {
            id: "class-typed-1",
            type: "typed",
            prompt: "Write the first line of a class definition for a class named Player.",
            starter: '',
            expected: 'class Player {',
            hint: "Use the class keyword followed by the class name.",
            explain: "This begins the definition of a class named Player.",
            xp: 26,
          },
        ],
      },
    ],
  },
  {
    id: "pointer-abyss",
    name: "Pointer Abyss",
    icon: "☗",
    unlockLevel: 7,
    bossName: "The Memory Serpent",
    summary: "Pointers, addresses, dereferencing, and safer mental models.",
    codex: [
      { term: "&", text: "Gets the address of a variable in some contexts." },
      { term: "*", text: "Used for pointer declaration and dereferencing." },
      { term: "pointer", text: "A variable that stores a memory address." },
    ],
    lessons: [
      {
        id: "pointers",
        title: "Gaze into Memory",
        concept: "pointers",
        objective: "Understand addresses and basic pointer syntax.",
        notes: [
          "A pointer stores an address rather than a normal value.",
          "&value gets the address of value.",
          "*ptr can access the value stored at the pointed location.",
        ],
        example: 'int hp = 100;\nint* ptr = &hp;\ncout << *ptr;',
        challenges: [
          {
            id: "ptr-typed-1",
            type: "typed",
            prompt: "Write a line that declares a pointer to int named ptr.",
            starter: '',
            expectedContains: ['int*', 'ptr'],
            hint: "Use int*, then the variable name.",
            explain: "int* ptr; declares a pointer that can store the address of an int.",
            xp: 28,
          },
        ],
      },
    ],
  },
];

const achievements = [
  { id: "first-blood", title: "First Incantation", text: "Solve your first typed challenge.", check: s => s.typedWins >= 1 },
  { id: "streak-5", title: "Steady Hand", text: "Reach a streak of 5.", check: s => s.bestStreak >= 5 },
  { id: "realm-3", title: "Forest Walker", text: "Unlock the third realm.", check: s => unlockedRealmCount(s) >= 3 },
  { id: "boss-1", title: "Boss Breaker", text: "Defeat your first boss.", check: s => s.bossesDefeated >= 1 },
  { id: "typed-20", title: "Rune Scribe", text: "Win 20 typed challenges.", check: s => s.typedWins >= 20 },
];

const defaultState = {
  playerName: "",
  xp: 0,
  level: 1,
  hearts: 5,
  streak: 0,
  bestStreak: 0,
  typedWins: 0,
  bossesDefeated: 0,
  solved: {},
  achievements: {},
  selectedRealm: realms[0].id,
  options: { gentleHints: true, autoAdvance: true, focus: "typed" },
};

let state = loadState();
let currentLesson = null;
let currentChallenge = null;
let currentPractice = null;
let currentBoss = null;

const els = {
  navBtns: [...document.querySelectorAll('.nav-btn')],
  screens: [...document.querySelectorAll('.screen')],
  screenTitle: byId('screenTitle'),
  screenSubtitle: byId('screenSubtitle'),
  realmGrid: byId('realmGrid'),
  lessonRealmTag: byId('lessonRealmTag'),
  lessonTitle: byId('lessonTitle'),
  lessonProgressTag: byId('lessonProgressTag'),
  lessonContent: byId('lessonContent'),
  lessonExample: byId('lessonExample'),
  challengeCard: byId('challengeCard'),
  challengeTypeTag: byId('challengeTypeTag'),
  showExampleBtn: byId('showExampleBtn'),
  nextChallengeBtn: byId('nextChallengeBtn'),
  practiceRealmSelect: byId('practiceRealmSelect'),
  practiceTopicSelect: byId('practiceTopicSelect'),
  practiceModeSelect: byId('practiceModeSelect'),
  startPracticeBtn: byId('startPracticeBtn'),
  newPracticeBtn: byId('newPracticeBtn'),
  practiceCard: byId('practiceCard'),
  bossList: byId('bossList'),
  bossCard: byId('bossCard'),
  bossStatusBadge: byId('bossStatusBadge'),
  codexEntries: byId('codexEntries'),
  codexSearch: byId('codexSearch'),
  achievementGrid: byId('achievementGrid'),
  playerRank: byId('playerRank'),
  playerLevel: byId('playerLevel'),
  playerXP: byId('playerXP'),
  playerHearts: byId('playerHearts'),
  playerStreak: byId('playerStreak'),
  playerMastered: byId('playerMastered'),
  playerBadges: byId('playerBadges'),
  xpFill: byId('xpFill'),
  currentQuestText: byId('currentQuestText'),
  playerNameInput: byId('playerNameInput'),
  focusPreferenceSelect: byId('focusPreferenceSelect'),
  gentleHintsToggle: byId('gentleHintsToggle'),
  autoAdvanceToggle: byId('autoAdvanceToggle'),
  applyOptionsBtn: byId('applyOptionsBtn'),
  saveBtn: byId('saveBtn'),
  resetProgressBtn: byId('resetProgressBtn'),
  toast: byId('toast'),
};

init();

function init() {
  bindNav();
  bindButtons();
  renderAll();
}

function renderAll() {
  updateStats();
  renderMap();
  populatePracticeControls();
  renderBossList();
  renderCodex();
  renderAchievements();
  renderOptions();
  openRealm(state.selectedRealm);
}

function bindNav() {
  const meta = {
    map: ['World Map', 'Choose the next realm on your learning path.'],
    lesson: ['Typed Trials', 'Read the lesson, then solve typed code challenges.'],
    practice: ['Practice Grounds', 'Drill one topic repeatedly with no XP farming.'],
    boss: ['Boss Trials', 'Face a typed-code-heavy boss encounter for each realm.'],
    codex: ['Codex', 'Search clear explanations for every major topic.'],
    achievements: ['Achievements', 'Track your milestones and earned badges.'],
    options: ['Options', 'Adjust hints, auto-advance, and your player settings.'],
  };
  els.navBtns.forEach(btn => btn.addEventListener('click', () => {
    els.navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    els.screens.forEach(screen => screen.classList.remove('active'));
    byId(`screen-${btn.dataset.screen}`).classList.add('active');
    els.screenTitle.textContent = meta[btn.dataset.screen][0];
    els.screenSubtitle.textContent = meta[btn.dataset.screen][1];
  }));
}

function bindButtons() {
  els.showExampleBtn.addEventListener('click', () => els.lessonExample.classList.toggle('hidden'));
  els.nextChallengeBtn.addEventListener('click', () => openNextLessonChallenge());
  els.startPracticeBtn.addEventListener('click', () => startPractice());
  els.newPracticeBtn.addEventListener('click', () => startPractice(true));
  els.practiceRealmSelect.addEventListener('change', populatePracticeTopics);
  els.codexSearch.addEventListener('input', renderCodex);
  els.applyOptionsBtn.addEventListener('click', applyOptions);
  els.saveBtn.addEventListener('click', () => { saveState(); toast('Progress saved.'); });
  els.resetProgressBtn.addEventListener('click', () => {
    if (!confirm('Reset all progress?')) return;
    state = structuredClone(defaultState);
    saveState();
    currentLesson = null; currentChallenge = null; currentPractice = null; currentBoss = null;
    renderAll();
    toast('Progress reset.');
  });
}

function renderMap() {
  els.realmGrid.innerHTML = '';
  realms.forEach(realm => {
    const solvedCount = realm.lessons.flatMap(l => l.challenges).filter(ch => state.solved[ch.id]).length;
    const total = realm.lessons.flatMap(l => l.challenges).length;
    const unlocked = isRealmUnlocked(realm);
    const card = document.createElement('div');
    card.className = `realm-card ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div class="small-row"><span class="badge">${realm.icon} Realm ${realms.indexOf(realm) + 1}</span><span class="badge">Boss: ${realm.bossName}</span></div>
      <h4>${realm.name}</h4>
      <p>${realm.summary}</p>
      <div class="progress-mini"><div style="width:${(solvedCount / total) * 100 || 0}%"></div></div>
      <div class="small-row"><span>${solvedCount}/${total} cleared</span><span>Unlock L${realm.unlockLevel}</span></div>
      <div class="realm-footer"><button class="realm-enter-btn" ${unlocked ? '' : 'disabled'}>${unlocked ? 'Enter Realm' : 'Locked'}</button></div>
    `;
    card.querySelector('.realm-enter-btn')?.addEventListener('click', () => {
      state.selectedRealm = realm.id;
      saveState();
      openRealm(realm.id);
      switchScreen('lesson');
    });
    els.realmGrid.appendChild(card);
  });
}

function openRealm(realmId) {
  const realm = realms.find(r => r.id === realmId) || realms[0];
  state.selectedRealm = realm.id;
  const lesson = realm.lessons[0];
  currentLesson = lesson;
  currentChallenge = null;
  els.lessonRealmTag.textContent = realm.name;
  els.lessonTitle.textContent = lesson.title;
  const solvedCount = lesson.challenges.filter(ch => state.solved[ch.id]).length;
  els.lessonProgressTag.textContent = `${solvedCount} / ${lesson.challenges.length} solved`;
  els.lessonContent.innerHTML = `
    <p><strong>Concept:</strong> ${lesson.concept}</p>
    <p><strong>Goal:</strong> ${lesson.objective}</p>
    ${lesson.notes.map(n => `<div class="key-point">${n}</div>`).join('')}
  `;
  els.lessonExample.textContent = lesson.example;
  els.lessonExample.classList.add('hidden');
  els.currentQuestText.textContent = `${realm.name}: ${lesson.objective}`;
  renderLessonIdle();
}

function renderLessonIdle() {
  els.challengeTypeTag.textContent = 'Typed Code';
  els.challengeCard.className = 'challenge-card';
  els.challengeCard.innerHTML = `<div class="empty-state">Press <strong>Open Typed Trial</strong> to begin your next challenge.</div>`;
}

function openNextLessonChallenge() {
  const realm = realms.find(r => r.id === state.selectedRealm);
  if (!realm) return;
  const challenges = realm.lessons.flatMap(l => l.challenges).sort((a, b) => typeWeight(a.type) - typeWeight(b.type));
  const challenge = challenges.find(ch => !state.solved[ch.id]) || challenges[0];
  currentChallenge = challenge;
  renderChallenge(challenge, false, els.challengeCard);
}

function renderChallenge(challenge, practiceMode, container, bossContext = null) {
  container.className = 'challenge-card';
  els.challengeTypeTag.textContent = challenge.type === 'typed' ? 'Typed Code' : 'Multiple Choice';
  if (challenge.type === 'typed') {
    container.innerHTML = `
      <div class="badge">Typed Trial ${practiceMode ? '• Practice' : '• XP once only'}</div>
      <h4>${challenge.prompt}</h4>
      <div class="code-toolbar"><textarea id="typedAnswer">${challenge.starter || ''}</textarea></div>
      <div class="small-row">
        <button class="secondary-btn" id="hintBtn">Hint</button>
        <button class="primary-btn" id="submitTypedBtn">Submit Code</button>
      </div>
      <div id="hintBox" class="feedback-box hidden"></div>
      <div id="feedbackBox" class="feedback-box hidden"></div>
    `;
    container.querySelector('#hintBtn').addEventListener('click', () => {
      const hintBox = container.querySelector('#hintBox');
      hintBox.className = 'feedback-box';
      hintBox.innerHTML = `<strong>Hint</strong><div>${challenge.hint}</div>`;
    });
    container.querySelector('#submitTypedBtn').addEventListener('click', () => {
      const answer = normalizeCode(container.querySelector('#typedAnswer').value);
      const correct = checkTypedAnswer(challenge, answer);
      handleOutcome(correct, challenge, practiceMode, container, bossContext);
    });
  } else {
    container.innerHTML = `
      <div class="badge">Quick Check ${practiceMode ? '• Practice' : ''}</div>
      <h4>${challenge.prompt}</h4>
      <div class="small-row"><button class="secondary-btn" id="hintBtn">Hint</button></div>
      <div class="mcq-option-list">${challenge.choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${String.fromCharCode(65 + i)}. ${c}</button>`).join('')}</div>
      <div id="hintBox" class="feedback-box hidden"></div>
      <div id="feedbackBox" class="feedback-box hidden"></div>
    `;
    container.querySelector('#hintBtn').addEventListener('click', () => {
      const hintBox = container.querySelector('#hintBox');
      hintBox.className = 'feedback-box';
      hintBox.innerHTML = `<strong>Hint</strong><div>${challenge.hint}</div>`;
    });
    [...container.querySelectorAll('.choice-btn')].forEach(btn => btn.addEventListener('click', () => {
      const choice = Number(btn.dataset.i);
      handleOutcome(choice === challenge.answer, challenge, practiceMode, container, bossContext, choice);
    }));
  }
}

function handleOutcome(correct, challenge, practiceMode, container, bossContext, choiceIndex = null) {
  const feedbackBox = container.querySelector('#feedbackBox');
  feedbackBox.className = `feedback-box ${correct ? 'success' : 'error'}`;
  if (!correct) {
    state.hearts = Math.max(0, state.hearts - (practiceMode ? 0 : 1));
    state.streak = 0;
    feedbackBox.innerHTML = `<strong>Not quite.</strong><div>${challenge.explain}</div>`;
  } else {
    const newlySolved = !practiceMode && !state.solved[challenge.id];
    if (newlySolved) {
      state.solved[challenge.id] = true;
      state.xp += challenge.xp;
      if (challenge.type === 'typed') state.typedWins += 1;
      feedbackBox.innerHTML = `<strong>Correct.</strong><div>${challenge.explain}</div><div>+${challenge.xp} XP earned.</div>`;
    } else {
      if (challenge.type === 'typed' && practiceMode) feedbackBox.innerHTML = `<strong>Correct.</strong><div>${challenge.explain}</div><div>Practice only — no XP awarded.</div>`;
      else feedbackBox.innerHTML = `<strong>Correct.</strong><div>${challenge.explain}</div><div>This challenge already gave XP once.</div>`;
    }
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  }
  if (challenge.type === 'mcq' && choiceIndex !== null) {
    [...container.querySelectorAll('.choice-btn')].forEach((btn, i) => {
      if (i === challenge.answer) btn.classList.add('correct');
      if (i === choiceIndex && i !== challenge.answer) btn.classList.add('wrong');
      btn.disabled = true;
    });
  }
  feedbackBox.classList.remove('hidden');
  levelFromXP();
  updateAchievements();
  updateStats();
  saveState();

  if (bossContext && correct) bossContext.progress += 1;
  if (bossContext) renderBossArena(bossContext.realm);
  else openRealm(state.selectedRealm);

  if (correct && !practiceMode && state.options.autoAdvance && !bossContext) {
    setTimeout(() => {
      const realm = realms.find(r => r.id === state.selectedRealm);
      const next = realm.lessons.flatMap(l => l.challenges).sort((a, b) => typeWeight(a.type) - typeWeight(b.type)).find(ch => !state.solved[ch.id]);
      if (next) {
        currentChallenge = next;
        renderChallenge(next, false, els.challengeCard);
      }
    }, 500);
  }
}

function startPractice() {
  const realm = realms.find(r => r.id === els.practiceRealmSelect.value);
  const lesson = realm.lessons.find(l => l.id === els.practiceTopicSelect.value) || realm.lessons[0];
  const mode = els.practiceModeSelect.value;
  const pool = lesson.challenges.filter(ch => mode === 'mixed' ? true : ch.type === mode);
  const challenge = pool[Math.floor(Math.random() * pool.length)] || lesson.challenges[0];
  currentPractice = challenge;
  renderChallenge(challenge, true, els.practiceCard);
}

function populatePracticeControls() {
  els.practiceRealmSelect.innerHTML = realms.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
  els.practiceRealmSelect.value = state.selectedRealm;
  populatePracticeTopics();
}

function populatePracticeTopics() {
  const realm = realms.find(r => r.id === els.practiceRealmSelect.value) || realms[0];
  els.practiceTopicSelect.innerHTML = realm.lessons.map(l => `<option value="${l.id}">${l.title}</option>`).join('');
}

function renderBossList() {
  els.bossList.innerHTML = '';
  realms.forEach(realm => {
    const entry = document.createElement('div');
    entry.className = 'boss-entry';
    entry.innerHTML = `
      <h4>${realm.bossName}</h4>
      <p>${realm.name}</p>
      <div class="small-row"><span class="badge">${isRealmUnlocked(realm) ? 'Unlocked' : 'Locked'}</span><button class="boss-btn" ${isRealmUnlocked(realm) ? '' : 'disabled'}>Challenge</button></div>
    `;
    entry.querySelector('.boss-btn')?.addEventListener('click', () => renderBossArena(realm));
    els.bossList.appendChild(entry);
  });
}

function renderBossArena(realm) {
  const challenges = realm.lessons.flatMap(l => l.challenges);
  const typed = challenges.filter(c => c.type === 'typed').slice(0, 2);
  const mcq = challenges.find(c => c.type === 'mcq');
  const phases = [...typed, ...(mcq ? [mcq] : [])];
  if (!currentBoss || currentBoss.realm.id !== realm.id) currentBoss = { realm, progress: 0, phases };
  const phase = currentBoss.phases[currentBoss.progress];
  els.bossStatusBadge.textContent = `${realm.bossName} • Phase ${Math.min(currentBoss.progress + 1, currentBoss.phases.length)} / ${currentBoss.phases.length}`;
  if (!phase) {
    els.bossCard.className = 'challenge-card';
    els.bossCard.innerHTML = `<div class="feedback-box success"><strong>${realm.bossName} defeated.</strong><div>You cleared the realm boss trial.</div></div>`;
    state.bossesDefeated += 1;
    updateAchievements();
    saveState();
    currentBoss = null;
    return;
  }
  renderChallenge({ ...phase, xp: phase.xp + 8 }, false, els.bossCard, currentBoss);
}

function renderCodex() {
  const q = els.codexSearch.value.trim().toLowerCase();
  const entries = realms.flatMap(r => r.codex.map(c => ({ realm: r.name, ...c })));
  const filtered = !q ? entries : entries.filter(e => `${e.term} ${e.text} ${e.realm}`.toLowerCase().includes(q));
  els.codexEntries.innerHTML = filtered.map(e => `<div class="codex-entry"><div class="badge">${e.realm}</div><h4>${e.term}</h4><p>${e.text}</p></div>`).join('') || '<p class="muted">No codex entries found.</p>';
}

function renderAchievements() {
  els.achievementGrid.innerHTML = achievements.map(a => {
    const unlocked = !!state.achievements[a.id];
    return `<div class="achievement-card"><div class="badge">${unlocked ? 'Unlocked' : 'Locked'}</div><h4>${a.title}</h4><p>${a.text}</p></div>`;
  }).join('');
}

function renderOptions() {
  els.playerNameInput.value = state.playerName;
  els.focusPreferenceSelect.value = state.options.focus;
  els.gentleHintsToggle.checked = state.options.gentleHints;
  els.autoAdvanceToggle.checked = state.options.autoAdvance;
}

function applyOptions() {
  state.playerName = els.playerNameInput.value.trim();
  state.options.focus = els.focusPreferenceSelect.value;
  state.options.gentleHints = els.gentleHintsToggle.checked;
  state.options.autoAdvance = els.autoAdvanceToggle.checked;
  saveState();
  updateStats();
  toast('Options applied.');
}

function updateStats() {
  els.playerLevel.textContent = state.level;
  els.playerXP.textContent = state.xp;
  els.playerHearts.textContent = state.hearts;
  els.playerStreak.textContent = state.streak;
  els.playerMastered.textContent = state.typedWins;
  els.playerBadges.textContent = Object.keys(state.achievements).length;
  els.playerRank.textContent = state.playerName ? `${state.playerName} • ${rankName()}` : rankName();
  els.xpFill.style.width = `${Math.min(100, (state.xp % 100))}%`;
}

function updateAchievements() {
  achievements.forEach(a => {
    if (!state.achievements[a.id] && a.check(state)) {
      state.achievements[a.id] = true;
      toast(`Achievement unlocked: ${a.title}`);
    }
  });
  renderAchievements();
}

function levelFromXP() {
  state.level = Math.max(1, Math.floor(state.xp / 100) + 1);
}

function rankName() {
  if (state.level >= 8) return 'Archmage of C++';
  if (state.level >= 6) return 'Memory Knight';
  if (state.level >= 4) return 'Loop Warden';
  if (state.level >= 2) return 'Code Scribe';
  return 'Novice Scribe';
}

function isRealmUnlocked(realm) { return state.level >= realm.unlockLevel; }
function unlockedRealmCount(s) { return realms.filter(r => s.level >= r.unlockLevel).length; }
function typeWeight(t) { return t === 'typed' ? 0 : 1; }

function checkTypedAnswer(challenge, answer) {
  if (challenge.expected) return answer === normalizeCode(challenge.expected);
  if (challenge.expectedContains) return challenge.expectedContains.every(part => answer.includes(normalizeCode(part)));
  return false;
}

function normalizeCode(str) {
  return String(str).replace(/\s+/g, ' ').replace(/\s*([{}();,<>=+\-*\/\[\]])\s*/g, '$1').trim();
}

function switchScreen(name) {
  els.navBtns.find(b => b.dataset.screen === name)?.click();
}

function byId(id) { return document.getElementById(id); }
function saveState() { localStorage.setItem('cppQuestV2State', JSON.stringify(state)); }
function loadState() {
  try {
    return { ...structuredClone(defaultState), ...JSON.parse(localStorage.getItem('cppQuestV2State') || '{}') };
  } catch {
    return structuredClone(defaultState);
  }
}
function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => els.toast.classList.add('hidden'), 2400);
}
