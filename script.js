// Stopwatch functionality
class Stopwatch {
    constructor() {
        this.seconds = 0;
        this.minutes = 0;
        this.hours = 0;
        this.milliseconds = 0;
        this.intervalId = null;
        this.isRunning = false;
        this.lapTimes = [];
        this.lapCount = 0;

        // DOM elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.millisecondsElement = document.getElementById('milliseconds');
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapList = document.getElementById('lapList');

        // Theme toggle
        this.themeToggle = document.getElementById('themeToggle');
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Bind event listeners
        this.startBtn.addEventListener('click', () => this.start());
        this.stopBtn.addEventListener('click', () => this.stop());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.recordLap());

        // Initialize theme
        this.currentTheme = localStorage.getItem('stopwatchTheme') || 'dark';
        this.applyTheme(this.currentTheme);

        this.updateDisplay();
    }

    start() {
        if (this.isRunning) return; // Prevent multiple intervals

        this.isRunning = true;
        this.intervalId = setInterval(() => {
            this.tick();
        }, 10); // Update every 10ms for smooth millisecond display

        // Update button states
        this.startBtn.disabled = true;
        this.stopBtn.disabled = false;
        this.resetBtn.disabled = false;
        this.lapBtn.disabled = false;
    }

    stop() {
        if (!this.isRunning) return;

        this.isRunning = false;
        clearInterval(this.intervalId);
        this.intervalId = null;

        // Update button states
        this.startBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.lapBtn.disabled = true;
    }

    reset() {
        this.stop();
        this.seconds = 0;
        this.minutes = 0;
        this.hours = 0;
        this.milliseconds = 0;
        this.lapTimes = [];
        this.lapCount = 0;
        this.updateDisplay();
        this.updateLapDisplay();

        // Update button states
        this.startBtn.disabled = false;
        this.resetBtn.disabled = true;
        this.lapBtn.disabled = true;
    }

    tick() {
        this.milliseconds += 10; // Increment by 10ms (our interval)

        if (this.milliseconds >= 1000) {
            this.milliseconds = 0;
            this.seconds++;

            if (this.seconds >= 60) {
                this.seconds = 0;
                this.minutes++;

                if (this.minutes >= 60) {
                    this.minutes = 0;
                    this.hours++;
                }
            }
        }

        this.updateDisplay();
    }

    updateDisplay() {
        this.hoursElement.textContent = this.formatTime(this.hours);
        this.minutesElement.textContent = this.formatTime(this.minutes);
        this.secondsElement.textContent = this.formatTime(this.seconds);
        this.millisecondsElement.textContent = this.formatMilliseconds(this.milliseconds);
    }

    formatTime(time) {
        return time.toString().padStart(2, '0');
    }

    formatMilliseconds(ms) {
        return ms.toString().padStart(3, '0');
    }

    recordLap() {
        if (!this.isRunning) return;

        this.lapCount++;
        const lapTime = {
            number: this.lapCount,
            hours: this.hours,
            minutes: this.minutes,
            seconds: this.seconds,
            milliseconds: this.milliseconds
        };

        this.lapTimes.push(lapTime);
        this.updateLapDisplay();
    }

    updateLapDisplay() {
        this.lapList.innerHTML = '';

        if (this.lapTimes.length === 0) return;

        // Show laps in reverse order (most recent first)
        const lapsToShow = this.lapTimes.slice().reverse();

        lapsToShow.forEach((lap, index) => {
            const lapElement = document.createElement('div');
            lapElement.className = 'lap-item';

            const lapNumber = this.lapTimes.length - index;
            const timeString = `${this.formatTime(lap.hours)}:${this.formatTime(lap.minutes)}:${this.formatTime(lap.seconds)}.${this.formatMilliseconds(lap.milliseconds)}`;

            lapElement.innerHTML = `
                <span class="lap-number">Lap ${lapNumber}</span>
                <span class="lap-time">${timeString}</span>
            `;

            this.lapList.appendChild(lapElement);
        });
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('stopwatchTheme', this.currentTheme);
    }

    applyTheme(theme) {
        document.body.className = `${theme}-theme`;
        this.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Initialize stopwatch when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const stopwatch = new Stopwatch();

    // Set initial button states
    stopwatch.stopBtn.disabled = true;
    stopwatch.resetBtn.disabled = true;
});