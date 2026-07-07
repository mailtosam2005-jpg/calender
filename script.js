// ==============================
// Premium Calendar Application
// ==============================

// DOM Elements
const monthEl = document.getElementById("month");
const yearEl = document.getElementById("year");
const calendarEl = document.getElementById("calendar");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const selectedDateEl = document.getElementById("selectedDate");
const todayDayEl = document.getElementById("todayDay");
const todayDateEl = document.getElementById("todayDate");
const clockEl = document.getElementById("clock");

// Today's Date
const today = new Date();

// Current Month & Year
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// Selected Date
let selectedCell = null;

// Month Names
const months = [
    "January","February","March","April",
    "May","June","July","August",
    "September","October","November","December"
];

// Weekday Names
const weekdays = [
    "Sunday","Monday","Tuesday",
    "Wednesday","Thursday",
    "Friday","Saturday"
];

// ==============================
// Render Calendar
// ==============================

function renderCalendar(month, year){

    calendarEl.innerHTML = "";

    monthEl.textContent = months[month];
    yearEl.textContent = year;

    // First Day
    const firstDay = new Date(year, month, 1).getDay();

    // Total Days
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Previous Month Days
    const prevDays = new Date(year, month, 0).getDate();

    // Previous Month Dates
    for(let i = firstDay; i > 0; i--){

        const cell = document.createElement("div");

        cell.className = "day other-month";

        cell.textContent = prevDays - i + 1;

        calendarEl.appendChild(cell);

    }

    // Current Month Dates
    for(let day = 1; day <= totalDays; day++){

        const cell = document.createElement("div");

        cell.className = "day";

        cell.textContent = day;

        // Highlight Today
        if(
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ){

            cell.classList.add("today");

        }

        // Click Event
        cell.addEventListener("click",function(){

            if(selectedCell){

                selectedCell.classList.remove("selected");

            }

            selectedCell = cell;

            cell.classList.add("selected");

            selectedDateEl.textContent =
                `${day} ${months[month]} ${year}`;

        });

        calendarEl.appendChild(cell);

    }

    // Next Month Dates
    const totalBoxes = firstDay + totalDays;

    const remaining = 42 - totalBoxes;

    for(let i=1;i<=remaining;i++){

        const cell = document.createElement("div");

        cell.className = "day other-month";

        cell.textContent = i;

        calendarEl.appendChild(cell);

    }

}

// ==============================
// Previous Month
// ==============================

prevBtn.addEventListener("click",()=>{

    currentMonth--;

    if(currentMonth < 0){

        currentMonth = 11;
        currentYear--;

    }

    renderCalendar(currentMonth,currentYear);

});

// ==============================
// Next Month
// ==============================

nextBtn.addEventListener("click",()=>{

    currentMonth++;

    if(currentMonth > 11){

        currentMonth = 0;
        currentYear++;

    }

    renderCalendar(currentMonth,currentYear);

});

// ==============================
// Footer Date
// ==============================

function updateFooter(){

    const now = new Date();

    todayDayEl.textContent =
        weekdays[now.getDay()];

    todayDateEl.textContent =
        `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

}

updateFooter();

// ==============================
// Live Clock
// ==============================

function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let period = "AM";

    if(hours >= 12){

        period = "PM";

    }

    hours = hours % 12;

    if(hours === 0){

        hours = 12;

    }

    hours = String(hours).padStart(2,"0");
    minutes = String(minutes).padStart(2,"0");
    seconds = String(seconds).padStart(2,"0");

    clockEl.textContent =
        `${hours}:${minutes}:${seconds} ${period}`;

}

updateClock();

setInterval(updateClock,1000);

// ==============================
// Initial Calendar
// ==============================

renderCalendar(currentMonth,currentYear);