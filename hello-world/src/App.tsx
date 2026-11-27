import React, { useState } from "react";

interface Postac {
  nazwaPostaci: string;
  klasa: string;
  rasa: string;
  poziom: Number;
  opis: string;
  czyPostacPubliczna: boolean;
}

function CharacterForm({ onDodaj }) {
  const [nazwaPostaci, ustawNazwaPostaci] = useState("");
  const [rasa, ustawRasa] = useState("wybierzOpcje");
  const [klasa, ustawKlasa] = useState("wybierzOpcje");
  const [poziom, ustawPoziom] = useState(1);
  const [opis, ustawOpis] = useState("");
  const [czyPostacPubliczna, ustawCzyPostacPubliczna] = useState(true);
  const [poprawnieWypelnioneKontrolki, ustawPoprawnieWypelnioneKontrolki] =
    useState({
      nazwa: true,
      rasa: true,
      klasa: true,
      poziom: true,
      opis: true,
    });
  function obslugaWyslaniaFormularza(event: React.ChangeEvent) {
    event.preventDefault();
    walidacjaDanych();
  }
  function walidacjaDanych() {
    const nowyObiektPoprawnosci = { ...poprawnieWypelnioneKontrolki };

    nazwaPostaci.length >= 3 && nazwaPostaci.length <= 20
      ? (nowyObiektPoprawnosci.nazwa = true)
      : (nowyObiektPoprawnosci.nazwa = false);
    rasa != "wybierzOpcje"
      ? (nowyObiektPoprawnosci.rasa = true)
      : (nowyObiektPoprawnosci.rasa = false);
    klasa != "wybierzOpcje"
      ? (nowyObiektPoprawnosci.klasa = true)
      : (nowyObiektPoprawnosci.klasa = false);
    opis.length <= 200
      ? (nowyObiektPoprawnosci.opis = true)
      : (nowyObiektPoprawnosci.opis = false);
    poziom >= 1 && poziom <= 100 && Number.isInteger(poziom)
      ? (nowyObiektPoprawnosci.poziom = true)
      : (nowyObiektPoprawnosci.poziom = false);
    console.log(nowyObiektPoprawnosci);
    ustawPoprawnieWypelnioneKontrolki({ ...nowyObiektPoprawnosci });
    const czyWszystkieTrue = Object.values(nowyObiektPoprawnosci).every(
      (wartosc) => wartosc === true,
    );
    if (czyWszystkieTrue) {
      onDodaj({ nazwaPostaci, klasa, rasa, poziom, opis, czyPostacPubliczna });
    }
  }
  return (
    <div>
      <form onSubmit={(e) => obslugaWyslaniaFormularza(e)}>
        <label htmlFor="postac">Imię postaci:</label>
        <input
          type="text"
          id="postac"
          value={nazwaPostaci}
          style={{border: poprawnieWypelnioneKontrolki.nazwa ? "1px solid black" : "1px solid red"}}
          onChange={(e) => ustawNazwaPostaci(e.target.value)}
        />
        <br />{" "}
        {!poprawnieWypelnioneKontrolki.nazwa && (
          <p>Nazwa musi zawierać co najmenij 3 znaki i maksymalnie 20</p>
        )}
        <label htmlFor="rasa">Rasa</label>
        <select
          id="rasa"
          value={rasa}
          style={{border: poprawnieWypelnioneKontrolki.rasa ? "1px solid black" : "1px solid red"}}
          onChange={(e) => ustawRasa(e.target.value)}
        >
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="czlowiek">Człowiek</option>
          <option value="elf">Elf</option>
          <option value="krasnolud">Krasnolud</option>
          <option value="ork">Ork</option>
        </select>
        <br />{" "}
        {!poprawnieWypelnioneKontrolki.rasa && <p>Musisz wybrać jakąś rasę</p>}
        <label htmlFor="klasa">Klasa:</label>
        <select
          id="klasa"
          value={klasa}
          style={{border: poprawnieWypelnioneKontrolki.klasa ? "1px solid black" : "1px solid red"}}
          onChange={(e) => ustawKlasa(e.target.value)}
        >
          <option value="wybierzOpcje">wybierz opcje...</option>
          <option value="wojownik">Wojownik</option>
          <option value="mag">Mag</option>
          <option value="lucznik">Łucznik</option>
        </select>
        <br />{" "}
        {!poprawnieWypelnioneKontrolki.klasa && (
          <p>Musisz wybrać jakąś klasę</p>
        )}
        <label htmlFor="poziom">Poziom:</label>
        <input
          type="number"
          id="poziom"
          value={poziom}
          style={{border: poprawnieWypelnioneKontrolki.poziom ? "1px solid black" : "1px solid red"}}
          onChange={(e) => ustawPoziom(Number(e.target.value))}
        />
        <br />{" "}
        {!poprawnieWypelnioneKontrolki.poziom && (
          <p>
            Poziom mus być co najmenij 1 maksymalnie 100 oraz musi być liczba
            całkowitą
          </p>
        )}
        <label htmlFor="opis">Opis:</label>
        <textarea
          id="opis"
          style={{border: poprawnieWypelnioneKontrolki.opis ? "1px solid black" : "1px solid red"}}
          value={opis}
          onChange={(e) => ustawOpis(e.target.value)}
        ></textarea>
        <p>Ilosc znakow: {opis.length}/200</p>
        <br />{" "}
        {!poprawnieWypelnioneKontrolki.opis && (
          <p>Opis może zawierać maksymalnie 200 znakow</p>
        )}
        <label htmlFor="publiczna">Postać publiczna</label>
        <input
          type="checkbox"
          id="publiczna"
          checked={czyPostacPubliczna}
          onChange={(e) => ustawCzyPostacPubliczna(e.target.checked)}
        />
        
        <br />
        <input type="submit" value="Stwórz postać" />
        <input
          type="button"
          value="Wyczyść dane"
          onClick={() => {
            ustawCzyPostacPubliczna(true);
            ustawKlasa("wybierzOpcje");
            ustawPoziom(1);
            ustawRasa("wybierzOpcje");
            ustawNazwaPostaci("");
            ustawOpis("");
            ustawPoprawnieWypelnioneKontrolki({
              nazwa: true,
              rasa: true,
              klasa: true,
              poziom: true,
              opis: true,
            });
          }}
        />
      </form>
    </div>
  );
}

function App() {
  const [listaPostaci, ustawListePostaci] = useState<Postac[]>([]);
  const dodajElement = (noweDane: Postac) => {
    ustawListePostaci((poprzedniaLista) => [...poprzedniaLista, noweDane]);
  };
  console.log(listaPostaci);
  return (
    <div>
      <CharacterForm onDodaj={dodajElement} />
      <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
        {listaPostaci.map((postac, indeks) => (
          <div key={indeks}>
            <h3>Postac : {postac.nazwaPostaci}</h3>
            <p>Klasa: {postac.klasa}</p>
            <p>Rasa: {postac.rasa}</p>
            <p>Poziom: {String(postac.poziom)}</p>
            <p>Klasa: {postac.klasa}</p>
            <p>Opis: {postac.opis}</p>
            <p>{postac.czyPostacPubliczna ? "Publiczna" : "Prywatna"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;
