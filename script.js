let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

let questions = [
    {
        text: "Ты получил письмо от интернет-магазина, в котором недавно делал заказ. В письме правильно указаны номер заказа и сумма покупки, но для подтверждения доставки предлагается перейти по ссылке. Как поступить?",
        answers: [
            "Перейти по ссылке, поскольку информация о заказе верная",
            "Самостоятельно открыть официальный сайт магазина и проверить статус заказа",
            "Ответить на письмо и попросить подтвердить подлинность ссылки"
        ],
        correct: 1
    },
    {
        text: "Друг сообщает, что не может войти в свой аккаунт, и просит прислать код подтверждения, который пришёл тебе на телефон. Как следует поступить?",
        answers: [
            "Отправить код, если сообщение действительно пришло от знакомого",
            "Уточнить у друга, для чего нужен код, и после объяснения отправить его",
            "Не сообщать код, поскольку он предназначен для подтверждения входа с использованием твоих данных"
        ],
        correct: 2
    },
    {
        text: "Ты узнал, что один из сайтов, где ты зарегистрирован, сообщил об утечке данных. Ты использовал там тот же пароль, что и на других сайтах. Почему необходимо принять меры?",
        answers: [
            "Полученный пароль могут попробовать использовать для входа в другие твои аккаунты",
            "Утечка автоматически означает, что все твои аккаунты уже взломаны",
            "После любой утечки все пароли становятся недействительными"
        ],
        correct: 0
    },
    {
        text: "Незнакомый человек в социальной сети знает название твоей школы, имена нескольких знакомых и некоторые подробности твоих увлечений. Какой вывод наиболее обоснован?",
        answers: [
            "Человек, вероятно, получил эту информацию из открытых публикаций, поэтому его личность и намерения всё ещё требуют проверки",
            "Если человек знает несколько подробностей о тебе, вероятность мошенничества невелика",
            "Такая информация позволяет считать, что человек уже достаточно хорошо тебя знает"
        ],
        correct: 0
    },
    {
        text: "Приложение для обработки фотографий запрашивает доступ к контактам, микрофону и геолокации. Как лучше поступить?",
        answers: [
            "Разрешить все доступы, поскольку приложение установлено из официального магазина",
            "Отказать во всех разрешениях и больше никогда не использовать приложение",
            "Оценить, какие разрешения действительно необходимы для работы приложения, и ограничить лишний доступ"
        ],
        correct: 2
    },
    {
        text: "Тебе пришло сообщение с аккаунта знакомого. В нём просят срочно перевести деньги, но стиль общения кажется необычным. Что лучше сделать?",
        answers: [
            "Перевести небольшую сумму для проверки",
            "Связаться со знакомым другим способом и уточнить, действительно ли он отправлял сообщение",
            "Попросить отправить фотографию документа, подтверждающего личность"
        ],
        correct: 1
    },
    {
        text: "Ты нашёл бесплатную общественную сеть Wi-Fi и собираешься войти через неё в свой аккаунт. Какой подход наиболее безопасен?",
        answers: [
            "Пользоваться сетью без ограничений, если она не требует пароля",
            "Проверить название сети, избегать ввода конфиденциальных данных и по возможности использовать мобильный интернет для важных операций",
            "Считать сеть безопасной, если она находится в торговом центре или кафе"
        ],
        correct: 1
    },
    {
        text: "После входа в социальную сеть ты обнаружил неизвестный активный сеанс. Какой порядок действий наиболее разумен?",
        answers: [
            "Завершить неизвестный сеанс, сменить пароль и проверить настройки дополнительной защиты","Удалить приложение, не меняя пароль",
            "Подождать несколько дней и проверить, появится ли неизвестный сеанс снова"
        ],
        correct: 0
    },
    {
        text: "Ты собираешься опубликовать фотографию из поездки. На ней видны геометка и информация о том, что дома сейчас никого нет. В чём заключается основной риск?",
        answers: [
            "Фотография может потерять качество из-за геометки",
            "Посторонние могут получить сведения о твоём местоположении и отсутствии людей дома",
            "Социальная сеть может автоматически удалить фотографию"
        ],
        correct: 1
    },
    {
        text: "Тебе пришло сообщение якобы от банка. В нём утверждается, что карту заблокируют через 10 минут, если ты не подтвердишь данные по ссылке. Какое действие наиболее обоснованно?",
        answers: [
            "Перейти по ссылке, чтобы избежать блокировки карты",
            "Ответить отправителю и попросить доказать, что он представляет банк",
            "Не использовать ссылку из сообщения, а самостоятельно связаться с банком через официальный номер или приложение"
        ],
        correct: 2
    }
];

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("intro").hidden = true;
    document.getElementById("result-area").hidden = true;
    document.getElementById("quiz-area").hidden = false;
    document.getElementById("threats-area").hidden = true;

    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;

    let question = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Вопрос " + (currentQuestion + 1) + " из " + questions.length;

    document.getElementById("progress-fill").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    document.getElementById("question-text").textContent = question.text;

    let answersArea = document.getElementById("answers");
    answersArea.innerHTML = "";

    document.getElementById("next-button").hidden = true;

    for (let i = 0; i < question.answers.length; i++) {
        let button = document.createElement("button");

        button.textContent = question.answers[i];
        button.className = "answer-button";

        button.onclick = function() {
            selectAnswer(i);
        };

        answersArea.appendChild(button);
    }
}

function selectAnswer(answer) {
    selectedAnswer = answer;

    let buttons = document.querySelectorAll(".answer-button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;

        if (i == answer) {
            buttons[i].classList.add("selected");
        }
    }

    document.getElementById("next-button").hidden = false;
}

function nextQuestion() {
    if (selectedAnswer == questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-area").hidden = true;
    document.getElementById("result-area").hidden = false;

    let percent = Math.round(score / questions.length * 100);

document.getElementById("score-text").textContent =
    "Твой результат: " + score + " из " + questions.length +
    " (" + percent + "%)";
    document.getElementById("result-progress-fill").style.width =
    percent + "%";

    let recommendation = "";

  if (percent >= 80) {
    recommendation = "Отличный результат! Ты хорошо знаешь основные правила кибербезопасности. Продолжай соблюдать их в интернете.";
} else if (percent >= 50) {
    recommendation = "Неплохой результат! Но некоторые правила безопасности стоит повторить.";
} else {
    recommendation = "Тебе стоит подробнее изучить правила безопасности в интернете. Начни с раздела об онлайн-угрозах.";
}
    document.getElementById("recommendation").textContent = recommendation;
}

function restartQuiz() {
    document.getElementById("result-area").hidden = true;
    document.getElementById("intro").hidden = false;
}
function showThreats() {
    document.getElementById("intro").hidden = true;
    document.getElementById("quiz-area").hidden = true;
    document.getElementById("result-area").hidden = true;
    document.getElementById("threats-area").hidden = false;
}

function backToHome() {
    document.getElementById("threats-area").hidden = true;
    document.getElementById("quiz-area").hidden = true;
    document.getElementById("result-area").hidden = true;
    document.getElementById("intro").hidden = false;
}