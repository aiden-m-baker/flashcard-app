//import { useState } from 'react'
import Card from "./elements/Card";
import ImportButton from "./elements/ImportButton";
import './App.css'

function App() {
  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card key={1} id={1}></Card>
          <div id="card-controls">
            <button className="button-default">Previous</button>
            <p>1 / 1</p>
            <button className="button-default">Next</button>
            <br />
            <button className="button-default">Shuffle</button>
          </div>
        </div>
      </section>

      <section id="deck-controls">
        <ImportButton></ImportButton>
        <button className="button-default">Export</button>
      </section>
    </>
  )
}

export default App
