// Search filter
const searchInput = document.getElementById('searchInput');
const productCards = document.querySelectorAll('.product-card');

searchInput.addEventListener('keyup', function () {
  const filter = searchInput.value.toLowerCase();

  productCards.forEach(card => {
    const productName = card.getAttribute('data-name').toLowerCase();
    card.style.display = productName.includes(filter) ? 'block' : 'none';
  });
});

// Login modal
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function handleLogin() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  if (username && password) {
    alert(`Welcome, ${username}!`);
    closeLogin();
  }
  return false; // Prevent page reload
}
