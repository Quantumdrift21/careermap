'use strict';

const video = document.getElementById('webcam');
const overlay = document.getElementById('overlay');
const statusDot = document.getElementById('statusDot');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const snapshotBtn = document.getElementById('snapshotBtn');
const snapshotCanvas = document.getElementById('snapshotCanvas');
const snapshotSection = document.getElementById('snapshotSection');
const downloadLink = document.getElementById('downloadLink');
const resolutionInfo = document.getElementById('resolutionInfo');
const deviceInfo = document.getElementById('deviceInfo');

let currentStream = null;

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
      audio: false,
    });

    currentStream = stream;
    video.srcObject = stream;

    video.addEventListener('loadedmetadata', () => {
      resolutionInfo.textContent = `Resolution: ${video.videoWidth} × ${video.videoHeight}`;
    });

    // Device label
    const tracks = stream.getVideoTracks();
    if (tracks.length > 0) {
      deviceInfo.textContent = `Device: ${tracks[0].label || 'Webcam'}`;
    }

    overlay.classList.add('hidden');
    statusDot.classList.add('live');

    startBtn.disabled = true;
    stopBtn.disabled = false;
    snapshotBtn.disabled = false;
  } catch (err) {
    let message = 'Could not access the camera.';
    if (err.name === 'NotAllowedError') {
      message = 'Camera permission denied. Please allow camera access.';
    } else if (err.name === 'NotFoundError') {
      message = 'No camera device found.';
    } else if (err.name === 'NotReadableError') {
      message = 'Camera is already in use by another application.';
    }
    overlay.querySelector('span').textContent = message;
    console.error('Camera error:', err);
  }
}

function stopCamera() {
  if (currentStream) {
    currentStream.getTracks().forEach(track => track.stop());
    currentStream = null;
  }

  video.srcObject = null;
  overlay.querySelector('span').textContent = 'Camera Off';
  overlay.classList.remove('hidden');
  statusDot.classList.remove('live');

  startBtn.disabled = false;
  stopBtn.disabled = true;
  snapshotBtn.disabled = true;

  resolutionInfo.textContent = 'Resolution: —';
  deviceInfo.textContent = 'Device: —';
}

function takeSnapshot() {
  if (!currentStream) return;

  const width = video.videoWidth;
  const height = video.videoHeight;

  snapshotCanvas.width = width;
  snapshotCanvas.height = height;

  const ctx = snapshotCanvas.getContext('2d');
  // Match the CSS mirror (scaleX(-1))
  ctx.translate(width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, width, height);

  const dataURL = snapshotCanvas.toDataURL('image/png');
  downloadLink.href = dataURL;
  downloadLink.download = `snapshot-${Date.now()}.png`;

  snapshotSection.style.display = 'block';
}

startBtn.addEventListener('click', startCamera);
stopBtn.addEventListener('click', stopCamera);
snapshotBtn.addEventListener('click', takeSnapshot);

// Stop camera when page is hidden / closed
document.addEventListener('visibilitychange', () => {
  if (document.hidden && currentStream) {
    stopCamera();
  }
});
