import './style.css';
import {
    getRandomQuote,
    getNextQuote,
    getPreviousQuote,
    getCurrentIndex,
    getTotalQuotes
} from './quotesService.js';

import {
    renderQuote,
    renderQuoteIndex
} from './ui.js';


const randomButton = document.getElementById('random-btn');
const nextButton = document.getElementById('next-btn');
const prevButton = document.getElementById('prev-btn');


function updateUI(quote) {
    renderQuote(quote);

    renderQuoteIndex(
        getCurrentIndex(),
        getTotalQuotes()
    );
}

randomButton.addEventListener('click', () => {
    try {
        const quote = getRandomQuote();
        updateUI(quote);

    } catch (error) {
        console.error(error);
    }
});

nextButton.addEventListener('click', () => {
    try {
        const quote = getNextQuote();
        updateUI(quote);

    } catch (error) {
        console.error(error);
    }
});

prevButton.addEventListener('click', () => {
    try {
        const quote = getPreviousQuote();
        updateUI(quote);

    } catch (error) {
        console.error(error);
    }
});