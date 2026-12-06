
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];

let questions = [
    {
        text: "Ты получил письмо от интернет-магазина, в котором недавно делал заказ. В письме правильно указаны номер заказа и сумма покупки, но для подтверждения доставки предлагается перейти по ссылке. Как поступить?",
        answers: [
            "Перейти по ссылке, поскольку информация о заказе верная",
            "Самостоятельно открыть официальный сайт магазина и проверить статус заказа",
            "Ответить на письмо и попросить подтвердить подлинность ссылки"
        ],
        correct: 1,
        topic: "Фишинг и мошенничество",
        explanation: "Даже если в письме указаны настоящие данные заказа, ссылка может вести на поддельный сайт. Безопаснее самостоятельно открыть официальный сайт магазина и проверить информацию там."
    },
    {
        text: "Друг сообщает, что не может войти в свой аккаунт, и просит прислать код подтверждения, который пришёл тебе на телефон. Как следует поступить?",
        answers: [
            "Отправить код, если сообщение действительно пришло от знакомого",
            "Уточнить у друга, для чего нужен код, и после объяснения отправить его",
            "Не сообщать код, поскольку он предназначен для подтверждения входа с использованием твоих данных"
        ],
        correct: 2,
        topic: "Защита аккаунтов",
        explanation: "Код подтверждения предназначен для защиты твоего аккаунта. Даже если сообщение пришло от знакомого, его аккаунт мог быть взломан. Никому не передавай такие коды."
    },
    {
        text: "Ты узнал, что один из сайтов, где ты зарегистрирован, сообщил об утечке данных. Ты использовал там тот же пароль, что и на других сайтах. Почему необходимо принять меры?",
        answers: [
            "Полученный пароль могут попробовать использовать для входа в другие твои аккаунты",
            "Утечка автоматически означает, что все твои аккаунты уже взломаны",
            "После любой утечки все пароли становятся недействительными"
        ],
        correct: 0,
        topic: "Защита аккаунтов",
        explanation: "Если один пароль используется на нескольких сайтах, злоумышленники могут попробовать войти с ним в другие аккаунты. Для разных сервисов лучше использовать разные пароли."
    },
    {
        text: "Незнакомый человек в социальной сети знает название твоей школы, имена нескольких знакомых и некоторые подробности твоих увлечений. Какой вывод наиболее обоснован?",
        answers: [
            "Человек, вероятно, получил эту информацию из открытых публикаций, поэтому его личность и намерения всё ещё требуют проверки",
            "Если человек знает несколько подробностей о тебе, вероятность мошенничества невелика",
            "Такая информация позволяет считать, что человек уже достаточно хорошо тебя знает"
        ],
        correct: 0,
        topic: "Личные данные",
        explanation: "Информацию о человеке можно собрать из его открытых публикаций. Это не доказывает, что незнакомец заслуживает доверия. Не стоит делиться с ним дополнительными личными сведениями."
    },
    {
        text: "Приложение для обработки фотографий запрашивает доступ к контактам, микрофону и геолокации. Как лучше поступить?",
        answers: [
            "Разрешить все доступы, поскольку приложение установлено из официального магазина",
            "Отказать во всех разрешениях и больше никогда не использовать приложение",
            "Оценить, какие разрешения действительно необходимы для работы приложения, и ограничить лишний доступ"
        ],
        correct: 2,
        topic: "Разрешения приложений",
        explanation: "Не каждому приложению нужны все разрешения. Например, фоторедактору может требоваться доступ к фотографиям, но не обязательно к контактам или геолокации. Разрешай только необходимый доступ."
    },
    {
        text: "Тебе пришло сообщение с аккаунта знакомого. В нём просят срочно перевести деньги, но стиль общения кажется необычным. Что лучше сделать?",
        answers: [
            "Перевести небольшую сумму для проверки",
            "Связаться со знакомым другим способом и уточнить, действительно ли он отправлял сообщение",
            "Попросить отправить фотографию документа, подтверждающего личность"
        ],
        correct: 1,
        topic: "Фишинг и мошенничество",
        explanation: "Аккаунт знакомого мог быть взломан. Лучше связаться с ним по телефону или через другой известный тебе канал связи и лично проверить просьбу."
    },
    {
        text: "Ты нашёл бесплатную общественную сеть Wi-Fi и собираешься войти через неё в свой аккаунт. Какой подход наиболее безопасен?",
        answers: [
            "Пользоваться сетью без ограничений, если она не требует пароля",
            "Проверить название сети, избегать ввода конфиденциальных данных и по возможности использовать мобильный интернет для важных операций",
            "Считать сеть безопасной, если она находится в торговом центре или кафе"
        ],
        correct: 1,
        topic: "Безопасность в общественных сетях",
        explanation: "Не каждая общественная сеть Wi-Fi безопасна. Для важных операций лучше использовать мобильный интернет или проверенную сеть. Также важно убедиться, что подключаешься к правильной сети."
    },
    {
        text: "После входа в социальную сеть ты обнаружил неизвестный активный сеанс. Какой порядок действий наиболее разумен?",
        answers: [
            "Завершить неизвестный сеанс, сменить пароль и проверить настройки дополнительной защиты",
            "Удалить приложение, не меняя пароль",
            "Подождать несколько дней и проверить, появится ли неизвестный сеанс снова"
        ],
        correct: 0,
        topic: "Защита аккаунтов",
        explanation: "Неизвестный сеанс может означать, что в аккаунт вошёл посторонний человек. Нужно завершить этот сеанс, сменить пароль и включить дополнительную защиту, например двухфакторную аутентификацию."
    },
    {
        text: "Ты собираешься опубликовать фотографию из поездки. На ней видны геометка и информация о том, что дома сейчас никого нет. В чём заключается основной риск?",
        answers: [
            "Фотография может потерять качество из-за геометки",
            "Посторонние могут получить сведения о твоём местоположении и отсутствии людей дома",
            "Социальная сеть может автоматически удалить фотографию"
        ],
        correct: 1,
        topic: "Личные данные",
        explanation: "Геометки и публикации в реальном времени могут раскрывать местоположение и другую личную информацию. Перед публикацией стоит проверить, какие сведения видны посторонним."
    },
    {
        text: "Тебе пришло сообщение якобы от банка. В нём утверждается, что карту заблокируют через 10 минут, если ты не подтвердишь данные по ссылке. Какое действие наиболее обоснованно?",
        answers: [
            "Перейти по ссылке, чтобы избежать блокировки карты",
            "Ответить отправителю и попросить доказать, что он представляет банк",
            "Не использовать ссылку из сообщения, а самостоятельно связаться с банком через официальный номер или приложение"
        ],
        correct: 2,
        topic: "Фишинг и мошенничество",
        explanation: "Мошенники часто используют срочность и угрозы блокировки, чтобы заставить человека действовать необдуманно. Не переходи по ссылкам из таких сообщений. Свяжись с банком самостоятельно через официальные контакты."
    }
];

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];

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
    userAnswers.push(selectedAnswer);

    if (selectedAnswer == questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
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

    showMistakes();
}

