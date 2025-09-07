import { BasePage } from "./BasePage";

export class TimePage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      time: `//span[text()='Time']`,
      timesheet_dropdown_button: `//span[contains(text(),'Timesheets ')]`,
      myTimesheetButton: `//a[contains(text(),'My Timesheets')]`,
      // Add more selectors as needed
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

  // Add more methods as needed
}
