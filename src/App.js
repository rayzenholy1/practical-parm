import React, { Component } from "react";
import "./styles.css";

// 1. Класовий компонент форми для додавання нотатки
class NoteForm extends Component {
  constructor(props) {
    super(props);
    // Ініціалізація стану форми
    this.state = {
      title: "",
      description: "",
      tags: "",
    };
  }

  // Обробка змін в полях вводу
  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  // Обробка відправки форми
  handleSubmit = (e) => {
    e.preventDefault();
    // Валідація: не додавати порожні нотатки
    if (this.state.title.trim() === "") return;

    // Передаємо дані "нагору" в компонент App
    this.props.addNote(this.state);

    // Очищаємо форму
    this.setState({
      title: "",
      description: "",
      tags: "",
    });
  };

  render() {
    return (
      <form className="note-form" onSubmit={this.handleSubmit}>
        <h3>Додати нотатку</h3>
        <input
          type="text"
          name="title"
          placeholder="Назва нотатки"
          value={this.state.title}
          onChange={this.handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Опис нотатки"
          value={this.state.description}
          onChange={this.handleChange}
          rows="3"
        />
        <input
          type="text"
          name="tags"
          placeholder="Теги (через кому)"
          value={this.state.tags}
          onChange={this.handleChange}
        />
        <button type="submit">Додати</button>
      </form>
    );
  }
}

// 2. Класовий компонент для відображення списку
class NoteList extends Component {
  render() {
    const { notes } = this.props;

    return (
      <div className="note-list">
        <h3>Список нотаток</h3>
        {notes.length === 0 ? (
          <p>Нотаток поки немає.</p>
        ) : (
          notes.map((note, index) => (
            <div key={index} className="note-item">
              <h4>{note.title}</h4>
              <p>{note.description}</p>
              <span className="note-tags">
                <strong>Теги:</strong> {note.tags}
              </span>
            </div>
          ))
        )}
      </div>
    );
  }
}

// 3. Головний класовий компонент App
export default class App extends Component {
  constructor(props) {
    super(props);
    // Стан головного компонента (масив нотаток)
    this.state = {
      notes: [],
    };
  }

  // Метод додавання нової нотатки в масив
  handleAddNote = (newNote) => {
    this.setState((prevState) => ({
      notes: [...prevState.notes, newNote],
    }));
  };

  render() {
    return (
      <div className="App">
        <h1>Note App (Class Components)</h1>
        <NoteForm addNote={this.handleAddNote} />
        <hr />
        <NoteList notes={this.state.notes} />
      </div>
    );
  }
}
