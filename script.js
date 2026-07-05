let saldo = Number(localStorage.getItem("saldo")) || 0;
let total = Number(localStorage.getItem("total")) || 0;
let data = JSON.parse(localStorage.getItem("pengeluaran")) || [];

// Menampilkan data saat pertama kali dibuka
tampilkan();

// Format angka saat mengetik
function formatInput(input) {
    let angka = input.value.replace(/\D/g, "");

    if (angka === "") {
        input.value = "";
        return;
    }

    input.value = Number(angka).toLocaleString("id-ID");
}

// Format Rupiah
function rupiah(angka) {
    return angka.toLocaleString("id-ID");
}

// Simpan saldo awal
function setSaldo() {

    let input = document.getElementById("saldoAwal").value.replace(/\./g, "");
    input = parseInt(input);

    if (isNaN(input) || input <= 0) {
        alert("Masukkan saldo yang benar!");
        return;
    }

    saldo = input;

    simpan();
    tampilkan();

    document.getElementById("saldoAwal").value = "";
}

// Tambah pengeluaran
function tambah() {

    let nama = document.getElementById("nama").value.trim();

    let harga = document.getElementById("harga").value.replace(/\./g, "");
    harga = parseInt(harga);

    if (nama === "" || isNaN(harga) || harga <= 0) {
        alert("Lengkapi data!");
        return;
    }

    if (harga > saldo) {
        alert("Saldo tidak cukup!");
        return;
    }

    saldo -= harga;
    total += harga;

    data.push({
        nama: nama,
        harga: harga
    });

    simpan();
    tampilkan();

    document.getElementById("nama").value = "";
    document.getElementById("harga").value = "";
}

// Hapus data
function hapus(index) {

    saldo += data[index].harga;
    total -= data[index].harga;

    data.splice(index, 1);

    simpan();
    tampilkan();

}

// Menampilkan data
function tampilkan() {

    document.getElementById("total").innerHTML = "Rp " + rupiah(total);
    document.getElementById("sisa").innerHTML = "Rp " + rupiah(saldo);

    let html = "";

    data.forEach((item, index) => {

        html += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>Rp ${rupiah(item.harga)}</td>
            <td>
                <button class="hapus" onclick="hapus(${index})">
                    Hapus
                </button>
            </td>
        </tr>
        `;

    });

    document.getElementById("data").innerHTML = html;

}

// Simpan ke Local Storage
function simpan() {

    localStorage.setItem("saldo", saldo);
    localStorage.setItem("total", total);
    localStorage.setItem("pengeluaran", JSON.stringify(data));

}