const SUPABASE_URL = "https://ssiyvwaebabonlscjunf.supabase.co";
const SUPABASE_KEY = "sb_publishable_djIrfXqCWqg_TSP1iZ1P5A_nSBWKwPj";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

async function loadLaporan(){

    const { data, error } = await supabaseClient
        .from("kesehatan")
        .select("*")
        .order("id",{ascending:false});

    if(error){
        console.log(error);
        return;
    }

    const tbody =
    document.getElementById("dataLaporan");

    tbody.innerHTML = "";

    if(data.length === 0){

        tbody.innerHTML = `
        <tr>
            <td colspan="5">
                Belum ada data kesehatan
            </td>
        </tr>
        `;

        return;
    }

    data.forEach((item,index)=>{

        tbody.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${item.nama_santri}</td>
            <td>${item.tanggal}</td>
            <td>${item.keluhan}</td>
            <td>${item.diagnosa}</td>
        </tr>
        `;

    });

}

document.addEventListener(
    "DOMContentLoaded",
    loadLaporan
);