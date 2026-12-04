import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState } from "react";
interface IGuest {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}
type BledyFormularza = Partial<
  Record<"imieINazwisko" | "email" | "numerTelefonu", string>
>;
function walidujFormularz(dane: IGuest): BledyFormularza {
  const bledy: BledyFormularza = {};
  const indeksSpacji = dane.name.indexOf(" ");
  const indeksMalpy = dane.email.indexOf("@");
  const indeksKropkiWMailu = dane.email.indexOf(".");
  if (dane.name.trim().length < 3) {
    bledy.imieINazwisko = "Imię i nazwisko musi miec co najmneij 3 znaki.";
  }
  if (
    indeksSpacji == -1 ||
    (dane.name.at(0) === dane.name.at(0)?.toLowerCase() ||
      dane.name.at(indeksSpacji + 1) ===
        dane.name.at(indeksSpacji + 1)?.toLocaleLowerCase)
  ) {
    if (bledy.imieINazwisko) {
      bledy.imieINazwisko +=
        "Pierwsza litera imienia i nazwiska powinny być wielką literą.";
    } else {
      bledy.imieINazwisko =
        "Pierwsza litera imienia i nazwiska powinny być wielką literą.";
    }
  }

  if (
    indeksKropkiWMailu == -1 ||
    indeksMalpy == -1 ||
    indeksKropkiWMailu < indeksMalpy ||
    indeksKropkiWMailu == dane.email.length ||
    indeksKropkiWMailu - indeksMalpy == 1
  ) {
    bledy.email = "Zły format maila";
  }
  if (dane.phone.length == 9) {
    for (let i = 0; i < dane.phone.length; i++) {
      if (Number.isNaN(dane.phone[i])) {
        bledy.numerTelefonu = "Numer telefonu musi zawierać same liczby";
        break;
      }
    }
  } else if (dane.phone.length == 12) {
    if (dane.phone.at(0) != "+") {
      bledy.numerTelefonu = "Zły format numeru telefonu";
    } else {
      for (let i = 1; i < dane.phone.length; i++) {
        if (Number.isNaN(dane.phone[i])) {
          bledy.numerTelefonu = "Numer telefonu musi zawierać same liczby";
          break;
        }
      }
    }
  } else {
    bledy.numerTelefonu = "Zła ilosc znakow numerze telfonu";
  }

  return bledy;
}

