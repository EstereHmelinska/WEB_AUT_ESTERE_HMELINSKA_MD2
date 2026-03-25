import { AppointmentPage } from "../pageObjects/appointmentPage";
import { HomePage } from "../pageObjects/homePage";

describe("MD2 Scenarios", () => {
  it("Scenario 1 - Make Appointment", () => {
    HomePage.visit();
    HomePage.makeAppointmentBtn.click();

    HomePage.fullNameField.type("John Doe");
    HomePage.passwordField.type("ThisIsNotAPassword");

    HomePage.loginBtn.click();

    // 1. Facility - Seoul CURA Healthcare Center
    AppointmentPage.selectFacility.select("Seoul CURA Healthcare Center");
    // 2. Check - Apply for hospital readmission
    AppointmentPage.applyCheckBox.click();
    // 3. Select - Medicaid
    AppointmentPage.selectMedicaid.click();
    // 4. Set Date value by using the widget - 30
    AppointmentPage.clickWidget.click();
    AppointmentPage.chooseDate.click();
    //Date Picker traucēja, tāpēc vajadzēja, lai tas aizveras -
    // - un tas notiek tikai, ja nospiež peli jebkur citur
    AppointmentPage.clickOut.click();
    // 5. Set comment - CURA Healthcare Service
    AppointmentPage.setComment.type("CURA Healthcare Service");
    // 6. Click - Book Appointment
    AppointmentPage.bookAppointmentBtn.click();
    //Validate that previously set values are correct
    AppointmentPage.selectFacilitySuccess.should(
      "have.text",
      "Seoul CURA Healthcare Center",
    );
    AppointmentPage.validateHospitalReadmission.should("have.text", "Yes");
    AppointmentPage.validateMedicaid.should("have.text", "Medicaid");
    AppointmentPage.validateDate.should("contain.text", "30");
    AppointmentPage.validateComment.should(
      "have.text",
      "CURA Healthcare Service",
    );
  });

  it("Scenario 2 -  Appointment history empty", () => {
    HomePage.visit();
    HomePage.makeAppointmentBtn.click();
    HomePage.fullNameField.type("John Doe");
    HomePage.passwordField.type("ThisIsNotAPassword");
    HomePage.loginBtn.click();
    AppointmentPage.clickMenuIcon.click();
    AppointmentPage.validateSideBar.should("have.class", "active");
    AppointmentPage.selectHistory.click();
    AppointmentPage.validateNoAppointment.should(
      "contain.text",
      "No appointment",
    );
  });
});
