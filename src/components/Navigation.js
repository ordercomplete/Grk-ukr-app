import React from "react";
import "./Navigation.css"; // Стилі для сітки

function Navigation() {
  // Тимчасовий список книг (замінимо на дані з JSON пізніше)
  const books = [
    { id: "GEN", title: "Буття" },
    { id: "MAT", title: "Матвій" },
    { id: "1EZR", title: "1 Ездра" },
    { id: "TOB", title: "Товит" },
    // Додайте інші книги за потреби
  ];

  return (
    <div className="navigation-grid">
      {books.map((book) => (
        <div key={book.id} className="book-rect">
          {book.title}
        </div>
      ))}
    </div>
  );
}

export default Navigation;
