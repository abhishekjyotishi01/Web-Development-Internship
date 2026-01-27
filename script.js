console.log("JS connected successfully 🚀");

const subtitle = document.querySelector(".hero-left .two span");
subtitle.textContent = "<Frontend Developer/>";


const navItems = document.querySelectorAll("nav ul li");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(li => li.style.color = "white");
    item.style.color = "#ffd7a8";
  });
});

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Thanks for exploring my portfolio!");
  });

  btn.addEventListener("mouseover", () => {
    btn.style.transform = "scale(1.05)";
  });

  btn.addEventListener("mouseout", () => {
    btn.style.transform = "scale(1)";
  });
});

const contactBtn = document.querySelector(".button-container .btn");

contactBtn.addEventListener("click", () => {
  console.log("Contact form validation pending...");
});

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

console.log("Portfolio JavaScript loaded successfully 🚀");