const initialGuests: IGuest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];
function Form({ onDodaj }) {
  const [imieINazwisko, setimieINazwisko] = useState("");
  const [email, setEmail] = useState("");
  const [numerTelefonu, setNumerTelefonu] = useState("+48");
  const [rodzajBiletu, setRodzajBiletu] = useState("Standard");

  const [bledy, ustawBledy] = useState<BledyFormularza>({});
  function obslugaWyslaniaFormularza(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("test");
    const daneFormularza: IGuest = {
      id: Date.now(),
      name: imieINazwisko,
      email: email,
      phone: numerTelefonu,
      ticketType: rodzajBiletu,
    };
    const bledyWalidacji = walidujFormularz(daneFormularza);
    ustawBledy(bledyWalidacji);

    if (Object.keys(bledyWalidacji).length > 0) {
      console.log(bledyWalidacji);
      return;
    }

    onDodaj({
      ...daneFormularza,
    });
  }
  return (
    <div className="col-lg-4">
      <section className="card shadow-sm p-4">
        <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>

        <form onSubmit={(e) => obslugaWyslaniaFormularza(e)}>
          <div className="mb-3">
            <label className="form-label">Imię i nazwisko</label>
            <input
              type="text"
              className={
                bledy.imieINazwisko ? "form-control is-invalid" : "form-control"
              }
              placeholder="Jan Kowalski"
              value={imieINazwisko}
              onChange={(e) => setimieINazwisko(e.target.value)}
            />
            {bledy.imieINazwisko && (
              <div className="invalid-feedback">{bledy.imieINazwisko}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Adres e-mail</label>
            <input
              type="email"
              className={
                bledy.email ? "form-control is-invalid" : "form-control"
              }
              placeholder="janKowalski@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {bledy.email && (
              <div className="invalid-feedback">{bledy.email}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Numer telefonu</label>
            <input
              type="tel"
              className={
                bledy.numerTelefonu ? "form-control is-invalid" : "form-control"
              }
              placeholder="+48111111111"
              value={numerTelefonu}
              onChange={(e) => setNumerTelefonu(e.target.value)}
            />
            {bledy.numerTelefonu && (
              <div className="invalid-feedback">{bledy.numerTelefonu}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Rodzaj biletu</label>
            <select
              value={rodzajBiletu}
              onChange={(e) => setRodzajBiletu(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="student">Student</option>
              <option value="vip">VIP</option>
              <option value="premium">Premium</option>
              <option value="speaker">Speaker</option>
            </select>
            <div className="invalid-feedback">
              Podaj poprawne imię i nazwisko.
            </div>
          </div>

          {/* TODO: Registration form */}

          <button type="submit" className="btn btn-primary w-100">
            Dodaj uczestnika
          </button>
        </form>
      </section>
    </div>
  );
}

function GuestItem(props: IGuest) {
  const pierwszyInicjal = props.name.slice(0, 1);
  const indeksSpacji = props.name.indexOf(" ");
  const drugiInicjał = props.name.slice(indeksSpacji + 1, indeksSpacji + 2);
  const inicjaly = pierwszyInicjal + drugiInicjał;

  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{inicjaly}</div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{props.name}</div>
          <div className="small text-secondary">{props.email}</div>
          <div className="small text-secondary">{props.phone}</div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">{props.ticketType}</span>
          <div className="mt-2">
            <button className="btn btn-sm btn-outline-danger" type="button">
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [listaOsob, ustawListeOsob] = useState<IGuest[]>(initialGuests);
  const [edytowanyIndeks, ustawEdytowanyIndeks] = useState<number | null>(null);

  const dodajElement = (noweDane: IGuest) => {
    if (edytowanyIndeks !== null) {
      ustawListeOsob((poprzedniaLista) =>
        poprzedniaLista.map((guest, indeks) =>
          indeks === edytowanyIndeks ? noweDane : guest,
        ),
      );
      ustawEdytowanyIndeks(null);
      return;
    }
    ustawListeOsob((poprzedniaLista) => [...poprzedniaLista, noweDane]);
  };
  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div className="display-6 fw-bold text-success">7</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          {/* <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>

              <form>
                <div className="mb-3">
                  <label className="form-label">Imię i nazwisko</label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    placeholder="Jan Kowalski"
                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>
                </div>


                <button type="submit" className="btn btn-primary w-100">
                  Dodaj uczestnika
                </button>
              </form>
            </section>
          </div> */}
          <Form onDodaj={dodajElement} />
          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div
                className="d-flex justify-content-between
                            align-items-center mb-3"
              >
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>

                <span className="badge bg-primary">3 uczestników</span>
              </div>

              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}

              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {listaOsob.map((guest) => (
                  <GuestItem key={guest.id} {...guest} />
                ))}

                {/* <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      AK
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Anna Kowalska
                      </div>
                      <div className="small text-secondary">
                        anna@example.com
                      </div>
                      <div className="small text-secondary">
                        501123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        Standard
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      JN
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Jan Nowak
                      </div>
                      <div className="small text-secondary">
                        jan@example.com
                      </div>
                      <div className="small text-secondary">
                        602123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-warning text-dark">
                        VIP
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      MW
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Maria Wiśniewska
                      </div>
                      <div className="small text-secondary">
                        maria@example.com
                      </div>
                      <div className="small text-secondary">
                        603123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-success">
                        Student
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article> */}
              </div>

              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>
            </section>
          </div>
        </div>

        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>
      </main>
    </>
  );
}

export default App;
