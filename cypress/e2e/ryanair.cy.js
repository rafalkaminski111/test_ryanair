import HomePage from "../pages/HomePage";
import SearchResultsPage from "../pages/SearchResultsPage";

describe("Ryanair - wyszukiwanie lotu", () => {
  let flight;

  before(() => {
    cy.fixture("flights").then((data) => {
      flight = data.validFlight;
    });
  });

  it("Powinien znaleźć lot Warszawa Chopina -> Manchester (one way)", () => {
    const today = new Date();

    // Odwiedzenie strony i akceptacja cookies
    HomePage.visit();

    // Wybór podróży w jedną stronę
    HomePage.selectOneWay();

    // Ustawienie lotniska wylotu i docelowego
    HomePage.setDeparture(flight.from);
    HomePage.setDestination(flight.to);

    // Wybór pierwszego dostępnego dnia w kalendarzu
    HomePage.selectFirstAvailableDay(today);

    // Kliknięcie przycisku szukaj lotów
    HomePage.searchFlights();

    // Weryfikacja trasy lotu
    SearchResultsPage.verifyFlightRoute(flight.from, flight.to);

    // Wybranie pierwszego dostępnego lotu w karuzeli
    SearchResultsPage.selectFirstAvailableFlightInCarousel();
  });
});
