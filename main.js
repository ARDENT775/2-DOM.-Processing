// 1 ДЗ
const form = document.getElementById("formId");
const list = document.getElementById("usersList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  const li = document.createElement("li");
  li.textContent = `Имя: ${name} | Email: ${email} | Телефон: ${phone}`;
  list.appendChild(li);

  form.reset();
});

// 2 ДЗ
const gForm = document.getElementById("galleryForm");
const gallery = document.getElementById("gallery");

gForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const file = document.getElementById("file").files[0];
  const title = document.getElementById("title").value;
  const year = document.getElementById("year").value;

  const reader = new FileReader();
  reader.onload = () => {
    const img = document.createElement("img");
    img.src = reader.result;
    img.width = 150;

    const p = document.createElement("p");
    p.textContent = `${title} (${year})`;

    const block = document.createElement("div");
    block.appendChild(img);
    block.appendChild(p);

    gallery.appendChild(block);
  };

  reader.readAsDataURL(file);
  gForm.reset();
});