//     Tugas_8:"Pahami .map()",
//     Tugas_9:"Pahami .forEach()",
//     Tugas_10:"Pahami .indexOf()",
//     Tugas_11:"Pahami .includes()",
//     Tugas_12:"Pahami .concat()",
//     Tugas_13:"Pahami .join()",
//     Tugas_14:"Pahami .reverse()",
//     Tugas_15:"Pahami .sort()",
//     Tugas_16:"Pahami .filter()",
//     Tugas_17:"Pahami .reduce()",
//     Tugas_18:"Pahami .find()",
//     Tugas_19:"Pahami .some()",
//     Tugas_20:"Pahami .every()",
//     Tugas_21:"Pahami .findIndex()",
//     Tugas_22:"Pahami .flat()",
//     Tugas_23:"Pahami .flatMap()",

// buming memiliki beberapa data. dan dia ingin mengutak atik data tersebut. 
let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// dia ingin mengkali duakan semua nilai tersebut
let kali2 = angka.map(x => x * 2)
console.table(kali2)

// dia ingin melakukan looping dan menambahkan kata kepada semua data
angka.forEach(function(a,b,c){
    c[b] = ("edit " + a)  
})
console.log(angka)

// dia ingin mencari angka 7 ada di index berapa
let angka1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let cari = angka1.indexOf(7)
console.log(cari)

//dia ingin mencari tahu apakaj data 10 dan 11 ada didalam data atau tidak
let menentukan = angka1.includes(10)
console.log(menentukan)
menentukan = angka1.includes(11)
console.log(menentukan)

//Buming mendapatkan sebuah data baru dari temannya Teddy. lalu Buming ingin menggabungkan kedua data tersebut
let Teddy = [11, 12, 13, 14, 15]
let gabung = angka1.concat(Teddy)
console.table(gabung)

// Buming bosan dengan data yang monoton. Ia berpikiran untuk memmodifikasi data yang ia punya (tanpa memasukan data Teddy)
let modif = angka1.join("---")
console.log(modif)

// Buming makin iseng, dia mau mencoba memutarbalikan data yang ia punya beserta punya Teddy
let balik = gabung.reverse()
console.table(balik)

// Buming mendapat tugas dari Owi. ia harus mengurutkan data yang diberikan oleh Owi
let Owii = ["mulyani", "bahlil", "budirie", "sahroni"]
let urut = Owii.sort()
console.log(urut)

// dari semua data yang ia miliki sekarang, ia ingin mensortir angka yang ganjil saja
let ganjil = angka1.filter(x => x % 2 !== 0)
console.table(ganjil)

// Buming mendapat ide baru lagi. Ia ingin menggabungkan semua data yang ia punya menjadi satu
let total = angka1.reduce((a,b) => a + b)
console.log(total)

// Buming lupa akan suatu hal. ia diberi tugas oleh Owi yaitu menemukan sebuah cara untuk mendapatkan angka pertama yang berada di atas 5
let cari1 = angka1.find(x => x > 5)
console.log(cari1)

// Buming ingin menetukan apakah angka yang ia punya semuanya lebih besar dari 0 dan ada yang di atas 10
let tentu = angka1.some(x => x > 10)
console.log(tentu)

let tentukan = angka1.every(x => x > 0)
console.log(tentukan)

//Buming ingin tahu di Index berapa pada datanya, angka berapa yang diatas 8
let cari2 = angka1.findIndex(x => x > 8)
console.log(cari2)

// tiba-tiba Buming diberi tantangan oleh temannya Tretan. kalau dia bisa menggabungkan semua data yang dimiliki oleh Tretan. maka ia mendapatkan mobilnya Tretan
let Tretan = [16, 17, 18, 19, 20, [21, 22, 23, 24, 25,[26, 27, 28, 29, 30,[ 31, 32, 33, 34, 35,]]]]
console.log(Tretan.flat(Infinity));
// dan Buming mendapatkan mobilnya Tretan

// Tretan tidak puas dengan kekelahannya. ia memberi tantangan kedua kepada Buming yaitu harus mengkali duakan semua data yang dimiliki oleh Tretan dan menjumlahkannya jadi satu kesatuan
let hasil = Tretan
  .flat(Infinity)
  .flatMap(x => [x, x * 2]) 
  .reduce((a, b) => a + b);

console.log(hasil);










    
