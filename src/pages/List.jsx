import { Link } from "react-router-dom";
import Book from "../components/Book";

const shelves = [
  {
    key: "currentlyReading",
    title: "Currently Reading",
  },
  {
    key: "wantToRead",
    title: "Want to Read",
  },
  {
    key: "read",
    title: "Read",
  },
];

function List({ books, onUpdateShelf }) {
  return (
    <div className="list-books">
      <div className="list-books-title">
        <h1>MyReads</h1>
      </div>
      <div className="list-books-content">
        <div>
          {shelves.map((shelf) => (
            <div className="bookshelf" key={shelf.title}>
              <h2 className="bookshelf-title">{shelf.title}</h2>
              <div className="bookshelf-books">
                <ol className="books-grid">
                  {(books ?? [])
                    .filter((book) => book.shelf === shelf.key)
                    .map((book) => (
                      <Book
                        key={book.id}
                        book={book}
                        onUpdateShelf={onUpdateShelf}
                      />
                    ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="open-search">
        <Link to="/search">Add a book</Link>
      </div>
    </div>
  );
}

export default List;
