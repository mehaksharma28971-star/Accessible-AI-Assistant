const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

sendBtn.addEventListener("click", () => {

    let message = userInput.value;

    if(message === ""){
        return;
    }

    let userDiv = document.createElement("div");

    userDiv.classList.add("user-message");

    userDiv.innerText = message;

    chatBox.appendChild(userDiv);

    userInput.value = "";

    setTimeout(() => {

        let botDiv = document.createElement("div");

        botDiv.classList.add("bot-message");

        botDiv.innerText =
        "AI response will come here after Flask integration.";

        chatBox.appendChild(botDiv);

    },1000);

});