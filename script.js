// --- 1. System & UI Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    // Remove Loader
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(() => loader.remove(), 500);
    }, 800);

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme");
    const body = document.documentElement;

    if (currentTheme === "dark") {
        body.setAttribute("data-theme", "dark");
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeToggleBtn.addEventListener("click", () => {
        if (body.hasAttribute("data-theme")) {
            body.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            body.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });
});

// --- 2. Earnings Calculator ---
function calculateEarnings() {
    const type = document.getElementById("income-type").value;
    const amount = parseFloat(document.getElementById("income-amount").value);
    const hours = parseFloat(document.getElementById("work-hours").value) || 0;
    
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    let daily = 0;
    if (type === "hourly") {
        if (hours <= 0 || hours > 24) {
            alert("Please enter valid working hours (1-24) for hourly calculation.");
            return;
        }
        daily = amount * hours;
    } else {
        daily = amount;
    }

    // Assumptions: 5 days/week, 22 days/month, 260 days/year for realistic work mapping
    const weekly = daily * 5;
    const monthly = daily * 22;
    const yearly = daily * 260;

    // Formatting
    const format = (num) => `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    document.getElementById("res-daily").innerText = format(daily);
    document.getElementById("res-weekly").innerText = format(weekly);
    document.getElementById("res-monthly").innerText = format(monthly);
    document.getElementById("res-yearly").innerText = format(yearly);
    
    document.getElementById("calc-results").style.display = "block";
}

// --- 3. YouTube Income Estimator ---
function calculateYouTube() {
    const views = parseFloat(document.getElementById("yt-views").value);
    const cpm = parseFloat(document.getElementById("yt-cpm").value);

    if (isNaN(views) || isNaN(cpm) || views < 0 || cpm < 0) {
        alert("Please enter valid positive numbers for views and CPM.");
        return;
    }

    const earnings = (views / 1000) * cpm;
    document.getElementById("yt-total").innerText = `$${earnings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById("yt-results").style.display = "block";
}

// --- 4. Daily Goal Tracker ---
function updateGoal() {
    const goal = parseFloat(document.getElementById("goal-amount").value) || 0;
    const current = parseFloat(document.getElementById("current-earned").value) || 0;
    const progressBar = document.getElementById("goal-progress");
    const percentText = document.getElementById("goal-percentage");

    if (goal <= 0) {
        progressBar.style.width = "0%";
        percentText.innerText = "0";
        return;
    }

    let percentage = (current / goal) * 100;
    if (percentage > 100) percentage = 100;

    progressBar.style.width = `${percentage}%`;
    percentText.innerText = Math.floor(percentage);
    
    // Change color if completed
    if (percentage === 100) {
        progressBar.style.background = "var(--success)";
    } else {
        progressBar.style.background = "var(--primary)";
    }
}

// --- 5. Productivity Timer (Pomodoro) ---
let timerInterval;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById("timer").innerText = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    document.getElementById("start-timer").disabled = true;
    document.getElementById("stop-timer").disabled = false;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            alert("Pomodoro session complete! Time for a break.");
            resetTimer();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    document.getElementById("start-timer").disabled = false;
    document.getElementById("stop-timer").disabled = true;
}

function resetTimer() {
    stopTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

// --- 6. Task Idea Generator ---
const ideas = [
    "Offer freelance web development on Upwork.",
    "Start a Faceless YouTube Shorts channel.",
    "Create and sell Notion templates.",
    "Do remote Data Entry or Virtual Assistant tasks.",
    "Start Affiliate Marketing with Amazon Associates.",
    "Offer AI content editing and prompt engineering services.",
    "Sell digital printables on Etsy.",
    "Provide social media management for local businesses."
];

function generateIdea() {
    const randomIndex = Math.floor(Math.random() * ideas.length);
    document.getElementById("idea-output").innerText = ideas[randomIndex];
}

// --- 7. Motivational Quote Generator ---
const quotes = [
    '"Don’t watch the clock; do what it does. Keep going." – Sam Levenson',
    '"The secret of getting ahead is getting started." – Mark Twain',
    '"Opportunities don\'t happen. You create them." – Chris Grosser',
    '"It’s not about ideas. It’s about making ideas happen." – Scott Belsky',
    '"Action is the foundational key to all success." – Pablo Picasso',
    '"You don’t have to be great to start, but you have to start to be great." – Zig Ziglar'
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote-output").innerText = quotes[randomIndex];
}

// --- 8. Helper Functions ---
function copyResults(elementId) {
    const el = document.getElementById(elementId);
    let textToCopy = el.innerText;
    
    // Clean up text if copying the whole calc block
    textToCopy = textToCopy.replace(/Copy Results/g, '').trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("Copied to clipboard!");
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}
