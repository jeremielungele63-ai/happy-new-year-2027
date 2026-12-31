const messages = [
  "HAPPY NEW YEAR 2027",
  "BIENVENUE EN 2027",
  "UNE NOUVELLE ANNÉE, DE NOUVEAUX ESPOIRS"
];

let index = 0;
const message = document.getElementById("message");

setInterval(() => {
  index = (index + 1) % messages.length;
  message.style.animation = "none";
  void message.offsetWidth;
  message.textContent = messages[index];
  message.style.animation = "appear 1s ease";
}, 4000);


// APPARITION DU BOUTON APRÈS L'ANIMATION D'ACCUEIL
const openGeneratorButton = document.getElementById("openGenerator");

if (openGeneratorButton) {
  setTimeout(() => {
    openGeneratorButton.classList.add("show");
  }, 12000);

  openGeneratorButton.addEventListener("click", () => {
    document.getElementById("generator").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

// CANVAS DES FEUX D'ARTIFICE
const canvas = document.createElement("canvas");
canvas.id = "fireworks";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

Object.assign(canvas.style, {
  position: "fixed",
  inset: "0",
  width: "100%",
  height: "100%",
  zIndex: "1",
  pointerEvents: "none"
});

let W, H;
let rockets = [];
let particles = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resize);
resize();

const colors = [
  "#FFD700", "#FF3131", "#00E5FF",
  "#FF00FF", "#7CFC00", "#FF8C00",
  "#FFFFFF", "#9D4EDD", "#00FF99"
];

function launchRocket() {
  const x = Math.random() * W;
  const targetY = H * (0.12 + Math.random() * 0.48);

  rockets.push({
    x,
    y: H + 10,
    vx: (Math.random() - 0.5) * 2,
    vy: -(32 + Math.random() * 12),
    targetY,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

function explode(x, y, color) {
  const count = 10 + Math.floor(Math.random() * 8);
  const type = Math.random();

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = type < 0.3
      ? 1.5 + Math.random() * 2.5
      : 2 + Math.random() * 6;

    if (particles.length >= 450) break;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70 + Math.random() * 45,
      maxLife: 115,
      size: 1 + Math.random() * 2.5,
      color: Math.random() < 0.25
        ? colors[Math.floor(Math.random() * colors.length)]
        : color,
      gravity: 0.045 + Math.random() * 0.035
    });
  }

  // Petite deuxième explosion
  if (Math.random() > 0.65 && particles.length < 350) {
    setTimeout(() => {
      for (let i = 0; i < 18; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 65,
          y: y + (Math.random() - 0.5) * 65,
          vx: (Math.random() - 0.5) * 5,
          vy: (Math.random() - 0.5) * 5,
          life: 45,
          maxLife: 45,
          size: 2,
          color: "#FFF4C2",
          gravity: 0.04
        });
      }
    }, 120);
  }
}

function drawRocket(r) {
  ctx.beginPath();
  ctx.moveTo(r.x, r.y);
  ctx.lineTo(r.x - r.vx * 3, r.y - r.vy * 3);
  ctx.strokeStyle = r.color;
  ctx.lineWidth = 3;
  ctx.shadowBlur = 15;
  ctx.shadowColor = r.color;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function animate() {
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.x += r.vx;
    r.y += r.vy;
    r.vy += 0.005;

    drawRocket(r);

    if (r.y <= r.targetY || r.vy >= 0) {
      explode(r.x, r.y, r.color);
      rockets.splice(i, 1);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.97;
    p.vy *= 0.97;
    p.life--;

    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = "source-over";

  requestAnimationFrame(animate);
}

// Plusieurs feux d'artifice dès l'ouverture
for (let i = 0; i < 1; i++) {
  setTimeout(launchRocket, i * 180);
}

// Spectacle permanent
setInterval(() => {
  const number = 1;
  for (let i = 0; i < number; i++) {
    setTimeout(launchRocket, i * 220);
  }
}, 5000);

animate();

// ==================================
// PLUIE DE CONFETTIS - HAPPY NEW YEAR
// ==================================

const confettiCanvas = document.createElement("canvas");
confettiCanvas.id = "confetti";
document.body.appendChild(confettiCanvas);

const confettiCtx = confettiCanvas.getContext("2d");

Object.assign(confettiCanvas.style, {
  position: "fixed",
  inset: "0",
  width: "100%",
  height: "100%",
  zIndex: "1",
  pointerEvents: "none"
});

let confettiW = window.innerWidth;
let confettiH = window.innerHeight;
let confettiPieces = [];

const confettiColors = [
  "#FFD700", "#FF3131", "#00E5FF",
  "#FF00FF", "#7CFC00", "#FFFFFF",
  "#FF8C00", "#9D4EDD"
];

function resizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  confettiW = window.innerWidth;
  confettiH = window.innerHeight;

  confettiCanvas.width = confettiW * dpr;
  confettiCanvas.height = confettiH * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function createConfetti() {
  if (confettiPieces.length >= 80) return;

  confettiPieces.push({
    x: Math.random() * confettiW,
    y: -15,
    width: 4 + Math.random() * 6,
    height: 7 + Math.random() * 8,
    speed: 1.5 + Math.random() * 3,
    drift: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    spin: (Math.random() - 0.5) * 8,
    color: confettiColors[
      Math.floor(Math.random() * confettiColors.length)
    ]
  });
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiW, confettiH);

  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const p = confettiPieces[i];

    p.y += p.speed;
    p.x += p.drift + Math.sin(p.y / 35) * 0.7;
    p.rotation += p.spin;

    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rotation * Math.PI / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.shadowBlur = 5;
    confettiCtx.shadowColor = p.color;
    confettiCtx.fillRect(
      -p.width / 2,
      -p.height / 2,
      p.width,
      p.height
    );
    confettiCtx.restore();

    if (p.y > confettiH + 20) {
      confettiPieces.splice(i, 1);
    }
  }

  requestAnimationFrame(animateConfetti);
}

