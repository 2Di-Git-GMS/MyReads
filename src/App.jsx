import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import List from "./pages/List";
import Search from "./pages/Search";
import * as BooksAPI from "./BooksAPI";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    BooksAPI.getAll()
      .then((res) => setBooks(res ?? []))
      .catch((err) => console.error(err));
  }, []);

  const handleUpdateShelf = async (book, nextShelf) => {
    const previousBooks = books;
    const bookExists = books.some((item) => item.id === book.id);
    const updatedBook = { ...book, shelf: nextShelf };

    let nextBooks = [];
    if (nextShelf === "none") {
      nextBooks = books.filter((item) => item.id !== book.id);
    } else if (bookExists) {
      nextBooks = books.map((item) =>
        item.id === book.id ? updatedBook : item
      );
    } else {
      nextBooks = [...books, updatedBook];
    }

    setBooks(nextBooks);

    try {
      await BooksAPI.update(book, nextShelf);
    } catch (err) {
      console.error("Failed to update shelf:", err);
      setBooks(previousBooks);
    }
  };

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={<List books={books} onUpdateShelf={handleUpdateShelf} />}
        />
        <Route
          path="/search"
          element={<Search books={books} onUpdateShelf={handleUpdateShelf} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
