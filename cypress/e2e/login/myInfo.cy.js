// cypress/e2e/login/myInfo.cy.js
import { MyInfoPage } from "../../pages/My_info";

describe('My Info Page', () => {
  const myInfoPage = new MyInfoPage();

  beforeEach(() => {
    cy.fixture('user').as('userData').then((userData) => {
      cy.login(userData.username, userData.password);
      cy.url().should('include', '/dashboard');
    });
  });

  it('should display all tabs in My Info page', () => {
    myInfoPage.clickMyInfoButton();
    cy.url().should('include', 'viewPersonalDetails');

    // ✅ Verify all expected tabs
    myInfoPage.verifyTabs();
  });

  it('should allow to click on each tab and verify content', () => {
    myInfoPage.clickMyInfoButton();
    cy.url().should('include', 'viewPersonalDetails');

    const tabs = [
      { name: "Personal Details", url: "viewPersonalDetails" },
      { name: "Contact Details", url: "contactDetails" },
      { name: "Emergency Contacts", url: "viewEmergencyContacts" },
      { name: "Dependents", url: "viewDependents" },
      { name: "Immigration", url: "viewImmigration" },
      { name: "Job", url: "viewJobDetails" },
      { name: "Salary", url: "viewSalaryList" },
      // { name: "Report-to", url: "viewReportToDetails" },
      { name: "Qualifications", url: "viewQualifications" },
      { name: "Memberships", url: "viewMemberships" }
    ];

    tabs.forEach(({ name, url }) => {
      cy.contains(myInfoPage.selectors.tabs, name).click();
      cy.wait(1000); // Wait for 1 second to ensure the tab content loads
      cy.url().should('include', url);
      cy.get('h6.oxd-text').should('contain', name);
    });

  });
});