function showMistakes() {
    let resultArea = document.getElementById("result-area");
    let recommendation = document.getElementById("recommendation");

    let oldReview = document.getElementById("review-area");

    if (oldReview) {
        oldReview.remove();
    }

    let reviewArea = document.createElement("div");
    reviewArea.id = "review-area";

    let title = document.createElement("h3");
    title.textContent = "Разбор результатов";
    reviewArea.appendChild(title);

    let topicMistakes = [];

    for (let i = 0; i < questions.length; i++) {
        if (userAnswers[i] != questions[i].correct) {
            let question = questions[i];

            let card = document.createElement("div");
            card.className = "review-card";

            let questionTitle = document.createElement("h4");
            questionTitle.textContent = "Вопрос " + (i + 1);
            card.appendChild(questionTitle);

            let questionText = document.createElement("p");
            questionText.textContent = question.text;
            card.appendChild(questionText);

            let yourAnswer = document.createElement("p");
            yourAnswer.textContent =
                "Твой ответ: " + question.answers[userAnswers[i]];
            card.appendChild(yourAnswer);

            let correctAnswer = document.createElement("p");
            correctAnswer.textContent =
                "Правильный ответ: " + question.answers[question.correct];
            card.appendChild(correctAnswer);

            let explanation = document.createElement("p");
            explanation.textContent =
                "Почему: " + question.explanation;
            card.appendChild(explanation);

            reviewArea.appendChild(card);

            if (!topicMistakes.includes(question.topic)) {
                topicMistakes.push(question.topic);
            }
        }
    }

    if (score == questions.length) {
        let message = document.createElement("p");
        message.textContent =
            "Ты ответил правильно на все вопросы! Ошибок нет. Продолжай применять эти знания на практике.";
        reviewArea.appendChild(message);
    }

    let adviceTitle = document.createElement("h3");
    adviceTitle.textContent = "Что стоит повторить?";
    reviewArea.appendChild(adviceTitle);

    let advice = {
        "Фишинг и мошенничество": "Не переходи по подозрительным ссылкам, проверяй сообщения о срочных платежах и связывайся с организациями только через официальные контакты.",
        "Защита аккаунтов": "Используй разные надёжные пароли, никому не передавай коды подтверждения и включай двухфакторную аутентификацию.",
        "Личные данные": "Не публикуй лишнюю информацию о себе, проверяй настройки приватности и внимательно относись к геометкам.",
        "Разрешения приложений": "Проверяй разрешения приложений и предоставляй только тот доступ, который действительно необходим.",
        "Безопасность в общественных сетях": "Будь осторожен с общественными сетями Wi-Fi и не вводи конфиденциальные данные в непроверенных сетях."
    };

    if (topicMistakes.length == 0) {
        let message = document.createElement("p");
        message.textContent =
            "Все темы усвоены хорошо. Для закрепления знаний периодически повторяй правила кибербезопасности.";
        reviewArea.appendChild(message);
    } else {
        for (let i = 0; i < topicMistakes.length; i++) {
            let topic = document.createElement("p");
            topic.textContent =
                topicMistakes[i] + ": " + advice[topicMistakes[i]];
            reviewArea.appendChild(topic);
        }
    }

    let note = document.createElement("p");
    note.textContent =
        "Важно: этот тест оценивает твои знания о кибербезопасности, а не фактическую защищённость твоих аккаунтов и устройств.";
    reviewArea.appendChild(note);

    resultArea.insertBefore(reviewArea, recommendation.nextSibling);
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
