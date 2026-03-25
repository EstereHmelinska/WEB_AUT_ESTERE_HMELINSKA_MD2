import { BasePage } from "./basePage";

export class AppointmentPage extends BasePage {
  static get url() {
    return "/appointment";
  }
  static get selectFacility() {
    return cy.get('[name="facility"]');
  }

  static get applyCheckBox() {
    return cy.get('[type="checkbox"]');
  }
  static get selectMedicaid() {
    return cy.get('[id="radio_program_medicaid"]');
  }
  static get clickWidget() {
    return cy.get('[class="glyphicon glyphicon-calendar"]');
  }

  static get chooseDate() {
    return cy.contains('[class="day"]', "30");
  }
  static get clickOut() {
    return cy.get('[for="txt_comment"]');
  }
  static get setComment() {
    return cy.get('[id="txt_comment"]');
  }

  static get bookAppointmentBtn() {
    return cy.get('[id="btn-book-appointment"]');
  }
  static get selectFacilitySuccess() {
    return cy.get('[id="facility"]');
  }
  static get validateHospitalReadmission() {
    return cy.get('[id="hospital_readmission"]');
  }
  static get validateMedicaid() {
    return cy.get("#program");
  }
  static get validateDate() {
    return cy.get("#visit_date");
  }
  static get validateComment() {
    return cy.get("#comment");
  }
  static get clickMenuIcon() {
    return cy.get('[id="menu-toggle"]');
  }
  static get validateSideBar() {
    return cy.get('[class="active"]');
  }
  static get selectHistory() {
    return cy.get('[href="history.php#history"]');
  }
  static get validateNoAppointment() {
    return cy.get('[class="col-sm-12 text-center"]');
  }
}
