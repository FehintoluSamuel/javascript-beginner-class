# � Digital Blood Pressure Monitor Simulator

A realistic digital blood pressure (BP) monitor simulator built with HTML, CSS, and JavaScript. This project features a professional medical device interface with an authentic LCD display, control buttons, and measurement memory.

## ✨ Features

- **Digital LCD Display**: Green LED-style display with realistic medical monitor appearance
- **Realistic Measurements**: Systolic/Diastolic pressure readings + Heart rate (pulse)
- **Start/Stop Controls**: Simple button controls to start and stop measurements
- **Armband Size Selection**: Choose from small, medium, or large armband options
- **Status Indicator**: Real-time status updates during measurement
- **Memory Storage**: Displays up to 3 previous readings with timestamps
- **Professional Design**: Authentic medical device styling with 3D effects
- **Responsive Layout**: Works on desktop and mobile devices

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for device structure
- **CSS3**: Advanced styling with gradients, shadows, and animations
- **Vanilla JavaScript**: Event handling and measurement logic (to be implemented)

## 📁 Project Structure

```
Admission_Portal/
├── index.html      # Device interface and HTML structure
├── main.js         # JavaScript logic framework (awaiting implementation)
├── conditional.js  # JavaScript Beginner logic framework
├── style.css       # Professional medical device styling
└── README.md       # Project documentation (this file)
```

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. **Download Project**: Get the project files to your local machine
2. **Open in Browser**: Navigate to the folder and open `index.html`
3. **Start Using**: Click the START button to begin a measurement

## 📊 Device Components

### LCD Display Section
- **Systolic Reading (Top)**: Upper blood pressure reading
- **Diastolic Reading (Middle)**: Lower blood pressure reading
- **Pulse Reading (Right)**: Heart rate in beats per minute (bpm)

### Control Panel
- **Armband Size Selector**: Choose appropriate size before measurement
- **START Button**: Initiates BP measurement
- **STOP Button**: Stops current measurement

### Status Indicators
- **Power LED**: Green blinking indicator showing device is powered
- **Status Bar**: Shows current device status and measurement progress
- **Status Lights**: Animated indicators during measurement

### Memory Section
- **Last 3 Readings**: Displays previous measurements with timestamps
- **Reading Format**: Systolic/Diastolic (mmHg)

## 💻 JavaScript Implementation Guide

The `main.js` file contains the following structure for you to implement:

### Required Functions

1. **START Button Logic**
   ```javascript
   // When clicked:
   // - Generate random BP values (Systolic, Diastolic, Pulse)
   // - Display them on the LCD
   // - Show "MEASURING..." status
   // - Disable START, enable STOP
   // - Animate status lights
   ```

2. **STOP Button Logic**
   ```javascript
   // When clicked:
   // - Clear measurement
   // - Show "STOPPED" status
   // - Enable START, disable STOP
   // - Stop light animations
   ```

3. **Generate Random Values**
   ```javascript
   // Realistic ranges:
   // - Systolic: 90-140 mmHg
   // - Diastolic: 60-90 mmHg
   // - Pulse: 60-100 bpm
   ```

### Typical Implementation Steps

1. Generate three random numbers for BP and pulse
2. Update the display elements with new values
3. Store reading in memory with current time
4. Animate status lights during measurement
5. Enable/disable buttons appropriately

## 🎯 Example Logic Flow

```
User clicks START
    ↓
Generate random BP values (Systolic 90-140, Diastolic 60-90)
Generate random Pulse (60-100 bpm)
    ↓
Update LCD Display with values
Show "MEASURING..." status
Animate status lights
    ↓
Store reading in memory with timestamp
    ↓
User clicks STOP or measurement completes
    ↓
Clear display / Show completed status
Enable START button again
```

## 🔧 Customization Ideas

### Modify BP Ranges
Edit the random number generation to reflect different ranges:
```javascript
// Healthy range
systolic: 100-120
diastolic: 60-80

// Elevated
systolic: 120-130
diastolic: 80-89

// High
systolic: 140+
diastolic: 90+
```

