describe('Theme', () => {
  it('keeps light mode after a reload', () => {
    cy.visit('/contact');
    cy.get('header [role="switch"]')
      .should(($switch) => {
        expect(
          Object.keys($switch[0]).some((key) => key.startsWith('__react')),
        ).to.equal(true);
      })
      .click();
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
