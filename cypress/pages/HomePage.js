class HomePage {
  departureInput = "#input-button__departure";
  destinationInput = "#input-button__destination";
  oneWayRadio = "#ry-radio-button--0";
  searchButton = '[data-ref="flight-search-widget__cta"]';

   visit() {
    cy.visit("https://www.ryanair.com");
    this.acceptCookies();
  }

  acceptCookies() {
    cy.log("Sprawdzam popup cookies");
    cy.get('button[data-ref="cookie.accept-all"]', { timeout: 5000 })
      .should('exist')
      .then(($btn) => {
        if ($btn.is(':visible')) {
          cy.wrap($btn).click();
          cy.log("Cookies zaakceptowane");
        } else {
          cy.log("Popup cookies nie pojawił się");
        }
      });
  }

  selectOneWay() {
    cy.get('label[for="ry-radio-button--0"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });
    cy.log("Wybrano podróż w jedną stronę");
  }

  setDeparture(airport) {
    cy.get(this.departureInput)
      .should("be.visible")
      .clear()
      .type(airport, { delay: 100 });

    cy.contains('[data-ref="airport-item__name"]', airport)
      .should("be.visible")
      .click({ force: true });

    cy.log(`Wpisano i wybrano lotnisko wylotu: ${airport}`);
  }

  selectFirstAvailableDay(date = new Date()) {
    cy.get(".calendar-body__cell")
      .not(".calendar-body__cell--disabled")
      .first()
      .click()
      .invoke("attr", "data-id")
      .then((dateId) => {
        cy.log("Wybrano dzień: " + dateId);
      });
  }

  setDestination(airport) {
    cy.get(this.destinationInput)
      .should("be.visible")
      .clear()
      .type(airport, { delay: 100 });

    cy.contains('[data-ref="airport-item__name"]', airport)
      .should("be.visible")
      .click({ force: true });

    cy.log('Wpisano i wybrano lotnisko docelowe: ${airport}');
  }

  searchFlights() {
    cy.get(this.searchButton).scrollIntoView().click();
    cy.log("Kliknięto Szukaj");
  }
}

export default new HomePage();
