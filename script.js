class ProTimer {
    constructor() {
        // Timer core variables
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.isPaused = false;
        
        // Lap tracking
        this.laps = [];
        this.lapCount = 0;
        
        // Settings
        this.soundEnabled = true;
        this.theme = 'light';
        
        // DOM elements
        this.initializeElements();
        
        // Audio context for sound effects
        this.audioContext = null;
        this.initializeAudio();
        
        // Initialize the application
        this.init();
    }
    
    initializeElements() {
        // Time display elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.millisecondsElement = document.getElementById('milliseconds');
        
        // Control buttons
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.clearLapsBtn = document.getElementById('clearLapsBtn');
        
        // UI elements
        this.lapList = document.getElementById('lapList');
        this.progressCircle = document.getElementById('progressCircle');
        this.progressIcon = document.getElementById('progressIcon');
        
        // Statistics elements
        this.totalLapsElement = document.getElementById('totalLaps');
        this.bestLapElement = document.getElementById('bestLap');
        
        // Theme and sound toggles
        this.themeToggle = document.getElementById('themeToggle');
        this.soundToggle = document.getElementById('soundToggle');
        
        // Shortcuts panel
        this.shortcutsToggle = document.getElementById('shortcutsToggle');
        this.shortcutsPanel = document.getElementById('shortcutsPanel');
    }
    
    initializeAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (error) {
            console.warn('Web Audio API not supported:', error);
            this.soundEnabled = false;
        }
    }
    
    init() {
        // Load saved settings
        this.loadSettings();
        
        // Event listeners for controls
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.addLap());
        this.exportBtn.addEventListener('click', () => this.exportData());
        this.clearLapsBtn.addEventListener('click', () => this.clearLaps());
        
        // Theme and sound toggles
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        this.soundToggle.addEventListener('click', () => this.toggleSound());
        
        // Shortcuts panel
        this.shortcutsToggle.addEventListener('click', () => this.toggleShortcuts());
        
        // Global event listeners
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.addEventListener('click', (e) => this.handleGlobalClick(e));
        
        // Initialize display and UI
        this.updateDisplay();
        this.updateProgressRing(0);
        this.showEmptyState();
        this.updateStatistics();
        
        // Welcome animation
        this.playWelcomeAnimation();
    }
    
    // Timer Control Methods
    start() {
        if (!this.isRunning) {
            this.startTime = Date.now() - this.elapsedTime;
            this.timerInterval = setInterval(() => this.updateTimer(), 10);
            this.isRunning = true;
            this.isPaused = false;
            
            this.updateButtonStates();
            this.updateProgressIcon('pause');
            this.playSound('start');
            
            // Add visual feedback
            this.startBtn.classList.add('bounce');
            setTimeout(() => this.startBtn.classList.remove('bounce'), 600);
        }
    }
    
    pause() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.isRunning = false;
            this.isPaused = true;
            
            this.updateButtonStates();
            this.updateProgressIcon('play');
            this.playSound('pause');
            
            // Add visual feedback
            this.pauseBtn.classList.add('bounce');
            setTimeout(() => this.pauseBtn.classList.remove('bounce'), 600);
        }
    }
    
    reset() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.isPaused = false;
        this.elapsedTime = 0;
        this.startTime = 0;
        
        this.updateDisplay();
        this.updateButtonStates();
        this.updateProgressRing(0);
        this.updateProgressIcon('play');
        this.clearLaps();
        this.playSound('reset');
        
        // Add visual feedback
        this.resetBtn.classList.add('bounce');
        setTimeout(() => this.resetBtn.classList.remove('bounce'), 600);
    }
    
    updateTimer() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
        this.updateProgressRing();
    }
    
    updateDisplay() {
        const time = this.formatTime(this.elapsedTime);
        
        // Animate number changes
        this.animateTimeChange(this.hoursElement, time.hours);
        this.animateTimeChange(this.minutesElement, time.minutes);
        this.animateTimeChange(this.secondsElement, time.seconds);
        this.animateTimeChange(this.millisecondsElement, time.milliseconds);
    }
    
    animateTimeChange(element, newValue) {
        if (element.textContent !== newValue) {
            element.style.transform = 'scale(1.1)';
            element.textContent = newValue;
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 100);
        }
    }
    
    formatTime(timeInMs) {
        const totalSeconds = Math.floor(timeInMs / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((timeInMs % 1000) / 10);
        
        return {
            hours: hours.toString().padStart(2, '0'),
            minutes: minutes.toString().padStart(2, '0'),
            seconds: seconds.toString().padStart(2, '0'),
            milliseconds: milliseconds.toString().padStart(2, '0')
        };
    }
    
    updateButtonStates() {
        if (this.isRunning) {
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.lapBtn.disabled = false;
            this.resetBtn.disabled = true;
        } else if (this.isPaused) {
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.lapBtn.disabled = true;
            this.resetBtn.disabled = false;
        } else {
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.lapBtn.disabled = true;
            this.resetBtn.disabled = false;
        }
    }
    
    updateProgressRing(progress = null) {
        if (progress === null) {
            // Calculate progress based on seconds (0-60)
            const seconds = Math.floor((this.elapsedTime / 1000) % 60);
            progress = seconds / 60;
        }
        
        const circumference = 2 * Math.PI * 50; // radius = 50
        const offset = circumference - (progress * circumference);
        this.progressCircle.style.strokeDashoffset = offset;
    }
    
    updateProgressIcon(icon) {
        const iconMap = {
            'play': 'fas fa-play',
            'pause': 'fas fa-pause',
            'stop': 'fas fa-stop'
        };
        
        this.progressIcon.className = iconMap[icon] || 'fas fa-play';
    }
    
    // Lap Management Methods
    addLap() {
        if (this.isRunning) {
            this.lapCount++;
            const currentTime = this.elapsedTime;
            const previousLapTime = this.laps.length > 0 ? this.laps[this.laps.length - 1].totalTime : 0;
            const splitTime = currentTime - previousLapTime;
            
            const lap = {
                number: this.lapCount,
                totalTime: currentTime,
                splitTime: splitTime,
                timestamp: new Date()
            };
            
            this.laps.push(lap);
            this.renderLap(lap);
            this.updateStatistics();
            this.playSound('lap');
            
            // Scroll to show latest lap
            setTimeout(() => {
                this.lapList.scrollTop = this.lapList.scrollHeight;
            }, 100);
            
            // Add visual feedback
            this.lapBtn.classList.add('bounce');
            setTimeout(() => this.lapBtn.classList.remove('bounce'), 600);
        }
    }
    
    renderLap(lap) {
        // Remove empty state if it exists
        const emptyState = this.lapList.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item slide-in';
        
        const totalTime = this.formatTime(lap.totalTime);
        const splitTime = this.formatTime(lap.splitTime);
        
        // Determine if this is the best or worst lap
        const bestLap = this.getBestLap();
        const worstLap = this.getWorstLap();
        let lapClass = '';
        
        if (bestLap && lap.splitTime === bestLap.splitTime && this.laps.length > 1) {
            lapClass = 'best-lap';
        } else if (worstLap && lap.splitTime === worstLap.splitTime && this.laps.length > 1) {
            lapClass = 'worst-lap';
        }
        
        lapItem.innerHTML = `
            <div class="lap-info">
                <div class="lap-number ${lapClass}">
                    ${lapClass === 'best-lap' ? '<i class="fas fa-trophy"></i>' : ''}
                    ${lapClass === 'worst-lap' ? '<i class="fas fa-snail"></i>' : ''}
                    Lap ${lap.number}
                </div>
                <div class="lap-split">Split: ${splitTime.hours}:${splitTime.minutes}:${splitTime.seconds}:${splitTime.milliseconds}</div>
            </div>
            <div class="lap-times">
                <div class="lap-time">${totalTime.hours}:${totalTime.minutes}:${totalTime.seconds}:${totalTime.milliseconds}</div>
                <div class="lap-total">Total Time</div>
            </div>
        `;
        
        this.lapList.appendChild(lapItem);
        
        // Update all lap items to refresh best/worst indicators
        setTimeout(() => this.updateLapIndicators(), 100);
    }
    
    updateLapIndicators() {
        const bestLap = this.getBestLap();
        const worstLap = this.getWorstLap();
        
        const lapItems = this.lapList.querySelectorAll('.lap-item');
        lapItems.forEach((item, index) => {
            const lapNumber = item.querySelector('.lap-number');
            const lap = this.laps[index];
            
            // Remove existing indicators
            lapNumber.classList.remove('best-lap', 'worst-lap');
            const existingIcons = lapNumber.querySelectorAll('i');
            existingIcons.forEach(icon => icon.remove());
            
            // Add new indicators
            if (bestLap && lap && lap.splitTime === bestLap.splitTime && this.laps.length > 1) {
                lapNumber.classList.add('best-lap');
                lapNumber.insertAdjacentHTML('afterbegin', '<i class="fas fa-trophy"></i> ');
            } else if (worstLap && lap && lap.splitTime === worstLap.splitTime && this.laps.length > 1) {
                lapNumber.classList.add('worst-lap');
                lapNumber.insertAdjacentHTML('afterbegin', '<i class="fas fa-snail"></i> ');
            }
        });
    }
    
    clearLaps() {
        this.laps = [];
        this.lapCount = 0;
        this.lapList.innerHTML = '';
        this.updateStatistics();
        this.showEmptyState();
        this.playSound('clear');
    }
    
    showEmptyState() {
        if (this.laps.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <i class="fas fa-flag-checkered"></i>
                <p>No lap times recorded yet</p>
                <small>Start the timer and click "Lap" to record times</small>
            `;
            this.lapList.appendChild(emptyState);
        }
    }
    
    // Statistics Methods
    updateStatistics() {
        this.totalLapsElement.textContent = this.lapCount;
        
        if (this.laps.length === 0) {
            this.bestLapElement.textContent = '--:--:--:--';
            return;
        }
        
        const bestLap = this.getBestLap();
        
        if (bestLap) {
            const bestTime = this.formatTime(bestLap.splitTime);
            this.bestLapElement.textContent = `${bestTime.hours}:${bestTime.minutes}:${bestTime.seconds}:${bestTime.milliseconds}`;
        }
    }
    
    getBestLap() {
        if (this.laps.length === 0) return null;
        return this.laps.reduce((best, current) => {
            return current.splitTime < best.splitTime ? current : best;
        });
    }
    
    getWorstLap() {
        if (this.laps.length === 0) return null;
        return this.laps.reduce((worst, current) => {
            return current.splitTime > worst.splitTime ? current : worst;
        });
    }
    
    getAverageLapTime() {
        if (this.laps.length === 0) return 0;
        const totalSplitTime = this.laps.reduce((sum, lap) => sum + lap.splitTime, 0);
        return totalSplitTime / this.laps.length;
    }
    
    // Theme Management
    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.theme);
        
        const icon = this.themeToggle.querySelector('i');
        icon.className = this.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        
        this.saveSettings();
        this.playSound('click');
    }
    
    // Sound Management
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const icon = this.soundToggle.querySelector('i');
        
        if (this.soundEnabled) {
            icon.className = 'fas fa-volume-up';
            this.soundToggle.classList.remove('muted');
        } else {
            icon.className = 'fas fa-volume-mute';
            this.soundToggle.classList.add('muted');
        }
        
        this.saveSettings();
        if (this.soundEnabled) {
            this.playSound('click');
        }
    }
    
    playSound(type) {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const frequencies = {
            start: 800,
            pause: 600,
            reset: 400,
            lap: 1000,
            clear: 300,
            click: 500
        };
        
        const frequency = frequencies[type] || 500;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        } catch (error) {
            console.warn('Sound playback error:', error);
        }
    }
    
    // Keyboard Shortcuts
    handleKeyPress(e) {
        // Prevent shortcuts when typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                if (this.isRunning) {
                    this.pause();
                } else {
                    this.start();
                }
                break;
            case 'KeyR':
                e.preventDefault();
                this.reset();
                break;
            case 'KeyL':
                e.preventDefault();
                if (this.isRunning) {
                    this.addLap();
                }
                break;
            case 'KeyC':
                e.preventDefault();
                this.clearLaps();
                break;
            case 'KeyT':
                e.preventDefault();
                this.toggleTheme();
                break;
            case 'KeyS':
                e.preventDefault();
                this.toggleSound();
                break;
            case 'KeyE':
                e.preventDefault();
                this.exportData();
                break;
            case 'Escape':
                e.preventDefault();
                this.hideShortcuts();
                break;
        }
    }
    
    // Shortcuts Panel Management
    toggleShortcuts() {
        const panel = this.shortcutsPanel;
        panel.classList.toggle('show');
        this.playSound('click');
    }
    
    hideShortcuts() {
        this.shortcutsPanel.classList.remove('show');
    }
    
    handleGlobalClick(e) {
        // Hide shortcuts panel when clicking outside
        if (!this.shortcutsToggle.contains(e.target) && !this.shortcutsPanel.contains(e.target)) {
            this.hideShortcuts();
        }
    }
    
    // Data Export
    exportData() {
        if (this.laps.length === 0) {
            this.showNotification('No lap times to export', 'warning');
            return;
        }
        
        const data = this.generateExportData();
        this.downloadFile(data, 'protimer-session.txt');
        this.playSound('click');
        this.showNotification('Lap times exported successfully!', 'success');
    }
    
    generateExportData() {
        let exportData = `ProTimer Session Export\n`;
        exportData += `=====================\n\n`;
        exportData += `Export Date: ${new Date().toLocaleString()}\n`;
        exportData += `Total Duration: ${this.getFormattedCurrentTime()}\n`;
        exportData += `Total Laps: ${this.lapCount}\n\n`;
        
        if (this.laps.length > 0) {
            const bestLap = this.getBestLap();
            const avgTime = this.getAverageLapTime();
            const bestFormatted = this.formatTime(bestLap.splitTime);
            const avgFormatted = this.formatTime(avgTime);
            
            exportData += `Statistics:\n`;
            exportData += `-----------\n`;
            exportData += `Best Lap: ${bestFormatted.hours}:${bestFormatted.minutes}:${bestFormatted.seconds}:${bestFormatted.milliseconds}\n`;
            exportData += `Average Lap: ${avgFormatted.hours}:${avgFormatted.minutes}:${avgFormatted.seconds}:${avgFormatted.milliseconds}\n\n`;
        }
        
        exportData += `Lap Details:\n`;
        exportData += `------------\n`;
        
        this.laps.forEach((lap, index) => {
            const totalTime = this.formatTime(lap.totalTime);
            const splitTime = this.formatTime(lap.splitTime);
            const isBest = this.getBestLap()?.splitTime === lap.splitTime;
            const bestIndicator = isBest && this.laps.length > 1 ? ' 🏆' : '';
            
            exportData += `Lap ${lap.number}${bestIndicator}: ${splitTime.hours}:${splitTime.minutes}:${splitTime.seconds}:${splitTime.milliseconds} (Total: ${totalTime.hours}:${totalTime.minutes}:${totalTime.seconds}:${totalTime.milliseconds})\n`;
        });
        
        return exportData;
    }
    
    downloadFile(content, filename) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // Utility Methods
    getFormattedCurrentTime() {
        const time = this.formatTime(this.elapsedTime);
        return `${time.hours}:${time.minutes}:${time.seconds}:${time.milliseconds}`;
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease',
            backgroundColor: type === 'success' ? '#27ae60' : 
                           type === 'warning' ? '#f39c12' : 
                           type === 'error' ? '#e74c3c' : '#3498db'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    playWelcomeAnimation() {
        const card = document.querySelector('.stopwatch-card');
        card.style.transform = 'scale(0.9) translateY(20px)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.transform = 'scale(1) translateY(0)';
            card.style.opacity = '1';
        }, 100);
    }
    
    // Settings Management
    saveSettings() {
        const settings = {
            theme: this.theme,
            soundEnabled: this.soundEnabled
        };
        
        try {
            // Since we can't use localStorage, we'll just keep settings in memory
            this.settings = settings;
        } catch (error) {
            console.warn('Could not save settings:', error);
        }
    }
    
    loadSettings() {
        try {
            // Since we can't use localStorage, we'll use default settings
            const settings = this.settings || {
                theme: 'light',
                soundEnabled: true
            };
            
            this.theme = settings.theme || 'light';
            this.soundEnabled = settings.soundEnabled !== false;
            
            // Apply theme
            document.documentElement.setAttribute('data-theme', this.theme);
            
            // Update UI elements
            const themeIcon = this.themeToggle.querySelector('i');
            themeIcon.className = this.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
            
            const soundIcon = this.soundToggle.querySelector('i');
            if (this.soundEnabled) {
                soundIcon.className = 'fas fa-volume-up';
                this.soundToggle.classList.remove('muted');
            } else {
                soundIcon.className = 'fas fa-volume-mute';
                this.soundToggle.classList.add('muted');
            }
            
        } catch (error) {
            console.warn('Could not load settings:', error);
        }
    }
    
    // Performance optimization - debounced update
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const proTimer = new ProTimer();
    
    // Make timer globally accessible for debugging
    window.proTimer = proTimer;
    
    // Add some CSS for dynamic styles
    const style = document.createElement('style');
    style.textContent = `
        .best-lap {
            color: #27ae60 !important;
        }
        
        .worst-lap {
            color: #e74c3c !important;
        }
        
        .notification {
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        @keyframes pulse-ring {
            0% {
                transform: scale(0.33);
            }
            80%, 100% {
                opacity: 0;
            }
        }
        
        .pulse-ring {
            animation: pulse-ring 1s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
        }
    `;
    document.head.appendChild(style);
    
    // Add PWA-like features
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Note: Service worker registration would go here in a real PWA
            console.log('ProTimer loaded successfully');
        });
    }
    
    // Add visibility change handling for better UX
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && proTimer.isRunning) {
            // Refresh display when tab becomes visible
            proTimer.updateDisplay();
        }
    });
});