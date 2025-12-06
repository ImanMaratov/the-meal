import React from 'react';
import { flag } from '../../data/flag';
import { Link } from 'react-router-dom';
import "./Country.css";

const API = "https://www.themealdb.com/images/icons/flags/big/64";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function Country() {
  return (
    <section className="country-section">
      <hr />
      <h1>Browse Country</h1>
      <div className="country-container">
        {flag.map((item) => (
          <Link to={`/flag/${item.name}`} key={item.id}>
            <img src={`${API}/${item.img}.png`} alt={item.name} />
          </Link>
        ))}
      </div>
      <div className="browse-name">
        <h2>Browse By Name</h2>
        <div className="letter-list">
          {LETTERS.map((letter, index) => (
            <React.Fragment key={letter}>
              <Link
                className="letter"
                to={`/letter/${letter.toLowerCase()}`}
              >
                {letter}
              </Link>
              {index !== LETTERS.length - 1 && <span className="divider"> / </span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Country;
