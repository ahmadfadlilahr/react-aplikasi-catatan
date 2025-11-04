import React from 'react';

class SearchBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      keyword: ''
    };

    this.onSearchChangeHandler = this.onSearchChangeHandler.bind(this);
  }

  onSearchChangeHandler(event) {
    const keyword = event.target.value;
    this.setState({ keyword });
    this.props.onSearch(keyword);
  }

  render() {
    return (
      <div className="notes-app__search">
        <input
          type="text"
          placeholder="Cari catatan..."
          value={this.state.keyword}
          onChange={this.onSearchChangeHandler}
        />
      </div>
    );
  }
}

export default SearchBar;
