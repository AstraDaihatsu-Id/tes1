// WhatsApp lead helper — ASTRA DAIHATSU ID BLITAR
// Menggunakan format Click-to-Chat: https://wa.me/<nomor>?text=<encoded>

(function () {
  const WA_NUMBER = "6285188658710"; // tanpa tanda + dan tanpa spasi

  function buildWaUrl(text) {
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${WA_NUMBER}?text=${encoded}`;
  }

  function openWa(text) {
    window.open(buildWaUrl(text), "_blank", "noopener,noreferrer");
  }

  function normalizePhone(input) {
    // hanya untuk ditampilkan di pesan (tidak mengubah nomor WA tujuan)
    return (input || "").toString().trim();
  }

  function messageHeader(refTag) {
    const ref = refTag ? `\n\n${refTag}` : "";
    return `Halo Astra Daihatsu Blitar,\nSaya ingin konsultasi.${ref}\n\n`;
  }

  function contextMessage(ctx, extra = {}) {
    const name = (extra.name || "").trim();
    const phone = normalizePhone(extra.phone);
    const model = (extra.model || "").trim();
    const note = (extra.note || "").trim();

    const baseIdent = [
      name ? `Nama: *${name}*` : null,
      phone ? `No. HP/WA: *${phone}*` : null
    ]
      .filter(Boolean)
      .join("\n");

    const lines = [];

    if (baseIdent) lines.push(baseIdent, "");

    if (ctx === "promo") {
      lines.push("Keperluan: *Tanya Promo*");
      lines.push("Mohon info promo terbaru & ketersediaan unit.");
    } else if (ctx === "testdrive") {
      lines.push("Keperluan: *Booking Test Drive*");
      if (model) lines.push(`Model: *${model}*`);
      lines.push("Mohon info jadwal test drive yang tersedia.");
    } else if (ctx === "katalog") {
      lines.push("Keperluan: *Tanya Unit & Promo*");
      lines.push("Mohon rekomendasi unit terbaik sesuai kebutuhan saya.");
    } else if (ctx === "sales" || ctx === "floating" || ctx === "sticky") {
      lines.push("Keperluan: *Hubungi Sales Resmi*");
      lines.push("Mohon dibantu info langkah selanjutnya.");
    } else if (ctx === "simulasi") {
      lines.push("Keperluan: *Simulasi Kredit*");
      if (model) lines.push(`Model: *${model}*`);
      if (extra.dp) lines.push(`DP (perkiraan): *${String(extra.dp).trim()}*`);
      if (extra.tenor) lines.push(`Tenor: *${String(extra.tenor).trim()} bulan*`);
      if (extra.budget) lines.push(`Target cicilan/bulan: *${String(extra.budget).trim()}*`);
      lines.push("Mohon dibuatkan simulasi kredit resmi. Terima kasih.");
    } else if (ctx === "tradein") {
      lines.push("Keperluan: *Tukar Tambah*");
      lines.push("Saya ingin tanya tukar tambah. Mohon info prosedur & estimasi awal.");
    } else if (ctx === "dokumen") {
      lines.push("Keperluan: *Dokumen Kredit*");
      lines.push("Mohon info dokumen yang dibutuhkan untuk pengajuan kredit.");
    } else if (ctx === "car") {
      // extra: model, refTag
      lines.push("Keperluan: *Tanya Promo & Simulasi*");
      if (model) lines.push(`Model: *${model}*`);
      lines.push("Mohon info promo terbaru & simulasi kredit yang tersedia.");
    } else {
      lines.push("Keperluan: *Konsultasi*");
      if (model) lines.push(`Model: *${model}*`);
      lines.push("Mohon info promo & langkah pembelian.");
    }

    if (note) {
      lines.push("", "Catatan:", note);
    }

    return messageHeader(extra.refTag) + lines.join("\n");
  }

  window.WA = {
    openWa,
    buildWaUrl,
    contextMessage
  };
})();

