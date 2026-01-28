let bookTitle = prompt("Nhập tên sách:");
let name = prompt("Nhập tên giả:");
let yearOfPublication = prompt("Năm xuất bản:");
let price = Number(prompt("Nhập giá tiền 1 cuốn:"));
let quantity = Number(prompt("Số lượng nhập kho:"));

bookTitle = bookTitle.trim().toUpperCase();

name = name.toUpperCase();

let authorName = name.slice(0, 3);
let randomNumber = Math.floor(Math.random() * 1000) + 1;

let idBook = `${authorName}${yearOfPublication}-${randomNumber}`;

let ageBook = 2026 - yearOfPublication;
let value = price * quantity;

let shelfNumber = Math.floor(Math.random() * 10) + 1;

console.log(`---PHIẾU NHẬP KHO---
Mã sách: ${idBook}
Tên sách: ${bookTitle}
Tác giả: ${name}
Năm xuất bản: ${yearOfPublication}
Tuổi sách: ${ageBook}
Tổng giá trị: ${value}
Ngăn kệ gợi ý: ${shelfNumber}`);


