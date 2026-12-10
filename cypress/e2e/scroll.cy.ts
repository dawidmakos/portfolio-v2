describe('Page scroll', () => {
  beforeEach(() => cy.viewport(390, 844));

  it('returns to the same spot after going back', () => {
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

  it('stays in place when focus moves to the skip link, header or tab bar', () => {
    cy.visit('/about');
    cy.scrollTo(0, 1500);
    cy.get('a[href="#main"]').focus();
    cy.window().its('scrollY').should('be.closeTo', 1500, 2);
    cy.get('header button[aria-haspopup]').focus();
    cy.window().its('scrollY').should('be.closeTo', 1500, 2);
    cy.get('nav a[href="/contact"]').filter(':visible').focus();
    cy.window().its('scrollY').should('be.closeTo', 1500, 2);
  });

  it('moves focus to the content without changing the URL', () => {
    cy.visit('/about');
    cy.get('a[href="#main"]')
      .should(([link]) => {
        expect(
          Object.keys(link).some((key) => key.startsWith('__react')),
        ).to.equal(true);
      })
      .focus()
      .click();
    cy.focused().should('have.id', 'main');
    cy.location('hash').should('eq', '');
  });

  it('keeps the focused link clear of the header', () => {
    cy.visit('/contact');
    cy.get('main a[href^="mailto:"]').then(([link]) => {
      cy.scrollTo(0, link.getBoundingClientRect().top - 10);
    });
    cy.get('main a[href^="mailto:"]')
      .should(([link]) => {
        const header = Cypress.$('header')[0].getBoundingClientRect();
        expect(link.getBoundingClientRect().top).to.be.below(header.bottom);
      })
      .focus();
    cy.get('main a[href^="mailto:"]').should(([link]) => {
      const header = Cypress.$('header')[0].getBoundingClientRect();
      expect(link.getBoundingClientRect().top).to.be.at.least(header.bottom);
    });
  });
});
