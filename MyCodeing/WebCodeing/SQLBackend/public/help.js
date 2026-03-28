const p = document.getElementById("p");
const btn = document.getElementById("button");
const email = document.getElementById("email");
const button = document.getElementById("btn");

btn.addEventListener("click", () => {
  p.innerText = email.innerText;
  btn.disabled = true;
});

button.addEventListener("click", () => {
  button.disabled = true;
});
