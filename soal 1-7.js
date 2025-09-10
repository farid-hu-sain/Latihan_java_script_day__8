//  Tugas_1:"Inisialisai Ulang Array By Index",
//  Tugas_2:"Pahami .push()" ,
//  Tugas_3:"Pahami .pop()",
//  Tugas_4:"Pahami .shift()",
//  Tugas_5:"Pahami .unshift()",
//  Tugas_6:"Pahami .splice()",
//  Tugas_7:"Pahami .slice()",

// Tugas 1
// Studi Case : si Owo ingin membuat peternakan di  samping rumahnya. dia telah mengurutkan nama nama hewan tersebut.
let binatang = ["ayam", "babi", "kambing", "sapi"]
// Owo ingin melihat prioritas peternakan yang ia telah list
console.log(binatang[0])

// Owo memutuskan untuk tidak memelihara sapi lagi
binatang.pop()
console.log(binatang)

// owo ingin beternak udang, namun karna ia ragu, ia memasukkanya ke list paling akhir
binatang.push("udang")
console.log(binatang)

//dan Owo memutuskan untuk tidak memelihara ayam lagi
binatang.shift()
console.log(binatang)

// owo mlihat peluang ternak ikan dan ingin menambahkan ikan kedalam list prioritasnya
binatang.unshift("ikan")
console.log(binatang)

//Owo melakukan perjanjian dengan Owi, yaitu menukarkan semua babi yang ia punya dengan kodok Owi
binatang.splice(1, 1, "kodok")
console.log(binatang)

// Owo mengalami kerugian pada ternak udangnya dan memmilih untuk berhenti ternak udang
let sisa = binatang.slice(0, 3);
console.log(sisa);



