const chatWindow = document.getElementById("chat-window");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
var pdf = document.getElementById("pdf")
var body = document.getElementById("def")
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
    return "what";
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

function dow(){
    pdf.innerHTML=(body.innerHTML=("error"))
}