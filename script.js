const EMAIL = "yinyuremi@gmail.com";
const WHATSAPP = "237681659046";

document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Contact form opens WhatsApp with a pre-filled message.
// The visitor reviews it and presses Send in WhatsApp.
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitor-name").value.trim();
  const email = document.getElementById("visitor-email").value.trim();
  const message = document.getElementById("visitor-message").value.trim();
  if (!name || !email || !message) return;
  const body = `Hello Yinyu, my name is ${name} (${email}).\n\n${message}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
});

// Ray uses the private /api/chat endpoint. The Groq key stays on the server.
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatLog = document.getElementById("chat-log");
const conversation = [];

function addChatMessage(role, text) {
  const item = document.createElement("p");
  item.className = role === "user" ? "user" : "bot";
  item.textContent = text;
  chatLog.appendChild(item);
  chatLog.scrollTop = chatLog.scrollHeight;
  return item;
}

chatForm.addEventListener("submit", async event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  chatInput.value = "";
  addChatMessage("user", question);
  conversation.push({ role: "user", content: question });

  const pending = addChatMessage("assistant", "Ray is thinking…");
  const sendButton = chatForm.querySelector("button");
  sendButton.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation.slice(-12) })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
    pending.textContent = data.reply;
    conversation.push({ role: "assistant", content: data.reply });
  } catch (error) {
    pending.textContent = error.message || "Sorry, Ray could not connect. Please try again later.";
    conversation.pop();
  } finally {
    sendButton.disabled = false;
    chatInput.focus();
    chatLog.scrollTop = chatLog.scrollHeight;
  }
});
