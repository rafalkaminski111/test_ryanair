class SearchResultsPage {
  verifyFlightRoute(from, to) {
    cy.get('h3.header__title', { timeout: 10000 })
      .invoke("text")
      .then((text) => {
        expect(text).to.include(from);
        expect(text).to.include(to);
        cy.log(`Trasa lotu zawiera: ${from} i ${to}`);
      });
  }

  selectFirstAvailableFlightInCarousel() {
    const nextButton = '[data-e2e="carousel-next"]';
    const carouselContainer = "ul.carousel__container";
    const dateItemSelector = 'button[data-e2e="date-item"]';

    const tryClickAvailable = () => {
      cy.get(carouselContainer)
        .find("li")
        .then(($items) => {
          const available = $items
            .find(dateItemSelector)
            .not(".date-item--disabled");

          if (available.length > 0) {
            //Tu niestety musi być wait na sztywno inaczej nie nadąża backend i kliknięcie nie wyświetla flightcard
            cy.wait(1000);
            cy.wrap(available.first()).click({ force: true }); 
            cy.wait(1000);
            cy.get(".flight-card__summary", { timeout: 10000 }).should(
              "be.visible",
            );
            cy.log("Dostępny lot kliknięty");
          } else {
            cy.get(nextButton).click({ force: true });

            cy.get(carouselContainer, { timeout: 5000 }).should("exist");

            tryClickAvailable();
          }
        });
    };

    tryClickAvailable();
  }
}

export default new SearchResultsPage();
