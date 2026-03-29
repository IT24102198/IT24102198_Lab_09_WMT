const apiBaseInput = document.getElementById("apiBase");

const studentForm = document.getElementById("studentForm");
const menuForm = document.getElementById("menuForm");
const orderForm = document.getElementById("orderForm");

const studentMsg = document.getElementById("studentMsg");
const menuMsg = document.getElementById("menuMsg");
const orderMsg = document.getElementById("orderMsg");

const menuList = document.getElementById("menuList");
const ordersList = document.getElementById("ordersList");
const dailyOrders = document.getElementById("dailyOrders");
const topItems = document.getElementById("topItems");

function getApiBase() {
  return (apiBaseInput.value || "http://localhost:3000").replace(/\/$/, "");
}

async function request(path, options = {}) {
  const response = await fetch(`${getApiBase()}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

function setMsg(element, text, isError = false) {
  element.textContent = text;
  element.className = `msg ${isError ? "error" : "ok"}`;
}

function renderList(container, items, toHtml) {
  if (!Array.isArray(items) || items.length === 0) {
    container.innerHTML = `<div class="item"><strong>No data yet.</strong></div>`;
    return;
  }

  container.innerHTML = items.map(toHtml).join("");
}

studentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(studentForm);

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    faculty: formData.get("faculty"),
    year: formData.get("year") ? Number(formData.get("year")) : undefined
  };

  try {
    const created = await request("/students", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    setMsg(studentMsg, `Student created. ID: ${created._id}`);
    studentForm.reset();
  } catch (error) {
    setMsg(studentMsg, error.message, true);
  }
});

menuForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(menuForm);

  const payload = {
    name: formData.get("name"),
    price: Number(formData.get("price")),
    category: formData.get("category"),
    isAvailable: formData.get("isAvailable") === "on"
  };

  try {
    const created = await request("/menu-items", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    setMsg(menuMsg, `Menu item created. ID: ${created._id}`);
    menuForm.reset();
    await loadMenuItems();
  } catch (error) {
    setMsg(menuMsg, error.message, true);
  }
});

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(orderForm);

  const payload = {
    student: formData.get("studentId"),
    items: [
      {
        menuItem: formData.get("menuItemId"),
        quantity: Number(formData.get("quantity"))
      }
    ]
  };

  try {
    const created = await request("/orders", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    setMsg(orderMsg, `Order created. ID: ${created._id}, Total: ${created.totalPrice}`);
    orderForm.reset();
    await loadOrders();
  } catch (error) {
    setMsg(orderMsg, error.message, true);
  }
});

async function loadMenuItems() {
  try {
    const items = await request("/menu-items");
    renderList(menuList, items, (item) => {
      return `
        <div class="item">
          <strong>${item.name} - Rs. ${item.price}</strong>
          <span>Category: ${item.category || "N/A"}</span>
          <span class="meta">ID: ${item._id}</span>
        </div>
      `;
    });
  } catch (error) {
    menuList.innerHTML = `<div class="item"><strong>${error.message}</strong></div>`;
  }
}

async function loadOrders() {
  try {
    const result = await request("/orders?page=1&limit=10");
    renderList(ordersList, result.orders, (order) => {
      const studentName = order.student?.name || "Unknown Student";
      const status = order.status || "PLACED";
      return `
        <div class="item">
          <strong>${studentName} - Rs. ${order.totalPrice} (${status})</strong>
          <span class="meta">Order ID: ${order._id}</span>
        </div>
      `;
    });
  } catch (error) {
    ordersList.innerHTML = `<div class="item"><strong>${error.message}</strong></div>`;
  }
}

async function loadDailyOrders() {
  try {
    const result = await request("/analytics/daily-orders");
    renderList(dailyOrders, result, (item) => {
      return `
        <div class="item">
          <strong>${item._id}</strong>
          <span>Orders: ${item.orderCount}</span>
        </div>
      `;
    });
  } catch (error) {
    dailyOrders.innerHTML = `<div class="item"><strong>${error.message}</strong></div>`;
  }
}

async function loadTopItems() {
  try {
    const result = await request("/analytics/top-menu-items");
    renderList(topItems, result, (item) => {
      return `
        <div class="item">
          <strong>Menu ID: ${item._id}</strong>
          <span>Qty Sold: ${item.totalQuantity}</span>
        </div>
      `;
    });
  } catch (error) {
    topItems.innerHTML = `<div class="item"><strong>${error.message}</strong></div>`;
  }
}

document.getElementById("refreshMenu").addEventListener("click", loadMenuItems);
document.getElementById("refreshOrders").addEventListener("click", loadOrders);
document.getElementById("loadDaily").addEventListener("click", loadDailyOrders);
document.getElementById("loadTopItems").addEventListener("click", loadTopItems);

loadMenuItems();
loadOrders();
