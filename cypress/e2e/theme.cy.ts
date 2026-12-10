import { hydrated } from '../support/hydrated';

describe('Theme', () => {
  it('keeps light mode after a reload', () => {
    cy.visit('/contact');
    cy.get('header [role="switch"]').should(hydrated).click();
    cy.get('html').should('not.have.class', 'dark');
    cy.reload();
    cy.get('html').should('not.have.class', 'dark');
    cy.get('header [role="switch"]').should(
      'have.attr',
      'aria-checked',
      'false',
    );
  });
});
