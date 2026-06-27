function validateForm() {
    let name = document.getElementById("name").value;

    if(name === "") {
        alert("Please enter your name");
        return false;
    }

    alert("Registration Submitted Successfully!");
    return true;
}