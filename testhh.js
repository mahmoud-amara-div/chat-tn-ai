const chatWindow = document.getElementById("messages");
const userInput = document.getElementById("test");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, className) {
    const msg = document.createElement("div");
    msg.className = `message ${className}`;
    msg.textContent = text;
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotResponse(input) {
    input = input.trim().toLowerCase();
    for (let key in knowledge) {
        if (input.includes(key.toLowerCase())) {
            return knowledge[key];
        }
    }
    return "bla bla bla";
}

function sendMessage() {
    const text = userInput.value;
    if (!text) return;
    addMessage(text, "user-msg");
    const response = getBotResponse(text);
    addMessage(response, "bot-msg");
    userInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") sendMessage();
});