### Add Health Status Indicator
Color-code the display based on BP values:
- 🟢 Green: Normal (Systolic < 120)
- 🟡 Yellow: Elevated (120-139)
- 🔴 Red: High (140+)

### Enhance Animations
- Pulsing effect during measurement
- Smooth number transitions
- Realistic measurement countdown

## 📚 Learning Concepts

This project teaches:

### JavaScript Concepts
- **Event Listeners**: Button click handling
- **Random Numbers**: Math.random() for realistic data
- **DOM Manipulation**: Updating display values
- **State Management**: Tracking measurement status
- **Conditional Logic**: Enabling/disabling buttons
- **String Methods**: Formatting display values
- **Arrays/Objects**: Storing measurement history

### HTML Concepts
- **Semantic Elements**: Proper device structure
- **Form Controls**: Button and select elements
- **Accessibility**: Labels and proper nesting

### CSS Concepts
- **Gradients**: Realistic device appearance
- **Box Shadows**: 3D depth effects
- **Animations**: Blinking and pulsing effects
- **Responsive Design**: Mobile-friendly layout
- **Pseudo-classes**: Hover and active states

## 🐛 Debugging Tips

1. **Check Console**: Press F12 to see console messages
2. **Verify Values**: Log random values before displaying
3. **Test Buttons**: Ensure click events fire correctly
4. **Check Selectors**: Verify DOM element IDs are correct
5. **Inspect Elements**: Use browser DevTools to inspect styling

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Features

### Professional Medical Device Styling
- Realistic LCD green display (#0a3a0a background)
- Authentic device housing with 3D effects
- Power indicator LED with breathing animation
- Professional color scheme (grays and greens)
- Realistic button styling with depth

### User Experience
- Clear labeling and instructions
- Intuitive button layout
- Visual feedback for all interactions
- Status display during measurements
- Memory of previous readings

## 🤝 Learning Resources

- **Random Numbers**: `Math.random() * (max - min) + min`
- **DOM Updates**: `element.textContent = newValue`
- **Button States**: `element.disabled = true/false`
- **Current Time**: `new Date().toLocaleTimeString()`

## 📄 License

Open source and available for educational use.

---

**Made with ❤️ for JavaScript learners exploring realistic UI design and interactive applications**

---

## Next Steps for Implementation

1. Review the device layout and components
2. Open `main.js` and review the structure
3. Implement the START button logic
4. Add random number generation
5. Implement the STOP button logic
6. Test with various BP value ranges
7. Enhance with additional features (animations, health status, etc.)

- A1: 6 points
- B2: 5 points
- B3: 4 points
- C4: 3 points
- C5: 2 points
- C6: 1 point
- D7, E8, F9: 0 points

## 📚 WAEC Subjects Included

### Science Subjects
Mathematics, English Language, Physics, Chemistry, Biology, Further Mathematics, Agricultural Science, Geography, Technical Drawing

### Arts Subjects
Literature in English, History, Government, Christian Religious Studies, Islamic Religious Studies, French, Arabic, Yoruba, Igbo, Hausa, Fine Arts, Music, Civic Education

### Commercial Subjects
Economics, Commerce, Accounting, Business Studies, Office Practice, Marketing, Insurance, Data Processing, Computer Studies

### Other Subjects
Home Economics, Physical Education, Animal Husbandry, Book Keeping

## 🔧 Customization

### Modifying Eligibility Criteria

Update the criteria in `main.js`:

```javascript
const utmeEligible = utmeScore >= 180;  // Change threshold
const waecEligible = waecPoints >= 25;  // Change points requirement
```

### Adding Subjects

Add new subjects to the `waecSubjects` array in `main.js`.

### Grade Points

Modify `gradePoints` object to change point values.

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

Feel free to contribute by:
- Adding more subjects
- Improving the UI/UX
- Adding more detailed eligibility criteria
- Reporting bugs

## 📄 License

This project is open source and available under the MIT License.

---

**Built for educational purposes to demonstrate JavaScript form handling and logic.**