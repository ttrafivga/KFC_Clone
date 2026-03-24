


let loginBtn = document.querySelector(".loginBtn");
loginBtn.addEventListener ("click", function (){


    let userEmail = document.querySelector(".email-input").value;
let userPass = document.querySelector("#signin-password").value;

    if (!userPass || !userEmail){
        alert ('Please enter your credentials')
    }

    if (userPass == "123456"){
        alert ('Please check your password')
    }

    let loginBtn = document.querySelector(".loginBtn");

loginBtn.addEventListener("click", function () {
  let phone = document.querySelector(".whatsapp-input").value;

  if (phone.length !== 10) {
    alert("Enter valid WhatsApp number");
    return;
  }

  let otp = Math.floor(1000 + Math.random() * 9000);

  localStorage.setItem("zingerhut_otp", otp);
  localStorage.setItem("zingerhut_user", phone);

  // Send OTP to Wabis (Webhook trigger)
  fetch("https://bot.wabis.in/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phone: "91" + phone,
      message: `Your Zingerhut OTP is ${otp}`
    })
  });

  alert("OTP sent to your WhatsApp");
  window.location.href = "./otp.html";
});

    
})

