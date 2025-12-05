
//  Initialize EmailJS (new v4 syntax)
(function() {
  emailjs.init({
    publicKey: "AxF434IcB27DHhLEe"
  });
})();

const contactForm = document.getElementById("contact-form");
const status = document.getElementById("form-status");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    status.textContent = "⚠️ Please fill all required fields!";
    status.style.color = "orange";
    return;
  }

  status.textContent = "⏳ Sending message...";
  status.style.color = "blue";

  emailjs.send("service_4w5kyrs", "template_102wz25", {
      name: name,       // make sure matches your template variable names
      email: email,
      subject: subject,
      message: message
  })
  .then(() => {
      status.textContent = "✅ Message sent successfully!";
      status.style.color = "green";
      contactForm.reset();
  })
  .catch((error) => {
      console.error("EmailJS Error:", error);
      status.textContent = "❌ Failed to send message. Check console for details.";
      status.style.color = "red";
  });
});

