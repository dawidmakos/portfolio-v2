describe('Home', () => {
  beforeEach(() => cy.visit('/en'));

  it('keeps the kinetic headline readable and animates its letters', () => {
    cy.get('h1 .sr-only').should('have.text', 'Front-end Engineer');
    cy.get('h1 [data-i]')
      .first()
      .should('have.attr', 'style')
      .and('match', /font-variation-settings: "wdth"/);
  });

  it('sharpens the headline from pixels, then shows the pixel lens under the pointer', () => {
    cy.get('main h1').should(($h1) => {
      expect(getComputedStyle($h1[0]).filter).to.eq('none');
    });
    cy.get('main h1').then(($h1) => {
      const { left, top, width, height } = $h1[0].getBoundingClientRect();
      cy.window().trigger('pointermove', {
        clientX: left + width / 3,
        clientY: top + height / 2,
      });
    });
    cy.get('main h1').parent().should('have.attr', 'data-lens');
  });

  it('is the hero only, and its pill opens the projects', () => {
    cy.get('main section').should('have.length', 1);
    cy.contains('main a', 'Projects').click();
    cy.location('pathname').should('eq', '/en/projects');
  });
});
