# Stopwatch

A modern, feature-rich stopwatch web application built with HTML, CSS, and JavaScript.

## Features

- **Precise Time Tracking**: Displays hours, minutes, seconds, and milliseconds
- **Start/Stop/Reset Controls**: Full control over timing functionality
- **Lap Recording**: Record and display lap times with split timing
- **Dark/Light Theme**: Toggle between themes with persistent preference storage
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean UI**: Modern, intuitive interface design

## How to Use

1. **Starting the Stopwatch**: Click the "Start" button to begin timing
2. **Stopping**: Click "Stop" to pause the timer
3. **Resetting**: Click "Reset" to clear the timer and start fresh
4. **Recording Laps**: Click "Lap" while the timer is running to record split times
5. **Theme Toggle**: Click the moon/sun icon to switch between dark and light themes

## Controls

- **Start**: Begins the stopwatch timer
- **Stop**: Pauses the current timing session
- **Reset**: Stops timing and clears all recorded data
- **Lap**: Records the current time as a lap (while running)

## Technical Details

- **Timer Resolution**: Updates every 10 milliseconds for smooth millisecond display
- **Theme Persistence**: User theme preference is saved in localStorage
- **Lap Management**: Laps are displayed in reverse chronological order (most recent first)
- **Button States**: Buttons are intelligently disabled/enabled based on stopwatch state

## Browser Compatibility

This stopwatch works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- LocalStorage API

## File Structure

```
stopwatch/
├── index.html      # Main HTML structure
├── script.js       # JavaScript functionality
├── styles.css      # CSS styling and themes
└── README.md       # Project documentation
```

## Development

To run the stopwatch locally:

1. Clone or download the project files
2. Open `index.html` in a web browser
3. No build process or dependencies required

## License

This project is open source and available under the [MIT License](LICENSE).