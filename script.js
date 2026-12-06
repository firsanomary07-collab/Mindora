
const questions = {
    science: [
        ["What planet is known as the Red Planet?", ["Earth", "Mars", "Jupiter", "Venus"], "Mars"],
        ["What gas do humans need to breathe?", ["Nitrogen", "Oxygen", "Hydrogen", "Carbon dioxide"], "Oxygen"],
        ["What is the center of an atom called?", ["Electron", "Nucleus", "Proton", "Cell"], "Nucleus"],
        ["How many legs does a spider have?", ["6", "8", "10", "4"], "8"],
        ["What is H2O commonly known as?", ["Salt", "Oxygen", "Water", "Hydrogen"], "Water"],
        ["Which organ pumps blood around the body?", ["Brain", "Lungs", "Heart", "Liver"], "Heart"],
        ["What is the closest star to Earth?", ["Moon", "Sun", "Sirius", "Mars"], "Sun"],
        ["Which animal is the largest mammal?", ["Elephant", "Giraffe", "Blue whale", "Shark"], "Blue whale"],
        ["What force pulls objects toward Earth?", ["Magnetism", "Gravity", "Friction", "Energy"], "Gravity"],
        ["Which part of a plant absorbs water?", ["Leaves", "Flowers", "Roots", "Stem"], "Roots"]
    ],

    technology: [
        ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], "Central Processing Unit"],
        ["Which language is used for web page structure?", ["Python", "HTML", "C++", "Java"], "HTML"],
        ["What does Wi-Fi allow devices to do?", ["Print money", "Connect wirelessly", "Make electricity", "Store water"], "Connect wirelessly"],
        ["Which company created Windows?", ["Apple", "Google", "Microsoft", "Samsung"], "Microsoft"],
        ["What is commonly called the brain of a computer?", ["Monitor", "CPU", "Keyboard", "Mouse"], "CPU"],
        ["What does URL stand for?", ["Uniform Resource Locator", "Universal Reading Link", "User Resource List", "United Reference Location"], "Uniform Resource Locator"],
        ["Which of these is a programming language?", ["Python", "Google", "Windows", "Chrome"], "Python"],
        ["What device moves the pointer on a computer?", ["Speaker", "Mouse", "Printer", "Microphone"], "Mouse"],
        ["What does AI stand for?", ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Input"], "Artificial Intelligence"],
        ["Which device displays computer output?", ["Keyboard", "Monitor", "Scanner", "Mouse"], "Monitor"]
    ],

    mathematics: [
        ["What is 12 × 8?", ["86", "96", "106", "88"], "96"],
        ["What is the square root of 81?", ["7", "8", "9", "10"], "9"],
        ["What is 100 divided by 4?", ["20", "25", "30", "40"], "25"],
        ["How many sides does a hexagon have?", ["5", "6", "7", "8"], "6"],
        ["What is 15 + 27?", ["32", "42", "52", "40"], "42"],
        ["What is 9 squared?", ["18", "72", "81", "99"], "81"],
        ["What is half of 250?", ["100", "115", "125", "150"], "125"],
        ["How many degrees are in a right angle?", ["45", "90", "180", "360"], "90"],
        ["What is 7 × 7?", ["42", "48", "49", "56"], "49"],
        ["What is 1,000 minus 375?", ["625", "635", "725", "675"], "625"]
    ],

    general: [
        ["What is the capital city of Tanzania?", ["Arusha", "Dodoma", "Dar es Salaam", "Mwanza"], "Dodoma"],
        ["How many days are in a leap year?", ["364", "365", "366", "367"], "366"],
        ["Which ocean is the largest?", ["Atlantic", "Indian", "Arctic", "Pacific"], "Pacific"],
        ["How many continents are there?", ["5", "6", "7", "8"], "7"],
        ["Which country is famous for the Eiffel Tower?", ["Italy", "France", "Spain", "Germany"], "France"],
        ["What is the currency of Japan?", ["Dollar", "Euro", "Yen", "Pound"], "Yen"],
        ["Which is the largest land animal?", ["Lion", "Elephant", "Tiger", "Rhino"], "Elephant"],
        ["What language is primarily spoken in Brazil?", ["Spanish", "French", "Portuguese", "English"], "Portuguese"],
        ["Which month has 28 days in a common year?", ["January", "February", "March", "April"], "February"],
        ["Which planet is famous for its rings?", ["Mars", "Saturn", "Mercury", "Earth"], "Saturn"]
    ],

    geography: [
        ["What is the largest country by area?", ["China", "Canada", "Russia", "USA"], "Russia"],
        ["Which continent is Tanzania in?", ["Asia", "Africa", "Europe", "Australia"], "Africa"],
        ["What is the longest river in Africa?", ["Congo", "Niger", "Nile", "Zambezi"], "Nile"],
        ["Which country has the city of Tokyo?", ["China", "Japan", "South Korea", "Thailand"], "Japan"],
        ["What is the capital of Kenya?", ["Mombasa", "Nairobi", "Kampala", "Kigali"], "Nairobi"],
        ["Which is the largest hot desert?", ["Gobi", "Kalahari", "Sahara", "Mojave"], "Sahara"],
        ["Mount Kilimanjaro is in which country?", ["Kenya", "Uganda", "Tanzania", "Rwanda"], "Tanzania"],
        ["Which ocean lies east of Africa?", ["Pacific", "Atlantic", "Indian", "Arctic"], "Indian"],
        ["What is the capital of Australia?", ["Sydney", "Melbourne", "Canberra", "Perth"], "Canberra"],
        ["Which is the smallest continent?", ["Europe", "Australia", "South America", "Antarctica"], "Australia"]
    ],

    history: [
        ["Who was the first president of the United States?", ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"], "George Washington"],
        ["Who built the pyramids of Giza?", ["Romans", "Greeks", "Ancient Egyptians", "Persians"], "Ancient Egyptians"],
        ["In which year did World War II end?", ["1942", "1945", "1948", "1950"], "1945"],
        ["Who was known as the Maid of Orléans?", ["Cleopatra", "Joan of Arc", "Queen Victoria", "Marie Curie"], "Joan of Arc"],
        ["Which famous wall fell in 1989?", ["Great Wall", "Berlin Wall", "Hadrian's Wall", "Western Wall"], "Berlin Wall"],
        ["Who was the first man to walk on the Moon?", ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], "Neil Armstrong"],
        ["Which empire was ruled by Julius Caesar?", ["Ottoman", "Roman", "Mongol", "Persian"], "Roman"],
        ["What trade route connected East and West?", ["Spice Road", "Silk Road", "Gold Road", "Royal Road"], "Silk Road"],
        ["In which year did Tanzania become a union?", ["1961", "1963", "1964", "1965"], "1964"],
        ["Who was the first president of Tanzania?", ["Ali Hassan Mwinyi", "Julius Nyerere", "Benjamin Mkapa", "Samia Suluhu Hassan"], "Julius Nyerere"]
    ],

    english: [
        ["What is the plural of 'child'?", ["Childs", "Children", "Childes", "Childrens"], "Children"],
        ["Which word is a noun?", ["Quickly", "Beautiful", "Teacher", "Run"], "Teacher"],
        ["What is the opposite of 'ancient'?", ["Old", "Modern", "Historic", "Past"], "Modern"],
        ["Choose the correct spelling.", ["Beautifull", "Beutiful", "Beautiful", "Beautifal"], "Beautiful"],
        ["Which word is a verb?", ["Happiness", "Jump", "Blue", "Table"], "Jump"],
        ["What is the past tense of 'go'?", ["Goed", "Gone", "Went", "Going"], "Went"],
        ["Which punctuation mark ends a question?", ["Full stop", "Comma", "Question mark", "Colon"], "Question mark"],
        ["What is a synonym for 'happy'?", ["Sad", "Angry", "Joyful", "Tired"], "Joyful"],
        ["Which of these is a pronoun?", ["House", "She", "Beautiful", "Walk"], "She"],
        ["Choose the correct sentence.", ["She are happy.", "She is happy.", "She am happy.", "She be happy."], "She is happy."]
    ],

    sports: [
        ["How many players are on a football team on the field?", ["9", "10", "11", "12"], "11"],
        ["Which sport uses a shuttlecock?", ["Tennis", "Badminton", "Squash", "Golf"], "Badminton"],
        ["How many rings are on the Olympic symbol?", ["4", "5", "6", "7"], "5"],
        ["Which sport is played at Wimbledon?", ["Football", "Tennis", "Cricket", "Rugby"], "Tennis"],
        ["How many points is a basketball free throw worth?", ["1", "2", "3", "4"], "1"],
        ["Which country hosted the 2010 FIFA World Cup?", ["Brazil", "Germany", "South Africa", "France"], "South Africa"],
        ["What is hit by a cricket bat?", ["Ball", "Puck", "Shuttlecock", "Disc"], "Ball"],
        ["Which sport is associated with the Tour de France?", ["Running", "Cycling", "Swimming", "Skiing"], "Cycling"],
        ["How many players from one team are on a volleyball court?", ["5", "6", "7", "8"], "6"],
        ["Which sport uses a puck?", ["Ice hockey", "Rugby", "Baseball", "Tennis"], "Ice hockey"]
    ],

    animals: [
        ["Which animal is known as the king of the jungle?", ["Tiger", "Lion", "Elephant", "Leopard"], "Lion"],
        ["What is the fastest land animal?", ["Lion", "Horse", "Cheetah", "Leopard"], "Cheetah"],
        ["Which animal has a very long neck?", ["Zebra", "Giraffe", "Camel", "Deer"], "Giraffe"],
        ["What do pandas mainly eat?", ["Meat", "Fish", "Bamboo", "Grass"], "Bamboo"],
        ["Which mammal can fly?", ["Bat", "Eagle", "Penguin", "Ostrich"], "Bat"],
        ["What is a baby frog called?", ["Cub", "Tadpole", "Chick", "Calf"], "Tadpole"],
        ["Which animal is famous for changing its color?", ["Crocodile", "Chameleon", "Rabbit", "Horse"], "Chameleon"],
        ["How many legs does an insect have?", ["4", "6", "8", "10"], "6"],
        ["Which animal carries its home on its back?", ["Snail", "Fox", "Monkey", "Dog"], "Snail"],
        ["What is the largest living bird?", ["Eagle", "Ostrich", "Flamingo", "Parrot"], "Ostrich"]
    ],

    arts: [
        ["Which colors make purple when mixed?", ["Red and blue", "Yellow and green", "Black and white", "Red and yellow"], "Red and blue"],
        ["Who painted the Mona Lisa?", ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], "Leonardo da Vinci"],
        ["Which instrument has black and white keys?", ["Guitar", "Piano", "Drum", "Flute"], "Piano"],
        ["What is a person who writes poems called?", ["Painter", "Poet", "Actor", "Dancer"], "Poet"],
        ["Which art form uses a camera?", ["Sculpture", "Photography", "Dance", "Theatre"], "Photography"],
        ["How many strings does a standard guitar usually have?", ["4", "5", "6", "8"], "6"],
        ["Which country is famous for the art of origami?", ["Japan", "Brazil", "Egypt", "France"], "Japan"],
        ["What do actors perform in?", ["A play", "A painting", "A sculpture", "A photograph"], "A play"],
        ["Which instrument is played with a bow?", ["Violin", "Drum", "Trumpet", "Piano"], "Violin"],
        ["What is the art of beautiful handwriting called?", ["Sculpture", "Calligraphy", "Photography", "Architecture"], "Calligraphy"]
    ]
};

