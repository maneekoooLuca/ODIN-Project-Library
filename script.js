const myLibrary = [];

function Book(title, author, read) {
    this.title = title;
    this.author = author;
    this.read = read;
}

const toggleReadStatus = (book) => {
    

    book.read = !book.read;

    console.log(book.read);
}


const book1 = new Book(
    "Harry Potter",
    "J.K. Rowling",
    true
);


myLibrary.push(book1);

const book2 = new Book(
    "The Hobbit",
    "Tolkien",
    false
);

myLibrary.push(book2);

console.log(myLibrary);

const newBookBtn = document.getElementById("new-book-btn");

newBookBtn.addEventListener("click", () => {

    const newBook = new Book(
        "Atomic Habits",
        "James Clear",
        false
    );

    myLibrary.push(newBook);

    console.log(myLibrary);

    displayBooks();

});

function displayBooks() {
    const bookList = document.getElementById("book-list");

    bookList.innerHTML = "";

    myLibrary.forEach(book => {
        const p = document.createElement("p");

        p.textContent = `${book.title} - ${book.author} - ${book.read ? "Read" : "Not Read"}`;
       
       const readBtn = document.createElement("button");
        readBtn.textContent = "Toggle Read";

        readBtn.addEventListener("click", () => {
            toggleReadStatus(book);
            displayBooks();
        });

        bookList.appendChild(p);
        bookList.appendChild(readBtn);
        });
}

displayBooks();

const addBookBtn = document.getElementById("add-btn");

addBookBtn.addEventListener("click", () => {

    const newBook = new Book(
        document.getElementById("title").value,
        document.getElementById("author").value
    );

    myLibrary.push(newBook);

    console.log(myLibrary);

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";

    displayBooks();

});

const ReadBtn = document.getElementById("read-btn");

