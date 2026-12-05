const proxyUrl = "https://proxy-key-fl7f.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
answer.textContent = "";

try {
    statusText.textContent = "Thinking...";

    const response = await fetch(proxyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: questionBox.value })
    });

    if (!response.ok) {
        statusText.textContent = "Something went wrong. Try again.";
        return;
    }

    const data = await response.json();
    statusText.textContent = "";
    answer.textContent = data.reply;
    } catch (error) {
    console.log(error);
    statusText.textContent = "Can't reach the truck right now. Try again in a minute.";
    }
}

askButton.addEventListener("click", askTruck);