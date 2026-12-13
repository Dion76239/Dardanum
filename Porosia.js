let order = JSON.parse(localStorage.getItem("dardanumOrder")) || [];

const list = document.getElementById("porosia-items");
const totalEl = document.getElementById("porosia-total");
const msg = document.getElementById("mesazh-konfirmimi");
const menyra = document.getElementById("menyra-pageses");
const kartaBox = document.getElementById("detaje-kartes");

function shfaqLista() {
  list.innerHTML = "";
  let total = 0;

  for (let i = 0; i < order.length; i++) {
    const item = order[i];
    const qty = item.qty || 1;
    const shuma = item.price * qty;
    total += shuma;

    list.innerHTML += `<li><span>${item.name} (x${qty})</span><strong>€${shuma.toFixed(2)}</strong></li>`;
  }

  totalEl.textContent = total.toFixed(2);
}

function ndryshoPagesen() {
  if (menyra.value === "karte") {
    kartaBox.classList.add("aktiv");
  } else {
    kartaBox.classList.remove("aktiv");
  }
}

function perfundoPorosine(event) {
  event.preventDefault();

  if (order.length === 0) {
    msg.style.color = "red";
    msg.textContent = "Shporta është bosh!";
    return;
  }

  const emri = document.getElementById("emri").value;
  const qyteti = document.getElementById("qyteti").value;
  const adresa = document.getElementById("adresa").value;

  localStorage.removeItem("dardanumOrder");
  order = [];
  shfaqLista();

  document.getElementById("forma-porosise").reset();
  ndryshoPagesen();

  msg.style.color = "green";
  msg.textContent = `Faleminderit ${emri}! Porosia për ${adresa}, ${qyteti} u konfirmua.`;
}

shfaqLista();
ndryshoPagesen();
