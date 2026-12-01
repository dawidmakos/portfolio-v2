describe('Locale switcher', () => {
  it('switches from Polish to English', () => {
    cy.visit('/pl/about');
    cy.get('header button[aria-label^="PL."]')
      .should(($button) => {
        expect(
          Object.keys($button[0]).some((key) => key.startsWith('__react')),
        ).to.equal(true);
      })
      .click();
    cy.contains('a[hreflang="en"]', 'English').click();
    cy.location('pathname').should('eq', '/about');
    cy.contains('h1', 'About me').should('be.visible');
  });
});
