import { BasePage } from "./BasePage";

export class TimePage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      time: `//span[text()='Time']`,
      timesheet_dropdown_button: `//span[contains(text(),'Timesheets ')]`,
      myTimesheetButton: `//a[contains(text(),'My Timesheets')]`,
      noRecordFoundtest: `//td[text()='No Records Found']`,
      editButton: `//button[contains(normalize-space(.), 'Edit')]`
      
    };
  }

  clickTime(){
    cy.xpath(this.selectors.time).click();
  }

  clickTimesheetDropdown() {
    cy.xpath(this.selectors.timesheet_dropdown_button).click();
  }

  clickMyTimesheet() {
    cy.xpath(this.selectors.myTimesheetButton).click();
  }

  checkNoRecordFound() {
    return cy.xpath(this.selectors.noRecordFoundtest).then($el => $el.length > 0);
  }

  clickEditButton() {
    cy.xpath(this.selectors.editButton).click();
  }
}
