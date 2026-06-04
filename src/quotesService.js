const quotes = [
    {
        text: 'To be, or not to be, that is the question.',
        author: 'William Shakespeare'
    },

    {
        text: 'I have a dream.',
        author: 'Martin Luther King Jr.'
    },

    {
        text: 'The only way to do great work is to love what you do.',
        author: 'Steve Jobs'
    },

    {
        text: 'May the Force be with you.',
        author: 'Star Wars'
    },

    {
        text: 'Be the change that you wish to see in the world.',
        author: 'Mahatma Gandhi'
    }
];


let currentIndex = 0;

export function getRandomQuote() {
    currentIndex = Math.floor(
        Math.random() * quotes.length
    );

    return quotes[currentIndex];
}

export function getNextQuote() {

    if (currentIndex >= quotes.length - 1) {
        currentIndex = 0;
    } else {
        currentIndex++;
    }

    return quotes[currentIndex];
}

export function getPreviousQuote() {

    if (currentIndex <= 0) {
        currentIndex = quotes.length - 1;
    } else {
        currentIndex--;
    }

    return quotes[currentIndex];
}

export function getCurrentIndex() {
    return currentIndex + 1;
}

export function getTotalQuotes() {
    return quotes.length;
}