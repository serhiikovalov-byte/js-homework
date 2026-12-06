// === Завдання 2. Динамічна зміна тексту ===
const dynamicHeading = document.getElementById('dynamic-heading');
const changeTextBtn = document.getElementById('change-text-btn');

let isChanged = false;

changeTextBtn.addEventListener('click', () => {
    if (!isChanged) {
        dynamicHeading.textContent = 'Текст заголовка успішно змінено за допомогою JS!';
        dynamicHeading.style.color = '#2b6cb0';
        dynamicHeading.style.fontSize = '28px';
        isChanged = true;
    } else {
        dynamicHeading.textContent = 'Початковий текст заголовка';
        dynamicHeading.style.color = '#2d3748';
        dynamicHeading.style.fontSize = '20px';
        isChanged = false;
    }
});


// === Завдання 3. Робота з полем введення та валідація ===
const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const clearBtn = document.getElementById('clear-btn');
const resultMessage = document.getElementById('result-message');

greetBtn.addEventListener('click', () => {
    const userName = nameInput.value.trim();

    if (userName === '') {
        resultMessage.textContent = 'Помилка! Будь ласка, введіть ваше ім\'я.';
        resultMessage.className = 'message error';
    } else {
        resultMessage.textContent = `Привіт, ${userName}!`;
        resultMessage.className = 'message success';
    }
});

clearBtn.addEventListener('click', () => {
    nameInput.value = '';
    resultMessage.textContent = '';
    resultMessage.className = 'message';
    nameInput.focus();
});

