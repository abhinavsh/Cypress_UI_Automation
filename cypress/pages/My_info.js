import { BasePage } from "./BasePage";

export class MyInfoPage extends BasePage {
  selectors = {
    myinfo_button: ':nth-child(3) > .oxd-main-menu-item > .oxd-text',
    tabs: '.orangehrm-tabs-wrapper .orangehrm-tabs-item'
  };

  clickMyInfoButton() {
    this.getElement(this.selectors.myinfo_button).click();
  }

  verifyTabs() {
    const expectedTabs = [
      "Personal Details",
      "Contact Details",
      "Emergency Contacts",
      "Dependents",
      "Immigration",
      "Job",
      "Salary",
      "Report-to",
      "Qualifications",
      "Memberships"
    ];

    expectedTabs.forEach((tab) => {
      cy.contains(this.selectors.tabs, tab).should("be.visible");
    });
  }
}
