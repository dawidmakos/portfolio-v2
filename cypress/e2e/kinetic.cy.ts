const fontsReady = () => {
  return cy.document().its('fonts.status').should('eq', 'loaded');
};

const leave = () => {
  return cy.document().then((doc) => {
    doc.documentElement.dispatchEvent(new PointerEvent('pointerleave'));
  });
};

const settled = (expected: boolean) => {
  return cy.get('main h1 [data-i]').should(($letters) => {
    const poses = new Set(
      [...$letters].map((el) => el.style.fontVariationSettings),
    );
    expect(poses.has('')).to.eq(false);
    expect(poses.size === 1).to.eq(expected);
  });
};

const pressed = (value: string, timeout = 4000) => {
  return cy
    .get('main button[aria-pressed]', { timeout })
    .should('have.attr', 'aria-pressed', value);
};

const breath = (check: (level: number) => void) => {
  return cy.get('main button[aria-pressed]').should(($button) => {
    check(Number($button.css('--breath')));
  });
};

describe('Hero headline', () => {
  [
    [1700, 900],
    [1440, 900],
    [1024, 768],
    [390, 844],
  ].forEach(([w, h]) => {
    it(`does not shift the content under it while the cursor sweeps over it at ${w}px`, () => {
      cy.viewport(w, h);
      cy.visit('/');
      cy.get('main h1').parent().should('have.attr', 'data-booted');
      cy.get('main h1').then(($h1) => {
        const row = $h1.parent().next();
        const { top: rowTop } = row[0].getBoundingClientRect();
        const { top, height } = $h1[0].getBoundingClientRect();
        for (let x = 10; x < w; x += w / 8) {
          cy.window().trigger('pointermove', {
            clientX: x,
            clientY: top + height / 2,
          });
          cy.wait(120);
          cy.wrap(row).should(($row) => {
            expect($row[0].getBoundingClientRect().top).to.be.closeTo(
              rowTop,
              1,
            );
          });
        }
      });
    });
  });
});

describe('Hero headline breathing', () => {
  it('breathes for 10 seconds after the boot, drains its ring and settles, then swells again under the pointer', () => {
    const axes = ($letters: JQuery<HTMLElement>) => {
      return $letters
        .toArray()
        .map((el) => el.style.fontVariationSettings)
        .join();
    };
    cy.viewport(1440, 900);
    cy.visit('/');
    breath((level) => expect(level).to.be.above(0.9));
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.wait(9000);
    pressed('false');
    pressed('true', 8000);
    breath((level) => expect(level).to.eq(0));
    settled(true);
    cy.get('main h1 [data-i]').then(($letters) => {
      const rest = axes($letters);
      cy.wait(300);
      cy.get('main h1 [data-i]').then(($now) => {
        expect(axes($now)).to.eq(rest);
      });
      const { left, top, height } = $letters[0].getBoundingClientRect();
      cy.window().trigger('pointermove', {
        clientX: left,
        clientY: top + height / 2,
      });
      cy.get('main h1 [data-i]').should(($now) => {
        expect(axes($now)).not.to.eq(rest);
      });
    });
  });
});

describe('Hero headline pause', () => {
  it('stops early, skips the intro after a reload and plays until paused', () => {
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    settled(false);
    cy.get('main button[aria-pressed]').click();
    leave();
    pressed('true');
    settled(true);
    cy.reload();
    cy.get('html').should('have.attr', 'data-intro', 'off');
    pressed('true');
    settled(true);
    cy.get('main button[aria-pressed]').click();
    leave();
    pressed('false');
    settled(false);
    cy.wait(14000);
    pressed('false');
    settled(false);
  });
});

describe('Hero headline on touch', () => {
  it('opens the lens while a finger is held on it and closes it on release', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.get('main h1').then(($h1) => {
      const { left, top, width, height } = $h1[0].getBoundingClientRect();
      cy.window().trigger('pointerdown', {
        pointerType: 'touch',
        clientX: left + width / 2,
        clientY: top + height / 2,
      });
      cy.wrap($h1).parent().should('have.attr', 'data-lens');
      leave();
      cy.wrap($h1).parent().should('not.have.attr', 'data-lens');
    });
  });
});

describe('Hero headline with enlarged text', () => {
  it('shrinks to fit the screen when the browser zooms text', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    fontsReady();
    cy.get('main h1').invoke('css', 'font-size', '130%');
    cy.window().trigger('resize');
    cy.get('main h1 [data-i]').should(($letters) => {
      $letters.each((_, letter) => {
        const { left, right } = letter.getBoundingClientRect();
        expect(left).to.be.at.least(0);
        expect(right).to.be.at.most(390);
      });
    });
  });
});

describe('Hero headline after a round trip', () => {
  it('breathes again after visiting another page', () => {
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.get('nav a[href="/projects"]').filter(':visible').click();
    cy.location('pathname').should('eq', '/projects');
    cy.get('nav a[href="/"]').filter(':visible').click();
    cy.location('pathname').should('eq', '/');
    settled(false);
  });
});

describe('Hero headline on a hidden page', () => {
  it('keeps its letters apart once the page is shown again', () => {
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.get('main section').invoke('css', 'display', 'none');
    cy.wait(100);
    cy.get('main section').invoke('css', 'display', '');
    cy.window().trigger('resize');
    cy.get('main h1 [data-word]')
      .first()
      .children()
      .should(($letters) => {
        const lefts = [...$letters].map((el) => {
          return el.getBoundingClientRect().left;
        });
        lefts.slice(1).forEach((left, n) => {
          expect(left).to.be.above(lefts[n] + 10);
        });
      });
  });
});
