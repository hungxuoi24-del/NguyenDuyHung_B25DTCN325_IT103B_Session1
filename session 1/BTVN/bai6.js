let nameBook = prompt("Nhập tên sách: ");
let numericalOrder = Number(prompt("Nhập số thứ tự: "));
console.log(`Tên sách gốc: ${nameBook}
    Mã sách sau chuẩn hóa LIB-${nameBook.trim().toUpperCase()}-${numericalOrder}`);