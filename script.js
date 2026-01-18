/* ========= Highlight menu aktif otomatis ========= */
const navLinks = document.querySelectorAll('.nav-link');
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if(link.getAttribute('href') === currentPage){
    link.classList.add('active');
  }
});

/* ========= Search Box Dummy (console log / alert) ========= */
const searchForm = document.querySelector('form');
if(searchForm){
  searchForm.addEventListener('submit', function(e){
    e.preventDefault();
    const input = this.querySelector('input').value;
    alert("Fitur pencarian belum aktif.\nKata kunci: " + input);
  });
}

/* ========= DATABASE MINI ========= */
const books = [
  {id:1,title:"Buku Dasar HTML",author:"Akmal",year:"2022",desc:"Dasar-dasar membuat website HTML.",img:"img.html.jpeg",file:"#"},
  {id:2,title:"Buku Dongeng",author:"Jonathan",year:"2023",desc:"Kumpulan dongeng Nusantara.",img:"img.dongengjonathan.jpeg",file:"#"},
  {id:3,title:"Buku Novel",author:"Adit",year:"2021",desc:"Novel petualangan seru.",img:"img.noveladit.jpeg",file:"#"},
  {id:4,title:"Resep Makanan",author:"Deni",year:"2024",desc:"Resep masakan Nusantara.",img:"img.resepmakandeni.jpeg",file:"#"},
  {id:5,title:"Laskar Pelangi",author:"Andrea Hirata",year:"2005",desc:"Kisah inspiratif dari Belitung.",img:"img.laskarpelangi.jpeg",file:"#"},
  {id:6,title:"Kopral Jono",author:"TBA",year:"2006",desc:"Novel perjuangan dan keberanian.",img:"img.kopraljono.jpeg",file:"#"},
  {id:7,title:"Putri Salju",author:"Anonim",year:"2000",desc:"Dongeng klasik sepanjang masa.",img:"img.putrisalju.jpeg",file:"#"},
  {id:8,title:"Sikurcaci Biru",author:"Anonim",year:"2001",desc:"Dongeng fantasi populer.",img:"img.kurcacibiru.jpeg",file:"#"},
  {id:9,title:"B.J Habibie",author:"TBA",year:"2010",desc:"Biografi tokoh bangsa Indonesia.",img:"img.bjhabiebie.jpeg",file:"#"},
  {id:10,title:"Madilog Tan Malaka",author:"Tan Malaka",year:"1943",desc:"Pemikiran revolusioner.",img:"img.madilogtanmalaka.jpeg",file:"#"},
  {id:11,title:"Habis Gelap Terbitlah Terang",author:"R.A Kartini",year:"1922",desc:"Surat-surat perjuangan perempuan.",img:"img.habisgelapterbitlahterang.jpeg",file:"#"},
  {id:12,title:"Kartini",author:"TBA",year:"1922",desc:"Biografi pahlawan wanita Indonesia.",img:"img.kartini.jpeg",file:"#"}
];

/* ========= Render Detail Buku ========= */
function renderDetail(){
  const container = document.getElementById('detailContainer');
  if(!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const book = books.find(b => b.id === id);

  if(!book){
    container.innerHTML = `<div class="alert alert-danger">Data tidak ditemukan.</div>`;
    return;
  }

  container.innerHTML = `
    <div class="row g-4">
      <div class="col-md-4">
        <img src="${book.img}" class="img-fluid rounded">
      </div>
      <div class="col-md-8">
        <h2>${book.title}</h2>
        <p><strong>📌 Pengarang:</strong> ${book.author}</p>
        <p><strong>📅 Tahun:</strong> ${book.year}</p>
        <p>${book.desc}</p>

        <a href="${book.file}" class="btn btn-primary">
          <i class="fa-solid fa-download"></i> Unduh Buku
        </a>

        <a href="buku.html" class="btn btn-secondary ms-2">
          ← Kembali 
        </a>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", renderDetail);
document.documentElement.style.scrollBehavior = "smooth";
