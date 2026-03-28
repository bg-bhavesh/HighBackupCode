let btn = document.querySelectorAll("button");
for (let btns of btn) {
  btns.addEventListener("click", () => {
    let p = document.getElementById("p");
    p.innerText = "ThankYou";
  });
}
