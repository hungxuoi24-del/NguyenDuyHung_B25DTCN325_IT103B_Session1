let nameBook = prompt("Nhập tên sách: ");
let yearOfPublication = Number(prompt("Năm xuất bản của sách: "));
let currentYear = Number(prompt("Nhập năm hiện tại: "));

console.log(`Tên sách: ${nameBook}
    Năm xuất bản: ${yearOfPublication}
    Tuổi của sách: ${currentYear - yearOfPublication}`); 