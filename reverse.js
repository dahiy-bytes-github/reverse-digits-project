/**
 * Reverses the digits of a given integer.
 *
 * This utility function works with both positive and negative numbers.
 * Leading zeros in the reversed number are dropped.
 *
 * @param {number} num - The integer to reverse.
 * @returns {number} The reversed integer. If input is `NaN`, result will also be `NaN`.
 *
 * @example
 * reverseNumber(1234);   // 4321
 * reverseNumber(-567);   // -765
 * reverseNumber(1200);   // 21
 */
function reverseNumber(num) {
    let reversed = 0;
    const isNegative = num < 0;

    // Work with absolute value during reversal
    num = Math.abs(num);

    // Reverse digits using modulo and integer division
    while (num > 0) {
        const lastDigit = num % 10;
        reversed = reversed * 10 + lastDigit;
        num = Math.floor(num / 10);
    }

    // Restore negative sign if necessary
    return isNegative ? -reversed : reversed;
}

/**
 * Handles the "Reverse" button click event and updates the DOM with the reversed number.
 *
 * Reads the user input from the field `#userNumber`, validates it,
 * calls {@link reverseNumber}, and displays the result in `#output`.
 *
 * @param {MouseEvent} event - The click event automatically passed by the button's event listener.
 * @returns {void} This function updates the DOM directly, no return value.
 *
 * @throws {TypeError} Will throw if the required DOM elements (`#reverseBtn`, `#userNumber`, `#output`)
 *                     are missing from the document.
 *
 * @example
 * // With the provided HTML:
 * // User enters "1234" and clicks "Reverse"
 * // Output: "Reversed: 4321"
 */
function handleReverseButtonClick(event) {
    const inputField = document.getElementById("userNumber");
    const outputField = document.getElementById("output");

    const userInput = inputField.value;

    // Guard clause: Check for empty input
    if (userInput === "") {
        outputField.innerText = "Please enter a number.";
        return;
    }

    // Convert string input to number and reverse it
    const inputNumber = Number(userInput);
    const reversedNumber = reverseNumber(inputNumber);

    // Display result in the DOM
    outputField.innerText = "Reversed: " + reversedNumber;
}

// Attach event listener to the button
document.getElementById("reverseBtn").addEventListener("click", handleReverseButtonClick);
