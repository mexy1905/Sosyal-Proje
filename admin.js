/**
 * Admin Paneli Veri Yönetimi
 * Bu dosya localStorage üzerindeki verileri okur ve tabloya yansıtır.
 */

// Sayfa yüklendiğinde verileri getir
window.onload = function() {
    renderAdminData();
};

/**
 * Verileri HTML Tablosuna ve İstatistik Kartlarına Basar
 */
function renderAdminData() {
    // Hafızadaki verileri çek (yoksa boş dizi dön)
    const rawData = localStorage.getItem('apps');
    const apps = rawData ? JSON.parse(rawData) : [];

    const tableBody = document.getElementById('adminTableBody');
    const noDataBox = document.getElementById('noData');
    
    // İstatistikleri Sıfırla
    let total = apps.length;
    let approved = 0;
    let rejected = 0;

    // Tabloyu temizle
    tableBody.innerHTML = '';

    if (total === 0) {
        noDataBox.classList.remove('hidden');
    } else {
        noDataBox.classList.add('hidden');
        
        // Verileri tarihe göre en yeni üstte olacak şekilde sırala ve tabloya ekle
        apps.reverse().forEach(app => {
            if (app.status === 'Onaylandı') approved++;
            else rejected++;

            const row = `
                <tr class="hover:bg-slate-700/20 transition-all border-b border-slate-700/30">
                    <td class="p-6">
                        <div class="font-bold text-slate-100">${app.name}</div>
                    </td>
                    <td class="p-6 text-slate-400 font-mono text-xs">${app.tc}</td>
                    <td class="p-6 font-semibold text-slate-300">₺${Number(app.income).toLocaleString('tr-TR')}</td>
                    <td class="p-6">
                        <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            app.status === 'Onaylandı' 
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }">
                            ${app.status}
                        </span>
                    </td>
                    <td class="p-6 text-slate-500 text-[10px] font-medium uppercase italic">${app.date}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }

    // İstatistik rakamlarını güncelle
    document.getElementById('totalApps').innerText = total;
    document.getElementById('approvedApps').innerText = approved;
    document.getElementById('rejectedApps').innerText = rejected;
}

/**
 * Veri Tabanını Temizleme Fonksiyonu
 */
function clearData() {
    const confirmation = confirm("DİKKAT: Tüm başvuru kayıtları kalıcı olarak silinecektir. Emin misiniz?");
    
    if (confirmation) {
        localStorage.removeItem('apps');
        renderAdminData();
        // Opsiyonel: Bilgi mesajı
        console.log("Sistem veri tabanı sıfırlandı.");
    }
}

// Opsiyonel: Admin paneli açıkken biri başvuru yaparsa tabloyu 5 saniyede bir güncelle
setInterval(renderAdminData, 5000);/**
 * Admin Paneli Veri Yönetimi
 * Bu dosya localStorage üzerindeki verileri okur ve tabloya yansıtır.
 */

// Sayfa yüklendiğinde verileri getir
window.onload = function() {
    renderAdminData();
};

/**
 * Verileri HTML Tablosuna ve İstatistik Kartlarına Basar
 */
function renderAdminData() {
    // Hafızadaki verileri çek (yoksa boş dizi dön)
    const rawData = localStorage.getItem('apps');
    const apps = rawData ? JSON.parse(rawData) : [];

    const tableBody = document.getElementById('adminTableBody');
    const noDataBox = document.getElementById('noData');
    
    // İstatistikleri Sıfırla
    let total = apps.length;
    let approved = 0;
    let rejected = 0;

    // Tabloyu temizle
    tableBody.innerHTML = '';

    if (total === 0) {
        noDataBox.classList.remove('hidden');
    } else {
        noDataBox.classList.add('hidden');
        
        // Verileri tarihe göre en yeni üstte olacak şekilde sırala ve tabloya ekle
        apps.reverse().forEach(app => {
            if (app.status === 'Onaylandı') approved++;
            else rejected++;

            const row = `
                <tr class="hover:bg-slate-700/20 transition-all border-b border-slate-700/30">
                    <td class="p-6">
                        <div class="font-bold text-slate-100">${app.name}</div>
                    </td>
                    <td class="p-6 text-slate-400 font-mono text-xs">${app.tc}</td>
                    <td class="p-6 font-semibold text-slate-300">₺${Number(app.income).toLocaleString('tr-TR')}</td>
                    <td class="p-6">
                        <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            app.status === 'Onaylandı' 
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }">
                            ${app.status}
                        </span>
                    </td>
                    <td class="p-6 text-slate-500 text-[10px] font-medium uppercase italic">${app.date}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }

    // İstatistik rakamlarını güncelle
    document.getElementById('totalApps').innerText = total;
    document.getElementById('approvedApps').innerText = approved;
    document.getElementById('rejectedApps').innerText = rejected;
}

/**
 * Veri Tabanını Temizleme Fonksiyonu
 */
function clearData() {
    const confirmation = confirm("DİKKAT: Tüm başvuru kayıtları kalıcı olarak silinecektir. Emin misiniz?");
    
    if (confirmation) {
        localStorage.removeItem('apps');
        renderAdminData();
        // Opsiyonel: Bilgi mesajı
        console.log("Sistem veri tabanı sıfırlandı.");
    }
}

// Opsiyonel: Admin paneli açıkken biri başvuru yaparsa tabloyu 5 saniyede bir güncelle
setInterval(renderAdminData, 5000);