// QUIZ VARIABLES

let currentCategory = "";
let currentQuestion = 0;
let score = 0;
let answered = false;

// SOUND EFFECTS

let soundEnabled = true;
let audioContext = null;

function playClickSound() {
    if (!soundEnabled) return;

    try {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(650, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
            900,
            audioContext.currentTime + 0.08
        );

        gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.12,
            audioContext.currentTime + 0.015
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + 0.13
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.14);
    } catch (error) {
        console.log("Sound is unavailable:", error);
    }
}

// SOUND BUTTON

const soundToggle = document.getElementById("sound-toggle");

soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;

    soundToggle.textContent = soundEnabled
        ? "🔊 Sound On"
        : "🔇 Sound Off";

    if (soundEnabled) {
        playClickSound();
    }
});

// START QUIZ

function startQuiz(category) {
    if (!questions[category]) return;

    playClickSound();

    currentCategory = category;
    currentQuestion = 0;
    score = 0;

    document.getElementById("subjects").hidden = true;
    document.getElementById("quiz-section").hidden = false;
    document.getElementById("results-section").hidden = true;

    document.getElementById("quiz-category").textContent =
        category.replace("-", " ").toUpperCase();

    showQuestion();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// SHOW QUESTION

function showQuestion() {
    answered = false;

    const question = questions[currentCategory][currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of 10`;

    document.getElementById("question-text").textContent = question[0];

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / 10) * 100}%`;

    document.getElementById("answer-feedback").textContent = "";

    const container = document.getElementById("answers-container");
    container.innerHTML = "";

    question[1].forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(answer, button);
        });

        container.appendChild(button);
    });

    const nextButton = document.getElementById("next-btn");
    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === 9 ? "See My Results →" : "Next Question →";
}

