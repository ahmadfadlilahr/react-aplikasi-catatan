import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
      maxTitleLength: 50
    };

    this.onTitleChangeHandler = this.onTitleChangeHandler.bind(this);
    this.onBodyChangeHandler = this.onBodyChangeHandler.bind(this);
    this.onSubmitHandler = this.onSubmitHandler.bind(this);
  }

  onTitleChangeHandler(event) {
    const title = event.target.value;
    if (title.length <= this.state.maxTitleLength) {
      this.setState({ title });
    }
  }

  onBodyChangeHandler(event) {
    this.setState({ body: event.target.value });
  }

  onSubmitHandler(event) {
    event.preventDefault();
    if (this.state.title.trim() && this.state.body.trim()) {
      this.props.onAddNote(this.state);
      this.setState({ title: '', body: '' });
    }
  }

  render() {
    const remainingChars = this.state.maxTitleLength - this.state.title.length;

    return (
      <div className="note-input">
        <h2>Buat Catatan</h2>
        <form onSubmit={this.onSubmitHandler}>
          <p className="note-input__title__char-limit">
            Sisa karakter: {remainingChars}
          </p>
          <input
            type="text"
            className="note-input__title"
            placeholder="Judul catatan..."
            value={this.state.title}
            onChange={this.onTitleChangeHandler}
            required
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini..."
            value={this.state.body}
            onChange={this.onBodyChangeHandler}
            rows="10"
            required
          />
          <button type="submit">Tambah</button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
