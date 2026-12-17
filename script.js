const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const button of document.querySelectorAll("[data-carousel]")) {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.carousel);
    const card = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: (card.getBoundingClientRect().width + gap) * Number(button.dataset.direction),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
}

const scenarios = {
  presentation: [
    "Hi! I'm Alex. What's your name?",
    "Nice to meet you! Where are you from?",
    "What do you like to do in your free time?",
    "It was nice talking to you. See you soon!",
  ],
  cafe: [
    "Hi! What would you like to drink?",
    "Would you like anything to eat?",
    "Is that for here or to go?",
    "Thanks! Have a nice day.",
  ],
  directions: [
    "Hi! Where are you trying to go?",
    "Go straight and turn right at the next corner.",
    "It's about a five-minute walk.",
    "You're welcome! Have a nice day.",
  ],
};

const topic = document.querySelector("#chat-topic");
const chatLog = document.querySelector("#chat-log");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
let turn = 0;

function addChatMessage(message, isUser = false) {
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  if (isUser) paragraph.className = "chat-user";
  chatLog.append(paragraph);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function resetChat() {
  turn = 0;
  chatLog.replaceChildren();
  chatInput.value = "";
  addChatMessage(scenarios[topic.value][0]);
}

topic.addEventListener("change", resetChat);
document.querySelector("#chat-reset").addEventListener("click", () => {
  resetChat();
  chatInput.focus();
});
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  addChatMessage(message, true);
  chatInput.value = "";
  const lines = scenarios[topic.value];
  if (turn < lines.length - 1) {
    turn += 1;
    addChatMessage(lines[turn]);
  } else {
    addChatMessage("You can start again or choose another situation.");
  }
});
chatForm.querySelector("button").disabled = false;

const copy = document.querySelector("#copy-comment");
const comment = document.querySelector("#comment-text");
const copyStatus = document.querySelector("#copy-status");

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(comment.textContent);
    copyStatus.textContent = "Mensagem copiada. Cole na conversa do Instagram.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(comment);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "A mensagem está selecionada. Use a opção de copiar do seu aparelho.";
  }
});
copy.hidden = false;
