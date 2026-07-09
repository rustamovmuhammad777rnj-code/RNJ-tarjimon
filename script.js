const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const fromLanguage = document.getElementById('fromLanguage');
const toLanguage = document.getElementById('toLanguage');
const translateBtn = document.getElementById('translateBtn');
const swapBtn = document.getElementById('swapBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');

// HTML kodlarini oddiy matnga aylantirish (&#39; xatosini tuzatish uchun)
function decodeHTML(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

// Tarjima funksiyasi (MyMemory Bepul API)
async function translateText() {
    const text = inputText.value.trim();
    if (!text) return;

    outputText.placeholder = "Tarjima qilinmoqda...";
    translateBtn.disabled = true;

    const langPair = `${fromLanguage.value}|${toLanguage.value}`;
    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (data.responseData) {
            // decodeHTML orqali belgilarni to'g'rilab chiqaradi
            outputText.value = decodeHTML(data.responseData.translatedText);
        } else {
            outputText.value = "Xatolik yuz berdi.";
        }
    } catch (error) {
        outputText.value = "Server bilan bog'lanishda xatolik!";
    } finally {
        translateBtn.disabled = false;
        outputText.placeholder = "Tarjima bu yerda chiqadi...";
    }
}

// Tugmalar bosilganda ishlashi
translateBtn.addEventListener('click', translateText);

swapBtn.addEventListener('click', () => {
    const tempLang = fromLanguage.value;
    fromLanguage.value = toLanguage.value;
    toLanguage.value = tempLang;

    const tempText = inputText.value;
    inputText.value = outputText.value;
    outputText.value = tempText;
});

clearBtn.addEventListener('click', () => {
    inputText.value = '';
    outputText.value = '';
});

copyBtn.addEventListener('click', () => {
    if (outputText.value) {
        navigator.clipboard.writeText(outputText.value);
        alert('Tarjima nusxalandi!');
    }
});