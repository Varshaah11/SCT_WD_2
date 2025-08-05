# SCT_WD_2

# ProTimer - Advanced Stopwatch Application

## 📋 Project Overview

**ProTimer** is a feature-rich, professional-grade stopwatch application . This web-based application combines precision timing with an elegant user interface, offering advanced features for time tracking, lap management, and data analysis.

## 📸 Screenshots

### Main Stopwatch Interface  
<img width="1439" height="799" alt="Screenshot 2025-08-05 at 6 27 01 PM" src="https://github.com/user-attachments/assets/d1eef383-9d25-4a1a-8ab1-e5cbdf1d55f0" />

### Dark Mode  
<img width="1440" height="793" alt="Screenshot 2025-08-05 at 6 27 26 PM" src="https://github.com/user-attachments/assets/1b250c72-50be-4f66-b11c-06a0b6638bbe" />

### Lap Tracking View  

<img width="1440" height="808" alt="Screenshot 2025-08-05 at 6 28 09 PM" src="https://github.com/user-attachments/assets/32eabca1-3148-43e8-a113-913a56348612" />

## ✨ Features

### ⏱️ Core Timer Functionality
- **Precision Timing**: Accurate to 10 milliseconds
- **Multiple Time Units**: Hours, Minutes, Seconds, Milliseconds
- **Real-time Updates**: Smooth, animated time display
- **Progress Visualization**: Circular progress ring showing seconds

### 🏃‍♂️ Advanced Lap Management
- **Unlimited Laps**: Record as many lap times as needed
- **Split Timing**: Individual lap times and cumulative totals
- **Performance Analysis**: Automatic best/worst lap identification
- **Visual Indicators**: Trophy icons for best laps, distinctive styling for performance tracking

### 🎨 User Experience
- **Dual Themes**: Light and Dark mode with smooth transitions
- **Sound Effects**: Audio feedback using Web Audio API
- **Keyboard Shortcuts**: Full keyboard navigation support
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Animated UI**: Smooth transitions and visual feedback

### 📊 Data Management
- **Export Functionality**: Download lap times as formatted text files
- **Statistics Tracking**: Total laps, best lap times, and performance metrics
- **Session Persistence**: Maintains data during browser session

### 🎮 Interactive Elements
- **Floating Background Animations**: Dynamic geometric shapes and particles
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Accessibility Features**: Keyboard navigation and high contrast support

## 🚀 Technology Stack

### Frontend Technologies
- **HTML5**: Semantic markup with modern web standards
- **CSS3**: Advanced styling with custom properties, grid, flexbox, and animations
- **JavaScript ES6+**: Modern JavaScript with classes, modules, and async/await

### Web APIs Used
- **Web Audio API**: For sound effects and audio feedback
- **File API**: For data export functionality
- **Visibility API**: For tab switching optimization
- **Performance API**: For high-precision timing

### CSS Features
- **Custom Properties**: Dynamic theming system
- **CSS Grid & Flexbox**: Responsive layout management
- **CSS Animations**: Smooth transitions and micro-interactions
- **Media Queries**: Mobile-first responsive design

## 📁 Project Structure

```
protimer/
│
├── index.html          # Main HTML structure
├── style.css           # Complete CSS styling and animations
├── script.js           # Core JavaScript functionality
└── README.md           # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Modern web browser (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- Local web server (optional, for development)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd protimer
   ```

2. **Open the application**
   - Double-click `index.html` to open in your default browser
   - Or serve using a local web server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server
     ```

3. **Start using ProTimer**
   - Open your browser and navigate to the application
   - Begin timing with the Start button or Space key

## 🎮 Usage Guide

### Basic Operations
- **Start Timer**: Click "Start" button or press `Space`
- **Pause Timer**: Click "Pause" button or press `Space` (while running)
- **Reset Timer**: Click "Reset" button or press `R`
- **Record Lap**: Click "Lap" button or press `L` (while running)

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Start/Pause timer |
| `R` | Reset timer |
| `L` | Record lap time |
| `C` | Clear all laps |
| `T` | Toggle theme |
| `S` | Toggle sound |
| `E` | Export data |
| `Esc` | Close shortcuts panel |

### Advanced Features
- **Theme Switching**: Toggle between light and dark modes
- **Sound Control**: Enable/disable audio feedback
- **Data Export**: Download session data as text file
- **Performance Tracking**: Automatic identification of best and worst laps


## 📄 License
 All rights reserved.

---

### 🎉 Project Highlights

> "ProTimer represents a comprehensive exploration of modern web development techniques, combining precision functionality with elegant design. This project showcases the practical application of HTML5, CSS3, and JavaScript ES6+ in creating a professional-grade web application."
