// 核心修改：採用你最終敲定的專案數據、名稱與新排序。
// 第五個專案完美置換為學術級專案說明，並設定 url 為空。
const projects = [
    {
        id: "global_stats",
        title: "全球發展指標",
        url: "https://kazuma1616.github.io/global_stats/",
        description: "全球地理、經貿流動與環境統計觀測平台，將多維度地學指標轉化為交互式地理圖表與數據面板。"
    },
    {
        id: "fs-project",
        title: "社會學酒8",
        url: "https://kazuma1616.github.io/fs-project/",
        description: "結合社會學學術思維與網頁技術，建立結構化節目資料管理與動態音訊/資料渲染的互動模組。"
    },
    {
        id: "jpv-project",
        title: "舟山新聞網",
        url: "https://kazuma1616.github.io/jpv-project/",
        description: "互動式特定區域主題數據解析端，全面優化複雜資料集與多維度指標在網頁前端的動態呈現介面。"
    },
    {
        id: "piar-project",
        title: "人口問題與研究",
        url: "https://kazuma1616.github.io/piar-project/",
        description: "綜合型人口統計數據觀測與核心分析沙盒，提供現代輕量化前端技術的模組化整合方案。"
    },
    {
        id: "climate_change_adaptation",
        title: "氣候韌性大平台",
        url: "", // 暫時沒有網址
        description: "整合多源氣候感知資料、LSTM時序預測與資源配置最佳化模型之智慧防災決策平台。以烏來地區為研究場域，模擬極端降雨下之通行量能與地質災害風險，優化救助站配置與調度效率，支撐永續都市演化韌性治理。"
    }
];

let currentIndex = 0;
const slideDuration = 5000; // 5秒自動輪播
let slideInterval;

document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("slider-track");
    const dotsContainer = document.getElementById("dots-container");

    // 1. 動態建立幻燈片組件
    projects.forEach((project, index) => {
        // 圖片自動映射過濾算法：維持抓取 image/ 資料夾底下的對應 PNG
        const key = project.id.replace("-project", "");
        const imageName = `image/${key}_main.png`;

        // 核心修改：智能辨識 coming soon 狀態 (如果沒有寫網址，自動啟動防護包裝機制)
        const isComingSoon = !project.url;

        // 根據上線狀態，動態渲染按鈕與圖片容器
        const buttonHTML = isComingSoon 
            ? `<button class="visit-btn disabled">規劃中 Coming Soon</button>`
            : `<a href="${project.url}" target="_blank" class="visit-btn">訪問網站</a>`;

        const visualHTML = isComingSoon
            ? `<div class="img-frame">
                   <img src="${imageName}" alt="${project.title}" class="project-img">
                   <div class="coming-soon-overlay">COMING SOON</div>
               </div>`
            : `<a href="${project.url}" target="_blank" class="img-visit-link">
                   <div class="img-frame">
                       <img src="${imageName}" alt="${project.title}" class="project-img">
                   </div>
               </a>`;

        const slide = document.createElement("div");
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <div class="slide-info">
                <div class="project-meta">Showcase 0${index + 1}</div>
                <h2 class="project-title">${project.title}</h2>
                <p class="project-desc">${project.description}</p>
                ${buttonHTML}
            </div>
            <div class="slide-visual">
                ${visualHTML}
            </div>
        `;
        track.appendChild(slide);

        // 建立 Dot
        const dot = document.createElement("div");
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    lucide.createIcons();
    startAutoSlide();

    // 2. 邊緣按鈕點擊監聽 (完美支持桌機與手機端)
    document.getElementById("next-btn").addEventListener("click", () => { nextSlide(); resetAutoSlide(); });
    document.getElementById("prev-btn").addEventListener("click", () => { prevSlide(); resetAutoSlide(); });
});

// 3. 輪播滑動控制核心
function updateSlider() {
    const track = document.getElementById("slider-track");
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, idx) => slide.classList.toggle("active", idx === currentIndex));
    dots.forEach((dot, idx) => dot.classList.toggle("active", idx === currentIndex));
}

function nextSlide() { currentIndex = (currentIndex + 1) % projects.length; updateSlider(); }
function prevSlide() { currentIndex = (currentIndex - 1 + projects.length) % projects.length; updateSlider(); }
function goToSlide(index) { currentIndex = index; updateSlider(); resetAutoSlide(); }
function startAutoSlide() { slideInterval = setInterval(nextSlide, slideDuration); }
function resetAutoSlide() { clearInterval(slideInterval); startAutoSlide(); }