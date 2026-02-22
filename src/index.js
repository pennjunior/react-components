import React, { Children } from 'react';
import ReactDom from 'react-dom/client';
import './index.css';

const books = [
    {
        author: 'Jordan Moore',
        title: 'Interesting Facts for curious minds',
        img: 'https://m.media-amazon.com/images/I/41prob9GGDL._SY445_SX342_FMwebp_.jpg',
        id: 1,
    },
    {
        author: 'Fyodor Dostoevsky',
        title: 'Brothers Karamazov',
        img: 'https://m.media-amazon.com/images/I/61fDVfFDnIL._SY522_.jpg',
        id: 2,
    },
    {
        author: 'Virginia Roberts Giuffre',
        title: 'Nobodys girl',
        img: 'https://m.media-amazon.com/images/I/61KzpshHPZL._SY522_.jpg',
        id: 3,
    },
];

const BookList = () => {
  return (
   <section className='booklist'>   
    {books.map((book) => {
        console.log(book);
        const {img, title, author, id} = book;
        //return <Book {img} {title} {author} key = {id}  />
        return <Book {...book} key={id}/> //its preferable to use spread operartors to render the objects
    })}
   </section> 
  );
}

const Book = (props) => {
    const {img, title, author} = props
    console.log(props);
  return (
    <article className='book'>
      <img src={img} alt={title}/>
      <h1>{title}</h1>
      <h4>{author.toUpperCase()}</h4> 
    </article>
  )
}

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(<BookList></BookList>);
