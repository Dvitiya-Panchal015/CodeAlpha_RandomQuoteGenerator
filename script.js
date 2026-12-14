
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Do what you can, with what you have.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const button = document.getElementById("newQuote");

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    quoteElement.textContent = quotes[randomIndex].text;
    authorElement.textContent = "- " + quotes[randomIndex].author;
}

button.addEventListener("click", generateQuote);

generateQuote();
