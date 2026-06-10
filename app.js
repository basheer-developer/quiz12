// ===== ALL QUIZ DATA =====
var quizData = {
    html: [
        { q: "1. What is HTML?", options: ["A markup language for creating web pages", "A programming language", "A database management system", "A web browser"], correct: 0 },
        { q: "2. Which tag is used to link an external CSS file?", options: ["script", "link", "style", "rel"], correct: 1 },
        { q: "3. Inside which HTML element do we put JavaScript?", options: ["script", "javascript", "js", "scripting"], correct: 0 },
        { q: "4. How do you write Hello World in an alert box?", options: ["msg('Hello World')", "alert('Hello World')", "msgBox('Hello World')", "alertBox('Hello World')"], correct: 1 },
        { q: "5. Which HTML property is used to define inline styles?", options: ["class", "styles", "style", "font"], correct: 2 },
        { q: "6. Which tag is used for the largest heading?", options: ["h6", "head", "h1", "heading"], correct: 2 },
        { q: "7. Which tag creates a hyperlink?", options: ["link", "a", "href", "url"], correct: 1 },
        { q: "8. How do you add a comment in HTML?", options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"], correct: 2 },
        { q: "9. Which tag is used to display an image?", options: ["picture", "img", "image", "src"], correct: 1 },
        { q: "10. What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "Home Tool Markup Language"], correct: 0 }
    ],
    css: [
        { q: "1. What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Systems", "Computer Style Sheets", "Colorful Style Sheets"], correct: 0 },
        { q: "2. How do you select an element with id demo in CSS?", options: [".demo", "#demo", "demo", "*demo"], correct: 1 },
        { q: "3. How do you select elements with class name box?", options: ["#box", ".box", "*box", "box"], correct: 1 },
        { q: "4. Which property is used to change text color?", options: ["font-color", "text-color", "color", "foreground"], correct: 2 },
        { q: "5. How do you make text bold in CSS?", options: ["font-weight: bold", "text-style: bold", "font: bold", "text-weight: bold"], correct: 0 },
        { q: "6. Which property sets the background color?", options: ["bg-color", "background-color", "color-background", "bgcolor"], correct: 1 },
        { q: "7. Which property adds space inside the element border?", options: ["margin", "padding", "spacing", "border-space"], correct: 1 },
        { q: "8. Which display value makes elements sit side by side?", options: ["block", "inline-block", "flex", "Both B and C"], correct: 3 },
        { q: "9. How do you center a block element horizontally?", options: ["margin: center", "text-align: center", "margin: 0 auto", "align: center"], correct: 2 },
        { q: "10. Which property controls the font size?", options: ["text-size", "font-size", "text-style", "font-style"], correct: 1 }
    ],
    js: [
        { q: "1. How do you write Hello World in an alert?", options: ["msg('Hello World')", "alert('Hello World')", "msgBox('Hello World')", "alertBox('Hello World')"], correct: 1 },
        { q: "2. How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "new function()"], correct: 0 },
        { q: "3. What is the correct way to write a JavaScript array?", options: ["let colors = ['red','green','blue']", "let colors = (1:'red',2:'green')", "let colors = 'red','green'", "let colors = {'red','green'}"], correct: 0 },
        { q: "4. How do you declare a variable in modern JavaScript?", options: ["var x = 5", "let x = 5", "const x = 5", "All of the above"], correct: 3 },
        { q: "5. Which operator checks value AND type both?", options: ["==", "!=", "===", "="], correct: 2 },
        { q: "6. How do you write a comment in JavaScript?", options: ["<!-- comment -->", "# comment", "// comment", "** comment"], correct: 2 },
        { q: "7. Which method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "add()"], correct: 0 },
        { q: "8. What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Dynamic Object Method"], correct: 0 },
        { q: "9. How do you select an element by ID in JavaScript?", options: ["getElement('id')", "document.getById('id')", "document.getElementById('id')", "select('#id')"], correct: 2 },
        { q: "10. What does typeof do in JavaScript?", options: ["Changes variable type", "Returns the type of a value", "Deletes a variable", "Converts to string"], correct: 1 }
    ]
};

quizData.mixed = quizData.html;

// ===== STATE =====
var currentQuiz = [];
var timerInterval = null;
var timeLeft = 600;

// ===== SHOW QUIZ =====
function showQuiz(type) {
    currentQuiz = quizData[type] || quizData.html;

    var titles = { html: "HTML Quiz", css: "CSS Quiz", js: "Java Quiz", mixed: "Web Dev Quiz" };
    document.getElementById("quizTitle").textContent = titles[type] || "Quiz";

    var html = "";
    for (var i = 0; i < currentQuiz.length; i++) {
        var item = currentQuiz[i];
        html += '<div class="question-block"><h4>' + item.q + '</h4>';
        for (var j = 0; j < item.options.length; j++) {
            html += '<label><input type="radio" id="q' + i + 'r' + j + '" name="q' + i + '" value="' + j + '"> ' + item.options[j] + '</label>';
        }
        html += '</div>';
    }

    document.getElementById("questionsArea").innerHTML = html;
    document.getElementById("score").textContent = "0";
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    startTimer();
}

// ===== GO BACK =====
function goBack() {
    clearInterval(timerInterval);
    timeLeft = 600;
    document.getElementById("timer").textContent = "10:00";
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
}

// ===== TIMER =====
function startTimer() {
    timeLeft = 600;
    updateTimerDisplay();
    clearInterval(timerInterval);
    timerInterval = setInterval(function() {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            checkAnswer(true);
        }
    }, 1000);
}

function updateTimerDisplay() {
    var mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    var secs = String(timeLeft % 60).padStart(2, "0");
    document.getElementById("timer").textContent = mins + ":" + secs;
}

// ===== CHECK ANSWERS =====
function checkAnswer(auto) {
    if (auto === undefined) auto = false;

    var score = 0;
    var correctCount = 0;
    var wrongCount = 0;
    var unanswered = [];
    var wrongDetails = "";

    for (var i = 0; i < currentQuiz.length; i++) {
        var item = currentQuiz[i];
        var selectedValue = -1;

        // ID se directly check karo
        for (var j = 0; j < item.options.length; j++) {
            var radio = document.getElementById("q" + i + "r" + j);
            if (radio && radio.checked) {
                selectedValue = j;
                break;
            }
        }

        if (selectedValue === -1) {
            unanswered.push(i + 1);
            wrongCount++;
            wrongDetails += "\nQ" + (i + 1) + ": Skipped \u279C Correct: " + item.options[item.correct];
        } else if (selectedValue === item.correct) {
            score += 10;
            correctCount++;
        } else {
            wrongCount++;
            wrongDetails += "\nQ" + (i + 1) + ": Wrong \u279C Correct: " + item.options[item.correct];
        }
    }

    // Agar koi question skip kiya aur auto nahi
    if (!auto && unanswered.length > 0) {
        alert("Please answer Question(s): " + unanswered.join(", "));
        return;
    }

    clearInterval(timerInterval);
    document.getElementById("score").textContent = score;

    var grade = "";
    if (score >= 90)      grade = "\u2705 Excellent! Champion!";
    else if (score >= 70) grade = "\u2705 Good Job! Passed!";
    else                  grade = "\u274C FAIL - Score below 70. Try again!";

    var line = "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";

    var msg = line + "\n";
    msg += "\uD83D\uDCDD  QUIZ RESULT\n";
    msg += line + "\n";
    msg += "Total Score  : " + score + " / 100\n";
    msg += "Percentage   : " + score + "%\n";
    msg += "\u2705 Correct   : " + correctCount + " Questions\n";
    msg += "\u274C Wrong     : " + wrongCount + " Questions\n";
    msg += line + "\n";
    msg += grade + "\n";

    if (wrongDetails) {
        msg += "\n\uD83D\uDCCC Wrong Answer Details:" + wrongDetails;
    } else {
        msg += "\n\uD83C\uDF89 All answers correct!";
    }

    alert(msg);
}

function toggleMenu() {
    document
        .getElementById("navLinks")
        .classList
        .toggle("active");
}