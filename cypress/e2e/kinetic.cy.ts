// Letters widen under the cursor; words must keep their width so big titles never re-wrap mid-hover.
// Measure only once the display font has loaded; the fallback font wraps differently.
const fontsReady = () => {
  return cy.document().its('fonts.status').should('eq', 'loaded');
};

const sweep = (selector: string, w: number) => {
  return fontsReady()
    .then(() => cy.get(selector))
    .each(($title) => {
      const { top, height } = $title[0].getBoundingClientRect();
      for (let x = 10; x < w; x += w / 8) {
        cy.window().trigger('pointermove', {
          clientX: x,
          clientY: top + height / 2,
        });
        cy.wait(120);
        cy.wrap($title).should(($t) => {
          expect($t[0].getBoundingClientRect().height).to.be.closeTo(height, 2);
        });
      }
    });
};

describe('Kinetic titles do not re-wrap while the cursor sweeps over them', () => {
  [
    [1440, 900],
    [1024, 768],
    [390, 844],
  ].forEach(([w, h]) => {
    it(`the hero headline at ${w}px`, () => {
      cy.viewport(w, h);
      cy.visit('/');
      sweep('main h1', w);
    });
  });
});

describe('Hero headline', () => {
  it('does not shift the content under it while the cursor sweeps over it', () => {
    cy.viewport(1700, 900);
    cy.visit('/');
    fontsReady();
    cy.wait(1200); // let the entrance animation finish before measuring
    cy.get('main h1').then(($h1) => {
      const row = Cypress.$($h1[0].parentElement!.nextElementSibling!);
      const { top: rowTop } = row[0].getBoundingClientRect();
      const { top, height } = $h1[0].getBoundingClientRect();
      for (let x = 10; x < 1700; x += 1700 / 8) {
        cy.window().trigger('pointermove', {
          clientX: x,
          clientY: top + height / 4,
        });
        cy.wait(120);
        cy.wrap(row).should(($row) => {
          expect($row[0].getBoundingClientRect().top).to.be.closeTo(rowTop, 1);
        });
      }
    });
  });
});

describe('Hero headline breathing', () => {
  it('breathes for 10 seconds after the boot, settles, then swells again under the pointer', () => {
    const axes = ($letters: JQuery<HTMLElement>) => {
      return $letters
        .toArray()
        .map((el) => el.style.fontVariationSettings)
        .join();
    };
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.get('main h1').parent().should('have.attr', 'data-booted');
    cy.wait(9000);
    cy.get('main button[aria-pressed]').should(
      'have.attr',
      'aria-pressed',
      'false',
    );
    cy.get('main button[aria-pressed]', { timeout: 8000 }).should(
      'have.attr',
      'aria-pressed',
      'true',
    );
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
  const settled = (expected: boolean) => {
    return cy.get('main h1 [data-i]').should(($letters) => {
      const poses = new Set(
        [...$letters].map((el) => el.style.fontVariationSettings),
      );
      expect(poses.size === 1).to.eq(expected);
    });
  };
  const leave = () => {
    return cy.document().then((doc) => {
      doc.documentElement.dispatchEvent(new PointerEvent('pointerleave'));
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

  it('drains its ring and offers play once the breathing settles by itself', () => {
    cy.viewport(1440, 900);
    cy.visit('/');
    pressed('false');
    breath((level) => expect(level).to.be.above(0.9));
    pressed('true', 18000);
    breath((level) => expect(level).to.eq(0));
    settled(true);
  });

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
    cy.wait(6000);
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
      cy.document().then((doc) => {
        doc.documentElement.dispatchEvent(new PointerEvent('pointerleave'));
      });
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

describe('Logo', () => {
  [1440, 390].forEach((w) => {
    it(`does not nudge the header while hovered at ${w}px`, () => {
      cy.viewport(w, 844);
      cy.visit('/contact');
      fontsReady();
      cy.get('header a[href="/"]')
        .first()
        .then(($logo) => {
          const { top: logoTop, height: logoHeight } =
            $logo[0].getBoundingClientRect();
          const { left: navLeft, top: navTop } =
            Cypress.$('nav:visible')[0].getBoundingClientRect();
          for (let x = 0; x < 300; x += 50) {
            cy.window().trigger('pointermove', {
              clientX: x,
              clientY: logoTop + logoHeight / 2,
            });
            cy.wait(120);
            cy.get('nav:visible').should(($n) => {
              const { left, top } = $n[0].getBoundingClientRect();
              expect(left).to.be.closeTo(navLeft, 1);
              expect(top).to.be.closeTo(navTop, 1);
            });
            cy.wrap($logo).should(($l) => {
              expect($l[0].getBoundingClientRect().height).to.be.closeTo(
                logoHeight,
                1,
              );
            });
          }
        });
    });
  });
});
