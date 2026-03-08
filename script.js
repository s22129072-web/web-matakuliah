function login(event){
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "admin" && password === "12345"){
        window.location.href = "matakuliah.html";
    }
    else{
        alert("Username atau Password salah!");
    }
}

function logout(){
    window.location.href = "login.html";
}