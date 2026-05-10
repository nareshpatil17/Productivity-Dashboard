function openCardsFeatures() {
  let allElems = document.querySelectorAll(".elem");
  let fullPageElems = document.querySelectorAll(".fullElem");
  let fullPageElemsBackBtn = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullPageElems[elem.id].style.display = "block";
    });
  });

  fullPageElemsBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullPageElems[back.id].style.display = "none";
    });
  });
}

openCardsFeatures();

function todoList() {
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("task list is empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");

    var sum = "";

    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
                    <h5>${elem.task} <span class=${elem.imp}> imp </span> </h5>
                    <button id=${idx}>Mark As Completed</button>
                </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
        location.reload();
      });
    });
  }

  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskCheckbox.checked,
    });
    renderTask();

    taskCheckbox.checked = false;
    taskInput.value = "";
    taskDetailsInput.value = "";
  });
}

todoList();

function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`,
  );

  var wholeDaySum = "";

  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";

    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
            <p>${elem}</p>
            <input id=${idx} type="text" placeholder="...." value=${savedData}>
          </div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}

dailyPlanner();

// https://api.quotable.io/random

function motivationQuote() {
  let motivationQuote = document.querySelector(".motivation-2 h1");

  let motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchQuote() {
    let response = await fetch("http://api.quotable.io/random");
    let data = await response.json();

    motivationQuote.innerHTML = data.content;
    motivationAuthor.innerHTML = data.author;
  }

  fetchQuote();
}

motivationQuote();

function pomodoroTimer() {
  let timer = document.querySelector(".pomo-timer h1");

  let startBtn = document.querySelector(".pomo-timer .start-timer");
  let pauseBtn = document.querySelector(".pomo-timer .pause-timer");
  let resetBtn = document.querySelector(".pomo-timer .reset-timer");
  let session = document.querySelector(".pomodoro-fullpage .session");
  let isWorkSession = true;

  let timerInterval = null;
  let totalSeconds = 25 * 60;

  function upDateTime() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.innerHTML = `${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")}`;
  }

  function startTimer() {
    clearInterval(timerInterval);

    if (isWorkSession) {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upDateTime();
        } else {
          isWorkSession = false;
          clearInterval(timerInterval);
          timer.innerHTML = "05:00";
          session.innerHTML = "Take A Break";
          session.style.backgroundColor = "var(--blue)";
          totalSeconds = 5 * 60;
        }
      }, 1000);
    } else {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upDateTime();
        } else {
          isWorkSession = true;
          clearInterval(timerInterval);
          timer.innerHTML = "25:00";
          session.innerHTML = "Work Session";
          session.style.backgroundColor = "var(--green)";
          totalSeconds = 25 * 60;
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
  }

  function resetTimer() {
    totalSeconds = 25 * 60;
    clearInterval(timerInterval);
    upDateTime();
  }

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}

pomodoroTimer();

function weatherFunctionality() {
  let apikey = "2ce9b3ab8962626133b692bd81a605a3";

  let city = "mumbai";

  let data = null;

  let header1Time = document.querySelector(".header1 h1");
  let header1Date = document.querySelector(".header1 h2");
  let header2H2 = document.querySelector(".header2 h2");
  let header2H4 = document.querySelector(".header2 h4");
  let Humidity = document.querySelector(".header2 .Humidity");
  let Precipitation = document.querySelector(".header2 .Precipitation");
  let Wind = document.querySelector(".header2 .Wind");

  async function weatherAPIcall() {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`,
    );

    let data = await response.json();

    console.log(data);
  }

  weatherAPIcall();

  function timeDate() {
    const totalDaysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const monthsName = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    let date = new Date();
    let dayOfWeek = totalDaysOfWeek[date.getDay()];
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let tarik = date.getDate();
    let month = monthsName[date.getMonth()];
    let year = date.getFullYear();

    header1Date.innerHTML = `${tarik} ${month}, ${year}`;

    if (hours > 12) {
      header1Time.innerHTML = `${dayOfWeek}, ${hours - 12}:${minutes}:${seconds} pm`;
    } else {
      header1Time.innerHTML = `${dayOfWeek}, ${hours}:${minutes}:${seconds} am`;
    }
  }

  setInterval(function () {
    timeDate();
  }, 1000);
}

weatherFunctionality();


function changeTheme(){
  let theme = document.querySelector(".theme");

let rootElement = document.documentElement;

let flag = 0;

theme.addEventListener("click", function () {
  if (flag == 0) {
    rootElement.style.setProperty("--pri", "#f8f4e1");
    rootElement.style.setProperty("--sec", "#222831");
    rootElement.style.setProperty("--tri1", "#948979");
    rootElement.style.setProperty("--tri2", "#393E46");
    flag = 1;
  } else if (flag == 1) {
    rootElement.style.setProperty("--pri", "#999999");
    rootElement.style.setProperty("--sec", "#030303");
    rootElement.style.setProperty("--tri1", "#525252");
    rootElement.style.setProperty("--tri2", "#123458");

    flag = 2;
  } else if (flag == 2) {
    rootElement.style.setProperty("--pri", "#f8f4e1");
    rootElement.style.setProperty("--sec", "#B4846C");
    rootElement.style.setProperty("--tri1", "#E5B299");
    rootElement.style.setProperty("--tri2", "#a09d9b");
    flag = 0;
  }
});

}

changeTheme()