// Pluie continue de confettis
setInterval(() => {
  for (let i = 0; i < 2; i++) createConfetti();
}, 180);

for (let i = 0; i < 10; i++) createConfetti();

animateConfetti();

// ========================================
// GENERATEUR DE CARTES PERSONNALISEES 2027
// ========================================

const senderInput = document.getElementById("sender");
const receiverInput = document.getElementById("receiver");
const wishInput = document.getElementById("wishMessage");

/* ACCUEIL PERSONNALISÉ DEPUIS LE LIEN */
const incomingParams = new URLSearchParams(window.location.search);
const incomingName = incomingParams.get("to");
const incomingSender = incomingParams.get("from");
const incomingWish = incomingParams.get("wish");

if (incomingName || incomingSender || incomingWish) {
  const greeting = document.getElementById("personalGreeting");
  const title = document.getElementById("personalTitle");
  const from = document.getElementById("personalFrom");
  const wish = document.getElementById("personalWish");

  title.textContent = "Meilleurs vœux 2027, " +
    (incomingName || "à toi") + " !";

  from.textContent = incomingSender
    ? "Un message de la part de " + incomingSender
    : "";

  wish.textContent = incomingWish || "Que cette année soit remplie de bonheur !";

  greeting.hidden = false;

  document.getElementById("personalCreate").addEventListener("click", () => {
    document.getElementById("generator").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}


const previewSender = document.getElementById("previewSender");
const previewReceiver = document.getElementById("previewReceiver");
const previewMessage = document.getElementById("previewMessage");

function updateWishCard() {
  const sender = senderInput.value.trim() || "Jérémie Lungele";
  const receiver = receiverInput.value.trim() || "Ma famille";
  const wish = wishInput.value.trim() ||
    "Que cette nouvelle année t'apporte bonheur, santé et réussite.";

  previewSender.textContent = "De : " + sender;
  previewReceiver.textContent = "À : " + receiver;
  previewMessage.textContent = wish;
}

[senderInput, receiverInput, wishInput].forEach(input => {
  input.addEventListener("input", updateWishCard);
});

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  let line = "";
  const lines = [];

  words.forEach(word => {
    const test = line ? line + " " + word : word;

    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });

  if (line) lines.push(line);

  const maxLines = 6;
  const visibleLines = lines.slice(0, maxLines);

  if (lines.length > maxLines) {
    visibleLines[maxLines - 1] += "...";
  }

  visibleLines.forEach((item, i) => {
    ctx.fillText(item, x, y + i * lineHeight);
  });
}

function makeWishCard() {
  const canvasCard = document.createElement("canvas");
  canvasCard.width = 1200;
  canvasCard.height = 1500;

  const c = canvasCard.getContext("2d");

  const gradient = c.createLinearGradient(0, 0, 1200, 1500);
  gradient.addColorStop(0, "#29200d");
  gradient.addColorStop(0.5, "#100e09");
  gradient.addColorStop(1, "#030303");

  c.fillStyle = gradient;
  c.fillRect(0, 0, 1200, 1500);

  c.strokeStyle = "#d6ad45";
  c.lineWidth = 12;
  c.strokeRect(35, 35, 1130, 1430);

  c.strokeStyle = "#8e6b25";
  c.lineWidth = 3;
  c.strokeRect(60, 60, 1080, 1380);

  c.textAlign = "center";

  c.fillStyle = "#ffd700";
  c.font = "bold 48px Georgia";
  c.fillText("✦  ✧  ✦  ✧  ✦", 600, 160);

  c.fillStyle = "#e5d39b";
  c.font = "30px Arial";
  c.fillText("JÉRÉMIE LUNGELE PRÉSENTE", 600, 260);

  const yearGradient = c.createLinearGradient(0, 350, 0, 750);
  yearGradient.addColorStop(0, "#fff5c4");
  yearGradient.addColorStop(0.5, "#ffd700");
  yearGradient.addColorStop(1, "#a56b00");

  c.fillStyle = yearGradient;
  c.font = "bold 300px Georgia";
  c.fillText("2027", 600, 620);

  c.fillStyle = "#fff0b5";
  c.font = "bold 66px Georgia";
  c.fillText("HAPPY NEW YEAR", 600, 760);

  c.fillStyle = "#d6ad45";
  c.fillRect(250, 820, 700, 3);

  const receiver = receiverInput.value.trim() || "Ma famille";
  const sender = senderInput.value.trim() || "Jérémie Lungele";
  const wish = wishInput.value.trim() ||
    "Que cette nouvelle année t'apporte bonheur, santé et réussite.";

  c.fillStyle = "#f5d77e";
  c.font = "38px Arial";
  c.fillText("À : " + receiver.slice(0, 45), 600, 920);

  c.fillStyle = "#ffffff";
  c.font = "38px Arial";
  drawWrappedText(c, wish, 600, 1010, 900, 58);

  c.fillStyle = "#f5d77e";
  c.font = "34px Arial";
  c.fillText("De : " + sender.slice(0, 45), 600, 1320);

  c.fillStyle = "#d9b955";
  c.font = "25px Arial";
  c.fillText("UNE NOUVELLE ANNÉE, DE NOUVEAUX ESPOIRS", 600, 1370);

  c.fillStyle = "#ffd700";
  c.font = "bold 27px Arial";
  c.fillText("Ce site est créé par Ir. Jérémie Lungele", 600, 1430);

  c.fillStyle = "#ffd700";
  c.font = "40px Georgia";
  c.fillText("✧  ✦  ✧  ✦  ✧", 600, 1470);

  return canvasCard;
}

document.getElementById("downloadCard").addEventListener("click", () => {
  const cardCanvas = makeWishCard();
  const link = document.createElement("a");

  link.download = "Carte-Happy-New-Year-2027.png";
  link.href = cardCanvas.toDataURL("image/png");
  link.click();
});

document.getElementById("shareCard").addEventListener("click", () => {
  const sender = senderInput.value.trim() || "Jérémie Lungele";
  const receiver = receiverInput.value.trim() || "Ma famille";
  const wish = wishInput.value.trim() ||
    "Que cette nouvelle année t'apporte bonheur, santé et réussite.";

  const siteUrl =
    "https://jeremielungele63-ai.github.io/happy-new-year-2027/";

  const personalizedUrl = new URL(siteUrl);
  personalizedUrl.searchParams.set("to", receiver);
  personalizedUrl.searchParams.set("from", sender);
  personalizedUrl.searchParams.set("wish", wish);

  const message =
    "🎆 HAPPY NEW YEAR 2027 🎆\n\n" +
    "À : " + receiver + "\n\n" +
    wish + "\n\n" +
    "De : " + sender + "\n\n" +
    "Créé par Ir. Jérémie Lungele.\n\n" +
    "❤️ Tu as une personne que tu aimes et à qui tu souhaites faire plaisir ?\n\n" +
    "🎁 Clique ici pour lui créer une jolie carte et lui souhaiter tes meilleurs vœux pour 2027 !\n\n" +
    "👇 CRÉE TA CARTE ICI 👇\n" +
    personalizedUrl.toString();

  const cardCanvas = makeWishCard();

  cardCanvas.toBlob(async (blob) => {
    if (!blob) {
      alert("Impossible de créer la carte.");
      return;
    }

    const file = new File(
      [blob],
      "Carte-Happy-New-Year-2027.png",
      { type: "image/png" }
    );

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: "Happy New Year 2027",
          text: message
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          alert("Le partage a échoué. Réessaie.");
        }
      }
    } else {
      const downloadLink = document.createElement("a");
      downloadLink.download = "Carte-Happy-New-Year-2027.png";
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.click();

      setTimeout(() => URL.revokeObjectURL(downloadLink.href), 10000);

      window.location.href =
        "https://wa.me/?text=" + encodeURIComponent(message);

      alert("Carte téléchargée. Ajoute-la à WhatsApp avant l'envoi.");
    }
  }, "image/png");
});


function getPersonalizedCardUrl() {
  const url = new URL(
    "https://jeremielungele63-ai.github.io/happy-new-year-2027/"
  );

  url.searchParams.set("to", receiverInput.value.trim() || "Ma famille");
  url.searchParams.set("from", senderInput.value.trim() || "Jérémie Lungele");
  url.searchParams.set(
    "wish",
    wishInput.value.trim() ||
    "Que cette nouvelle année t'apporte bonheur, santé et réussite."
  );

  return url.toString();
}

document.getElementById("copyCardLink").addEventListener("click", async () => {
  const url = getPersonalizedCardUrl();

  try {
    await navigator.clipboard.writeText(url);
    alert("Lien personnalisé copié ! Tu peux maintenant l'envoyer.");
  } catch (error) {
    prompt("Copie ton lien personnalisé :", url);
  }
});



document.getElementById("facebookCard").addEventListener("click", () => {
  const url = getPersonalizedCardUrl();

  const facebookUrl =
    "https://www.facebook.com/sharer/sharer.php?u=" +
    encodeURIComponent(url);

  window.location.href = facebookUrl;
});


updateWishCard();
