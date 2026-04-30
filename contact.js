const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value,
    time: new Date().toLocaleString()
  };

  let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

  messages.push(data);

  localStorage.setItem("contactMessages", JSON.stringify(messages));

  alert("Message Sent Successfully ✅");

  form.reset();
});


//   footer
 fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });