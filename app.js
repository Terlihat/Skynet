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
let isConnecting = false;
let pingInterval = null;
let isManualDisconnect = false;

const urlParams = new URLSearchParams(window.location.search);
const autoConnectId = urlParams.get('connect');
const randomId = Math.floor(1000 + Math.random() * 9000).toString();
const peerIdInput = document.getElementById('peer-id-input');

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
    if (isConnecting) return;
    const inputField = document.getElementById('peer-id-input');
    const targetId = inputField.value.trim();

    if (targetId.length !== 4) {
        showToast("Masukkan 4 digit ID teman!");
        return;
    }
    if (targetId === myIdStr) {
        showToast("Tidak bisa konek ke ID sendiri!");
        return;
    }

    isConnecting = true;
    inputField.blur();
    showToast("Menghubungkan ke " + targetId + "...");
    connectToPeer(targetId);

    setTimeout(() => { isConnecting = false; }, 3000);
}

if (peerIdInput) {
    peerIdInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
        if (e.target.value.length === 4) {
            connectManually();
        }
    });

    peerIdInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            connectManually();
        }
    });
}

function setupConnection() {
    isConnecting = false;
    isManualDisconnect = false;
    document.getElementById('connection-area').style.display = 'none';
    document.getElementById('transfer-area').style.display = 'block';

    const pill = document.getElementById('conn-pill');
    const pillText = document.getElementById('conn-pill-text');
    const disconnectBtn = document.getElementById('btn-disconnect');

    if (pill && pillText) {
        pill.classList.remove('ping-good', 'ping-warn', 'ping-bad', 'has-ping');
        pill.classList.add('connected');
        pillText.textContent = 'Terhubung';
    }
    if (disconnectBtn) disconnectBtn.style.display = 'inline-flex';

    showToast("Berhasil Terhubung!");
    window.history.replaceState({}, document.title, window.location.pathname);

    conn.on('data', handleIncomingData);
    conn.on('close', () => {
        if (!isManualDisconnect) {
            resetSessionToIdle("Koneksi dengan teman terputus.");
        }
    });

    startPingMonitor();
}

function startPingMonitor() {
    stopPingMonitor();

    const sendPing = () => {
        if (!conn || !conn.open) return;
        // Hindari mengirim ping saat buffer transfer sedang padat agar akurasi terjaga
        if (conn.dataChannel && conn.dataChannel.bufferedAmount > 65536) return;
        try {
            conn.send({ type: 'ping', ts: performance.now() });
        } catch (err) {}
    };

    // Kirim ping pertama segera setelah terhubung, lalu tiap 3 detik
    setTimeout(sendPing, 400);
    pingInterval = setInterval(sendPing, 3000);
}

function stopPingMonitor() {
    if (pingInterval) {
        clearInterval(pingInterval);
        pingInterval = null;
    }
    const pill = document.getElementById('conn-pill');
    const pingBadge = document.getElementById('ping-badge');
    if (pill) pill.classList.remove('has-ping', 'ping-good', 'ping-warn', 'ping-bad');
    if (pingBadge) pingBadge.textContent = '';
}

function updatePingUI(rttMs) {
    const pill = document.getElementById('conn-pill');
    const pingBadge = document.getElementById('ping-badge');
    if (!pill || !pingBadge) return;

    pingBadge.textContent = `${rttMs} ms`;
    pill.classList.add('has-ping');
    pill.classList.remove('ping-good', 'ping-warn', 'ping-bad');

    if (rttMs < 80) {
        pill.classList.add('ping-good');
    } else if (rttMs <= 200) {
        pill.classList.add('ping-warn');
    } else {
        pill.classList.add('ping-bad');
    }
}

