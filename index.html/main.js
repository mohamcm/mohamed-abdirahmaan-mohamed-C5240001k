[4:03 PM, 12/19/2025] Baakaati🐫🐫🐫: // ================= Chapter 8 DOM JS =================
function changeText() {
  const text = document.getElementById("welcomeText");
  text.textContent = "Text changed using getElementById()";
  text.style.color = "green";
}

function addSkill() {
  const ul = document.querySelector(".skills");
  const li = document.createElement("li");
  li.textContent = "DOM Manipulation";
  ul.appendChild(li);
}

function changeBoxes() {
  const boxes = document.querySelectorAll(".box");
  boxes.forEach(box => {
    box.style.background = "#3498db";
    box.style.color = "white";
    box.style.padding = "10px";
  });
}

// ================= Chapter 7 Objects JS =================
function runLiteral() {
  const student = { id:"C5240089", name:"Jamiila", age:18, subjects:…
[4:03 PM, 12/19/2025] Baakaati🐫🐫🐫: <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>JavaScript Final Project — Chapters 7 & 8</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: Arial, sans-serif; margin:0; background:#f4f4f4; }
  header { background:#2c3e50; color:white; padding:20px; text-align:center; }
  nav a { color:white; margin:0 10px; text-decoration:none; font-weight:bold; }
  section { padding:20px; background:white; margin:20px; border-radius:8px; }
  img { max-width:150px; border-radius:50%; }
  ul { list-style:square; margin-left:20px; }
  footer { background:#2c3e50; color:white; text-align:center; padding:10px; }
  button { padding:8px 15px; margin-top:10px; cursor:pointer; }
  .card { background:#fff; padding:14px; border-radius:12px; margin:12px 0; box-shadow:0 6px 18px rgba(10,20,40,.06); }
  .out { white-space:pre-wrap; background:#0f1724; color:#e6eef8; padding:12px; border-radius:8px; min-height:36px; font-family:monospace; }
</style>
</head>
<body>

<header id="mainHeader">
  <h1>JavaScript Final Project</h1>
  <nav>
    <a href="#chapter7">Chapter 7: Objects</a>
    <a href="#chapter8">Chapter 8: DOM</a>
  </nav>
</header>

<!-- Chapter 7 -->
<section id="chapter7">
  <h2>Chapter 7 — Objects in JavaScript</h2>
  <div class="card">
    <h3>Object Literal</h3>
    <button onclick="runLiteral()">Test Object Literal</button>
    <div class="out" id="out-literal"></div>
  </div>

  <div class="card">
    <h3>Constructor Function</h3>
    <button onclick="runConstructor()">Test Constructor</button>
    <div class="out" id="out-constructor"></div>
  </div>

  <div class="card">
    <h3>ES6 Class</h3>
    <button onclick="runClass()">Test Class</button>
    <div class="out" id="out-class"></div>
  </div>

  <div class="card">
    <h3>Access/Modify Properties</h3>
    <button onclick="runAccessModify()">Test Access/Modify</button>
    <div class="out" id="out-access-modify"></div>
  </div>

  <div class="card">
    <h3>Methods</h3>
    <button onclick="runMethods()">Test Methods</button>
    <div class="out" id="out-methods"></div>
  </div>

  <div class="card">
    <h3>Iteration</h3>
    <button onclick="runIteration()">Test Iteration</button>
    <div class="out" id="out-iteration"></div>
  </div>

  <div class="card">
    <h3>JSON</h3>
    <button onclick="runJSON()">Test JSON</button>
    <div class="out" id="out-json"></div>
  </div>

  <div class="card">
    <h3>Combined Example: Students</h3>
    <button onclick="runCombined()">Test Student List</button>
    <div class="out" id="out-combined"></div>
  </div>
</section>

<!-- Chapter 8 -->
<section id="chapter8">
  <h2>Chapter 8 — DOM Examples</h2>
  <p id="welcomeText">Welcome to my JavaScript DOM Project.</p>
  <button onclick="changeText()">Change Text</button>

  <h3>About Us</h3>
  <img src="profile.jpg" alt="Profile Photo" />
  <p><strong>Name:</strong> Mohamed Abdirahmaan Mohamed</p>
  <p><strong>ID:</strong> C5240001</p>
  <p><strong>Phone:</strong> 0682641871</p>
  <p><strong>Email:</strong> mohamedmxd55@gmail.com</p>
  <p><strong>University & Class:</strong> JUST – CM241</p>

  <h3>My Skills</h3>
  <ul class="skills">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>
  <button onclick="addSkill()">Add Skill (DOM)</button>

  <h3>DOM Boxes Example</h3>
  <p class="box">Example using querySelector</p>
  <p class="box">Example using querySelectorAll</p>
  <button onclick="changeBoxes()">Change Boxes Style</button>
</section>

<footer>
  <p>JavaScript Final Project — Chapters 7 & 8</p>
  <p>References:</p>
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" target="_blank">MDN DOM</a> |
  <a href="https://www.w3schools.com/js/js_htmldom.asp" target="_blank">W3Schools DOM</a>
</footer>

<!-- Link to main.js -->
<script src="main.js"></script>
</body>
</html>