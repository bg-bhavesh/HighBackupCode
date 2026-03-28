const btn = document.getElementById("btn");
btn.addEventListener("click", (e) => {
  if (!confirm("You Want's To Delete")) {
    e.preventDefault();
  }
});
