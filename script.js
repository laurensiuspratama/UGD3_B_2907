document.addEventListener("DOMContentLoaded", function () {
    let masukweb = document.getElementById("signinwebsite");
    masukweb.addEventListener("click", function () {
        let inputusername = document.getElementById("usernameuser").value.trim();
        let inputpassword = document.getElementById("passworduser").value.trim();
        let passwordsaya = document.getElementById("passworduser");
        let passwordsalah = document.getElementById("pesanerorr");
        if (passwordsalah) {
            passwordsalah.remove();
        }

        if (inputusername == "" || inputpassword == "") {
            let pesanerorr = document.createElement("p");
            pesanerorr.id = "pesanerorr";
            pesanerorr.style.color = "red";
            pesanerorr.style.fontSize = "13px";
            pesanerorr.style.marginLeft = "3px";
            pesanerorr.style.textAlign = "left";
            pesanerorr.textContent = "Username atau Password Tidak Boleh Kosong";
            passwordsaya.after(pesanerorr);
        } else {
            window.open("https://www.instagram.com/laurensiusprtm");
        }
    })
} )