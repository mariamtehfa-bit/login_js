
function myconnect() {
    var username = document.getElementById("name").value;
var email = document.getElementById("email").value
var pass = document.getElementById("pass").value
var confirmpass = document.getElementById("confirm").value
var errooo = document.getElementById("error")
var text = ""

    if (email == "" && username == "" && pass == "" && confirmpass == "") {

        text = "please Insert Valid Data";
        errooo.innerHTML = text;
        return false;
    }
    else if (username.length < 5 || username.length > 15) {
        text = "please Insert 5-15 character in username";
        errooo.innerHTML = text;
        return false;
    }

    else if (email.indexOf("@") == -1) {
        text = "Please Enter Valid Email";
        errooo.innerHTML = text;
        return false;
    } else if (pass.length < 8) {
        text = "please Insert atleast 8 character in password";
        errooo.innerHTML = text;
        return false;
    }

    else if (pass != confirmPass) {
        text = "please Matched password";
        errooo.innerHTML = text;
        return false;
    }
    else {

        return true;
    }


}


