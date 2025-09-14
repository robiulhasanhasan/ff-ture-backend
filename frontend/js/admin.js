async function loadDepositRequests() {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch("http://localhost:5000/api/admin/deposits", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    if (!res.ok) throw new Error("Server error");
    const data = await res.json();
    const tbody = document.querySelector("#depositTable tbody");
    tbody.innerHTML = "";

    data.forEach(req => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${req.user.phone}</td>
        <td>${req.transactionId}</td>
        <td>৳${req.amount}</td>
        <td>
          <button onclick="approveDeposit('${req._id}')">✅ Approve</button>
          <button onclick="rejectDeposit('${req._id}')">❌ Reject</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    alert("❌ সার্ভার এরর, পরে আবার চেষ্টা করুন");
    console.error("Deposit load error:", err);
  }
}

async function approveDeposit(id) {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch(`http://localhost:5000/api/admin/deposit/approve/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "❌ Approve error");
    }
    loadDepositRequests();
  } catch (err) {
    alert("❌ Approve error");
    console.error("Approve error:", err);
  }
}

async function rejectDeposit(id) {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch(`http://localhost:5000/api/admin/deposit/reject/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "❌ Reject error");
    }
    loadDepositRequests();
  } catch (err) {
    alert("❌ Reject error");
    console.error("Reject error:", err);
  }
}

loadDepositRequests();