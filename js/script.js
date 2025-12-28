document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    event.preventDefault(); // Sayfanın yenilenmesini engeller

    // Formdaki verileri alalım (Hoca bunu sorduğunda açıklarsın)
    const name = document.getElementById('name').value;
    const feedback = document.getElementById('formFeedback');

    // Kullanıcıya şık bir geri bildirim verelim
    feedback.style.color = "#2ecc71"; // Yeşil renk
    feedback.innerText = "Teşekkürler " + name + ", mesajın başarıyla alındı! (Simüle edildi)";

    // Formu temizleyelim
    this.reset();
});

// Sayfa yüklendiğinde konsola mesaj yazdırır (Mühendislik detayı)
window.onload = () => {
    console.log("Şeyma'nın Portfolyosuna Hoş Geldiniz! Sistem Hazır.");
};