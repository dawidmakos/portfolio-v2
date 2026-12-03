const waitForHydration = () => {
  return cy.get('form').should(($form) => {
    expect(
      Object.keys($form[0]).some((key) => key.startsWith('__reactFiber')),
    ).to.equal(true);
  });
};

describe('Contact form', () => {
  beforeEach(() => {
    cy.visit('/contact');
    waitForHydration();
  });

  it('explains what is missing before anything is sent', () => {
    cy.contains('button', 'Send message').click();
    cy.contains('This field is required.').should('be.visible');

    cy.get('input[name=name]').type('Ada');
    cy.get('input[name=email]').type('ada@');
    cy.get('textarea[name=message]').type('Hi');
    cy.contains('button', 'Send message').click();
    cy.contains('Enter a valid email address.').should('be.visible');
    cy.get('[role=status]').should('be.empty');
  });

  it('catches what the browser lets through', () => {
    cy.get('input[name=name]').type('   ');
    cy.get('input[name=email]').type('ada@example');
    cy.get('textarea[name=message]').type('Hi');
    cy.contains('button', 'Send message').click();

    cy.contains('This field is required.').should('be.visible');
    cy.contains('Enter a valid email address.').should('be.visible');
    cy.get('textarea[name=message]').should('not.have.attr', 'maxlength');
    cy.get('[role=status]').should('be.empty');
  });

  it('confirms the send and hands focus back for another', () => {
    for (let round = 0; round < 2; round++) {
      cy.get('input[name=company]').invoke('val', 'bot');
      cy.get('input[name=name]').type('Ada Lovelace');
      cy.get('input[name=email]').type('ada@example.com');
      cy.get('textarea[name=message]').type('Hello from Cypress');
      cy.contains('button', 'Send message').click();

      cy.contains('Message sent').should('be.visible');
      cy.contains('button', 'Send another').click();
      cy.focused().should('have.attr', 'name', 'name');
      cy.get('textarea[name=message]').should('have.value', '');
    }
  });

  it('counts characters once the message nears the limit', () => {
    cy.get('textarea[name=message]').invoke('val', 'x'.repeat(4499)).type('x');
    cy.contains('4,500 / 5,000')
      .should('be.visible')
      .invoke('attr', 'id')
      .then((id) => {
        cy.get('textarea[name=message]')
          .should('have.attr', 'aria-describedby')
          .and('contain', id);
      });
    cy.get('textarea[name=message]').type('{backspace}');
    cy.contains('/ 5,000').should('not.exist');
  });

  it('keeps the message when the connection drops', () => {
    cy.intercept(
      { method: 'POST', pathname: '/contact' },
      { forceNetworkError: true },
    );
    cy.get('input[name=name]').type('Ada Lovelace');
    cy.get('input[name=email]').type('ada@example.com');
    cy.get('textarea[name=message]').type('Hello from Cypress');
    cy.contains('button', 'Send message').click();

    cy.get('[role=status]').should('contain.text', 'Something went wrong');
    cy.get('header').should('be.visible');
    cy.get('textarea[name=message]').should('have.value', 'Hello from Cypress');
  });

  // The test server has no RESEND_API_KEY, so sending fails on purpose.
  it("keeps the visitor's message when sending fails", () => {
    cy.get('input[name=name]').type('Ada Lovelace');
    cy.get('input[name=email]').type('ada@example.com');
    cy.get('textarea[name=message]').type('Hello from Cypress');
    cy.contains('button', 'Send message').click();

    cy.get('[role=status]').should('contain.text', 'Something went wrong');
    cy.get('input[name=name]').should('have.value', 'Ada Lovelace');
    cy.get('textarea[name=message]').should('have.value', 'Hello from Cypress');
  });
});
