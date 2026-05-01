const API = "http://localhost:5000/api/feedback";

// Load feedback
async function loadFeedback() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("feedbackList");
  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><b>${item.name}</b> (${item.email})</p>
      <p>${item.message}</p>
      <p>Status: ${item.reviewed ? "Reviewed" : "Pending"}</p>
      <button onclick="deleteFeedback('${item._id}')">Delete</button>
      <button onclick="markReviewed('${item._id}', ${!item.reviewed})">
        Toggle Review
      </button>
      <hr>
    `;
    container.appendChild(div);
  });
}

// Submit form
document.getElementById("feedbackForm").addEventListener("submit", async e => {
  e.preventDefault();

  const feedback = {
    name: name.value,
    email: email.value,
    message: message.value
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback)
  });

  loadFeedback();
});

// Delete
async function deleteFeedback(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadFeedback();
}

// Update
async function markReviewed(id, status) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reviewed: status })
  });
  loadFeedback();
}

loadFeedback();