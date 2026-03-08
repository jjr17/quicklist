const form = document.querySelector("form");
const inputText = document.querySelector("#product");
const ul = document.querySelector("#list");
const footer = document.querySelector("footer");
const btnFooter = document.querySelector("footer button");

btnFooter.addEventListener("click", () => {
  footer.classList.remove("show");
});

ul.addEventListener("click", (event) => {
  const buttonClicked = event.target.closest("button");

  if (!buttonClicked) return;

  const li = buttonClicked.closest("li");

  removeProduct(li);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const productName = inputText.value.trim();

  if (productName === "") {
    alert("Favor, inserir o nome do produto");
    return;
  }

  createNewProduct(productName);

  inputText.value = "";
});

let itemCounter = ul.children.length;

function createNewProduct(name) {
  itemCounter++;

  const li = document.createElement("li");
  li.classList.add("items");

  const id = `item-${itemCounter}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = id;

  const label = document.createElement("label");
  label.classList.add("checkbox");
  label.setAttribute("for", id);

  const span = document.createElement("span");
  span.textContent = name;

  const button = document.createElement("button");

  const img = document.createElement("img");
  img.src = "assets/trash.svg";

  button.appendChild(img);

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(span);
  li.appendChild(button);

  ul.appendChild(li);
}

function removeProduct(li) {
  li.remove();
  footer.classList.add("show");
}
