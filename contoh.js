 const product = ["laptop", "mouse", "keyboard"]

product [0] = "edit laptop"
console.log(product[0]);


let product1 = ["Laptop", "HP", "Tablet"]

product1.forEach(function ubahdata(a, b, c) {
    product1[b] = "edit " + a
    console.table(c)
})

function ubahdata (a,b,c){
    c[b] = "edit " + a
}
console.table(product1)


product.forEach(function(a,b,c){
c.push ("edit " + a)
})
console.table(product)

let harga = [10000, 20000, 30000]

let hargadiskon = harga.map(function(a) {
    return a * 0.9   
})
console.log(hargadiskon)

let penjualan = [100, 200, 300, 400, 500]
let totalpenjualan = penjualan.reduce(function(a,b,c,d) {
    return d
})
console.log(totalpenjualan)

let penjualan1 = [6, 4, 3, 2, 1, 6, 15]
let totalpenjualan1 = penjualan1.reduce(function(a,b,c,d) {
    console.log(`${c}, ${a} + ${b}, ${d} = ${a + b} | ${d}`);
    return a + b
},1)
console.log(totalpenjualan1)

console.table({
    Tugas:"Silahkan Explorasi Metode Metode ini",
    Tugas_1:"Inisialisai Ulang Array By Index",
    Tugas_2:"Pahami .push()" ,
    Tugas_3:"Pahami .pop()",
    Tugas_4:"Pahami .shift()",
    Tugas_5:"Pahami .unshift()",
    Tugas_6:"Pahami .splice()",
    Tugas_7:"Pahami .slice()",
    Tugas_8:"Pahami .map()",
    Tugas_9:"Pahami .forEach()",
    Tugas_10:"Pahami .indexOf()",
    Tugas_11:"Pahami .includes()",
    Tugas_12:"Pahami .concat()",
    Tugas_13:"Pahami .join()",
    Tugas_14:"Pahami .reverse()",
    Tugas_15:"Pahami .sort()",
    Tugas_16:"Pahami .filter()",
    Tugas_17:"Pahami .reduce()",
    Tugas_18:"Pahami .find()",
    Tugas_19:"Pahami .some()",
    Tugas_20:"Pahami .every()",
    Tugas_21:"Pahami .findIndex()",
    Tugas_22:"Pahami .flat()",
    Tugas_23:"Pahami .flatMap()",
    Tugas_24:"Pahami Spread [...buah, ...sayur,]",
    Tugas_25:"Pahami Destructuring Array",
})

// .findIndex
let angka = [5, 8, 12, 20];
let hasil = angka.findIndex(function(el) {
  return el > 10;
});
console.log(hasil); //outputnya 2 (karena "angka[2] = 12" adalah angka pertama yang memenuhi syarat)
// fungsinya: indeks pertama dari elemen array yang memenuhi kondisi 
let angka1 = [3, 6, 9, 12, 15];
let hasil1 = angka1.findIndex(function(P) {
  return P % 2 !== 0;
});
console.log(hasil1);
// outputnya = 0, karena index ke 0 adalah 3(memenuhi syarat)

// .flat
let suku = ["jawa", ["medan", "sunda", ["batak", "bugis"]]]
console.log(suku.flat(1));
// menggabungkan beberapa Array menjadi satu kesatuan (hanya sampai index ke 1)
// output = ['jawa', 'medan', 'sunda', Array(2)]
console.log(suku.flat(Infinity));
// menggabungkan beberapa Array menjadi satu kesatuan (Array yang digabungkan sampai akhir index)
// ['jawa', 'medan', 'sunda', 'batak', 'bugis']

// .flatmap
let angka2 = [1, 2, 3, 4, 5]
console.log(angka2.flatMap(x => [x*2]));
// metode yang digunakan untuk menggabungkan .map() dengan .flat(1) dalam satu langkah

// Spread [...buah, ...sayur,]
let angka3 = [1, 2, 3, 4, 5]
let angka4 = [6, 7, 8, 9, 10]
let gabungan = [...angka3, ...angka4]
console.log(gabungan);
// m“menyebarkan” elemen dari array, object, atau string. dan bisa dibuka didalam elemen lain
let angka5 = [5, 10, 15];
function tambah(x, y, z) {
  return x + y + z;
}
console.log(tambah(...angka5)); //output = 30









