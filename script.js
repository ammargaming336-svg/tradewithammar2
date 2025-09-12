function validateForm() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  if(name === "" || email === "") {
    alert("Please fill all fields");
    return false;
  }
  return true;
}