const SUPABASE_URL = "https://ssiyvwaebabonlscjunf.supabase.co";
const SUPABASE_KEY = "sb_publishable_djIrfXqCWqg_TSP1iZ1P5A_nSBWKwPj";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

async function loadDashboard(){

    try{

        // Total Santri
        const { count: totalSantri } =
        await supabaseClient
        .from("santri")
        .select("*", {
            count: "exact",
            head: true
        });

        document.getElementById(
            "totalSantri"
        ).innerText = totalSantri || 0;

        // Total Kesehatan
        const { count: totalKesehatan } =
        await supabaseClient
        .from("kesehatan")
        .select("*", {
            count: "exact",
            head: true
        });

        document.getElementById(
            "totalKesehatan"
        ).innerText = totalKesehatan || 0;

        // Total Obat
        const { count: totalObat } =
        await supabaseClient
        .from("obat")
        .select("*", {
            count: "exact",
            head: true
        });

        document.getElementById(
            "totalObat"
        ).innerText = totalObat || 0;

        // Aktivitas Terbaru
        const { data: aktivitas } =
        await supabaseClient
        .from("kesehatan")
        .select("*")
        .order("id", {
            ascending: false
        })
        .limit(5);

        const tbody =
        document.getElementById(
            "aktivitasTerbaru"
        );

        tbody.innerHTML = "";

        if(!aktivitas || aktivitas.length === 0){

            tbody.innerHTML = `
            <tr>
                <td colspan="3">
                    Belum ada data kesehatan.
                </td>
            </tr>
            `;

        }else{

            aktivitas.forEach(item => {

                tbody.innerHTML += `
                <tr>
                    <td>${item.nama_santri}</td>
                    <td>${item.keluhan}</td>
                    <td>${item.tanggal}</td>
                </tr>
                `;

            });

        }

        // Tanggal Hari Ini
        const hariIni = new Date();

        document.getElementById(
            "tanggalHariIni"
        ).innerHTML =
        "📅 " +
        hariIni.toLocaleDateString(
            "id-ID",
            {
                day:"numeric",
                month:"long",
                year:"numeric"
            }
        );

    }catch(error){

        console.log(error);

    }

}

document.addEventListener(
    "DOMContentLoaded",
    loadDashboard
);