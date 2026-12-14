import React from 'react';

export const generateStaticParams = async() => {
    const res = await fetch('http://localhost:5000/books');
    const books = await res.json();

    return books.slice(0,3).map(book => ({booksId: book.id}))

}

const BookDetailsPage = async({params}) => {
    const {bookId} = await params;
    const res = await fetch (`http://localhost:5000/books/${bookId}`);
    const book = await res.json();

    return (
        <div>
            <h2>Book Details:</h2>
            <h3>Title: {book.title}</h3>
            <p>Description</p>
            <p>Author: {book.author}</p>
            <p>Price:${book.price}</p>
            </div>
      
    );
};

export default BookDetailsPage;