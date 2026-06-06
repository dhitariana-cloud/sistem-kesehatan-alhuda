const SUPABASE_URL = "https://ssiyvwaebabonlscjunf.supabase.co";
const SUPABASE_KEY = "sb_publishable_djIrfXqCWqg_TSP1iZ1P5A_nSBWKwPj";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ======================
// DATA SANTRI
// ======================

let semuaSantri = [];

async function loadSantri() {

    const tbody = document.getElementById("dataSantri");
    if (!tbody) return;

    const { data, error } = await supabaseClient
        .from("santri")
        .select("*")
        .order("id");

    if (error) {
        console.log(error);
        return;
    }

    semuaSantri = data;
    tbody.innerHTML = "";

    data.forEach((item, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kelas}</td>
            <td>${item.kamar}</td>
            <td>${item.wali}</td>
            <td>
                <button class="action edit" onclick="editSantri(${item.id})">Edit</button>
                <button class="action hapus" onclick="hapusSantri(${item.id})">Hapus</button>
            </td>
        </tr>
        `;
    });
}

async function tambahSantri() {

    const nama = prompt("Nama Santri");
    if (!nama) return;

    const kelas = prompt("Kelas");
    if (!kelas) return;

    const kamar = prompt("Kamar");
    if (!kamar) return;

    const wali = prompt("No Wali");
    if (!wali) return;

    const { error } = await supabaseClient
        .from("santri")
        .insert([{ nama, kelas, kamar, wali }]);

    if (error) {
        console.log(error);
        alert("Gagal menyimpan");
        return;
    }

    alert("Data berhasil ditambahkan");
    loadSantri();
}

async function editSantri(id) {

    const data = semuaSantri.find(item => item.id === id);
    if (!data) return;

    const nama = prompt("Nama", data.nama);
    if (nama === null) return;

    const kelas = prompt("Kelas", data.kelas);
    const kamar = prompt("Kamar", data.kamar);
    const wali = prompt("No Wali", data.wali);

    const { error } = await supabaseClient
        .from("santri")
        .update({ nama, kelas, kamar, wali })
        .eq("id", id);

    if (error) {
        alert("Gagal update");
        return;
    }

    alert("Data berhasil diubah");
    loadSantri();
}

async function hapusSantri(id) {

    if (!confirm("Yakin ingin menghapus?")) return;

    const { error } = await supabaseClient
        .from("santri")
        .delete()
        .eq("id", id);

    if (error) {
        alert("Gagal menghapus");
        return;
    }

    alert("Data berhasil dihapus");
    loadSantri();
}

function cariSantri() {

    const keyword = document
        .querySelector(".search")
        .value
        .toLowerCase();

    const hasil = semuaSantri.filter(item =>
        item.nama.toLowerCase().includes(keyword)
    );

    const tbody = document.getElementById("dataSantri");
    if (!tbody) return;

    tbody.innerHTML = "";

    hasil.forEach((item, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kelas}</td>
            <td>${item.kamar}</td>
            <td>${item.wali}</td>
            <td>
                <button class="action edit" onclick="editSantri(${item.id})">Edit</button>
                <button class="action hapus" onclick="hapusSantri(${item.id})">Hapus</button>
            </td>
        </tr>
        `;
    });
}

// ======================
// DATA KESEHATAN
// ======================

let semuaKesehatan = [];

