const containerProduk = document.getElementById("data-container");
const teksLoading = document.getElementById("loading");

const daftarFotoLokal = [
  "assets/images/keyboard-01.png",
  "assets/images/keyboard-02.webp",
  "assets/images/keyboard-03.jpg",
  "assets/images/keyboard-04.jpg",
  "assets/images/keyboard-05.jpg",
  "assets/images/keyboard-06.avif",
  "assets/images/keyboard-07.jpg",
  "assets/images/keyboard-08.jpg"
];

function ambilFoto(item, urutan) {
  if (item.image) return item.image;
  if (item.image_url) return item.image_url;
  return daftarFotoLokal[urutan % daftarFotoLokal.length];
}

async function muatKatalog() {
  try {
    const respon = await fetch(CONFIG.API_BASE_URL + CONFIG.ENDPOINTS.PRODUCTS, {
      headers: CONFIG.getHeaders()
    });

    if (!respon.ok) {
      throw new Error("Status server: " + respon.status);
    }

    const hasil = await respon.json();
    const listProduk = Array.isArray(hasil) ? hasil : (hasil.data || []);

    teksLoading.style.display = "none";

    if (listProduk.length === 0) {
      containerProduk.innerHTML = "<p>Produk belum tersedia.</p>";
      return;
    }

    tampilkanProduk(listProduk);
  } catch (err) {
    teksLoading.textContent = "Gagal memuat produk: " + err.message;
  }
}

function tampilkanProduk(listProduk) {
  let html = "";

  for (let i = 0; i < listProduk.length; i++) {
    const p = listProduk[i];
    const foto = ambilFoto(p, i);
    const nama = p.name || p.title || "Keyboard Mechanical";
    const harga = p.price ? "Rp " + Number(p.price).toLocaleString("id-ID") : "Cek Harga";
    const deskripsi = p.description || "Keyboard mechanical dengan switch responsif dan build quality kokoh.";

    html += `
      <div class="card">
        <div>
          <img src="${foto}" alt="${nama}">
          <h3>${nama}</h3>
          <div class="price">${harga}</div>
          <p>${deskripsi}</p>
        </div>
        <a href="pages/detail.html?id=${p.id}&idx=${i}">Lihat Detail</a>
      </div>
    `;
  }

  containerProduk.innerHTML = html;
}

window.addEventListener("DOMContentLoaded", muatKatalog);