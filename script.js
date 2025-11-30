function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

function openPopup(id) {
  document.getElementById(id).style.display = 'flex';
}

function closePopup(id) {
  document.getElementById(id).style.display = 'none';
}

function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("message").value.trim();

  if (name.length < 2) {
    alert("Введіть ім'я.");
    return false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    alert("Некоректний email.");
    return false;
  }
  if (msg.length < 5) {
    alert("Повідомлення занадто коротке.");
    return false;
  }

  return true; // GET-запит відправиться
}
// модальне вікно
function openPopup(id) {
  document.getElementById(id).style.display = 'flex';
}

function closePopup(id) {
  document.getElementById(id).style.display = 'none';
}