async function loadKesehatan() {

    const tbody = document.getElementById("dataKesehatan");
    if (!tbody) return;

    const { data, error } = await supabaseClient
        .from("kesehatan")
        .select("*")
        .order("id");

    if (error) {
        console.log(error);
        return;
    }

    semuaKesehatan = data;
    tbody.innerHTML = "";

    data.forEach((item, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama_santri}</td>
            <td>${item.tanggal}</td>
            <td>${item.keluhan}</td>
            <td>${item.diagnosa}</td>
            <td>
                <button class="action edit" onclick="editKesehatan(${item.id})">Edit</button>
                <button class="action hapus" onclick="hapusKesehatan(${item.id})">Hapus</button>
            </td>
        </tr>
        `;
    });
}

async function tambahKesehatan() {

    const nama_santri = prompt("Nama Santri");
    if (!nama_santri) return;

    const tanggal = prompt("Tanggal (YYYY-MM-DD)");
    if (!tanggal) return;

    const keluhan = prompt("Keluhan");
    if (!keluhan) return;

    const diagnosa = prompt("Diagnosa");
    if (!diagnosa) return;

    const { error } = await supabaseClient
        .from("kesehatan")
        .insert([
            {
                nama_santri,
                tanggal,
                keluhan,
                diagnosa
            }
        ]);

    if (error) {
        console.log(error);
        alert("Gagal menyimpan");
        return;
    }

    alert("Data berhasil ditambahkan");
    loadKesehatan();
}

async function editKesehatan(id) {

    const data = semuaKesehatan.find(item => item.id === id);
    if (!data) return;

    const nama_santri = prompt("Nama Santri", data.nama_santri);
    const tanggal = prompt("Tanggal", data.tanggal);
    const keluhan = prompt("Keluhan", data.keluhan);
    const diagnosa = prompt("Diagnosa", data.diagnosa);

    const { error } = await supabaseClient
        .from("kesehatan")
        .update({
            nama_santri,
            tanggal,
            keluhan,
            diagnosa
        })
        .eq("id", id);

    if (error) {
        alert("Gagal update");
        return;
    }

    alert("Data berhasil diubah");
    loadKesehatan();
}

async function hapusKesehatan(id) {

    if (!confirm("Yakin ingin menghapus?")) return;

    const { error } = await supabaseClient
        .from("kesehatan")
        .delete()
        .eq("id", id);

    if (error) {
        alert("Gagal menghapus");
        return;
    }

    alert("Data berhasil dihapus");
    loadKesehatan();
}

function cariKesehatan() {

    const keyword = document
        .querySelector(".search")
        .value
        .toLowerCase();

    const hasil = semuaKesehatan.filter(item =>
        item.nama_santri.toLowerCase().includes(keyword)
    );

    const tbody = document.getElementById("dataKesehatan");
    if (!tbody) return;

    tbody.innerHTML = "";

    hasil.forEach((item, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama_santri}</td>
            <td>${item.tanggal}</td>
            <td>${item.keluhan}</td>
            <td>${item.diagnosa}</td>
            <td>-</td>
        </tr>
        `;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadSantri();
    loadKesehatan();
});

// ======================
// DATA OBAT
// ======================

let semuaObat = [];

async function loadObat(){

    const tbody = document.getElementById("dataObat");
    if(!tbody) return;

    const { data, error } = await supabaseClient
        .from("obat")
        .select("*")
        .order("id",{ascending:true});

    if(error){
        console.log(error);
        return;
    }

    semuaObat = data;
    tampilkanObat(data);
}

function tampilkanObat(data){

    const tbody = document.getElementById("dataObat");
    if(!tbody) return;

    tbody.innerHTML = "";

    data.forEach((obat,index)=>{

        tbody.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${obat.nama_obat}</td>
            <td>${obat.stok}</td>
            <td>${obat.keterangan}</td>
            <td>
                <button class="action edit"
                onclick="editObat(${obat.id})">
                Edit
                </button>

                <button class="action hapus"
                onclick="hapusObat(${obat.id})">
                Hapus
                </button>
            </td>
        </tr>
        `;
    });
}

async function tambahObat(){

    const nama_obat = prompt("Nama Obat");
    const stok = prompt("Stok");
    const keterangan = prompt("Keterangan");

    const { data, error } = await supabaseClient
        .from("obat")
        .insert([
            {
                nama_obat,
                stok: Number(stok),
                keterangan
            }
        ])
        .select();

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if(error){
        alert(error.message);
        return;
    }

    alert("Berhasil");
    loadObat();
}

async function editObat(id){

    const obat =
    semuaObat.find(item => item.id === id);

    if(!obat) return;

    const nama_obat =
    prompt("Nama Obat",obat.nama_obat);

    if(nama_obat === null) return;

    const stok =
    prompt("Stok",obat.stok);

    const keterangan =
    prompt("Keterangan",obat.keterangan);

    const { error } = await supabaseClient
        .from("obat")
        .update({
            nama_obat:nama_obat,
            stok:Number(stok),
            keterangan:keterangan
        })
        .eq("id",id);

    if(error){
        console.log(error);
        alert(error.message);
        return;
    }

    alert("Data berhasil diubah");
    loadObat();
}

async function hapusObat(id){

    const yakin =
    confirm("Yakin ingin menghapus data?");

    if(!yakin) return;

    const { error } = await supabaseClient
        .from("obat")
        .delete()
        .eq("id",id);

    if(error){
        console.log(error);
        alert(error.message);
        return;
    }

    alert("Data berhasil dihapus");
    loadObat();
}

function cariObat(){

    const keyword =
    document.querySelector(".search")
    .value
    .toLowerCase();

    const hasil =
    semuaObat.filter(item =>
        item.nama_obat
        .toLowerCase()
        .includes(keyword)
    );

    tampilkanObat(hasil);
}