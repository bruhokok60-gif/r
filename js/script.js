let audioContext = new (window.AudioContext || window.webkitAudioContext)();

function makeSound(soundName) {
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  let time = audioContext.currentTime;
  let oscillator = audioContext.createOscillator();
  let volume = audioContext.createGain();

  oscillator.connect(volume);
  volume.connect(audioContext.destination);

  if (soundName === "horn") {
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(420, time);
    oscillator.frequency.setValueAtTime(470, time + 0.08);
    volume.gain.setValueAtTime(0.3, time);
    volume.gain.exponentialRampToValueAtTime(0.01, time + 0.35);
    oscillator.start(time);
    oscillator.stop(time + 0.35);
  } else if (soundName === "bass") {
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(150, time);
    oscillator.frequency.exponentialRampToValueAtTime(40, time + 0.45);
    volume.gain.setValueAtTime(0.5, time);
    volume.gain.exponentialRampToValueAtTime(0.01, time + 0.45);
    oscillator.start(time);
    oscillator.stop(time + 0.45);
  } else if (soundName === "laser") {
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(990, time);
    oscillator.frequency.exponentialRampToValueAtTime(100, time + 0.2);
    volume.gain.setValueAtTime(0.25, time);
    volume.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
    oscillator.start(time);
    oscillator.stop(time + 0.2);
  } else {
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(520, time);
    volume.gain.setValueAtTime(0.3, time);
    volume.gain.exponentialRampToValueAtTime(0.01, time + 0.25);
    oscillator.start(time);
    oscillator.stop(time + 0.25);
  }
}

let samples = {
  q: { title: "Airhorn", soundType: "horn", count: 0 },
  w: { title: "808 Bass", soundType: "bass", count: 0 },
  e: { title: "Laser Shot", soundType: "laser", count: 0 },
  r: { title: "Synth Beep", soundType: "beep", count: 0 }
};

let padsBox = document.getElementById("pads");
let statusText = document.getElementById("nowPlaying");

function drawPads() {
  padsBox.innerHTML = "";

  let keys = Object.keys(samples);
  for (let i = 0; i < keys.length; i++) {
    let letter = keys[i];
    let info = samples[letter];

    let button = document.createElement("button");
    button.className = "pad-btn";
    button.id = "pad-" + letter;

    button.innerHTML =
      '<div class="key">' + letter + "</div>" +
      '<div class="name">' + info.title + "</div>" +
      '<div class="count">Натиснуто: <strong>' + info.count + "</strong></div>";

    button.addEventListener("click", function () {
      pressPad(letter);
    });

    padsBox.appendChild(button);
  }
}

drawPads();

function pressPad(letter) {
  let pressedKey = letter.toLowerCase();

  if (samples[pressedKey]) {
    let current = samples[pressedKey];
    makeSound(current.soundType);
    current.count = current.count + 1;
    statusText.textContent = "Now Playing: " + current.title;
  }

  drawPads();

  let activeBtn = document.getElementById("pad-" + pressedKey);
  if (activeBtn) {
    activeBtn.classList.add("active");
    setTimeout(function () {
      activeBtn.classList.remove("active");
    }, 150);
  }
}

function deleteSample() {
  let field = document.getElementById("deleteKeyInput");
  let keyToRemove = field.value.trim().toLowerCase();

  if (keyToRemove === "") {
    alert("Будь ласка, введіть клавішу для видалення!");
    return;
  }

  if (samples[keyToRemove]) {
    delete samples[keyToRemove];
    drawPads();
    field.value = "";
  } else {
    alert('Клавішу "' + keyToRemove + '" не знайдено в пульті!');
  }
}

document.addEventListener("keydown", function (e) {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") {
    return;
  }
  pressPad(e.key);
});

let addButton = document.getElementById("addBtn");
addButton.addEventListener("click", function () {
  let keyInput = document.getElementById("inputKey");
  let nameInput = document.getElementById("inputName");
  let typeInput = document.getElementById("inputType");

  let newKey = keyInput.value.trim().toLowerCase();
  let newTitle = nameInput.value.trim();
  let newType = typeInput.value.trim();

  if (newKey === "" || newTitle === "") {
    alert("Заповніть всі поля!");
    return;
  }

  samples[newKey] = {
    title: newTitle,
    soundType: newType,
    count: 0
  };

  keyInput.value = "";
  nameInput.value = "";
  drawPads();
});
