import { useState } from "react";
import { API_BASE_URL } from "../../config";
import Dialog from "./dialog/Dialog";
import "./AllBookShell.css";

const AllBookShell = (props) => {
  const [showDialog, setShowDialog] = useState(false);
  const [showBook, setShowBook] = useState(true);
  const [book, setBook] = useState(props);

  const showDetails = () => {
    setShowDialog(true);
  };

  const hideDetails = () => {
    setShowDialog(false);
  };

  const updateBook = (updatedBook) => {
    setBook(updatedBook);
  };

  const hideBook = () => {
    setShowBook(false);
  };

  return (
    <>
    {showBook && (
      <article className="book-card-catalogue" onClick={showDetails}>
        <div className="book-cover">
          <img src={`${API_BASE_URL}/images/${book.img_name}`} alt={book.title}/>
          </div>
          
          <div className="book-info">
            <h3>{book.title}</h3>
            <p className="author">By {book.author}</p>
            <p className="book-desc">{book.description}</p>
            <label className="available"><input type="checkbox" checked={!!book.available} disabled readOnly/>Available</label>
          </div>
        </article>
      )}

      {showDialog && (
        <Dialog
          _id={book._id}
          title={book.title}
          author={book.author}
          description={book.description}
          genre={book.genre}
          available={book.available}
          img_name={book.img_name}
          updateBook={updateBook}
          hideBook={hideBook}
          close_dialog={hideDetails}
        />
      )}
    </>
  );
};

export default AllBookShell;