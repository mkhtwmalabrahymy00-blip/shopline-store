import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA8qcLBtPijEIYjLg9WUIoUDU8nKjCCSww",
  authDomain: "shopline-store-490df.firebaseapp.com",
  projectId: "shopline-store-490df",
  storageBucket: "shopline-store-490df.firebasestorage.app",
  messagingSenderId: "324453029980",
  appId: "1:324453029980:web:ce793b87bc5cccb158ae99"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const WHATSAPP_NUMBER = "218934535076";
let cart = [];

async function loadProducts() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "جاري تحميل المنتجات...";

  try {
    const snapshot = await getDocs(collection(db, "products"));
    grid.innerHTML = "";

    if (snapshot.empty) {
      grid.innerHTML = "<p style='padding:20px;text-align:center;'>لا توجد منتجات بعد</p>";
      return;
    }

    snapshot.forEach((doc) => {
      const p = doc.data();
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${p.image || 'https://via.placeholder.com/150'}" alt="${p.name}">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${p.price} ج.س</div>
        <button class="add-btn" onclick="addToCart('${doc.id}', '${p.name}', ${p.price})">أضف للسلة</button>
      `;
      grid.appendChild(card);
    });
  } catch (error) {
    grid.innerHTML = "<p style='padding:20px;color:red;'>خطأ في تحميل المنتجات</p>";
    console.error(error);
  }
}

window.addToCart = function (id, name, price) {
  cart.push({ id, name, price });
  document.getElementById("cart-count").innerText = cart.length;
};

document.querySelector(".cart-icon").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("السلة فارغة");
    return;
  }
  let message = "مرحباً، أريد طلب المنتجات التالية:%0A";
  let total = 0;
  cart.forEach((item) => {
    message += `- ${item.name} (${item.price} ج.س)%0A`;
    total += item.price;
  });
  message += `الإجمالي: ${total} ج.س`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
});

loadProducts();
