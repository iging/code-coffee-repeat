# ☕ Code Coffee Repeat

## Overview

A fun and interactive JavaScript simulation that demonstrates a never-ending coffee drinking cycle. This project showcases basic object-oriented programming concepts in JavaScript, including class definitions, methods, and control flow, all wrapped in a lighthearted coffee-themed package.

## 🚀 Features

- **Interactive Coffee Simulation**: Watch as the code automatically drinks and refills coffee in an endless loop
- **Object-Oriented Design**: Clean implementation using JavaScript classes and methods
- **Console-Based Feedback**: Real-time updates in the console about the coffee's status
- **Simple & Educational**: Perfect for beginners learning about JavaScript classes and control flow

## 🛠️ Setup

1. **Prerequisites**:

   - Node.js (v14 or higher) installed on your machine
   - Basic understanding of JavaScript

2. **Installation**:

   ```bash
   # Clone the repository
   git clone https://github.com/iging/code-coffee-repeat.git

   # Navigate to the project directory
   cd code-coffee-repeat
   ```

## 🚦 Usage

1. Run the script using Node.js:

   ```bash
   node code-coffee-repeat.js
   ```

2. Watch the console output to see the coffee drinking cycle in action:

   ```
   Drank the Coffee!
   Refilled the Coffee!
   Drank the Coffee!
   Refilled the Coffee!
   ...
   ```

3. To stop the program, press `Ctrl + C` in your terminal.

## 🧑‍💻 How It Works

The program uses a simple `Coffee` class with two main methods:

- `drink()`: Simulates drinking coffee (sets `isEmpty` to true)
- `refill()`: Simulates refilling the coffee (sets `isEmpty` to false)

An infinite loop continuously checks if the coffee is empty and either drinks or refills it accordingly.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests to improve this project.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

_"Code now, coffee now, repeat forever."_
