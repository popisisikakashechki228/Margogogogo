const book = {
    title: "Капитанская дочка",
    author: "А.С. Пушкин",
    year: 1836,
    pages: 130
    
};

delete book.year;

console.log(book.title); 
console.log(book.author); 
console.log(book.year);
console.log(book.pages);