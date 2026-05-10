# 🎲 Random Number Generator - Dice Roller

A simple, interactive web-based dice roller application built with HTML, CSS, and JavaScript. This project demonstrates fundamental web development concepts including DOM manipulation, event handling, and CSS animations, making it perfect for beginners learning JavaScript.

## ✨ Features

- **Interactive Dice Rolling**: Click the roll button to generate a random number between 1 and 6
- **Visual Feedback**: Smooth rolling animation with 3D perspective effects
- **Statistics Tracking**: Displays the last rolled number and total roll count
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, gradient-based design with intuitive user interface

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and responsive design
- **Vanilla JavaScript**: DOM manipulation and event handling (no frameworks required)

## 📁 Project Structure

```
Random_number_Generator/
├── index.html      # Main HTML file with the application structure
├── main.js         # Core JavaScript logic for dice rolling functionality
├── style.css       # CSS styles and animations
├── test.js         # Alternative/test version of the JavaScript code
└── README.md       # Project documentation (this file)
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or dependencies required

### Installation

1. **Clone or Download**: Download the project files to your local machine
2. **Open in Browser**: Navigate to the project directory and open `index.html` in your web browser
3. **Start Rolling**: Click the "🎲 ROLL" button to generate random numbers!

### Usage

1. Open `index.html` in any modern web browser
2. Click the large "🎲 ROLL" button to roll the dice
3. Watch the animated dice roll and see the result
4. View your roll history in the statistics section below

## 🎯 Learning Objectives

This project covers essential JavaScript concepts:

- **DOM Selection**: Using `getElementById()` to access HTML elements
- **Event Listeners**: Adding click event handlers to buttons
- **Random Number Generation**: Using `Math.random()` and `Math.floor()`
- **State Management**: Tracking roll count and last number
- **CSS Animations**: Creating smooth transitions and keyframe animations
- **Asynchronous Programming**: Using `setTimeout()` for animation timing

## 🔧 Customization

### Changing Dice Range

To modify the number range (currently 1-6), update the `rollDice()` function in `main.js`:

```javascript
// Change this line to adjust the range
const random = Math.floor(Math.random() * 6) + 1; // Currently 1-6
```

### Styling Modifications

The `style.css` file contains all visual styling. Key customizable elements:

- **Colors**: Modify the gradient backgrounds in `.body` and `.dice`
- **Animation Duration**: Adjust the `0.6s` timing in animations
- **Dice Size**: Change the `150px` dimensions in `.dice`

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

This is a beginner-friendly project! Feel free to:

- Report bugs or issues
- Suggest new features
- Submit pull requests for improvements
- Use it as a learning resource

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🙏 Acknowledgments

- Built as part of JavaScript beginner learning curriculum
- Inspired by classic dice rolling games
- Icons provided by Unicode emoji

---

**Made with ❤️ for learning JavaScript fundamentals**