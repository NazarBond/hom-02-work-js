const input = document.getElementById("myInput");
const button = document.getElementById("myButton");

input.addEventListener("input", () => {
  button.textContent = input.value;
});

const image = document.getElementById("myImage");
image.src = "new.jpg";

const link = document.getElementById("myLink");
const img = document.getElementById("linkImage");

link.href = "https://newsite.com";
img.setAttribute("alt", "Нове зображення сайту");

const list = document.getElementById("myList");
const firstItem = list.querySelector("li");

firstItem.textContent = "Новий текст першого елемента";
