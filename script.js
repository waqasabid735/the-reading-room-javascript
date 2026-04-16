// State variable
let isLightOn = true;

// Button ko select karo
let btn = document.getElementById("toggleBtn");

// Event listener lagao (best practice 👍)
btn.addEventListener("click", function () {

  // Toggle Tailwind classes
  document.body.classList.toggle("bg-slate-900");
  document.body.classList.toggle("text-white");

  document.body.classList.toggle("bg-white");
  document.body.classList.toggle("text-black");

  // Button text change
  if (isLightOn) {
    btn.innerText = "Turn On Lights";
    isLightOn = false;
  } else {
    btn.innerText = "Turn Off Lights";
    isLightOn = true;
  }

});