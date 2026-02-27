function Book({ book, onUpdateShelf }) {
  const title = book.title ?? "";
  const authors = Array.isArray(book.authors) ? book.authors.join(", ") : "";
  const coverUrl = book.imageLinks?.thumbnail ?? "";
  const shelf = book.shelf ?? "none";

  return (
    <li>
      <div className="book">
        <div className="book-top">
          <div
            className="book-cover"
            style={{
              width: 128,
              height: 193,
              backgroundImage: `url("${coverUrl}")`,
            }}
          ></div>
          <div className="book-shelf-changer">
            <select
              value={shelf}
              onChange={(event) => onUpdateShelf(book, event.target.value)}
            >
              <option value="move" disabled>
                Move to...
              </option>
              <option value="currentlyReading">Currently Reading</option>
              <option value="wantToRead">Want to Read</option>
              <option value="read">Read</option>
              <option value="none">None</option>
            </select>
          </div>
        </div>
        <div className="book-title">{title}</div>
        <div className="book-authors">{authors}</div>
      </div>
    </li>
  );
}

export default Book;
