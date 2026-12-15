const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("eventForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const contact = document.getElementById("contactInfo").value;
    const type = document.getElementById("eventType").value;
    const date = document.getElementById("eventDate").value;
    const message = document.getElementById("message").value;

    const enquiry = Name: ${name}\nContact: ${contact}\nEvent: ${type}\nDate: ${date}\nDetails: ${message};

    alert("Thank you " + name + "! Your enquiry is prepared.");
    console.log(enquiry);
  });
}