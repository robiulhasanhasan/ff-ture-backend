












async function submitDeposit() {
  const trxId = document.getElementById("trxId")?.value.trim();
  const amount = Number(document.getElementById("amount")?.value) || 10; // যদি amount input থাকে
  const token = localStorage.getItem("token");
  const msgDiv = document.getElementById("responseMsg");

  if (!trxId) {
    if (msgDiv) msgDiv.innerText = "⚠️ ট্রানজেকশন আইডি দিন";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/transaction/deposit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        transactionId: trxId,
        amount: amount
      })
    });

    const data = await res.json();

    if (res.ok) {
      if (msgDiv) msgDiv.innerText = "✅ রিকোয়েস্ট পাঠানো হয়েছে, এডমিন যাচাই করবে";
      document.getElementById("trxId").value = "";
      if (document.getElementById("amount")) document.getElementById("amount").value = "";
    } else {
      if (msgDiv) msgDiv.innerText = `❌ ${data.message || "কিছু ভুল হয়েছে"}`;
    }
  } catch (error) {
    if (msgDiv) msgDiv.innerText = "❌ সার্ভার এরর, পরে আবার চেষ্টা করুন";
    console.error("Deposit error:", error);
  }
}













