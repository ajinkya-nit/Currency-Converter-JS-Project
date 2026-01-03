💱 Currency Converter

A lightweight, responsive, and real-time currency conversion tool built with vanilla JavaScript. This application allows users to quickly convert between various global currencies using live exchange rate data.

🚀 Features

Live Exchange Rates: Dynamically fetches the latest currency data from a public API.

Swap Mechanism: One-click functionality to swap "From" and "To" currencies and instantly update the conversion.

Dynamic Dropdowns: Automatically populates currency lists based on available data from the API.

Clean UI/UX:

Custom typography using Google Fonts (Satisfy and Roboto Slab).

Visual feedback with gradient text and modern layout.

Read-only output fields to prevent accidental manual edits.

Fully Responsive: Designed to work across different screen sizes.

🛠️ Built With

HTML5: Semantic structure.

CSS3: Custom styling with Flexbox and modern CSS properties.

JavaScript (ES6+):

fetch() for API requests.

async/await for handling asynchronous operations.

Event-driven logic for user interactions.

🌐 API Reference

This project utilizes the Currency API provided by Fawaz Ahmed.

Base URL: https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/

Endpoints Used:

List of currencies: /currencies.json

Specific exchange rates: /currencies/{currencyCode}.json

🏁 Getting Started

Prerequisites

You only need a modern web browser (Chrome, Firefox, Safari, Edge) to run this project. No installation is required as it uses CDN-hosted assets.

Installation

Clone the repository:

git clone [https://github.com/yourusername/currency-converter.git](https://github.com/yourusername/currency-converter.git)


Navigate to the project directory:

cd currency-converter


Open index.html in your browser.

📂 Project Structure

index.html: The main entry point and structure of the application.

style.css: All layout designs, color schemes, and font configurations.

script.js: The engine of the app, handling API calls and user interactions.

📜 License

This project is open-source and available under the MIT License.

Created with ❤️ by Ajinkya!
