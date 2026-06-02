const captchaText =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

let currentCaptcha = "";

const captcha =
document.getElementById("captcha");

const message =
document.getElementById("message");

const userInput =
document.getElementById("userInput");

function generateCaptcha(){

    currentCaptcha = "";

    for(let i=0;i<6;i++){

        currentCaptcha +=
        captchaText.charAt(
        Math.floor(
        Math.random() *
        captchaText.length));
    }

    captcha.textContent =
    currentCaptcha;

    userInput.value = "";

    message.textContent = "";
}

function verifyCaptcha(){

    if(
    userInput.value.trim() ===
    currentCaptcha){

        message.textContent =
        "✓ Verification Successful";

        message.className =
        "success";
    }
    else{

        message.textContent =
        "✗ Invalid Captcha";

        message.className =
        "error";

        userInput.classList.add(
        "shake");

        setTimeout(()=>{

            userInput.classList.remove(
            "shake");

        },300);

        generateCaptcha();
    }
}

generateCaptcha();