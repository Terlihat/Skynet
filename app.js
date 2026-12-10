// --- 1. KOLEKSI IKON SVG PROFESIONAL ---
const ICONS = {
    sun: `<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`,
    moon: `<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`,
    desktop: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    stop: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect></svg>`,
    expand: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`,
    compress: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`,
    file: `<svg class="svg-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`,
    fileDown: `<svg class="svg-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M12 18v-6"></path><path d="m9 15 3 3 3-3"></path></svg>`,
    cloudDown: `<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M12 12v9"></path><path d="m8 17 4 4 4-4"></path></svg>`,
    upload: `<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`,
    check: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    xmark: `<svg class="svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
};

// --- 2. THEME CONTROLLER ---
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'dark';
root.setAttribute('data-theme', savedTheme);
themeBtn.innerHTML = savedTheme === 'dark' ? ICONS.sun : ICONS.moon;

themeBtn.addEventListener('click', () => {
    const newTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeBtn.innerHTML = newTheme === 'dark' ? ICONS.sun : ICONS.moon;
});

// --- 3. WAKE LOCK ---
let wakeLock = null;
async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch (err) {}
}
function releaseWakeLock() {
    if (wakeLock !== null) {
        wakeLock.release().then(() => wakeLock = null);
    }
}
document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && document.getElementById('progress-container').style.display === 'block') {
        await requestWakeLock();
    }
});

// --- 4. PEERJS CONNECTION ---
let peer = null;
let conn = null;
let myIdStr = "";
let qrGenerated = false;

const urlParams = new URLSearchParams(window.location.search);
const autoConnectId = urlParams.get('connect');
const randomId = Math.floor(1000 + Math.random() * 9000).toString();

peer = new Peer(randomId, { debug: 1 });

peer.on('open', (id) => {
    myIdStr = id;
    document.getElementById('my-id').innerText = id;
    if (autoConnectId && autoConnectId !== id) {
        showToast("Menghubungkan...");
        connectToPeer(autoConnectId);
    }
});

peer.on('error', (err) => {
    document.getElementById('my-id').innerHTML = '<span style="color:var(--danger); font-size:1.1rem; letter-spacing:0;">Gagal Konek Server</span>';
    document.getElementById('status-wait').innerHTML = '<p style="color:var(--danger)">Server sibuk. Muat ulang halaman.</p>';
    showToast("Error: " + err.type);
});

peer.on('connection', (connection) => {
    conn = connection;
    conn.on('open', () => setupConnection());
});

function connectToPeer(targetId) {
    conn = peer.connect(targetId);
    conn.on('open', () => setupConnection());
    conn.on('error', () => showToast("Gagal terhubung!"));
}

function connectManually() {
    const inputField = document.getElementById('peer-id-input');
    const targetId = inputField.value.trim();
    if (!targetId) { showToast("Masukkan ID terlebih dahulu!"); return; }
    if (targetId === myIdStr) { showToast("Tidak bisa konek ke ID sendiri!"); return; }
    showToast("Menghubungkan ke " + targetId + "...");
    connectToPeer(targetId);
}

function setupConnection() {
    document.getElementById('connection-area').style.display = 'none';
    document.getElementById('transfer-area').style.display = 'block';
    document.getElementById('bottom-bar').style.display = 'flex';
    showToast("Berhasil Terhubung!");
    window.history.replaceState({}, document.title, window.location.pathname);

    conn.on('data', handleIncomingData);
    conn.on('close', () => {
        releaseWakeLock();
        showToast("Teman terputus.");
        setTimeout(() => location.reload(), 2000);
    });
}

function switchPage(page) {
    const pages = ['file', 'chat'];
    pages.forEach(p => {
        const area = document.getElementById(p === 'file' ? 'transfer-area' : p + '-area');
        if (area) area.style.display = (p === page) ? 'block' : 'none';
        const navBtn = document.getElementById('nav-' + p);
        if (navBtn) {
            navBtn.classList.toggle('active', p === page);
        }
    });
    if (page === 'chat') {
        const box = document.getElementById('chat-box');
        if (box) box.scrollTop = box.scrollHeight;
    }
}

function toggleQR() {
    const qrBox = document.getElementById('qr-box');
    if (qrBox.style.display === 'block') {
        qrBox.style.display = 'none';
    } else {
        qrBox.style.display = 'block';
        if (!qrGenerated) {
            const inviteLink = window.location.origin + window.location.pathname + "?connect=" + myIdStr;
            new QRCode(document.getElementById("qrcode"), {
                text: inviteLink,
                width: 150,
                height: 150,
                colorDark: "#1f2937",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
            qrGenerated = true;
        }
    }
}

// --- 5. INCOMING DATA HANDLER ---
let receiveBuffer = [];
let receivedSize = 0;
let incomingFileInfo = null;
let rcvStartTime = 0;
let rcvLastUpdate = 0;
let rcvBytesSinceLastUpdate = 0;

function handleIncomingData(data) {
    if (data.type === 'text') {
        addChatMessage('Teman', data.content, false);
        showToast("Pesan obrolan baru masuk!");
    }
    else if (data.type === 'cancel') {
        receiveBuffer = [];
        receivedSize = 0;
        document.getElementById('progress-container').style.display = 'none';
        document.getElementById('stats-area').style.display = 'none';
        document.getElementById('file-list').style.display = 'none';
        addToLog(`Dibatalkan pengirim.`, false);
        showToast("Pengirim membatalkan.");
        releaseWakeLock();
    }
    else if (data.type === 'queue_meta') {
        const fileListDisplay = document.getElementById('file-list');
        fileListDisplay.style.display = 'block';
        fileListDisplay.innerHTML = `<div class="queue-header">${ICONS.cloudDown} <span>Menerima ${data.files.length} File:</span></div>`;
        data.files.forEach(f => {
            const nameDiv = document.createElement('div');
            nameDiv.className = 'file-name';
            nameDiv.textContent = f.name;
            fileListDisplay.innerHTML += `
                <div class="file-item">
                    <div class="file-thumb incoming">${ICONS.fileDown}</div>
                    <div class="file-info">
                        ${nameDiv.outerHTML}
                        <div class="file-size">${formatBytes(f.size)}</div>
                    </div>
                </div>`;
        });
        switchPage('file');
    }
    else if (data.type === 'queue_done') {
        setTimeout(() => {
            document.getElementById('file-list').style.display = 'none';
        }, 2000);
    }
    else if (data.type === 'meta') {
        incomingFileInfo = data;
        receiveBuffer = [];
        receivedSize = 0;
        requestWakeLock();
        switchPage('file');
        document.getElementById('progress-container').style.display = 'block';
        document.getElementById('stats-area').style.display = 'flex';
        updateStats(0, "Mulai mengunduh...", "--:--");

        rcvStartTime = performance.now();
        rcvLastUpdate = rcvStartTime;
        rcvBytesSinceLastUpdate = 0;
    }
    else if (data.type === 'chunk') {
        receiveBuffer.push(data.data);
        receivedSize += data.data.byteLength;
        rcvBytesSinceLastUpdate += data.data.byteLength;
        const now = performance.now();
        const timeDiff = now - rcvLastUpdate;

        if (timeDiff >= 250 || receivedSize === incomingFileInfo.size) {
            const percent = Math.round((receivedSize / incomingFileInfo.size) * 100);
            const speedBps = (rcvBytesSinceLastUpdate / (timeDiff / 1000 || 0.001));
            const etaSeconds = speedBps > 0 ? Math.ceil((incomingFileInfo.size - receivedSize) / speedBps) : 0;
            updateStats(percent, formatBytes(speedBps) + '/s', formatTime(etaSeconds));
            rcvLastUpdate = now;
            rcvBytesSinceLastUpdate = 0;
        }
    }
    else if (data.type === 'eof') {
        updateStats(100, "Menyimpan...", "0s");
        const blob = new Blob(receiveBuffer, { type: incomingFileInfo.mime });
        downloadFile(blob, incomingFileInfo.name);
        receiveBuffer = [];
        receivedSize = 0;
        addToLog(`Diterima: ${incomingFileInfo.name}`, true);
        releaseWakeLock();
        setTimeout(() => {
            document.getElementById('progress-container').style.display = 'none';
            document.getElementById('stats-area').style.display = 'none';
        }, 2000);
    }
}

// --- 6. FILE TRANSFER ENGINE ---
let filesQueue = [];
let currentFileIndex = 0;
let isCancelled = false;
let activeObjectUrls = [];

// Pengaturan batas kecepatan transfer (Hemat, Normal, Cepat)
const SPEED_MODES = {
    eco:    { badge: '~1 MB/s (Dingin)', mbps: 1,   chunkSize: 32 * 1024,  maxBuffer: 128 * 1024 },
    normal: { badge: '~2.5 MB/s',        mbps: 2.5, chunkSize: 64 * 1024,  maxBuffer: 256 * 1024 },
    fast:   { badge: 'Maksimal',         mbps: 0,   chunkSize: 128 * 1024, maxBuffer: 512 * 1024 }
};

let currentSpeedMode = localStorage.getItem('skynet_speed') || 'normal';
if (!SPEED_MODES[currentSpeedMode]) currentSpeedMode = 'normal';

function setSpeedMode(mode) {
    if (!SPEED_MODES[mode]) return;
    currentSpeedMode = mode;
    localStorage.setItem('skynet_speed', mode);

    const badge = document.getElementById('speed-mode-badge');
    if (badge) badge.textContent = SPEED_MODES[mode].badge;

    document.querySelectorAll('#speed-options .speed-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
}

setSpeedMode(currentSpeedMode);

const fileInput = document.getElementById('file-input');
const fileListDisplay = document.getElementById('file-list');
const sendBtn = document.getElementById('send-btn');
const cancelBtn = document.getElementById('cancel-btn');
const dropZone = document.getElementById('drop-zone');
const dropUI = document.getElementById('drop-ui');

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(e =>
    dropZone.addEventListener(e, (ev) => { ev.preventDefault(); ev.stopPropagation(); }, false)
);
['dragenter', 'dragover'].forEach(e =>
    dropZone.addEventListener(e, () => dropUI.classList.add('dragover'), false)
);
['dragleave', 'drop'].forEach(e =>
    dropZone.addEventListener(e, () => dropUI.classList.remove('dragover'), false)
);
dropZone.addEventListener('drop', (e) => {
    if (!(sendBtn.disabled && filesQueue.length > 0)) handleFiles(e.dataTransfer.files);
});
fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

function handleFiles(files) {
    activeObjectUrls.forEach(url => URL.revokeObjectURL(url));
    activeObjectUrls = [];
    const rawFiles = Array.from(files);
    filesQueue = [];
    const MAX_SIZE = 2 * 1024 * 1024 * 1024;
    let rejectedCount = 0;

    rawFiles.forEach(f => {
        if (f.size > MAX_SIZE) { rejectedCount++; }
        else { filesQueue.push(f); }
    });

    if (rejectedCount > 0) alert(`${rejectedCount} file diabaikan karena ukurannya melebihi 2 GB.`);

    if (filesQueue.length > 0) {
        fileListDisplay.style.display = 'block';
        fileListDisplay.innerHTML = "";
        filesQueue.forEach(f => {
            let thumbHtml = `<div class="file-thumb">${ICONS.file}</div>`;
            if (f.type.startsWith('image/')) {
                const imgUrl = URL.createObjectURL(f);
                activeObjectUrls.push(imgUrl);
                thumbHtml = `<img src="${imgUrl}" class="file-thumb" alt="preview">`;
            }
            const nameDiv = document.createElement('div');
            nameDiv.className = 'file-name';
            nameDiv.textContent = f.name;
            fileListDisplay.innerHTML += `
                <div class="file-item">
                    ${thumbHtml}
                    <div class="file-info">
                        ${nameDiv.outerHTML}
                        <div class="file-size">${formatBytes(f.size)}</div>
                    </div>
                </div>`;
        });
        sendBtn.disabled = false;
        sendBtn.innerHTML = `${ICONS.upload} <span>Kirim ${filesQueue.length} File</span>`;
    } else {
        fileListDisplay.style.display = 'none';
        sendBtn.disabled = true;
    }
}

sendBtn.addEventListener('click', () => {
    if (filesQueue.length === 0) return;
    isCancelled = false;
    sendBtn.style.display = 'none';
    cancelBtn.style.display = 'flex';
    fileInput.disabled = true;

    const queueInfo = filesQueue.map(f => ({ name: f.name, size: f.size }));
    conn.send({ type: 'queue_meta', files: queueInfo });

    currentFileIndex = 0;
    requestWakeLock();
    processNextFileInQueue();
});

cancelBtn.addEventListener('click', () => {
    isCancelled = true;
    conn.send({ type: 'cancel' });
    addToLog(`Dibatalkan oleh Anda.`, false);
    showToast("Pengiriman dibatalkan.");
    resetUIAfterSend();
    releaseWakeLock();
});

function processNextFileInQueue() {
    if (isCancelled) return;
    if (currentFileIndex >= filesQueue.length) {
        showToast("Semua berkas selesai dikirim!");
        conn.send({ type: 'queue_done' });
        resetUIAfterSend();
        releaseWakeLock();
        return;
    }
    sendFile(filesQueue[currentFileIndex]);
}

function sendFile(file) {
    if (file.size === 0) {
        addToLog(`File kosong dilewati: ${file.name}`, false);
        currentFileIndex++;
        setTimeout(processNextFileInQueue, 100);
        return;
    }

    document.getElementById('progress-container').style.display = 'block';
    document.getElementById('stats-area').style.display = 'flex';

    let offset = 0;
    conn.send({ type: 'meta', name: file.name, size: file.size, mime: file.type });

    let startTime = performance.now();
    let lastUpdate = startTime;
    let bytesSinceLastUpdate = 0;

    function readAndSendNextChunk() {
        if (isCancelled) return;

        // Baca mode kecepatan terbaru secara real-time (bisa diubah saat transfer berlangsung)
        const mode = SPEED_MODES[currentSpeedMode] || SPEED_MODES.normal;

        if (conn.dataChannel.bufferedAmount > mode.maxBuffer) {
            setTimeout(readAndSendNextChunk, 25);
            return;
        }

        const chunkStart = performance.now();
        const slice = file.slice(offset, offset + mode.chunkSize);
        const reader = new FileReader();

        reader.onload = (e) => {
            if (isCancelled) return;
            const chunkData = e.target.result;
            conn.send({ type: 'chunk', data: chunkData });
            offset += chunkData.byteLength;
            bytesSinceLastUpdate += chunkData.byteLength;

            const now = performance.now();
            const timeDiff = now - lastUpdate;
            if (timeDiff >= 250 || offset >= file.size) {
                const percent = Math.round((offset / file.size) * 100);
                const speedBps = (bytesSinceLastUpdate / (timeDiff / 1000 || 0.001));
                const etaSeconds = speedBps > 0 ? Math.ceil((file.size - offset) / speedBps) : 0;
                updateStats(percent, formatBytes(speedBps) + '/s', formatTime(etaSeconds));
                lastUpdate = now;
                bytesSinceLastUpdate = 0;
            }

            if (offset < file.size) {
                let waitMs = 0;
                if (mode.mbps > 0) {
                    const maxBytesPerSec = mode.mbps * 1024 * 1024;
                    const idealTimeMs = (chunkData.byteLength / maxBytesPerSec) * 1000;
                    const elapsedMs = performance.now() - chunkStart;
                    waitMs = Math.max(0, Math.ceil(idealTimeMs - elapsedMs));
                }
                setTimeout(readAndSendNextChunk, waitMs);
            } else {
                conn.send({ type: 'eof' });
                addToLog(`Terkirim: ${file.name}`, true);
                currentFileIndex++;
                setTimeout(processNextFileInQueue, 500);
            }
        };
        reader.readAsArrayBuffer(slice);
    }
    readAndSendNextChunk();
}

function updateStats(percent, speed, eta) {
    document.getElementById('progress-bar').style.width = percent + '%';
    document.getElementById('progress-text').innerText = `${percent}%`;
    document.getElementById('speed-text').innerText = speed;
    document.getElementById('eta-text').innerText = eta;
}

function resetUIAfterSend() {
    document.getElementById('progress-container').style.display = 'none';
    document.getElementById('stats-area').style.display = 'none';
    document.getElementById('progress-bar').style.width = '0%';
    fileInput.value = "";
    fileInput.disabled = false;
    fileListDisplay.style.display = 'none';
    filesQueue = [];
    sendBtn.style.display = 'flex';
    sendBtn.disabled = true;
    cancelBtn.style.display = 'none';
    sendBtn.innerHTML = `${ICONS.upload} <span>Kirim File</span>`;
}

function addToLog(message, isSuccess = true) {
    const emptyLog = document.getElementById('empty-log');
    if (emptyLog) emptyLog.remove();
    const li = document.createElement('li');
    const textSpan = document.createElement('span');
    textSpan.style.flexGrow = '1';
    textSpan.textContent = message;
    li.innerHTML = isSuccess ? ICONS.check : ICONS.xmark;
    li.appendChild(textSpan);
    document.getElementById('transfer-log').prepend(li);
}

function downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 1000);
}

function copyInviteLink() {
    const inviteLink = window.location.origin + window.location.pathname + "?connect=" + myIdStr;
    navigator.clipboard.writeText(inviteLink).then(() => showToast("Link Disalin!"));
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatTime(seconds) {
    if (seconds === Infinity || isNaN(seconds)) return "--:--";
    if (seconds < 60) return `${seconds}s`;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// --- 7. CHAT LOGIC ---
function addChatMessage(sender, text, isMe) {
    const chatBox = document.getElementById('chat-box');
    if (!chatBox) return;
    const msgDiv = document.createElement('div');
    msgDiv.style.background = isMe ? 'var(--primary-dark)' : '#374151';
    msgDiv.style.color = '#fff';
    msgDiv.style.padding = '10px 14px';
    msgDiv.style.borderRadius = '14px';
    msgDiv.style.maxWidth = '80%';
    msgDiv.style.alignSelf = isMe ? 'flex-end' : 'flex-start';
    msgDiv.style.wordBreak = 'break-word';
    msgDiv.style.textAlign = 'left';
    msgDiv.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';

    const senderEl = document.createElement('strong');
    senderEl.style.fontSize = '0.78em';
    senderEl.style.opacity = '0.8';
    senderEl.style.display = 'block';
    senderEl.style.marginBottom = '3px';
    senderEl.textContent = sender;

    const textNode = document.createTextNode(text);
    msgDiv.appendChild(senderEl);
    msgDiv.appendChild(textNode);

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

window.addEventListener('beforeunload', () => {
    if (conn && conn.open) {
        conn.send({ type: 'cancel' });
        conn.close();
    }
    if (peer && !peer.destroyed) {
        peer.destroy();
    }
});

document.getElementById('btn-send-chat').addEventListener('click', () => {
    const chatInput = document.getElementById('chat-input');
    const text = chatInput.value.trim();
    if (!conn) { showToast("Belum terhubung!"); return; }
    if (text !== "") {
        conn.send({ type: 'text', content: text });
        addChatMessage('Anda', text, true);
        chatInput.value = "";
    }
});

document.getElementById('chat-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('btn-send-chat').click();
});

// --- 8. SCREEN SHARE ---
let localStream = null;
let currentCall = null;

peer.on('call', (call) => {
    const setuju = confirm("Teman ingin membagikan layar perangkatnya. Apakah Anda ingin menontonnya?");
    if (setuju) {
        call.answer();
        currentCall = call;

        call.on('stream', (remoteStream) => {
            const videoEl = document.getElementById('live-video');
            document.getElementById('video-container').style.display = 'block';
            videoEl.srcObject = remoteStream;
            showToast("Terhubung ke layar teman!");
        });

        call.on('close', () => {
            closeScreenShare();
            showToast("Teman menghentikan berbagi layar.");
        });
    } else {
        call.close();
    }
});

async function toggleScreenShare() {
    if (!conn || !conn.open) {
        showToast("Belum terhubung dengan teman!");
        return;
    }

    const shareBtn = document.getElementById('btn-screenshare');

    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
        if (currentCall) currentCall.close();
        closeScreenShare();
        shareBtn.classList.remove('active-share');
        shareBtn.innerHTML = `${ICONS.desktop} <span>Layar</span>`;
        showToast("Berbagi layar dihentikan.");
        return;
    }

    try {
        localStream = await navigator.mediaDevices.getDisplayMedia({
            video: { cursor: "always" },
            audio: true
        });

        localStream.getVideoTracks()[0].onended = () => {
            if (localStream) toggleScreenShare();
        };

        currentCall = peer.call(conn.peer, localStream);
        shareBtn.classList.add('active-share');
        shareBtn.innerHTML = `${ICONS.stop} <span>Stop</span>`;
        showToast("Menunggu teman menerima layar Anda...");

        const videoEl = document.getElementById('live-video');
        document.getElementById('video-container').style.display = 'block';
        videoEl.srcObject = localStream;
    } catch (err) {
        console.error("Screen share error:", err);
        showToast("Gagal atau dibatalkan saat mengakses layar.");
    }
}

function closeScreenShare() {
    const container = document.getElementById('video-container');
    const videoEl = document.getElementById('live-video');
    container.style.display = 'none';
    container.classList.remove('video-maximized');
    document.getElementById('btn-maximize-video').innerHTML = ICONS.expand;
    if (videoEl.srcObject) {
        videoEl.srcObject = null;
    }
}

function toggleMaximizeVideo() {
    const container = document.getElementById('video-container');
    const btn = document.getElementById('btn-maximize-video');
    container.classList.toggle('video-maximized');
    btn.innerHTML = container.classList.contains('video-maximized') ? ICONS.compress : ICONS.expand;
}