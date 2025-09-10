document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const formData = {
    name: this.name.value,
    email: this.email.value,
    message: this.message.value,
  };

  const status = document.getElementById("status");
  status.textContent = "Sending...";

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      status.textContent = "Message sent! I will reply soon.";
      this.reset();
    } else {
      status.textContent = data.error || "Server error. Try later.";
    }
  } catch (err) {
    status.textContent = "Network error. Check backend.";
    console.error(err);
  }
});
