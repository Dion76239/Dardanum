let order = JSON.parse(localStorage.getItem("dardanumOrder")) || [];

const orderList = document.getElementById("order-list");
const totalPriceEl = document.getElementById("total-price");

function saveOrder() {
  localStorage.setItem("dardanumOrder", JSON.stringify(order));
}

function updateOrder() {
  if (!orderList || !totalPriceEl) return;

  orderList.innerHTML = "";
  let total = 0;

  if (order.length === 0) {
    orderList.innerHTML = "<li>Shporta është bosh.</li>";
    totalPriceEl.textContent = "0.00";
    return;
  }

  order.forEach((item, index) => {
    const priceNum = parseFloat(item.price) || 0;
    const qtyNum = parseInt(item.qty, 10) || 1;
    const lineTotal = priceNum * qtyNum;
    total += lineTotal;

    const li = document.createElement("li");
    li.textContent = `${item.name} (x${qtyNum}) - €${lineTotal.toFixed(2)}`;
    li.style.cursor = "pointer";

    li.addEventListener("click", () => {
      removeItem(index);
    });

    orderList.appendChild(li);
  });

  totalPriceEl.textContent = total.toFixed(2);
}

function removeItem(index) {
  if ((order[index].qty || 1) > 1) {
    order[index].qty -= 1;
  } else {
    order.splice(index, 1);
  }
  saveOrder();
  updateOrder();
}

function clearOrder() {
  order = [];
  saveOrder();
  updateOrder();
}

updateOrder();