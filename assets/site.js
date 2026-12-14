// Mobile menu
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () { links.classList.toggle("open"); });
  }

  // Contact form via Web3Forms
  var form = document.querySelector("form.contact");
  if (!form) return;
  var status = form.querySelector(".form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get("botcheck")) return;
    status.textContent = "Sending...";
    status.className = "form-status";
    fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res.success) {
          status.textContent = "Thank you. We will reply within two working days.";
          status.className = "form-status ok";
          form.reset();
        } else {
          throw new Error(res.message || "error");
        }
      })
      .catch(function () {
        status.textContent = "Sending failed. Please email us at contact@readyforesg.com.";
        status.className = "form-status err";
      });
  });
});
