const hydrated = ([el]: JQuery<HTMLElement>) => {
  expect(Object.keys(el).some((key) => key.startsWith('__react'))).to.equal(
    true,
  );
};

describe('Career timeline', () => {
  const tabs = () => cy.get('[role=tab]');

  beforeEach(() => {
    cy.visit('/about');
    tabs().last().should(hydrated).focus();
  });

  it('steps from the focused job, not the one picked with the mouse', () => {
    tabs().first().click().should('have.attr', 'aria-selected', 'true');
    tabs().last().focus();
    cy.focused().trigger('keydown', { key: 'ArrowLeft' });
    tabs()
      .eq(-2)
      .should('have.focus')
      .and('have.attr', 'aria-selected', 'true');
  });

  it('leaves browser shortcuts such as Alt+Left alone', () => {
    cy.focused().trigger('keydown', { key: 'ArrowLeft', altKey: true });
    cy.focused().trigger('keydown', { key: 'ArrowLeft' });
    tabs()
      .eq(-2)
      .should('have.focus')
      .and('have.attr', 'aria-selected', 'true');
  });
});

describe('Hobbies', () => {
  it('closes an open hobby card when the page is left', () => {
    cy.visit('/about');
    cy.get('[data-hobby="cats"]')
      .should(hydrated)
      .trigger('pointerover', { pointerType: 'mouse' })
      .should('have.attr', 'aria-expanded', 'true');
    cy.get("header nav a[href='/projects']").then(([link]) => link.click());
    cy.location('pathname').should('eq', '/projects');
    cy.go('back');
    cy.location('pathname').should('eq', '/about');
    cy.get('[data-hobby="cats"]').should('have.attr', 'aria-expanded', 'false');
  });
});

describe('Toolkit', () => {
  it('keeps the list layout while its CSS is narrow at a 20px root font', () => {
    cy.viewport(1100, 800);
    cy.visit('/about');
    cy.document().then(({ documentElement }) => {
      documentElement.style.fontSize = '20px';
    });
    cy.get('[data-node="root"]').scrollIntoView();
    cy.get('[data-graph]')
      .should('have.attr', 'style')
      .and('match', /height/);
  });
});
