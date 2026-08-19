const textInput = document.getElementById('textInput');
const wordCount = document.getElementById('wordCount');
const charCount = document.getElementById('charCount');
const charNoSpaceCount = document.getElementById('charNoSpaceCount');
const sentenceCount = document.getElementById('sentenceCount');
const paraCount = document.getElementById('paraCount');
const avgWordLen = document.getElementById('avgWordLen');
const readTime = document.getElementById('readTime');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');

function analyze() {
    const text = textInput.value;

    const words = text.trim().length ? text.trim().split(/\s+/) : [];
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const sentences = text.trim().length ? (text.match(/[^.!?]+[.!?]+/g) || (text.trim() ? [text.trim()] : [])).length : 0;
    const paragraphs = text.trim().length ? text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;

    const totalWordChars = words.reduce((sum, w) => sum + w.length, 0);
    const avgLen = words.length ? (totalWordChars / words.length).toFixed(1) : '0';

    const wpm = 200;
    const minutes = words.length / wpm;
    let timeLabel;
    if (minutes < 1) timeLabel = '< 1 min read';
    else timeLabel = '~' + Math.ceil(minutes) + ' min read';

    wordCount.textContent = words.length;
    charCount.textContent = chars;
    charNoSpaceCount.textContent = charsNoSpace;
    sentenceCount.textContent = sentences;
    paraCount.textContent = paragraphs;
    avgWordLen.textContent = avgLen;
    readTime.textContent = timeLabel;
}

textInput.addEventListener('input', analyze);

clearBtn.addEventListener('click', () => {
    textInput.value = '';
    analyze();
    textInput.focus();
});

copyBtn.addEventListener('click', () => {
    if (!textInput.value) return;
    navigator.clipboard.writeText(textInput.value).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied';
        setTimeout(() => { copyBtn.textContent = orig; }, 1200);
    });
});

analyze();
