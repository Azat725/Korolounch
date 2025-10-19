async function loadMenu() {
  const menu = await getMenu();
  menuList.innerHTML = "";
  menu.forEach(item => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.price} ₽</p>
      <button>Добавить</button>
    `;
    const btn = div.querySelector("button");
    btn.addEventListener("click", () => addToCart(item));
    menuList.appendChild(div);
  });
}

function addToCart(item) {
  const existing = cart.find(p => p.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div>${item.name} × ${item.qty} = ${item.price * item.qty} ₽</div>
    `;
  });
  cartTotal.innerText = `Итого: ${total} ₽`;
}

loadMenu();