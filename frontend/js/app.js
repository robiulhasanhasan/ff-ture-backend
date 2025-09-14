




const API_AUTH = "http://localhost:5000/api/auth";

// Register form
document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const res = await fetch(`${API_AUTH}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();
    alert(data.message || 'Response received');
    if (res.ok) window.location.href = 'login.html';
  } catch (err) {
    console.error('Register error:', err);
    alert('Registration failed. Check console.');
  }
});

// Login form
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById('login_email').value.trim();
    const password = document.getElementById('login_password').value;

    const res = await fetch(`${API_AUTH}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    alert(data.message || 'Response received');

    if (res.ok && data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = 'index.html';
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('Login failed. Check console.');
  }
});

// Dashboard: load profile if on index.html
if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ) {
  const token = localStorage.getItem('token');
  const profileDiv = document.getElementById('profile');
  if (!token) {
    profileDiv.innerHTML = `<p>Not logged in. <a href="login.html">Login</a></p>`;
  } else {
    fetch(`${API_AUTH}/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(r => r.json())
    .then(user => {
      profileDiv.innerHTML = `<p>Username: ${user.username}</p><p>Email: ${user.email}</p><p>Balance: ${user.balance} Tk</p>`;
    })
    .catch(err => {
      console.error('Profile error:', err);
      profileDiv.innerHTML = `<p>Could not load profile. Please login again.</p>`;
    });
  }
}

// Logout
document.getElementById('logoutBtn')?.addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
});

const token = localStorage.getItem("token");

async function loadUserProfile() {
  try {
    const res = await fetch("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Profile fetch error");
    const user = await res.json();
    document.getElementById("username").innerText = user.phone || user.username || "N/A";
    document.getElementById("balance").innerText = `৳${user.balance || 0}`;
  } catch (err) {
    console.error("Profile load error:", err);
    if (document.getElementById("username"))
      document.getElementById("username").innerText = "Error";
    if (document.getElementById("balance"))
      document.getElementById("balance").innerText = "Error";
  }
}

async function loadTournaments() {
  try {
    const res = await fetch("http://localhost:5000/api/tournament/all");
    if (!res.ok) throw new Error("Tournament fetch error");
    const tournaments = await res.json();

    const list = document.getElementById("tournament-list");
    if (!list) return;
    list.innerHTML = "";

    tournaments.forEach(t => {
      const div = document.createElement("div");
      div.innerHTML = `
        <strong>${t.title}</strong> — Entry Fee: ৳${t.entryFee}  
        <button onclick="joinTournament('${t._id}')">Join</button>
      `;
      list.appendChild(div);
    });
  } catch (err) {
    console.error("Tournament load error:", err);
    if (document.getElementById("tournament-list"))
      document.getElementById("tournament-list").innerText = "Error loading tournaments";
  }
}

function goToDeposit() {
  window.location.href = "deposit.html";
}

function goToDashboard() {
  window.location.href = "dashboard.html"; // spelling ঠিক করা হয়েছে
}

function goToProfile() {
  window.location.href = "profile.html";
}

// শুধু window.onload-এ কল করো, উপরে সরাসরি কল করার দরকার নেই
window.onload = () => {
  if (document.getElementById("username") || document.getElementById("balance")) {
    loadUserProfile();
  }
  if (document.getElementById("tournament-list")) {
    loadTournaments();
  }
};

async function submitDeposit() {
  const trxId = document.getElementById("trxId").value.trim();
  const token = localStorage.getItem("token");

  if (!trxId) {
    document.getElementById("responseMsg").innerText = "⚠️ ট্রানজেকশন আইডি দিন";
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
        amount: 10 // চাইলে dynamic করতে পারো
      })
    });

    const data = await res.json();

    if (res.ok) {
      document.getElementById("responseMsg").innerText = "✅ রিকোয়েস্ট পাঠানো হয়েছে, এডমিন যাচাই করবে";
      document.getElementById("trxId").value = "";
    } else {
      document.getElementById("responseMsg").innerText = `❌ ${data.message || "কিছু ভুল হয়েছে"}`;
    }
  } catch (error) {
    document.getElementById("responseMsg").innerText = "❌ সার্ভার এরর, পরে আবার চেষ্টা করুন";
    console.error("Deposit error:", error);
  }
}