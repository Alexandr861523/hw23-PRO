const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const quoteIndexElement =
    document.getElementById('quote-index');

export function renderQuote(quote) {

    if (!quote) {
        quoteElement.textContent = 'Quote not found';
        authorElement.textContent = '';
        return;
    }

    quoteElement.textContent = `"${quote.text}"`;

    authorElement.textContent =
        `— ${quote.author}`;
}


export function renderQuoteIndex(index, total) {

    quoteIndexElement.textContent =
        `Цитата ${index} з ${total}`;
}