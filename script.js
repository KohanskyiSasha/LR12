$(document).ready(function() {
    let words = [];
    let currentIndex = 0;
    let correct = 0;
    let wrong = 0;
    let currentDifficulty = '';
    
    const $word = $('#card');
    const $input = $('#input');
    const $check = $('#check');
    const $message = $('#message');
    const $step = $('#step');
    const $correctEl = $('#correct');
    const $wrongEl = $('#wrong');
    const $modal = $('#modal');
    const $mCorrect = $('#m-correct');
    const $mWrong = $('#m-wrong');
    const $percent = $('#percent');
    const $level = $('#level');
    const $difficultySelector = $('.difficulty-selector');
    const $gameInterface = $('#game-interface');

    const wordDictionary = {
        easy: [
            { original: "book", translation: "книга" },
            { original: "house", translation: "будинок" },
            { original: "water", translation: "вода" },
            { original: "friend", translation: "друг" },
            { original: "school", translation: "школа" },
            { original: "day", translation: "день" },
            { original: "night", translation: "ніч" },
            { original: "city", translation: "місто" },
            { original: "sun", translation: "сонце" },
            { original: "moon", translation: "місяць" }
        ],
        medium: [
            { original: "always", translation: "завжди" },
            { original: "computer", translation: "комп'ютер" },
            { original: "work", translation: "робота" },
            { original: "time", translation: "час" },
            { original: "week", translation: "тиждень" },
            { original: "month", translation: "місяць" },
            { original: "year", translation: "рік" },
            { original: "language", translation: "мова" },
            { original: "country", translation: "країна" },
            { original: "people", translation: "люди" }
        ],
        hard: [
            { original: "environment", translation: "навколишнє середовище" },
            { original: "development", translation: "розвиток" },
            { original: "opportunity", translation: "можливість" },
            { original: "knowledge", translation: "знання" },
            { original: "experience", translation: "досвід" },
            { original: "challenge", translation: "виклик" },
            { original: "responsibility", translation: "відповідальність" },
            { original: "achievement", translation: "досягнення" },
            { original: "communication", translation: "спілкування" },
            { original: "technology", translation: "технологія" }
        ]
    };

    $('.difficulty-btn').on('click', function() {
        currentDifficulty = $(this).data('level');
        startGame(currentDifficulty);
    });

    function startGame(difficulty) {
        $difficultySelector.hide();
        $gameInterface.show();
        loadWords(difficulty);
    }

    function loadWords(difficulty) {
        words = [...wordDictionary[difficulty]];
        shuffleArray(words);
        showNextWord();
    }
    
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    function showNextWord() {
        if (currentIndex < words.length) {
            $word.text(words[currentIndex].original);
            $input.val('').focus();
            $message.text('').removeClass('correct incorrect');
            $step.text(`Слово ${currentIndex + 1} з ${words.length}`);
        } else {
            showResults();
        }
    }
    
    function checkTranslation() {
        const userAnswer = $input.val().trim().toLowerCase();
        const correctAnswer = words[currentIndex].translation.toLowerCase();
        
        if (!userAnswer) {
            $message.text('Будь ласка, введіть переклад').addClass('incorrect');
            return;
        }
        
        if (userAnswer === correctAnswer) {
            $message.text('Вірно!').addClass('correct');
            correct++;
            $correctEl.text(correct);
        } else {
            $message.text(`Невірно! Правильно: "${words[currentIndex].translation}"`).addClass('incorrect');
            wrong++;
            $wrongEl.text(wrong);
        }
        
        currentIndex++;
        setTimeout(showNextWord, 1500);
    }
    
    function showResults() {
        const total = words.length;
        const percent = Math.round((correct / total) * 100);
        
        $mCorrect.text(correct);
        $mWrong.text(wrong);
        $percent.text(percent + '%');
        
        let level = '';
        let levelClass = '';
        
        if (percent >= 90) {
            level = 'Відмінно! Ви добре знаєте ці слова.';
            levelClass = 'excellent';
        } else if (percent >= 70) {
            level = 'Добре! Але є ще що вдосконалювати.';
            levelClass = 'good';
        } else if (percent >= 50) {
            level = 'Задовільно. Потрібно більше практики.';
            levelClass = 'satisfactory';
        } else {
            level = 'Потрібно повторити слова.';
            levelClass = 'poor';
        }
        
        $level.text(level).addClass(levelClass);
        $modal.fadeIn(300);
    }
    
    function restart() {
        currentIndex = correct = wrong = 0;
        $correctEl.text('0');
        $wrongEl.text('0');
        $modal.hide();
        $gameInterface.hide();
        $difficultySelector.show();
    }

    $check.on('click', checkTranslation);
    
    $input.on('keypress', function(e) {
        if (e.which === 13) checkTranslation();
    });

    $('#close, .close').on('click', restart);

    $(window).on('click', function(e) {
        if ($(e.target).is($modal)) restart();
    });
});