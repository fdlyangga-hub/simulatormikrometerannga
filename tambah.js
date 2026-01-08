alert("JS BARU AKTIF");

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("micrometerSlider");
    const angkaHasil = document.getElementById("angkaHasil");
    const movingPart = document.getElementById("movingPart");
    const sleeveScale = document.getElementById("sleeveScaleContainer");
    const thimbleScale = document.getElementById("thimbleScaleContainer");

    const pxPerMm = 8;

    /* ===== SKALA UTAMA (SLEEVE) ===== */
    let sleeveHTML = "";
    for (let i = 0; i <= 25; i++) {
        const x = 330 + i * pxPerMm;

        sleeveHTML += `<line x1="${x}" y1="120" x2="${x}" y2="135" stroke="black"/>`;

        if (i % 5 === 0) {
            sleeveHTML += `<text x="${x - 6}" y="115" font-size="10">${i}</text>`;
        }

        if (i < 25) {
            const half = x + pxPerMm / 2;
            sleeveHTML += `<line x1="${half}" y1="125" x2="${half}" y2="135" stroke="black" stroke-width="0.6"/>`;
        }
    }
    sleeveScale.innerHTML = sleeveHTML;

    /* ===== SKALA PUTAR (THIMBLE) ===== */
    let thimbleHTML = "";
    for (let i = 0; i <= 50; i++) {
        const y = i * 4;
        const major = i % 5 === 0;

        thimbleHTML += `<line x1="0" y1="${y}" x2="${major ? 22 : 14}" y2="${y}" stroke="black"/>`;

        if (major) {
            thimbleHTML += `<text x="26" y="${y + 4}" font-size="10">${i}</text>`;
        }
    }
    thimbleScale.innerHTML = thimbleHTML;

    /* ===== GERAK SIMULATOR ===== */
    slider.addEventListener("input", function () {
        const val = parseFloat(this.value);
        angkaHasil.innerText = val.toFixed(2);

        movingPart.setAttribute(
            "transform",
            `translate(${val * pxPerMm}, 0)`
        );

        const rot = (val % 0.5) / 0.5 * -100;
        thimbleScale.setAttribute("transform", `translate(0, ${rot})`);
    });
});


// Fungsi Latihan Soal
function cekNilai() {
    let score = 0;
    for (let i = 1; i <= 5; i++) {
        let q = document.querySelector(`input[name="q${i}"]:checked`);
        if (q && q.value === "1") score += 20;
    }
    const res = document.getElementById("skor");
    res.style.display = "block";
    res.innerHTML = `Skor: ${score} | ${score >= 75 ? "LULUS" : "REMIDI"}`;
    res.style.color = score >= 75 ? "#2e7d32" : "#c62828";
}