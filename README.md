# TextUtils

TextUtils is a powerful, user-friendly React web app that allows you to manipulate text in multiple ways. It supports features like uppercase/lowercase conversion, sentence case, capitalization, removing extra spaces, copying, downloading, text-to-speech, and search with highlights. It also supports dark and light modes for comfortable reading. [web:26][web:29]

---

### Screenshots

#### Home Page
![Home Page](screenshots/homepage.png)

#### Dark Mode
![Dark Mode](screenshots/darkmode.png)

#### About Page
![About Page](screenshots/about.png)

## Features

- Convert to Uppercase / Lowercase  
- Capitalize Words  
- Sentence Case Conversion  
- Remove Extra Spaces  
- Copy to Clipboard  
- Download Text as File  
- Text-to-Speech  
- Find & Replace Words (case-insensitive)  
- Search and Highlight Words  
- Dark / Light Mode Toggle  
- Responsive Design – works on all devices  

---

## Demo

_Add a screenshot or GIF of your app here._

---

## Installation

1. **Clone the repository**
git clone https://github.com/your-username/textutils.git
cd textutils


2. **Install dependencies**
npm install


3. **Start the development server**
npm start


Your app should now be running at `http://localhost:3000`.

---

## Usage

1. Type or paste your text into the textarea.  
2. Use the buttons to manipulate your text:
- ⬆ **Uppercase** – Convert text to uppercase  
- ⬇ **Lowercase** – Convert text to lowercase  
- 🅰 **Capitalize** – Capitalize the first letter of every word  
- 📝 **Sentence Case** – Capitalize the first letter of each sentence  
- 🔹 **Remove Spaces** – Remove extra spaces between words  
- 📋 **Copy** – Copy text to clipboard  
- ⬇ **Download** – Download text as a `.txt` file  
- 🔊 **Speak** – Text-to-speech  
- 🎯 **Focus** – Focus on the textarea  
- 🔍 **Find & Replace** – Replace a word in your text  

3. Use the search bar in the Navbar to highlight words inside the text.

---

## Dark Mode

Toggle between light and dark mode using the switch in the Navbar. Dark mode changes the background and text color for comfortable reading at night. [web:26]

---

## Tech Stack

- React  
- React Router – For routing between Home and About pages  
- React Toastify – For notifications  
- Bootstrap 5 – For styling and responsive design  
- JavaScript / HTML / CSS  

---

## Folder Structure

textutils/
├─ public/
├─ src/
│ ├─ components/
│ │ ├─ Navbar.jsx
│ │ ├─ TextForm.jsx
│ │ ├─ About.jsx
│ ├─ App.jsx
│ ├─ index.js
│ ├─ index.css
├─ package.json
├─ README.md