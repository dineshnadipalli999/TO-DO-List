import { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const saveBook = () => {
    if (name === "" || price === "") return;

    if (editIndex !== null) {
      const updatedBooks = [...books];
      updatedBooks[editIndex] = { name, price };
      setBooks(updatedBooks);
      setEditIndex(null);
    } else {
      setBooks([...books, { name, price }]);
    }

    setName("");
    setPrice("");
  };

  
  const deleteBook = (index) => {
    setBooks(books.filter((_, i) => i !== index));
  };


  const editBook = (index) => {
    setName(books[index].name);
    setPrice(books[index].price);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>📚 Book List CRUD</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Book Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={saveBook}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Book Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="3">No books available</td>
            </tr>
          ) : (
            books.map((book, index) => (
              <tr key={index}>
                <td>{book.name}</td>
                <td>₹{book.price}</td>
                <td>
                  <button className="edit" onClick={() => editBook(index)}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteBook(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
