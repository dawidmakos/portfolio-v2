// Before hydration the form posts as plain HTML (validated only on the server), so wait for React to own it.
const waitForHydration = () => {
  return cy.get('form').should(($form) => {
    expect(
      Object.keys($form[0]).some((key) => key.startsWith('__reactFiber')),
    ).to.equal(true);
  });
};

describe('Contact form', () => {
  beforeEach(() => {
    cy.visit('/en/contact');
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
