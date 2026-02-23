import React, { Children } from 'react';
import ReactDom from 'react-dom/client';
import './index.css';
import books from './books';
import Book from './Book';

const BookList = () => {
    const getBook = (id) => {
        const book = books.find((book) => book.id === id);
        console.log(book); 
    };
    // getBook(2);

  return (
   <section className='booklist'> 
   <h1>Amazon Books Best Sellers</h1>
    {books.map((book, index) => {
        const {img, title, author, id} = book;
        // console.log(book);
        return <Book img={img} title={title} author={author} key={id} number={index}/>
        // return <Book {...book} key={id} number={number}/> //its preferable to use spread operartors to render the objects
    })}
   </section> 
  );
}

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(<BookList></BookList>);
