/* v4.81: layar terlalu lebar. Batasi lebar konten supaya tidak melar di desktop, tablet, dan HP landscape.
   Dimuat PALING AKHIR di build.js. Untuk membatalkan: hapus 'extra81.css' dari daftar CSS di build.js lalu node build.js. */

/* Desktop / tablet lebar: kolom konten lebih ramping (sebelumnya 1040px / 1180px), tetap di tengah area kanan sidebar. */
@media (min-width:768px) and (min-height:521px){
:root{--cw:880px}
#v>*{max-width:100%}
.hero{height:230px}
.gg{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
.srch{max-width:100%}
}
@media (min-width:1500px){:root{--cw:960px}}

/* HP landscape: konten tidak melebar sepanjang layar, ditengahkan di sebelah rel menu. */
@media (orientation:landscape) and (max-height:520px){
#v{padding-left:max(calc(var(--sw) + 14px),calc((100% + var(--sw) - 720px)/2));padding-right:max(max(16px,env(safe-area-inset-right)),calc((100% - var(--sw) - 720px)/2))}
#mp{left:max(calc(var(--sw) + 10px),calc((100% + var(--sw) - 720px)/2));right:max(max(10px,env(safe-area-inset-right)),calc((100% - var(--sw) - 720px)/2))}
}

/* Jaga-jaga: tidak ada geser horizontal di halaman. */
html,body{overflow-x:hidden;max-width:100%}
