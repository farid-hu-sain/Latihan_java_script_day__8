    // Tugas_24:"Pahami Spread [...buah, ...sayur,]",
    // Tugas_25:"Pahami Destructuring Array",

let buah = ["anggur", "strawberry", "naga"]
let angka = [1, 2, 3, 4, 5]
let gabungan = [...buah, ...angka]
console.log(gabungan)

let [x, y, z, a, n] = angka
console.log(x, y, z, a, n);

