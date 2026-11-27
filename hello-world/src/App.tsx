import { useState } from "react";

function CharacterForm(){
  const [nazwaPostaci, setNazwaPostaci] = useState("");
  const [rasa, setRasa] = useState("wybierzOpcje");
  const [klasa, setKlasa] = useState("wybierzOpcje");
  const [poziom, setPoziom] = useState(1);
  const [opis, setOpis] = useState("");
  const [czyPostacPubliczna, setCzyPostacPubliczna] = useState(true);
  function obslugaWyslaniaFormularza(event){
    event.preventDefault();
  }

  // function walidacjaDanych(){
  //   if()
  // }
  return(
    <div>
      <form onSubmit={(e)=>obslugaWyslaniaFormularza(e)}>
        <label htmlFor="postac" >Imię postaci:</label>
        <input type="text" id="postac" value={nazwaPostaci} onChange={ (e) => setNazwaPostaci(e.target.value)}/><br/>
        <label htmlFor="rasa">Rasa</label>
        <select id="rasa" value={rasa} onChange={ (e) => setRasa(e.target.value)}>
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="czlowiek">Człowiek</option>
          <option value="elf">Elf</option>
          <option value="krasnolud">Krasnolud</option>
          <option value="ork">Ork</option>
        </select><br/>
        <label htmlFor="klasa">Klasa:</label>
        <select id="klasa" value={klasa} onChange={ (e) => setKlasa(e.target.value)}>
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="wojownik">Wojownik</option>
          <option value="mag">Mag</option>
          <option value="lucznik">Łucznik</option>
        </select><br/>
        <label htmlFor="poziom">Poziom:</label>
        <input type="number" id="poziom" value={poziom} onChange={ (e) => setPoziom(Number(e.target.value))}/><br/>
        <label htmlFor="opis">Opis:</label>
        <textarea id="opis" value={opis} onChange={ (e) => setOpis(e.target.value)}></textarea><br/>
        <label htmlFor="publiczna">Postać publiczna</label>
        <input type="checkbox" id="publiczna" checked={czyPostacPubliczna} onChange={(e) => setCzyPostacPubliczna(e.target.checked)}/><br/>
        <input type="submit" value="Stwórz postać" />
      </form>
    </div>
  )
}

function App() {
  return(
    <div>
      <CharacterForm/>
    </div>
  )
}
export default App;
