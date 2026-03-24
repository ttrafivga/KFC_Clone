let verifyBtn = document.querySelector(".Verify-button");

verifyBtn.onclick = () => {
  let inputs = document.querySelectorAll(".User-Input input");
  let enteredOtp = "";

  inputs.forEach(inp => enteredOtp += inp.value);

  let realOtp = localStorage.getItem("zingerhut_otp");

  if (enteredOtp === realOtp) {
    alert("Login successful");
    window.location.href = "./profile.html";
  } else {
    alert("Invalid OTP");
  }
};
