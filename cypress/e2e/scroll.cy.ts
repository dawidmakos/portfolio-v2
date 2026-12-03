describe('Page scroll', () => {
  it('returns to the same spot after going back', () => {
    cy.viewport(390, 844);
    cy.visit('/about');
    cy.scrollTo(0, 1500);
    cy.get('nav a[href="/projects"]')
      .filter(':visible')
      .click({ scrollBehavior: false });
    cy.location('pathname').should('eq', '/projects');
    cy.window().its('scrollY').should('eq', 0);
    cy.go('back');
    cy.location('pathname').should('eq', '/about');
    cy.window().its('scrollY').should('be.closeTo', 1500, 2);
  });

  it('keeps the focused link clear of the header', () => {
    cy.viewport(390, 844);
    cy.visit('/contact');
    cy.get('main a[href^="mailto:"]').then(([link]) => {
      cy.scrollTo(0, link.getBoundingClientRect().top - 10);
      cy.wrap(link).focus();
    });
    cy.get('main a[href^="mailto:"]').should(([link]) => {
      const header = Cypress.$('header')[0].getBoundingClientRect();
      expect(link.getBoundingClientRect().top).to.be.at.least(header.bottom);
    });
  });
});
