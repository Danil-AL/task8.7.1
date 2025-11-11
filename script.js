// Массивы для словесного представления чисел (до 999)
const units = [
  "",
  "один",
  "два",
  "три",
  "четыре",
  "пять",
  "шесть",
  "семь",
  "восемь",
  "девять",
];
const teens = [
  "десять",
  "одиннадцать",
  "двенадцать",
  "тринадцать",
  "четырнадцать",
  "пятнадцать",
  "шестнадцать",
  "семнадцать",
  "восемнадцать",
  "девятнадцать",
];
const tens = [
  "",
  "",
  "двадцать",
  "тридцать",
  "сорок",
  "пятьдесят",
  "шестьдесят",
  "семьдесят",
  "восемьдесят",
  "девяносто",
];
const hundreds = [
  "",
  "сто",
  "двести",
  "триста",
  "четыреста",
  "пятьсот",
  "шестьсот",
  "семьсот",
  "восемьсот",
  "девятьсот",
];

// Функция: число → текст (от -999 до 999)
function numberToText(num) {
  if (num === 0) return "ноль";

  let result = "";
  const isNegative = num < 0;
  num = Math.abs(num);

  if (isNegative) result += "минус ";

  const h = Math.floor(num / 100);
  const t = Math.floor((num % 100) / 10);
  const u = num % 10;

  // Сотни
  if (h > 0) result += hundreds[h] + " ";

  // Десятки и единицы
  if (t === 1) {
    result += teens[u];
  } else {
    if (t > 1) result += tens[t] + " ";
    if (u > 0) result += units[u];
  }

  return result.trim();
}

// 3 варианта вопросов
function getQuestion() {
  const phrases = [
    "Может, это число ",
    "Я думаю, вы загадали ",
    "Попробую угадать: это ",
  ];
  return phrases[Math.floor(Math.random() * phrases.length)];
}

// 3 варианта сообщений о победе
function getWinMessage() {
  const messages = [
    "Ура! Я угадал!",
    "Получилось! Я нашёл ваше число!",
    "Я победил! Это было непросто, но я угадал!",
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

// Инициализация игры
function startGame() {
  // Читаем значения из полей
  const minInput = document.getElementById("minInput").value;
  const maxInput = document.getElementById("maxInput").value;

  // Проверяем на NaN и границы
  window.minValue = isNaN(minInput) ? 0 : parseInt(minInput);
  window.maxValue = isNaN(maxInput) ? 100 : parseInt(maxInput);

  // Ограничиваем диапазон [-999, 999]
  minValue = Math.max(-999, minValue);
  maxValue = Math.min(999, maxValue);

  // Если min > max — меняем местами
  if (minValue > maxValue) {
    [minValue, maxValue] = [maxValue, minValue];
    document.getElementById("minInput").value = minValue;
    document.getElementById("maxInput").value = maxValue;
  }

  window.orderNumber = 1;
  window.gameRun = true;

  // Первое предположение
  window.answerNumber = Math.floor((minValue + maxValue) / 2);

  // Показываем игровую карточку, скрываем настройки
  document.getElementById("gameCard").style.display = "flex";
  document.querySelector(".input-group").style.display = "none";
  document.getElementById("startBtn").style.display = "none";

  // Обновляем интерфейс
  document.getElementById("orderNumberField").textContent = orderNumber;
  updateAnswerText();
}

// Обновляет текст вопроса (число или словами)
function updateAnswerText() {
  const textNumber = numberToText(answerNumber);
  const displayText = textNumber.length < 20 ? textNumber : answerNumber;

  document.getElementById("answerField").textContent =
    getQuestion() + displayText + "?";
}

// Обработчики событий
document.addEventListener("DOMContentLoaded", () => {
  // Кнопка «Начать игру»
  document.getElementById("startBtn").addEventListener("click", startGame);

  // Кнопка «Заново»
  document.getElementById("btnRetry").addEventListener("click", () => {
    // Скрываем игровую карточку, показываем настройки
    document.getElementById("gameCard").style.display = "none";
    document.querySelector(".input-group").style.display = "flex";
    document.getElementById("startBtn").style.display = "block";

    // Очищаем поля (можно оставить текущие значения, если нужно)
    // document.getElementById('minInput').value = 0;
    // document.getElementById('maxInput').value = 100;
  });

  // Кнопка «больше»
  document.getElementById("btnOver").addEventListener("click", () => {
    if (!gameRun) return;

    if (minValue === maxValue) {
      // Пользователь ошибся в ответах
      const phrase =
        Math.random() < 0.5
          ? "Вы загадали не то число!"
          : "Я запутался… Может, начнём заново?";
      document.getElementById("answerField").textContent = phrase;
      gameRun = false;
      return;
    }

    minValue = answerNumber + 1;
    answerNumber = Math.floor((minValue + maxValue) / 2);
    orderNumber++;

    document.getElementById("orderNumberField").textContent = orderNumber;
    updateAnswerText();
  });

  // Кнопка «меньше»
  document.getElementById("btnLess").addEventListener("click", () => {
    if (!gameRun) return;

    if (minValue === maxValue) {
      const phrase =
        Math.random() < 0.5
          ? "Что-то пошло не так…"
          : "Кажется, вы меня запутали!";
      document.getElementById("answerField").textContent = phrase;
      gameRun = false;
      return;
    }

    maxValue = answerNumber - 1;
    answerNumber = Math.floor((minValue + maxValue) / 2);
    orderNumber++;

    document.getElementById("orderNumberField").textContent = orderNumber;
    updateAnswerText();
  });

  // Кнопка «Верно!»
  document.getElementById("btnEqual").addEventListener("click", () => {
    if (!gameRun) return;

    document.getElementById("answerField").textContent = getWinMessage();
    gameRun = false;
  });
});
