
const input = document.getElementById('wordCounterInput');
const countDisplay = document.getElementById('countDisplay');

input.addEventListener('input', function() {
    const text = this.value;
    const wordCount = countWords(text);
    countDisplay.textContent = wordCount;
});

function countWords(str) {
    const trimmedStr = str.trim();
    if (trimmedStr === "") {
        return 0;
    }

    const wordsArray = trimmedStr.slice(/\s+/);
    return wordsArray.length;
}