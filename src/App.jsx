import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    person: {
      fullName: 'Ada Lovelace',
      bio: "Ada Lovelace was a mathematician and writer known for her work on Charles Babbage's Analytical Engine.",
      imgSrc:
        'https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg',
      profession: 'Mathematician',
    },
    shows: false,
    secondsSinceMount: 0,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMount: prevState.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, secondsSinceMount } = this.state;

    return (
      <div className="App">
        <main className="profile-container">
          <h1>React State Checkpoint</h1>

          <button type="button" onClick={this.toggleProfile}>
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <section className="profile-card">
              <img src={person.imgSrc} alt={person.fullName} />
              <div>
                <h2>{person.fullName}</h2>
                <p>{person.bio}</p>
                <h3>{person.profession}</h3>
              </div>
            </section>
          )}

          <p className="timer">
            Time since component mounted: {secondsSinceMount} seconds
          </p>
        </main>
      </div>
    );
  }
}

export default App;