async function disconnectPeer() {
    if (!conn) return;

    const isTransferActive = document.getElementById('progress-container').style.display === 'block';
    const accepted = await showCustomConfirm({
        title: isTransferActive ? 'Batalkan & Putuskan Koneksi?' : 'Putuskan Koneksi?',
        message: isTransferActive
            ? 'Transfer berkas masih berjalan. Jika diputuskan sekarang, pengiriman akan dibatalkan.'
            : 'Koneksi dengan perangkat ini akan diakhiri dan Anda akan kembali ke halaman awal.',
        confirmText: 'Ya, Putuskan',
        cancelText: 'Batal',
        variant: 'danger'
    });

    if (!accepted || !conn) return;

    isManualDisconnect = true;
    try {
        if (conn.open) conn.send({ type: 'disconnect' });
        conn.close();
    } catch (err) {}

    resetSessionToIdle("Koneksi diputuskan.");
}

function resetSessionToIdle(toastMessage) {
    stopPingMonitor();
    releaseWakeLock();

    // Hentikan pengiriman / penerimaan yang mungkin sedang berjalan
    isCancelled = true;
    receiveBuffer = [];
    receivedSize = 0;
    incomingFileInfo = null;
    resetUIAfterSend();

    // Tutup pratinjau & bersihkan memori berkas sesi sebelumnya
    if (typeof closePreviewModal === 'function') closePreviewModal();
    if (typeof clearAllReceivedMemory === 'function') clearAllReceivedMemory();

    // Hentikan Screen Share jika sedang aktif
    if (typeof localStream !== 'undefined' && localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
    }
    if (typeof currentCall !== 'undefined' && currentCall) {
        try { currentCall.close(); } catch (err) {}
        currentCall = null;
    }
    if (typeof closeScreenShare === 'function') closeScreenShare();
    const shareBtn = document.getElementById('btn-screenshare');
    if (shareBtn) {
        shareBtn.classList.remove('active-share');
        shareBtn.innerHTML = `${ICONS.desktop} <span class="btn-header-label">Layar</span>`;
    }

    // Reset riwayat sesi & input ID
    const logEl = document.getElementById('transfer-log');
    if (logEl) {
        logEl.innerHTML = `<li class="log-empty" id="empty-log">Belum ada aktivitas transfer pada sesi ini.</li>`;
    }
    const peerInput = document.getElementById('peer-id-input');
    if (peerInput) peerInput.value = '';

    // Kembalikan tampilan ke halaman koneksi
    conn = null;
    isConnecting = false;
    document.getElementById('transfer-area').style.display = 'none';
    document.getElementById('connection-area').style.display = 'block';

    const pill = document.getElementById('conn-pill');
    const pillText = document.getElementById('conn-pill-text');
    const disconnectBtn = document.getElementById('btn-disconnect');

    if (pill && pillText) {
        pill.classList.remove('connected', 'has-ping', 'ping-good', 'ping-warn', 'ping-bad');
        pillText.textContent = 'Siaga';
    }
    if (disconnectBtn) disconnectBtn.style.display = 'none';

    if (toastMessage) showToast(toastMessage);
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
    if (data.type === 'ping') {
        if (conn && conn.open) conn.send({ type: 'pong', ts: data.ts });
        return;
    }
    else if (data.type === 'pong') {
        const rtt = Math.max(1, Math.round(performance.now() - data.ts));
        updatePingUI(rtt);
        return;
    }
    else if (data.type === 'disconnect') {
        isManualDisconnect = true;
        if (conn) {
            try { conn.close(); } catch (err) {}
        }
        resetSessionToIdle("Teman memutuskan koneksi.");
        return;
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
        const mimeType = detectMimeType(incomingFileInfo.name, incomingFileInfo.mime);
        const blob = new Blob(receiveBuffer, { type: mimeType });
        const blobUrl = URL.createObjectURL(blob);
        const receivedItem = {
            id: Date.now() + Math.random().toString(36).slice(2, 7),
            name: incomingFileInfo.name,
            size: incomingFileInfo.size || blob.size,
            mime: mimeType,
            blob: blob,
            url: blobUrl,
            downloaded: isAutoDownloadEnabled,
            cleanupTimer: null,
            pendingCleanup: false
        };

        receivedFilesStore.set(receivedItem.id, receivedItem);
        receiveBuffer = [];
        receivedSize = 0;

        if (isAutoDownloadEnabled) {
            updateStats(100, "Tersimpan", "0s");
            triggerUrlDownload(receivedItem.url, receivedItem.name);
            scheduleRamCleanup(receivedItem.id, 5000);
        } else {
            updateStats(100, "Siap diunduh", "0s");
            showToast(`Berkas masuk: ${receivedItem.name}`);
        }

        addReceivedFileToLog(receivedItem);
        syncAutoDownloadUI();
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
const filePreviewUrls = new Map();

const REMOVE_ICON_SVG = `<svg class="svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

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
    dropZone.addEventListener(e, () => {
        if (!fileInput.disabled) dropUI.classList.add('dragover');
    }, false)
);
['dragleave', 'drop'].forEach(e =>
    dropZone.addEventListener(e, () => dropUI.classList.remove('dragover'), false)
);
dropZone.addEventListener('drop', (e) => {
    if (!fileInput.disabled) handleFiles(e.dataTransfer.files);
});
fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
    e.target.value = ""; // Reset input agar file yang sama bisa dipilih ulang jika dihapus
});

function handleFiles(files) {
    const rawFiles = Array.from(files);
    const MAX_SIZE = 2 * 1024 * 1024 * 1024;
    let rejectedCount = 0;
    let duplicateCount = 0;

    rawFiles.forEach(f => {
        if (f.size > MAX_SIZE) {
            rejectedCount++;
            return;
        }
        const isDuplicate = filesQueue.some(existing =>
            existing.name === f.name &&
            existing.size === f.size &&
            existing.lastModified === f.lastModified
        );
        if (isDuplicate) {
            duplicateCount++;
            return;
        }
        filesQueue.push(f);
        if (f.type.startsWith('image/')) {
            filePreviewUrls.set(f, URL.createObjectURL(f));
        }
    });

    if (rejectedCount > 0) {
        showCustomAlert(
            'Ukuran Berkas Terlalu Besar',
            `${rejectedCount} file diabaikan karena ukurannya melebihi batas maksimal 2 GB per berkas.`
        );
    }
    if (duplicateCount > 0) showToast(`${duplicateCount} file sudah ada di dalam antrean.`);

    renderFileQueue();
}

function renderFileQueue() {
    if (filesQueue.length === 0) {
        fileListDisplay.style.display = 'none';
        fileListDisplay.innerHTML = "";
        sendBtn.disabled = true;
        sendBtn.innerHTML = `${ICONS.upload} <span>Kirim File</span>`;
        return;
    }

    const totalSize = filesQueue.reduce((sum, f) => sum + f.size, 0);
    fileListDisplay.style.display = 'block';
    fileListDisplay.innerHTML = "";

    // Header antrean (jumlah + total ukuran + tombol hapus semua)
    const header = document.createElement('div');
    header.className = 'queue-header queue-header-split';

    const summary = document.createElement('span');
    summary.className = 'queue-summary';
    summary.textContent = `Antrean: ${filesQueue.length} file (${formatBytes(totalSize)})`;

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btn-clear-queue';
    clearBtn.textContent = 'Hapus Semua';
    clearBtn.addEventListener('click', clearFileQueue);

    header.appendChild(summary);
    header.appendChild(clearBtn);
    fileListDisplay.appendChild(header);

    // Daftar tiap berkas
    filesQueue.forEach((f, idx) => {
        const item = document.createElement('div');
        item.className = 'file-item';

        const imgUrl = filePreviewUrls.get(f);
        if (imgUrl) {
            const img = document.createElement('img');
            img.src = imgUrl;
            img.className = 'file-thumb';
            img.alt = 'preview';
            item.appendChild(img);
        } else {
            const thumb = document.createElement('div');
            thumb.className = 'file-thumb';
            thumb.innerHTML = ICONS.file;
            item.appendChild(thumb);
        }

        const info = document.createElement('div');
        info.className = 'file-info';

        const nameDiv = document.createElement('div');
        nameDiv.className = 'file-name';
        nameDiv.textContent = f.name;

        const sizeDiv = document.createElement('div');
        sizeDiv.className = 'file-size';
        sizeDiv.textContent = formatBytes(f.size);

        info.appendChild(nameDiv);
        info.appendChild(sizeDiv);
        item.appendChild(info);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-remove-file';
        removeBtn.title = 'Hapus dari antrean';
        removeBtn.setAttribute('aria-label', `Hapus ${f.name}`);
        removeBtn.innerHTML = REMOVE_ICON_SVG;
        removeBtn.addEventListener('click', () => removeFileFromQueue(idx));
        item.appendChild(removeBtn);

        fileListDisplay.appendChild(item);
    });

    sendBtn.disabled = false;
    sendBtn.innerHTML = `${ICONS.upload} <span>Kirim ${filesQueue.length} File (${formatBytes(totalSize)})</span>`;
}

function removeFileFromQueue(index) {
    if (fileInput.disabled) return;
    const [removed] = filesQueue.splice(index, 1);
    if (removed && filePreviewUrls.has(removed)) {
        URL.revokeObjectURL(filePreviewUrls.get(removed));
        filePreviewUrls.delete(removed);
    }
    renderFileQueue();
}

function clearFileQueue() {
    if (fileInput.disabled) return;
    filePreviewUrls.forEach(url => URL.revokeObjectURL(url));
    filePreviewUrls.clear();
    filesQueue = [];
    renderFileQueue();
}

sendBtn.addEventListener('click', () => {
    if (filesQueue.length === 0) return;
    isCancelled = false;
    sendBtn.style.display = 'none';
    cancelBtn.style.display = 'flex';
    fileInput.disabled = true;
    fileListDisplay.classList.add('sending');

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
    fileListDisplay.classList.remove('sending');
    fileListDisplay.style.display = 'none';
    filePreviewUrls.forEach(url => URL.revokeObjectURL(url));
    filePreviewUrls.clear();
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
    li.className = 'log-status-item';

    const main = document.createElement('div');
    main.className = 'log-file-main';
    main.innerHTML = isSuccess ? ICONS.check : ICONS.xmark;

    const textSpan = document.createElement('span');
    textSpan.className = 'log-status-text';
    textSpan.textContent = message;
    main.appendChild(textSpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn-log-delete';
    deleteBtn.title = 'Hapus dari riwayat';
    deleteBtn.setAttribute('aria-label', 'Hapus baris riwayat');
    deleteBtn.innerHTML = PREVIEW_ICONS.trash;
    deleteBtn.addEventListener('click', () => removeLogRow(li));

    li.appendChild(main);
    li.appendChild(deleteBtn);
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

// --- CUSTOM DIALOG MODAL (PENGGANTI CONFIRM & ALERT BAWAAN) ---
const MODAL_ICONS = {
    danger: `<svg class="svg-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>`,
    primary: `<svg class="svg-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
    warning: `<svg class="svg-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
};

let activeConfirmResolver = null;

function showCustomConfirm({
    title = 'Konfirmasi',
    message = '',
    confirmText = 'Ya, Lanjutkan',
    cancelText = 'Batal',
    variant = 'primary',
    hideCancel = false
} = {}) {
    return new Promise((resolve) => {
        const modal = document.getElementById('confirm-modal');
        const iconEl = document.getElementById('confirm-icon');
        const titleEl = document.getElementById('confirm-title');
        const msgEl = document.getElementById('confirm-message');
        const cancelBtn = document.getElementById('confirm-cancel-btn');
        const okBtn = document.getElementById('confirm-ok-btn');
        const backdrop = document.getElementById('confirm-backdrop');

        if (!modal) {
            resolve(window.confirm(message));
            return;
        }

        // Jika ada modal sebelumnya yang belum tertutup, selesaikan dulu
        if (activeConfirmResolver) activeConfirmResolver(false);
        activeConfirmResolver = resolve;

        titleEl.textContent = title;
        msgEl.textContent = message;
        okBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;
        cancelBtn.style.display = hideCancel ? 'none' : 'flex';

        iconEl.className = `confirm-icon ${variant === 'danger' ? 'danger' : ''}`;
        iconEl.innerHTML = MODAL_ICONS[variant] || MODAL_ICONS.primary;

        okBtn.className = `btn ${variant === 'danger' ? 'btn-danger-solid' : 'btn-primary'}`;

        const cleanup = (result) => {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            backdrop.onclick = null;
            activeConfirmResolver = null;
            resolve(result);
        };

        okBtn.onclick = () => cleanup(true);
        cancelBtn.onclick = () => cleanup(false);
        backdrop.onclick = () => cleanup(false);

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        okBtn.focus();
    });
}

function showCustomAlert(title, message) {
    return showCustomConfirm({
        title,
        message,
        confirmText: 'Mengerti',
        variant: 'warning',
        hideCancel: true
    });
}

// --- 6B. PRATINJAU, UNDUH MANUAL & PEMBERSIH RAM OTOMATIS ---
const PREVIEW_ICONS = {
    eye: `<svg class="svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    download: `<svg class="svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    trash: `<svg class="svg-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`
};

const receivedFilesStore = new Map();
let activePreviewFileId = null;
let isAutoDownloadEnabled = localStorage.getItem('skynet_auto_dl') !== 'false';

const autoDlToggle = document.getElementById('auto-download-toggle');
const autoDlStatus = document.getElementById('auto-dl-status');

function getBufferedRamBytes() {
    let total = 0;
    receivedFilesStore.forEach(item => { total += item.size; });
    return total;
}

function syncAutoDownloadUI() {
    if (autoDlToggle) autoDlToggle.checked = isAutoDownloadEnabled;
    if (autoDlStatus) {
        const baseText = isAutoDownloadEnabled
            ? 'Simpan langsung & bersihkan RAM otomatis'
            : 'Mode manual — pratinjau & unduh di bawah';
        const ramBytes = getBufferedRamBytes();
        autoDlStatus.textContent = ramBytes > 0
            ? `${baseText} • RAM: ${formatBytes(ramBytes)}`
            : baseText;
    }
}

if (autoDlToggle) {
    autoDlToggle.addEventListener('change', (e) => {
        isAutoDownloadEnabled = e.target.checked;
        localStorage.setItem('skynet_auto_dl', String(isAutoDownloadEnabled));
        syncAutoDownloadUI();
        showToast(isAutoDownloadEnabled ? 'Unduh otomatis aktif' : 'Mode unduh manual aktif');
    });
}
syncAutoDownloadUI();

function detectMimeType(filename, rawMime) {
    if (rawMime) return rawMime;
    const ext = (filename.split('.').pop() || '').toLowerCase();
    const map = {
        jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
        gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml',
        mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
        mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4',
        pdf: 'application/pdf',
        txt: 'text/plain', md: 'text/plain', json: 'text/plain',
        csv: 'text/plain', log: 'text/plain', xml: 'text/plain'
    };
    return map[ext] || 'application/octet-stream';
}

function isPreviewableMime(mime) {
    return mime.startsWith('image/') ||
           mime.startsWith('video/') ||
           mime.startsWith('audio/') ||
           mime === 'application/pdf' ||
           mime.startsWith('text/');
}

function triggerUrlDownload(url, filename) {
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => document.body.removeChild(a), 300);
}

function removeLogRow(li) {
    if (li && li.parentNode) {
        li.remove();
    }
    const logEl = document.getElementById('transfer-log');
    if (logEl && logEl.children.length === 0) {
        logEl.innerHTML = `<li class="log-empty" id="empty-log">Belum ada aktivitas transfer pada sesi ini.</li>`;
    }
}

function scheduleRamCleanup(fileId, delayMs = 5000) {
    const item = receivedFilesStore.get(fileId);
    if (!item) return;

    if (item.cleanupTimer) clearTimeout(item.cleanupTimer);
    item.cleanupTimer = setTimeout(() => {
        item.cleanupTimer = null;
        releaseFileMemory(fileId);
    }, delayMs);
}

function releaseFileMemory(fileId) {
    const item = receivedFilesStore.get(fileId);
    if (!item) return;

    if (activePreviewFileId === fileId) {
        item.pendingCleanup = true;
        return;
    }

    if (item.cleanupTimer) {
        clearTimeout(item.cleanupTimer);
        item.cleanupTimer = null;
    }

    URL.revokeObjectURL(item.url);
    receivedFilesStore.delete(fileId);

    const li = document.querySelector(`#transfer-log li[data-file-id="${fileId}"]`);
    if (li) {
        const pill = li.querySelector('.log-status-pill');
        if (pill) {
            pill.classList.add('saved');
            pill.textContent = 'Tersimpan • RAM bebas';
        }
        li.querySelectorAll('.btn-log-action').forEach(btn => btn.remove());
    }

    syncAutoDownloadUI();
}

function deleteReceivedItem(fileId, li) {
    const item = receivedFilesStore.get(fileId);
    if (item) {
        item.pendingCleanup = false;
        if (item.cleanupTimer) {
            clearTimeout(item.cleanupTimer);
            item.cleanupTimer = null;
        }
        if (activePreviewFileId === fileId) {
            closePreviewModal();
        }
        URL.revokeObjectURL(item.url);
        receivedFilesStore.delete(fileId);
        syncAutoDownloadUI();
    }
    removeLogRow(li);
}

function clearAllReceivedMemory() {
    receivedFilesStore.forEach(item => {
        if (item.cleanupTimer) clearTimeout(item.cleanupTimer);
        URL.revokeObjectURL(item.url);
    });
    receivedFilesStore.clear();
    activePreviewFileId = null;
    syncAutoDownloadUI();
}

function addReceivedFileToLog(item) {
    const emptyLog = document.getElementById('empty-log');
    if (emptyLog) emptyLog.remove();

    const li = document.createElement('li');
    li.className = 'log-received';
    li.dataset.fileId = item.id;

    const main = document.createElement('div');
    main.className = 'log-file-main';
    main.innerHTML = ICONS.check;

    const textBox = document.createElement('div');
    textBox.className = 'log-file-text';

    const nameEl = document.createElement('div');
    nameEl.className = 'log-file-name';
    nameEl.textContent = item.name;
    nameEl.title = item.name;

    const metaEl = document.createElement('div');
    metaEl.className = 'log-file-meta';

    const sizeEl = document.createElement('span');
    sizeEl.textContent = formatBytes(item.size);

    const statusPill = document.createElement('span');
    statusPill.className = `log-status-pill ${item.downloaded ? 'saved' : ''}`;
    statusPill.textContent = item.downloaded ? 'Tersimpan' : 'Siap diunduh';

    metaEl.appendChild(sizeEl);
    metaEl.appendChild(statusPill);
    textBox.appendChild(nameEl);
    textBox.appendChild(metaEl);
    main.appendChild(textBox);

    const actions = document.createElement('div');
    actions.className = 'log-actions';

    if (isPreviewableMime(item.mime)) {
        const previewBtn = document.createElement('button');
        previewBtn.type = 'button';
        previewBtn.className = 'btn-log-action';
        previewBtn.title = 'Pratinjau berkas';
        previewBtn.innerHTML = `${PREVIEW_ICONS.eye}<span>Lihat</span>`;
        previewBtn.addEventListener('click', () => openPreviewModal(item.id));
        actions.appendChild(previewBtn);
    }

    const dlBtn = document.createElement('button');
    dlBtn.type = 'button';
    dlBtn.className = `btn-log-action ${item.downloaded ? '' : 'primary'}`;
    dlBtn.title = 'Unduh berkas';
    dlBtn.innerHTML = `${PREVIEW_ICONS.download}<span>Unduh</span>`;
    dlBtn.addEventListener('click', () => downloadReceivedItem(item.id));
    actions.appendChild(dlBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn-log-delete';
    deleteBtn.title = 'Hapus dari riwayat & bebaskan RAM';
    deleteBtn.setAttribute('aria-label', `Hapus ${item.name}`);
    deleteBtn.innerHTML = PREVIEW_ICONS.trash;
    deleteBtn.addEventListener('click', () => deleteReceivedItem(item.id, li));
    actions.appendChild(deleteBtn);

    li.appendChild(main);
    li.appendChild(actions);
    document.getElementById('transfer-log').prepend(li);
}

function downloadReceivedItem(fileId) {
    const item = receivedFilesStore.get(fileId);
    if (!item) return;

    triggerUrlDownload(item.url, item.name);
    item.downloaded = true;

    const li = document.querySelector(`#transfer-log li[data-file-id="${fileId}"]`);
    if (li) {
        const pill = li.querySelector('.log-status-pill');
        if (pill) {
            pill.classList.add('saved');
            pill.textContent = 'Tersimpan';
        }
        const dlBtn = li.querySelector('.btn-log-action.primary');
        if (dlBtn) dlBtn.classList.remove('primary');
    }

    showToast(`Mengunduh: ${item.name}`);
    scheduleRamCleanup(fileId, 5000);
}

async function openPreviewModal(fileId) {
    const item = receivedFilesStore.get(fileId);
    if (!item) return;

    activePreviewFileId = fileId;

    const modal = document.getElementById('preview-modal');
    const titleEl = document.getElementById('preview-title');
    const subEl = document.getElementById('preview-subtitle');
    const bodyEl = document.getElementById('preview-body');
    const dlBtn = document.getElementById('preview-download-btn');

    titleEl.textContent = item.name;
    subEl.textContent = `${formatBytes(item.size)} • ${item.mime}`;
    bodyEl.innerHTML = '';

    dlBtn.onclick = () => downloadReceivedItem(item.id);

    if (item.mime.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = item.url;
        img.alt = item.name;
        bodyEl.appendChild(img);
    } else if (item.mime.startsWith('video/')) {
        const video = document.createElement('video');
        video.src = item.url;
        video.controls = true;
        video.playsInline = true;
        bodyEl.appendChild(video);
    } else if (item.mime.startsWith('audio/')) {
        const audio = document.createElement('audio');
        audio.src = item.url;
        audio.controls = true;
        bodyEl.appendChild(audio);
    } else if (item.mime === 'application/pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = item.url;
        iframe.title = item.name;
        bodyEl.appendChild(iframe);
    } else if (item.mime.startsWith('text/')) {
        const pre = document.createElement('pre');
        pre.className = 'preview-text';
        const MAX_PREVIEW_BYTES = 100 * 1024;
        const sliceText = await item.blob.slice(0, MAX_PREVIEW_BYTES).text();
        pre.textContent = item.size > MAX_PREVIEW_BYTES
            ? sliceText + '\n\n--- [Teks dipotong untuk pratinjau cepat. Klik Simpan untuk melihat seluruh isi] ---'
            : sliceText;
        bodyEl.appendChild(pre);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    const bodyEl = document.getElementById('preview-body');
    if (!modal) return;

    const closedFileId = activePreviewFileId;
    activePreviewFileId = null;

    bodyEl.querySelectorAll('video, audio').forEach(media => media.pause());
    bodyEl.innerHTML = '';
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');

    if (closedFileId) {
        const item = receivedFilesStore.get(closedFileId);
        if (item && item.pendingCleanup) {
            releaseFileMemory(closedFileId);
        }
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const confirmModal = document.getElementById('confirm-modal');
        if (confirmModal && confirmModal.classList.contains('open')) {
            document.getElementById('confirm-cancel-btn').click();
            return;
        }
        closePreviewModal();
    }
});

// --- 7. CLEANUP SAAT HALAMAN DITUTUP ---
window.addEventListener('beforeunload', () => {
    stopPingMonitor();
    clearAllReceivedMemory();
    if (conn && conn.open) {
        conn.send({ type: 'disconnect' });
        conn.close();
    }
    if (peer && !peer.destroyed) {
        peer.destroy();
    }
});

// --- 8. SCREEN SHARE ---
let localStream = null;
let currentCall = null;

peer.on('call', async (call) => {
    const setuju = await showCustomConfirm({
        title: 'Berbagi Layar Masuk',
        message: 'Teman ingin membagikan layar perangkatnya kepada Anda. Tampilkan sekarang?',
        confirmText: 'Tonton Layar',
        cancelText: 'Tolak',
        variant: 'primary'
    });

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