// YKS Program Takip Sistemi - JavaScript
// Ana uygulama mantığı ve veri yönetimi

class StudyTracker {
    constructor() {
        this.currentPage = 'homePage';
        this.schedules = this.loadSchedules();
        this.dailyRecords = this.loadDailyRecords();
        this.motivationalQuotes = [
            "Başarı, hazırlık ile fırsatın buluştuğu yerdir.",
            "Bugün yapacağın çalışma, yarının başarısını belirler.",
            "Her gün biraz daha ilerle, hedefine yaklaş.",
            "Zorluklar seni güçlendirir, pes etme!",
            "Çalışmak, hayallerini gerçekleştirmenin tek yoludur.",
            "Bugünkü çaban, yarının meyvesi olacak.",
            "Her ders, seni hedefine bir adım daha yaklaştırır.",
            "Başarı, sürekli çalışmanın sonucudur.",
            "Bugün zorlanıyorsan, yarın kolaylaşacak.",
            "Hedefine odaklan, dağılma!"
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDateDisplay();
        this.loadTodayPlan();
        this.loadWeeklyOverview();
        this.loadHistory();
        this.updateAnalytics();
        this.showRandomQuote();
        this.loadTheme();
    }

    setupEventListeners() {
        // Tema değiştirici
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Tarih değişikliği
        const recordDate = document.getElementById('recordDate');
        if (recordDate) {
            recordDate.addEventListener('change', () => {
                this.loadHistory();
            });
        }

        // Ana sayfa butonları
        this.setupMainPageButtons();
        
        // Haftalık program butonları
        this.setupWeeklyProgramButtons();
        
        // Modal butonları
        this.setupModalButtons();

        // Sayfa yüklendiğinde
        window.addEventListener('load', () => {
            this.updateDateDisplay();
        });
    }

    setupMainPageButtons() {
        console.log('Ana sayfa butonları kuruluyor...');
        
        // Günlük kayıt butonu
        const dailyRecordBtn = document.getElementById('dailyRecordBtn');
        console.log('Günlük kayıt butonu bulundu:', !!dailyRecordBtn);
        if (dailyRecordBtn) {
            dailyRecordBtn.addEventListener('click', () => {
                console.log('Günlük kayıt butonuna tıklandı');
                this.showPage('dailyRecordPage');
            });
        }

        // Haftalık program butonu
        const weeklyProgramBtn = document.getElementById('weeklyProgramBtn');
        console.log('Haftalık program butonu bulundu:', !!weeklyProgramBtn);
        if (weeklyProgramBtn) {
            weeklyProgramBtn.addEventListener('click', () => {
                console.log('Haftalık program butonuna tıklandı');
                this.showPage('weeklyProgramPage');
            });
        }

        // Analiz butonu
        const analyticsBtn = document.getElementById('analyticsBtn');
        console.log('Analiz butonu bulundu:', !!analyticsBtn);
        if (analyticsBtn) {
            analyticsBtn.addEventListener('click', () => {
                console.log('Analiz butonuna tıklandı');
                this.showPage('analyticsPage');
            });
        }
    }

    setupWeeklyProgramButtons() {
        // Ders ekleme butonları
        const addScheduleBtns = document.querySelectorAll('button[onclick*="addSchedule"]');
        addScheduleBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const day = e.target.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.addSchedule(day);
            });
        });
    }

    setupModalButtons() {
        // Modal kaydet butonu
        const saveScheduleBtn = document.querySelector('button[onclick="saveSchedule()"]');
        if (saveScheduleBtn) {
            saveScheduleBtn.addEventListener('click', () => {
                this.saveSchedule();
            });
        }

        // Modal kapat butonu
        const closeModalBtn = document.querySelector('button[onclick="closeScheduleModal()"]');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                this.closeScheduleModal();
            });
        }

        // Günlük kayıt kaydet butonu
        const saveRecordBtn = document.querySelector('button[onclick="saveDailyRecord()"]');
        if (saveRecordBtn) {
            saveRecordBtn.addEventListener('click', () => {
                this.saveDailyRecord();
            });
        }

        // Back butonları
        const backBtns = document.querySelectorAll('button[onclick*="homePage"]');
        backBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.showPage('homePage');
            });
        });
    }

    // Sayfa yönetimi
    showPage(pageId) {
        console.log('showPage çağrıldı:', pageId);
        
        // Tüm sayfaları gizle
        const pages = document.querySelectorAll('.page');
        console.log('Bulunan sayfa sayısı:', pages.length);
        pages.forEach(page => {
            page.classList.remove('active');
        });

        // Seçilen sayfayı göster
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            console.log('Sayfa gösterildi:', pageId);
        } else {
            console.error('Sayfa bulunamadı:', pageId);
        }

        // Sayfa özel yükleme işlemleri
        if (pageId === 'weeklyProgramPage') {
            console.log('Haftalık program yükleniyor...');
            this.loadWeeklyProgram();
        } else if (pageId === 'analyticsPage') {
            console.log('Analiz sayfası yükleniyor...');
            this.updateAnalytics();
            this.drawChart();
        }
    }

    // Tema yönetimi
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Tema buton ikonunu güncelle
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Tarih ve zaman işlemleri
    updateDateDisplay() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dayOptions = { 
            weekday: 'long' 
        };

        document.getElementById('currentDate').textContent = 
            now.toLocaleDateString('tr-TR', options);
        document.getElementById('currentDay').textContent = 
            now.toLocaleDateString('tr-TR', dayOptions);

        // Günlük kayıt formundaki tarihi güncelle
        const today = now.toISOString().split('T')[0];
        document.getElementById('recordDate').value = today;
    }

    // Haftalık program yönetimi
    loadWeeklyProgram() {
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        
        days.forEach(day => {
            const scheduleList = document.getElementById(`${day}Schedule`);
            scheduleList.innerHTML = '';
            
            if (this.schedules[day] && this.schedules[day].length > 0) {
                this.schedules[day].forEach((schedule, index) => {
                    const scheduleItem = this.createScheduleItem(schedule, day, index);
                    scheduleList.appendChild(scheduleItem);
                });
            }
        });
    }

    createScheduleItem(schedule, day, index) {
        const item = document.createElement('div');
        item.className = 'schedule-item';
        item.innerHTML = `
            <h4>${schedule.subject}</h4>
            <p>${schedule.topic}</p>
            <p class="time">${schedule.time}</p>
            <button onclick="removeSchedule('${day}', ${index})" class="remove-btn">
                <i class="fas fa-trash"></i>
            </button>
        `;
        return item;
    }

    addSchedule(day) {
        this.currentScheduleDay = day;
        document.getElementById('scheduleModal').classList.add('active');
        
        // Formu temizle
        document.getElementById('scheduleSubject').value = '';
        document.getElementById('scheduleTime').value = '';
        document.getElementById('scheduleTopic').value = '';
    }

    saveSchedule() {
        const subject = document.getElementById('scheduleSubject').value.trim();
        const time = document.getElementById('scheduleTime').value.trim();
        const topic = document.getElementById('scheduleTopic').value.trim();

        if (!subject || !time || !topic) {
            this.showMessage('Lütfen tüm alanları doldurun!', 'error');
            return;
        }

        if (!this.schedules[this.currentScheduleDay]) {
            this.schedules[this.currentScheduleDay] = [];
        }

        this.schedules[this.currentScheduleDay].push({
            subject,
            time,
            topic,
            id: Date.now()
        });

        this.saveSchedules();
        this.loadWeeklyProgram();
        this.closeScheduleModal();
        this.showMessage('Ders başarıyla eklendi!', 'success');
    }

    removeSchedule(day, index) {
        if (confirm('Bu dersi silmek istediğinizden emin misiniz?')) {
            this.schedules[day].splice(index, 1);
            this.saveSchedules();
            this.loadWeeklyProgram();
            this.showMessage('Ders silindi!', 'success');
        }
    }

    closeScheduleModal() {
        document.getElementById('scheduleModal').classList.remove('active');
    }

    // Günlük çalışma kaydı yönetimi
    saveDailyRecord() {
        const date = document.getElementById('recordDate').value;
        const subject = document.getElementById('subject').value;
        const topic = document.getElementById('topic').value.trim();
        const duration = parseInt(document.getElementById('duration').value);
        const notes = document.getElementById('notes').value.trim();

        if (!date || !subject || !topic || !duration || duration <= 0) {
            this.showMessage('Lütfen tüm alanları doğru şekilde doldurun!', 'error');
            return;
        }

        const record = {
            id: Date.now(),
            date,
            subject,
            topic,
            duration,
            notes,
            timestamp: new Date().toISOString()
        };

        this.dailyRecords.push(record);
        this.saveDailyRecords();
        this.loadHistory();
        this.updateAnalytics();
        this.showMessage('Günlük kayıt başarıyla eklendi!', 'success');

        // Formu temizle
        document.getElementById('subject').value = '';
        document.getElementById('topic').value = '';
        document.getElementById('duration').value = '';
        document.getElementById('notes').value = '';
    }

    loadHistory() {
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '';

        if (this.dailyRecords.length === 0) {
            historyList.innerHTML = '<p class="text-center text-secondary">Henüz kayıt bulunmuyor.</p>';
            return;
        }

        // Tarihe göre sırala (en yeni önce)
        const sortedRecords = this.dailyRecords.sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedRecords.forEach(record => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const recordDate = new Date(record.date).toLocaleDateString('tr-TR');
            const hours = Math.floor(record.duration / 60);
            const minutes = record.duration % 60;
            const durationText = hours > 0 ? `${hours}s ${minutes}dk` : `${minutes}dk`;

            historyItem.innerHTML = `
                <h4>${record.subject.charAt(0).toUpperCase() + record.subject.slice(1)} - ${record.topic}</h4>
                <div class="meta">
                    <span><i class="fas fa-calendar"></i> ${recordDate}</span>
                    <span><i class="fas fa-clock"></i> ${durationText}</span>
                </div>
                ${record.notes ? `<div class="notes">"${record.notes}"</div>` : ''}
            `;

            historyList.appendChild(historyItem);
        });
    }

    // Ana sayfa özetleri
    loadTodayPlan() {
        const today = new Date();
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const todayName = dayNames[today.getDay()];
        
        const todayPlanContent = document.getElementById('todayPlanContent');
        
        if (this.schedules[todayName] && this.schedules[todayName].length > 0) {
            const planList = this.schedules[todayName].map(schedule => 
                `<div class="plan-item">
                    <strong>${schedule.subject}</strong> - ${schedule.topic}
                    <span class="time">${schedule.time}</span>
                </div>`
            ).join('');
            
            todayPlanContent.innerHTML = planList;
        } else {
            todayPlanContent.innerHTML = '<p>Bugün için plan eklenmemiş</p>';
        }
    }

    loadWeeklyOverview() {
        let totalHours = 0;
        Object.values(this.schedules).forEach(daySchedules => {
            if (daySchedules) {
                totalHours += daySchedules.length * 1.5; // Ortalama 1.5 saat varsayımı
            }
        });

        document.getElementById('weeklyTotalHours').textContent = Math.round(totalHours);
    }

    // Analiz ve istatistikler
    updateAnalytics() {
        this.updateLast7DaysStats();
        this.updateSubjectBreakdown();
    }

    updateLast7DaysStats() {
        const last7Days = this.getLast7DaysRecords();
        const totalMinutes = last7Days.reduce((sum, record) => sum + record.duration, 0);
        const totalHours = Math.round(totalMinutes / 60 * 10) / 10;
        const averageHours = last7Days.length > 0 ? Math.round(totalHours / last7Days.length * 10) / 10 : 0;

        document.getElementById('last7DaysTotal').textContent = `${totalHours} saat`;
        document.getElementById('averageDaily').textContent = `${averageHours} saat`;

        // En çok çalışılan ders
        const subjectStats = this.getSubjectStats(last7Days);
        const mostStudied = Object.keys(subjectStats).reduce((a, b) => 
            subjectStats[a] > subjectStats[b] ? a : b, '');
        
        document.getElementById('mostStudiedSubject').textContent = 
            mostStudied ? mostStudied.charAt(0).toUpperCase() + mostStudied.slice(1) : '-';

        // Haftalık hedef
        const weeklyGoal = 40; // 40 saat hedef
        document.getElementById('weeklyGoal').textContent = `${totalHours}/${weeklyGoal} saat`;
    }

    updateSubjectBreakdown() {
        const last7Days = this.getLast7DaysRecords();
        const subjectStats = this.getSubjectStats(last7Days);
        
        const breakdownList = document.getElementById('subjectBreakdown');
        breakdownList.innerHTML = '';

        if (Object.keys(subjectStats).length === 0) {
            breakdownList.innerHTML = '<p class="text-center text-secondary">Henüz veri bulunmuyor.</p>';
            return;
        }

        Object.entries(subjectStats)
            .sort(([,a], [,b]) => b - a)
            .forEach(([subject, hours]) => {
                const breakdownItem = document.createElement('div');
                breakdownItem.className = 'breakdown-item';
                breakdownItem.innerHTML = `
                    <span class="subject">${subject.charAt(0).toUpperCase() + subject.slice(1)}</span>
                    <span class="hours">${hours} saat</span>
                `;
                breakdownList.appendChild(breakdownItem);
            });
    }

    getLast7DaysRecords() {
        const today = new Date();
        const last7Days = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            const dayRecords = this.dailyRecords.filter(record => record.date === dateString);
            last7Days.push(...dayRecords);
        }
        
        return last7Days;
    }

    getSubjectStats(records) {
        const stats = {};
        records.forEach(record => {
            const hours = record.duration / 60;
            stats[record.subject] = (stats[record.subject] || 0) + hours;
        });
        
        // Saatleri yuvarla
        Object.keys(stats).forEach(subject => {
            stats[subject] = Math.round(stats[subject] * 10) / 10;
        });
        
        return stats;
    }

    // Grafik çizimi
    drawChart() {
        const canvas = document.getElementById('studyChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const last7Days = this.getLast7DaysRecords();
        
        // Grafik verilerini hazırla
        const chartData = this.prepareChartData(last7Days);
        
        // Canvas boyutunu ayarla
        canvas.width = canvas.offsetWidth;
        canvas.height = 200;
        
        // Grafiği çiz
        this.drawBarChart(ctx, chartData, canvas.width, canvas.height);
    }

    prepareChartData(records) {
        const today = new Date();
        const data = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            const dayRecords = records.filter(record => record.date === dateString);
            const totalMinutes = dayRecords.reduce((sum, record) => sum + record.duration, 0);
            const hours = Math.round(totalMinutes / 60 * 10) / 10;
            
            data.push({
                date: date.toLocaleDateString('tr-TR', { weekday: 'short' }),
                hours: hours
            });
        }
        
        return data;
    }

    drawBarChart(ctx, data, width, height) {
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        const barWidth = chartWidth / data.length * 0.8;
        const barSpacing = chartWidth / data.length * 0.2;
        
        // Arka planı temizle
        ctx.clearRect(0, 0, width, height);
        
        // Maksimum değeri bul
        const maxHours = Math.max(...data.map(d => d.hours), 1);
        
        // Eksenleri çiz
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        
        // Y ekseni
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.stroke();
        
        // X ekseni
        ctx.beginPath();
        ctx.moveTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();
        
        // Çubukları çiz
        data.forEach((item, index) => {
            const x = padding + index * (barWidth + barSpacing) + barSpacing / 2;
            const barHeight = (item.hours / maxHours) * chartHeight;
            const y = height - padding - barHeight;
            
            // Çubuk rengi - Siyah, Gri, Beyaz, Kırmızı teması
            const colors = ['#dc2626', '#374151', '#6b7280', '#ef4444', '#111827', '#9ca3af', '#b91c1c'];
            ctx.fillStyle = colors[index % colors.length];
            
            // Çubuk
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Değer etiketi
            ctx.fillStyle = '#64748b';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(`${item.hours}h`, x + barWidth / 2, y - 5);
            
            // Tarih etiketi
            ctx.fillText(item.date, x + barWidth / 2, height - padding + 20);
        });
    }

    // Motivasyon sözü
    showRandomQuote() {
        const randomIndex = Math.floor(Math.random() * this.motivationalQuotes.length);
        document.getElementById('dailyQuote').textContent = this.motivationalQuotes[randomIndex];
    }

    // Mesaj gösterimi
    showMessage(text, type = 'success') {
        // Önceki mesajları kaldır
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;

        // Mesajı sayfanın üstüne ekle
        const mainContent = document.querySelector('.main-content');
        mainContent.insertBefore(message, mainContent.firstChild);

        // 3 saniye sonra kaldır
        setTimeout(() => {
            message.remove();
        }, 3000);
    }

    // LocalStorage işlemleri
    saveSchedules() {
        localStorage.setItem('studySchedules', JSON.stringify(this.schedules));
    }

    loadSchedules() {
        const saved = localStorage.getItem('studySchedules');
        return saved ? JSON.parse(saved) : {};
    }

    saveDailyRecords() {
        localStorage.setItem('dailyRecords', JSON.stringify(this.dailyRecords));
    }

    loadDailyRecords() {
        const saved = localStorage.getItem('dailyRecords');
        return saved ? JSON.parse(saved) : [];
    }
}

