import React, { useState } from "react";

function CharacterForm(){
  const [nazwaPostaci, ustawNazwaPostaci] = useState("");
  const [rasa, ustawRasa] = useState("wybierzOpcje");
  const [klasa, ustawKlasa] = useState("wybierzOpcje");
  const [poziom, ustawPoziom] = useState(1);
  const [opis, ustawOpis] = useState("");
  const [czyPostacPubliczna, ustawCzyPostacPubliczna] = useState(true);
  const [poprawnieWypelnioneKontrolki, ustawPoprawnieWypelnioneKontrolki] = useState({"nazwa":true, "rasa": true, "klasa": true, "poziom":true, "opis":true })
  function obslugaWyslaniaFormularza(event:React.ChangeEvent){
    event.preventDefault();
    walidacjaDanych()
    
  }
  console.log(poprawnieWypelnioneKontrolki)
  function walidacjaDanych(){
    const nowyObiektPoprawnosci = {...poprawnieWypelnioneKontrolki}

    nazwaPostaci.length >= 3 && nazwaPostaci.length <= 20 ? nowyObiektPoprawnosci.nazwa = true : nowyObiektPoprawnosci.nazwa = false;
    
    
    rasa != "wybierzOpcje" ? nowyObiektPoprawnosci.rasa = true : nowyObiektPoprawnosci.rasa = false;
    klasa != "wybierzOpcje" ? nowyObiektPoprawnosci.klasa = true : nowyObiektPoprawnosci.klasa = false;
  opis.length <= 200 ? nowyObiektPoprawnosci.opis = true : nowyObiektPoprawnosci.opis = false;
  poziom >= 1 && poziom <= 100 ? nowyObiektPoprawnosci.poziom = true : nowyObiektPoprawnosci.poziom = false;
    console.log(nowyObiektPoprawnosci)
    ustawPoprawnieWypelnioneKontrolki({...nowyObiektPoprawnosci})
  }
  return(
    <div>
      <form onSubmit={(e)=>obslugaWyslaniaFormularza(e)}>
        <label htmlFor="postac" >Imię postaci:</label>
        <input type="text" id="postac" value={nazwaPostaci} onChange={ (e) => ustawNazwaPostaci(e.target.value)}/><br/> {!poprawnieWypelnioneKontrolki.nazwa && <p>Nazwa musi zawierać co najmenij 3 znaki i maksymalnie 20</p>}
        <label htmlFor="rasa">Rasa</label>
        <select id="rasa" value={rasa} onChange={ (e) => ustawRasa(e.target.value)}> 
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="czlowiek">Człowiek</option>
          <option value="elf">Elf</option>
          <option value="krasnolud">Krasnolud</option>
          <option value="ork">Ork</option>
        </select><br/> {!poprawnieWypelnioneKontrolki.rasa && <p>Musisz wybrać jakąś rasę</p>}
        <label htmlFor="klasa">Klasa:</label>
        <select id="klasa" value={klasa} onChange={ (e) => ustawKlasa(e.target.value)}>
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="wojownik">Wojownik</option>
          <option value="mag">Mag</option>
          <option value="lucznik">Łucznik</option>
        </select><br/> {!poprawnieWypelnioneKontrolki.klasa && <p>Musisz wybrać jakąś klasę</p>}
        <label htmlFor="poziom">Poziom:</label>
        <input type="number" id="poziom" value={poziom} onChange={ (e) => ustawPoziom(Number(e.target.value))}/><br/> {!poprawnieWypelnioneKontrolki.poziom && <p>Poziom mus być co najmenij 1 maksymalnie 100</p>}
        <label htmlFor="opis">Opis:</label>
        <textarea id="opis" value={opis} onChange={ (e) => ustawOpis(e.target.value)}></textarea><br/> {!poprawnieWypelnioneKontrolki.opis && <p>Opis może zawierać maksymalnie 200 znakow</p>}
        <label htmlFor="publiczna">Postać publiczna</label>
        <input type="checkbox" id="publiczna" checked={czyPostacPubliczna} onChange={(e) => ustawCzyPostacPubliczna(e.target.checked)}/><br/>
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
