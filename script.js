/**
 * Kullanıcı Formu ve Sorgulama İşlemleri
 * Bu dosya başvuru formundaki verileri işler ve e-Devlet simülasyonunu yönetir.
 */

/**
 * Dosya seçildiğinde kullanıcıya geri bildirim verir
 */
function handleFileSelect(input) {
    const label = document.getElementById('fileLabel');
    if (input.files && input.files.length > 0) {
        label.innerText = "Belge Hazır: " + input.files[0].name;
        label.classList.remove('text-gray-500');
        label.classList.add('text-green-600', 'font-bold');
    }
}

/**
 * Başvuru sürecini ve e-Devlet simülasyonunu başlatır
 */
function startVerification() {
    // Form elemanlarını al
    const fields = {
        tcNo: document.getElementById('tcNo').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        age: document.getElementById('age').value,
        income: document.getElementById('income').value,
        home: document.getElementById('homeStatus').value
    };

    // Temel form kontrolü
    if (!fields.tcNo || !fields.firstName || !fields.income) {
        alert("Lütfen zorunlu alanları (TC, Ad, Gelir) doldurunuz.");
        return;
    }

    if (fields.tcNo.length !== 11) {
        alert("Geçerli bir T.C. Kimlik numarası giriniz.");
        return;
    }

    // Arayüzü simülasyon moduna sok
    const verifySection = document.getElementById('verifySection');
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');

    verifySection.classList.remove('hidden');
    loading.classList.remove('hidden');
    result.classList.add('hidden');
    verifySection.scrollIntoView({ behavior: 'smooth' });

    // 2 saniyelik "e-Devlet Sorgu" simülasyonu
    setTimeout(() => {
        processApplication(fields);
    }, 2500);
}

/**
 * Başvuruyu değerlendirir ve veriyi kaydeder
 */
function processApplication(data) {
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const statusBadge = document.getElementById('statusBadge');
    const finalMessage = document.getElementById('finalMessage');

    loading.classList.add('hidden');
    result.classList.remove('hidden');

    // Onay Kriteri: Gelir asgari ücretin (yaklaşık 17.002 TL) altındaysa ve evi yoksa
    const isApproved = (parseInt(data.income) < 28.075,50 && data.home !== "mulk");

    if (isApproved) {
        statusBadge.innerText = "✓ SİSTEM ONAYI VERİLDİ";
        statusBadge.className = "status-badge bg-green-100 text-green-700 border border-green-200";
        finalMessage.innerText = "Resmi kayıtlarınız muhtaçlık kriterlerine uygundur. Başvurunuz merkeze iletildi.";
    } else {
        statusBadge.innerText = "✕ BAŞVURU UYGUN GÖRÜLMEDİ";
        statusBadge.className = "status-badge bg-red-100 text-red-700 border border-red-200";
        finalMessage.innerText = "Gelir düzeyiniz veya mülkiyet durumunuz yardım sınırının üzerindedir.";
    }

    // VERİYİ KAYDET (Admin Paneli İçin localStorage Kullanımı)
    saveToDatabase({
        name: `${data.firstName} ${data.lastName}`,
        tc: data.tcNo,
        income: data.income,
        status: isApproved ? "Onaylandı" : "Reddedildi",
        date: new Date().toLocaleString('tr-TR')
    });
}

/**
 * Veriyi tarayıcı hafızasına güvenli bir şekilde ekler
 */
function saveToDatabase(newRecord) {
    try {
        const rawData = localStorage.getItem('apps');
        const apps = rawData ? JSON.parse(rawData) : [];
        
        apps.push(newRecord);
        localStorage.setItem('apps', JSON.stringify(apps));
        
        console.log("Başvuru başarıyla kaydedildi.");
    } catch (error) {
        console.error("Veri kaydı sırasında bir hata oluştu:", error);
    }
}