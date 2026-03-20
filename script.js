function heavyLoad() {
  let content = document.getElementById("content");

  // CPU навантаження
  for (let i = 0; i < 50000000; i++) {
    Math.sqrt(i);
  }

  // DOM навантаження
  for (let i = 0; i < 500; i++) {
    let p = document.createElement("p");
    p.innerText = "Навантаження елемент №" + i;
    content.appendChild(p);
  }

  alert("Навантаження виконано!");
}