
const audio = document.getElementById('main-audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const contentArea = document.getElementById('content-area');

// THAY LINK NHẠC BẠN ĐÃ TẢI VÀO ĐÂY
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; 
audio.src = MUSIC_URL;

// Xử lý Audio
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playIcon.classList.replace('fa-play', 'fa-pause');
        document.getElementById('track-name').innerText = "Đang phát: Hạt nhân AI";
    } else {
        audio.pause();
        playIcon.classList.replace('fa-pause', 'fa-play');
    }
});

// Nội dung các trang
const pages = {
    home: `
        <div class="space-y-6">
            <h1 class="text-3xl font-bold">Hạt Nhân <br><span class="text-amber-500 text-4xl">Tiến Hóa</span></h1>
            <p class="text-gray-400 leading-relaxed">Chào mừng bạn đến với dự án tự do trên nền tảng AI. Đây là không gian để mọi ý tưởng "All In" và phát triển không giới hạn.</p>
            <div class="grid grid-cols-2 gap-4">
                <div class="glass p-4 rounded-2xl text-center">
                    <span class="block text-2xl font-bold">01</span>
                    <span class="text-[10px] text-gray-500 uppercase">Giai đoạn</span>
                </div>
                <div class="glass p-4 rounded-2xl text-center">
                    <span class="block text-2xl font-bold">Beta</span>
                    <span class="text-[10px] text-gray-500 uppercase">Phiên bản</span>
                </div>
            </div>
        </div>
    `,
    ref: `
        <h1 class="text-2xl font-bold mb-6">Hệ Thống Referral</h1>
        <div class="space-y-4">
            <div class="glass p-4 rounded-2xl flex justify-between items-center">
                <div>
                    <p class="font-bold">Bank Referral</p>
                    <p class="text-xs text-gray-500">Mã: ALLINAI_001</p>
                </div>
                <button class="bg-amber-500 text-black text-xs font-bold px-4 py-2 rounded-xl">CHÉP</button>
            </div>
        </div>
    `,
    ai: `
        <h1 class="text-2xl font-bold mb-6">Intelligent Agent</h1>
        <div class="glass p-6 rounded-3xl border-dashed border-white/20">
            <p class="text-sm text-gray-400 mb-4 italic">"Chào ncd405, tôi đang phân tích các nguồn thu nhập khả thi..."</p>
            <div class="flex gap-2">
                <input type="text" placeholder="Hỏi AI..." class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-amber-500">
            </div>
        </div>
    `
};

function router(pageName) {
    contentArea.style.opacity = '0';
    setTimeout(() => {
        contentArea.innerHTML = pages[pageName];
        contentArea.style.opacity = '1';
        
        // Update Icons color
        document.querySelectorAll('.nav-btn').forEach(btn => btn.style.color = '#6b7280');
        document.getElementById('nav-' + pageName).style.color = '#fbbf24';
    }, 200);
}

// Khởi chạy trang đầu
router('home');
    