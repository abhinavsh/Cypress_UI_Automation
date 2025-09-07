import { BasePage } from "../../pages/BasePage";
import { TimePage } from "../../pages/Time";

describe('This is Time Test Suite', () => { 
    const timePage = new TimePage();

    beforeEach(() => {
        cy.fixture('user').as('userData').then((userData) => {
            cy.login(userData.username, userData.password);
            cy.url().should('include', '/dashboard');

        });
    });

    it('should navigate to My Timesheet page', () => {
        timePage.clickTime();
        timePage.clickTimesheetDropdown();
        timePage.clickMyTimesheet();
        cy.url().should('include', 'viewMyTimesheet');
        
        });

});