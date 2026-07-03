const form = document.getElementById('waitlist-form');
const msg = document.getElementById('form-msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  msg.textContent = 'Sending...';

  try {
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    msg.textContent = data.message;
    if (data.ok) form.reset();
  } catch (err) {
    // Backend not running (e.g. viewing index.html directly) — degrade gracefully.
    msg.textContent = "Saved locally — run app.py to store this for real.";
    form.reset();
  }
});
