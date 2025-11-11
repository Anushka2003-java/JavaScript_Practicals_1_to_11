// ✅ Product Prices
const LIPSTICK_PRICE = 500;
const FOUNDATION_PRICE = 1200;
const EYELINER_PRICE = 300;
const PERFUME_PRICE = 1500;
const GST_RATE = 0.18; // 18%

function calculateBill() {
  let lipstickQty = Number(document.getElementById("lipstickQty").value);
  let foundationQty = Number(document.getElementById("foundationQty").value);
  let eyelinerQty = Number(document.getElementById("eyelinerQty").value);
  let perfumeQty = Number(document.getElementById("perfumeQty").value);

  let items = [
    { name: "Lipstick 💋", qty: lipstickQty, price: LIPSTICK_PRICE },
    { name: "Foundation 🧴", qty: foundationQty, price: FOUNDATION_PRICE },
    { name: "Eyeliner 👁️", qty: eyelinerQty, price: EYELINER_PRICE },
    { name: "Perfume 🌸", qty: perfumeQty, price: PERFUME_PRICE }
  ];

  let subtotal = 0;
  let billDetails = "";
  let purchased = [];

  items.forEach(item => {
    if (item.qty > 0) {
      let cost = item.qty * item.price;
      subtotal += cost;
      billDetails += `<p>${item.name}: ${item.qty} × ₹${item.price} = ₹${cost}</p>`;
      purchased.push({ name: item.name, cost: cost });
    }
  });

  if (subtotal === 0) {
    document.getElementById("billOutput").innerHTML = "<p>No items selected.</p>";
    return;
  }

  // ✅ Apply discount: 10% off if subtotal > 2000
  let discount = subtotal > 2000 ? subtotal * 0.10 : 0;
  let afterDiscount = subtotal - discount;

  // ✅ GST
  let gst = afterDiscount * GST_RATE;
  let total = afterDiscount + gst;

  // ✅ Find max & min purchased
  let maxItem = purchased.reduce((a, b) => a.cost > b.cost ? a : b);
  let minItem = purchased.reduce((a, b) => a.cost < b.cost ? a : b);

  // ✅ Final bill output
  billDetails += `<hr><p>Subtotal: ₹${subtotal}</p>`;
  billDetails += `<p>Discount: -₹${discount.toFixed(2)}</p>`;
  billDetails += `<p>GST (18%): ₹${gst.toFixed(2)}</p>`;
  billDetails += `<h3>Total Payable: ₹${total.toFixed(2)}</h3>`;
  billDetails += `<p><b>Maximum:</b> ${maxItem.name} (₹${maxItem.cost})</p>`;
  billDetails += `<p><b>Minimum:</b> ${minItem.name} (₹${minItem.cost})</p>`;

  document.getElementById("billOutput").innerHTML = billDetails;
}