// Uygulamayı başlat
let studyTracker;

// Global fonksiyonlar (HTML'den çağrılabilir)
function showPage(pageId) {
    console.log('Global showPage çağrıldı:', pageId);
    console.log('studyTracker durumu:', !!studyTracker);
    if (studyTracker) {
        studyTracker.showPage(pageId);
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

function addSchedule(day) {
    if (studyTracker) {
        studyTracker.addSchedule(day);
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

function saveSchedule() {
    if (studyTracker) {
        studyTracker.saveSchedule();
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

function closeScheduleModal() {
    if (studyTracker) {
        studyTracker.closeScheduleModal();
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

function saveDailyRecord() {
    if (studyTracker) {
        studyTracker.saveDailyRecord();
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

function removeSchedule(day, index) {
    if (studyTracker) {
        studyTracker.removeSchedule(day, index);
    } else {
        console.error('StudyTracker henüz yüklenmedi');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM yüklendi, StudyTracker başlatılıyor...');
    studyTracker = new StudyTracker();
    console.log('StudyTracker başlatıldı');
    
    // Test için global fonksiyonları kontrol et
    console.log('showPage fonksiyonu:', typeof showPage);
    console.log('addSchedule fonksiyonu:', typeof addSchedule);
});

// Modal dışına tıklanınca kapat
document.addEventListener('click', (e) => {
    const modal = document.getElementById('scheduleModal');
    if (e.target === modal) {
        studyTracker.closeScheduleModal();
    }
});

// ESC tuşu ile modal kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        studyTracker.closeScheduleModal();
    }
});
