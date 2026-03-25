import { BasePage } from "./basePage";

export class HomePage extends BasePage {
  static get url() {
    return "/";
  }

  static get makeAppointmentBtn() {
    return cy.get("#btn-make-appointment");
  }
  static get fullNameField() {
    return cy.get("#txt-username");
  }
  static get passwordField() {
    return cy.get("#txt-password");
  }
  static get loginBtn() {
    return cy.get("#btn-login");
  }
}
