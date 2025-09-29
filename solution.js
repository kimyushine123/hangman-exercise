// solution.js

// 1. Check your runtime's module system. If CommonJS is required, use:
// const prompt = require("./prompt.js");
// const data = require("./data.js");

import prompt from "./prompt.js";
import data from "./data.js";

// 2. Safely get a random word from the data
// Assuming data is an object like { words: [...] } and maxattempts is a number
const wordsArray = data.words || []; // Use default empty array if data.words is missing
const MAXATTEMPTS = data.MAXATTEMPTS || 6; // Use a default value if missing

// Use wordsArray.length, not data.length
const randomIndex = Math.floor(Math.random() * wordsArray.length);
const word = wordsArray[randomIndex];

async function runGame(attempt = 0) {
    if (!word) {
        // Handle case where no word was selected (e.g., wordsArray was empty)
        console.log("Error: No word available to start the game.");
        return; 
    }

    const correctAnswer = word.word.toLowerCase(); // Ensure 'word' has a 'word' property
    const answer = await prompt.word(attempt); // Ensure 'prompt.word' exists

    if (answer.toLowerCase() === correctAnswer) {
        console.log("Congratulations! You've guessed the word correctly!");
        return;
    } else {
        const progress = correctAnswer.slice(0, attempt + 1);
        console.log(`Progress: ${progress}`);

        if (attempt + 1 < MAXATTEMPTS) {
            // Ensure 'word' has a 'word_hint' property and access it safely
            const hint = word.word_hint || "No hint available."; 
            console.log(`Hint: ${hint}`);
        }

        if (attempt + 1 >= MAXATTEMPTS) {
            console.log(`Game over! The word was: ${correctAnswer}`);
            return;
        }

        runGame(attempt + 1);
    }
}

runGame();