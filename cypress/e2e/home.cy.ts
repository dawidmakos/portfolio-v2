describe('Home', () => {
  beforeEach(() => cy.visit('/'));

  it('keeps the kinetic headline readable', () => {
    cy.get('h1 .sr-only').should('have.text', 'Front-end Engineer');
  });

  it('sharpens the headline from pixels, then shows the pixel lens under the pointer', () => {
    cy.get('main h1').should(($h1) => {
      expect(getComputedStyle($h1[0]).filter).to.contain('hero-boot');
    });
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

  it('keeps the pixel lens shut while the headline boots', () => {
    cy.get('html').should('have.attr', 'data-intro', 'run');
    cy.get('main h1').then(($h1) => {
      const { left, top, width, height } = $h1[0].getBoundingClientRect();
      cy.window().trigger('pointermove', {
        clientX: left + width / 3,
        clientY: top + height / 2,
      });
    });
    cy.wait(100);
    cy.get('html').should('have.attr', 'data-intro', 'run');
    cy.get('main h1').parent().should('not.have.attr', 'data-lens');
  });

  it('builds the tagline from pixels, then leaves it readable', () => {
    cy.get('main p > span').last().as('phrase');
    cy.get('@phrase').should('have.attr', 'data-reveal');
    cy.get('@phrase', { timeout: 8000 }).should('not.have.attr', 'data-reveal');
    cy.get('@phrase').children().should('not.exist');
  });

  it('is the hero only, and its pill opens the projects', () => {
    cy.get('main section').should('have.length', 1);
    cy.contains('main a', 'Projects').click();
    cy.location('pathname').should('eq', '/projects');
  });
});

describe('Home when its scripts fail to load', () => {
  it('drops the pixel boot and shows the line and pill', () => {
    cy.wrap(
      Cypress.automation('remote:debugger:protocol', {
        command: 'Network.clearBrowserCache',
      }),
    );
    cy.intercept(/\/_next\/static\/chunks\/.*\.js/, {
      forceNetworkError: true,
    });
    cy.visit('/');
    cy.get('html').should('have.attr', 'data-intro', 'off');
    cy.get('main h1').should(($h1) => {
      expect(getComputedStyle($h1[0]).filter).to.eq('none');
    });
    cy.contains('main a', 'Projects')
      .parent()
      .should(($pill) => {
        expect(getComputedStyle($pill[0]).opacity).to.eq('1');
      });
  });
});

describe('Home on short screens', () => {
  [
    [844, 390],
    [640, 360],
  ].forEach(([w, h]) => {
    it(`fits without scrolling at ${w}x${h}`, () => {
      cy.viewport(w, h);
      cy.visit('/');
      cy.get('main h1').parent().should('have.attr', 'data-booted');
      cy.document().should(({ documentElement }) => {
        const { scrollHeight, clientHeight } = documentElement;
        expect(scrollHeight).to.be.at.most(clientHeight);
      });
      cy.contains('main a', 'Projects').should(($pill) => {
        const main = Cypress.$('main')[0].getBoundingClientRect();
        expect($pill[0].getBoundingClientRect().bottom).to.be.at.most(
          main.bottom,
        );
      });
    });
  });
});
