function Book(title, author, pages, isAvailable) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isAvailable = isAvailable;
}

Book.prototype.info = function() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.isAvailable ? 'available' : 'not available'}`;
};

const book1 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
const book2 = new Book('1984', 'George Orwell', 328, false);


const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
	res.send(book1.info());
});

app.listen(PORT, () => {
	console.log(`Server is running on port http://localhost:${PORT}`);
});

