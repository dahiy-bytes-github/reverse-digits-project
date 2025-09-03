# Assembly for Learning JavaScript Functions

A beginner-friendly project that demonstrates how to reverse the digits of a number using **JavaScript functions** and **DOM manipulation**.  
This project is designed as a simple learning tool for newcomers to JavaScript, showing how functions, event handling, and input validation work together in a browser environment.

---

## 📌 Features

- 🔄 Reverse digits of **positive and negative integers**
- 🛑 Handle **empty input** with user-friendly feedback
- 🎨 Simple, interactive interface with **input field, button, and output area**
- ⚡ Lightweight — **no external libraries required**
- 🌐 Runs directly in the browser with **HTML, CSS, and JavaScript**

---

## 🛠️ Technologies Used

- **JavaScript (ES6)** – logic and DOM manipulation  
- **HTML5** – structure and UI  
- **CSS3** – basic styling  

---

## 📂 Code Structure

assembly-js-functions/
│
├── index.html # Main HTML file (entry point)
├── reverse.js # JavaScript file (core logic for reversing numbers)
├── styles.css # Stylesheet (basic styling for UI)
└── README.md # Project documentation


---

## 🚀 Installation

1. Clone or download this repository:
   ```bash
   git clone https://github.com/dahiy-bytes-github/reverse-digits-project
2. Open the project folder:
   cd reverse-digits-project
3. Open index.html in your preferred modern web browser (Chrome, Firefox, Edge, Safari).
4. Optionally, run using a local development server (e.g., Live Server in VS Code) for best results. 


---

## 📖 Usage

1. Open the webpage in your browser.
2. Enter a number in the input field.
3. Click the Reverse button.
4. The reversed number will appear below the button.

---

## Example

1. Input: 1234 → Output: Reversed: 4321
2. Input: -567 → Output: Reversed: -765
3. Click the Reverse button.
4. Input: (empty) → Output: Please enter a number.

## ⚙️ Configuration Options

Currently, this project is lightweight and requires no configuration.
However, you can extend it by:
- Styling the interface in styles.css
- Enhancing logic in reverse.js (e.g., handling decimals, very large numbers)
- Localizing text output for different languages


---

## 🐛 Troubleshooting

- Nothing happens when clicking the button: Ensure that reverse.js is correctly linked in index.html:
  <script src="reverse.js"></script>

- NaN displayed in output:
  This happens if the input is not a valid number. Make sure only numeric values are entered.

- Output not updating: Check that the <p id="output"></p> element exists in your index.html.


## 🤝 Contributing

1. Fork this repository.
2. Create a new feature branch (git checkout -b feature/your-feature-name).
3. Commit your changes (git commit -m "Add feature: your feature name").
4. Push to your fork (git push origin feature/your-feature-name).
5. pen a Pull Request for review.


---

## 📜 License

This project is licensed under the MIT License.
You are free to use, modify, and distribute this project, provided that the original license is included in your version.


---

## 💡 Notes & Edge Cases

- Leading zeros are dropped when reversed (1200 → 21).

- Large numbers may lose precision due to JavaScript’s Number limitations.

- Negative numbers are reversed with the minus sign preserved.