// SELECT ANSWER

function selectAnswer(answer, selectedButton) {
    if (answered) return;

    answered = true;
    playClickSound();

    const correctAnswer = questions[currentCategory][currentQuestion][2];

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    const feedback = document.getElementById("answer-feedback");

    if (answer === correctAnswer) {
        score++;
        feedback.textContent = "✨ Correct! Great job!";
        feedback.style.color = "#238B57";
    } else {
        selectedButton.classList.add("incorrect");
        feedback.textContent = `Not quite! The correct answer is ${correctAnswer}.`;
        feedback.style.color = "#D64A58";
    }

    document.getElementById("next-btn").disabled = false;
}

// NEXT QUESTION

function nextQuestion() {
    if (!answered) return;

    playClickSound();

    currentQuestion++;

    if (currentQuestion < 10) {
        showQuestion();
    } else {
        showResults();
    }
}

// SHOW RESULTS

function showResults() {
    document.getElementById("quiz-section").hidden = true;
    document.getElementById("results-section").hidden = false;

    document.getElementById("final-score").textContent =
        `${score}/10`;

    const message = document.getElementById("result-message");

    if (score === 10) {
        message.textContent = "Perfect score! You're a Mindora superstar! 🏆";
    } else if (score >= 8) {
        message.textContent = "Amazing work! You really know your stuff! 🌟";
    } else if (score >= 6) {
        message.textContent = "Great effort! Keep learning and growing! 💜";
    } else if (score >= 4) {
        message.textContent = "Good try! Every question is a chance to learn! 😊";
    } else {
        message.textContent = "Don't give up! Practice makes progress! 💪";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// RETURN TO SUBJECTS

function goBack() {
    playClickSound();

    document.getElementById("quiz-section").hidden = true;
    document.getElementById("results-section").hidden = true;
    document.getElementById("subjects").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// BUTTON EVENTS

document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
        startQuiz(button.dataset.category);
    });
});

document.getElementById("next-btn").addEventListener("click", nextQuestion);

document.getElementById("play-again-btn").addEventListener("click", goBack);

document.getElementById("back-btn").addEventListener("click", goBack);

