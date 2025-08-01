document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let errorMsg = document.getElementById("errorMsg");
  
  if(name === "" || email === "" || message === ""){
    errorMsg.textContent = "All fields are required!";
    errorMsg.style.color = "red";
    return;
  }
  
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!email.match(emailPattern)){
    errorMsg.textContent = "Invalid email format!";
    errorMsg.style.color = "red";
    return;
  }
  
  errorMsg.textContent = "Form submitted successfully!";
  errorMsg.style.color = "green";
});
