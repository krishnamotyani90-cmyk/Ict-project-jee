var sampleBooks = [
    { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: 250, quantity: 15 },
    { title: "The Alchemist", author: "Paulo Coelho", price: 299, quantity: 20 },
    { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", price: 499, quantity: 25 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", price: 350, quantity: 12 },
    { title: "1984", author: "George Orwell", price: 280, quantity: 18 },
    { title: "Animal Farm", author: "George Orwell", price: 199, quantity: 22 },
    { title: "Pride and Prejudice", author: "Jane Austen", price: 250, quantity: 10 },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 220, quantity: 14 },
    { title: "The Diary of a Young Girl", author: "Anne Frank", price: 260, quantity: 9 },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 350, quantity: 30 },
    { title: "Atomic Habits", author: "James Clear", price: 499, quantity: 40 },
    { title: "The God of Small Things", author: "Arundhati Roy", price: 399, quantity: 8 },
    { title: "Let Us C", author: "Yashavant Kanetkar", price: 450, quantity: 20 },
    { title: "Godan", author: "Munshi Premchand", price: 180, quantity: 11 },
    { title: "Gitanjali", author: "Rabindranath Tagore", price: 150, quantity: 13 },
    { title: "The Discovery of India", author: "Jawaharlal Nehru", price: 450, quantity: 6 },
    { title: "My Experiments with Truth", author: "Mahatma Gandhi", price: 199, quantity: 9 },
    { title: "Malgudi Days", author: "R.K. Narayan", price: 230, quantity: 12 },
    { title: "Ikigai", author: "Hector Garcia and Francesc Miralles", price: 299, quantity: 17 },
    { title: "The Little Prince", author: "Antoine de Saint-Exupery", price: 199, quantity: 19 },
    { title: "Sapiens", author: "Yuval Noah Harari", price: 550, quantity: 16 },
    { title: "The Psychology of Money", author: "Morgan Housel", price: 399, quantity: 24 },
    { title: "Think and Grow Rich", author: "Napoleon Hill", price: 250, quantity: 21 },
    { title: "The Monk Who Sold His Ferrari", author: "Robin Sharma", price: 280, quantity: 15 },
    { title: "The Kite Runner", author: "Khaled Hosseini", price: 399, quantity: 10 },
    { title: "The Lord of the Rings", author: "J.R.R. Tolkien", price: 799, quantity: 7 }
];

var books = JSON.parse(localStorage.getItem("books"));
if (books == null) {
    books = sampleBooks.slice();
    saveToStorage();
}

var editIndex = -1;

function saveToStorage() {
    localStorage.setItem("books", JSON.stringify(books));
}

function showBooks() {
    var search = document.getElementById("search").value.toLowerCase();
    var list = document.getElementById("bookList");
    var shown = 0;
    list.innerHTML = "";

    for (var i = 0; i < books.length; i++) {
        var b = books[i];
        if (b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search)) {
            var row = list.insertRow();
            row.insertCell().textContent = b.title;
            row.insertCell().textContent = b.author;
            row.insertCell().textContent = "Rs " + b.price;

            var qty = row.insertCell();
            qty.textContent = b.quantity;
            if (Number(b.quantity) < 10) {
                qty.className = "low";
            }

            row.insertCell().innerHTML =
                '<button class="editButton" onclick="editBook(' + i + ')">Edit</button>' +
                '<button class="delete" onclick="deleteBook(' + i + ')">Delete</button>';
            shown++;
        }
    }

    document.getElementById("total").textContent = books.length;

    if (shown == 0) {
        document.getElementById("emptyMessage").style.display = "block";
    } else {
        document.getElementById("emptyMessage").style.display = "none";
    }
}

function saveBook() {
    var title = document.getElementById("title").value.trim();
    var author = document.getElementById("author").value.trim();
    var price = document.getElementById("price").value;
    var quantity = document.getElementById("quantity").value;

    if (title == "" || author == "" || price == "" || quantity == "") {
        alert("Please fill all fields");
        return;
    }
    if (price < 0 || quantity < 0) {
        alert("Price and quantity cannot be negative");
        return;
    }

    var book = { title: title, author: author, price: Number(price), quantity: Number(quantity) };

    if (editIndex == -1) {
        books.unshift(book);
    } else {
        books[editIndex] = book;
    }

    saveToStorage();
    clearForm();
    document.getElementById("search").value = "";
    showBooks();
    document.getElementById("catalog").scrollIntoView();
}

function editBook(i) {
    document.getElementById("title").value = books[i].title;
    document.getElementById("author").value = books[i].author;
    document.getElementById("price").value = books[i].price;
    document.getElementById("quantity").value = books[i].quantity;
    editIndex = i;
    document.getElementById("formTitle").textContent = "Edit Book";
    document.getElementById("saveButton").textContent = "Update Book";
    document.getElementById("add").scrollIntoView();
}

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
    editIndex = -1;
    document.getElementById("formTitle").textContent = "Add New Book";
    document.getElementById("saveButton").textContent = "Add Book";
}

function deleteBook(i) {
    if (confirm("Delete this book?")) {
        books.splice(i, 1);
        saveToStorage();
        showBooks();
    }
}

function resetBooks() {
    if (confirm("This will remove your changes and bring back the sample books. Continue?")) {
        books = sampleBooks.slice();
        saveToStorage();
        showBooks();
    }
}

function checkContactForm(event) {
    event.preventDefault();

    var name = document.getElementById("contactName").value.trim();
    var email = document.getElementById("contactEmail").value.trim();
    var message = document.getElementById("contactMessage").value.trim();
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    var allGood = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    if (name.length < 2) {
        document.getElementById("nameError").textContent = "Please enter your name (at least 2 letters).";
        allGood = false;
    }
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email like name@example.com.";
        allGood = false;
    }
    if (message.length < 10) {
        document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
        allGood = false;
    }

    if (allGood) {
        document.getElementById("successMessage").textContent = "Thank you, " + name + "! Your message has been sent.";
        document.getElementById("contactForm").reset();
    }
}

document.getElementById("search").addEventListener("keyup", showBooks);
document.getElementById("saveButton").addEventListener("click", saveBook);
document.getElementById("clearButton").addEventListener("click", clearForm);
document.getElementById("resetButton").addEventListener("click", resetBooks);
document.getElementById("contactForm").addEventListener("submit", checkContactForm);

showBooks();
