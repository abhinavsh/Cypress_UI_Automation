import { TimePage } from "../../pages/Time";

describe('This is Time Test Suite', () => {
  const timePage = new TimePage();

  beforeEach(() => {
    // Reuse login session for faster tests
    cy.session('userSession', () => {
      cy.fixture('user').then((userData) => {
        cy.login(userData.username, userData.password);
        cy.url().should('include', '/dashboard');
      });
    });

    // After restoring session, navigate to My Timesheet page
    cy.visit('/dashboard/index');
    timePage.clickTime();
    timePage.clickTimesheetDropdown();
    timePage.clickMyTimesheet();
    cy.url().should('include', 'viewMyTimesheet');
  });

  it('should navigate to My Timesheet page', () => {
    // Already on My Timesheet page because of beforeEach
    cy.url().should('include', 'viewMyTimesheet');
  });

  it('should check existing timesheet if not then click on edit add and save', () => {
    // Directly continue testing from My Timesheet page
    timePage.checkNoRecordFound();
    timePage.clickEditButton();
    cy.url().should('include', 'time/editTimesheet');
  });
});
