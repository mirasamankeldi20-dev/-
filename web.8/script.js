let mediaRecorder;
let audioChunks = [];
let startTime;
let timerInterval;

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const timerDisplay = document.getElementById('timer');
const statusDisplay = document.getElementById('status');
const recordingsList = document.getElementById('recordingsList');
const visualBar = document.getElementById('bar');

startBtn.onclick = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
    };

    mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/mpeg' });
        const audioUrl = URL.createObjectURL(audioBlob);
        addAudioToPlaylist(audioUrl);
    };

    mediaRecorder.start();
    startTimer();
    
    startBtn.disabled = true;
    stopBtn.disabled = false;
    statusDisplay.innerText = "Идет запись...";
    visualBar.style.boxShadow = "0 0 20px #4ecca3";
};

stopBtn.onclick = () => {
    mediaRecorder.stop();
    stopTimer();
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    statusDisplay.innerText = "Запись сохранена";
    visualBar.style.boxShadow = "none";
};

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const seconds = Math.floor((Date.now() - startTime) / 1000);
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        timerDisplay.innerText = `${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerDisplay.innerText = "00:00";
}

function addAudioToPlaylist(url) {
    const div = document.createElement('div');
    div.className = 'audio-item';
    div.innerHTML = `
        <div style="font-size: 12px; margin-bottom: 5px;">Запись от ${new Date().toLocaleTimeString()}</div>
        <audio controls src="${url}"></audio>
    `;
    recordingsList.prepend(div);
}
