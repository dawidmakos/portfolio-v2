describe('Not found', () => {
  it('shows the requested path inside the site layout', () => {
    cy.visit('/old-link', { failOnStatusCode: false });
    cy.title().should('eq', 'Page not found | Dawid Makos');
    cy.get('header nav').should('be.visible');
    cy.contains('main h1', 'Page not found').should('be.visible');
    cy.get('main').contains('/old-link').should('be.visible');
    cy.contains('main a', 'Back to home').should('have.attr', 'href', '/');
  });

  it('is translated and keeps search engines out', () => {
    cy.visit('/pl/stara/strona', { failOnStatusCode: false });
    cy.contains('main h1', 'Nie znaleziono strony').should('be.visible');
    cy.get('meta[name=robots]').should('have.attr', 'content', 'noindex');
  });

  it('handles a project that does not exist', () => {
    cy.visit('/projects/not-a-project', { failOnStatusCode: false });
    cy.title().should('eq', 'Page not found | Dawid Makos');
    cy.contains('main h1', 'Page not found').should('be.visible');
  });
});
