describe('Tab bar', () => {
  it('keeps the pill under the finger while dragging, then opens the tab it is let go on', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.get('nav a[href="/"]')
      .filter(':visible')
      .then(($home) => {
        const bar = $home.closest('ul').parent();
        const { left, width } = bar[0].getBoundingClientRect();
        const { top, height } = $home[0].getBoundingClientRect();
        const x = left + Math.round(width * 0.625);
        const y = top + height / 2;
        cy.wrap($home).trigger('pointerdown', {
          button: 0,
          clientX: left + width / 8,
          clientY: y,
        });
        cy.window().trigger('pointermove', { clientX: x, clientY: y });
        cy.get('nav a[href="/about"]')
          .filter(':visible')
          .should('have.class', 'text-fg');
        cy.wrap(bar.children('span')).should(([pill]) => {
          expect(pill.style.translate).to.eq(`${x - left - 28}px`);
        });
        cy.window().trigger('pointerup');
      });
    cy.location('pathname').should('eq', '/about');
  });
});
