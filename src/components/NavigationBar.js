import React from "react";

function NavigationBar() {
  return (
    <div className="navigation-bar">
      <button>УТТ</button> {/* a. Вибір перекладу */}
      <button>New Window</button> {/* b. Кнопка нового вікна */}
      <button>Learn</button> {/* v. Кнопка навчання */}
      <button>Search</button> {/* g. Пошук у перекладі */}
      <button>←</button> {/* d. Назад по історії */}
      <button>→</button> {/* d. Вперед по історії */}
      <button>⋮</button> {/* e. Головне меню */}
    </div>
  );
}
//Потрібно створити svg іконки для всіх кнопок
export default NavigationBar;
