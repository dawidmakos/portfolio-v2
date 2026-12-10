describe('Project deck', () => {
  const front = () => cy.get('main a[draggable=false]:not([inert])');
  const title = () => cy.get('main h2').filter(':visible');
  const button = (label: string) => {
    return cy.get(`button[aria-label='${label}']`).filter(':visible');
  };
  const box = ($el: JQuery<HTMLElement>) => $el[0].getBoundingClientRect();
  const offset = ($el: JQuery<HTMLElement>) => {
    const { left, top } = box($el);
    const { left: sectionLeft, top: sectionTop } = box($el.closest('section'));
    return [Math.round(left - sectionLeft), Math.round(top - sectionTop)];
  };

  const drag = (dx: number, hold = 0) => {
    return front().then(($card) => {
      const { left, top, width, height } = box($card);
      const x = left + width / 2;
      const y = top + height / 2;
      cy.wrap($card).trigger('pointerdown', {
        button: 0,
        clientX: x,
        clientY: y,
      });
      for (let i = 1; i <= 5; i++)
        cy.window().trigger('pointermove', {
          clientX: x + (dx * i) / 5,
          clientY: y,
        });
      if (hold) cy.wait(hold);
      cy.window().trigger('pointerup');
    });
  };

  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/projects');
    front().should('have.attr', 'style').and('contain', 'opacity');
  });

  it('throws the front window to show the next project', () => {
    title().should('have.text', 'damyco');
    drag(-260);
    title().should('have.text', 'Whitehall-UI');
    front().should('have.attr', 'href', '/projects/whitehall-ui');
  });

  it('brings back the previous project when the window is dragged right', () => {
    drag(260);
    title().should('have.text', 'MRZ Checker');
    front().should('have.attr', 'href', '/projects/mrz-checker');
  });

  it('springs back after a short drag and stays on the page', () => {
    drag(-25);
    front().trigger('click', {
      eventConstructor: 'MouseEvent',
      detail: 1,
      force: true,
    });
    cy.wait(500);
    cy.location('pathname').should('eq', '/projects');
    title().should('have.text', 'damyco');
  });

  it('springs back when the window is held still before letting go', () => {
    drag(-120, 300);
    cy.wait(500);
    title().should('have.text', 'damyco');
  });

  it('flips with the buttons and the arrow keys', () => {
    button('Next project').click();
    title().should('have.text', 'Whitehall-UI');
    button('Previous project').click();
    title().should('have.text', 'damyco');
    front().focus().trigger('keydown', { key: 'ArrowRight' });
    title().should('have.text', 'Whitehall-UI');
    cy.focused().should(
      'have.attr',
      'aria-label',
      'Whitehall-UI, Read case study',
    );
  });

  it('keeps the arrows above the project text, in one place for every project', () => {
    title().then(($title) => {
      const { left, top } = box($title);
      button('Previous project').should(($prev) => {
        const { left: prevLeft, bottom } = box($prev);
        expect(prevLeft).to.equal(left);
        expect(bottom).to.be.lessThan(top);
      });
    });
    button('Next project').then(($next) => {
      const start = offset($next);
      button('Next project').click();
      title().should('have.text', 'Whitehall-UI');
      button('Next project').click();
      title().should('have.text', 'Asset Recovery IT');
      button('Next project').should(($moved) => {
        expect(offset($moved)).to.deep.equal(start);
      });
    });
  });

  it('counts along with the deck', () => {
    const counter = () => cy.contains('main p', /^\d+ \/ \d+$/);
    cy.get('[role=tab]').then(($tabs) => {
      const total = $tabs.length;
      const volcanic =
        [...$tabs].findIndex(({ textContent }) => {
          return textContent?.includes('Volcanic');
        }) + 1;
      counter().should('have.text', `1 / ${total}`);
      button('Next project').click();
      counter().should('have.text', `2 / ${total}`);
      drag(260);
      counter().should('have.text', `1 / ${total}`);
      button('Previous project').click();
      counter().should('have.text', `${total} / ${total}`);
      cy.wrap($tabs).contains('Volcanic CMS user guide').click();
      counter().should('have.text', `${volcanic} / ${total}`);
    });
  });

  it('brings the chosen project to the front from the index', () => {
    cy.get('[role=tab]').contains('Volcanic CMS user guide').click();
    title().should('have.text', 'Volcanic CMS user guide');
    front().should('have.attr', 'href', '/projects/volcanic-docs');
    cy.get('[role=tab][aria-selected=true]').should('contain', 'Volcanic');
  });

  it('keeps focus on the case study link when flipping with the arrow keys', () => {
    front().should('have.attr', 'tabindex', '-1');
    cy.get('[role=tabpanel]')
      .filter(':visible')
      .find('a')
      .first()
      .focus()
      .trigger('keydown', { key: 'ArrowRight' });
    title().should('have.text', 'Whitehall-UI');
    cy.focused().should('have.attr', 'href', '/projects/whitehall-ui');
  });

  it('keeps flipping after leaving the page and coming back', () => {
    drag(-260);
    title().should('have.text', 'Whitehall-UI');
    cy.get("header nav a[href='/about']").click();
    cy.location('pathname').should('eq', '/about');
    cy.get("header nav a[href='/projects']").click();
    cy.location('pathname').should('eq', '/projects');
    title().should('have.text', 'Whitehall-UI');
    drag(-260);
    title().should('have.text', 'Asset Recovery IT');
  });

  it("opens the front project's case study when its window is clicked", () => {
    front().click();
    cy.location('pathname').should('eq', '/projects/damyco');
    cy.get('h1').filter(':visible').should('have.text', 'damyco');
    cy.get("header nav a[href='/projects']").should(
      'have.attr',
      'aria-current',
      'true',
    );
  });
});
