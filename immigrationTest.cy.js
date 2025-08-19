import LoginPage from '../support/pages/LoginPage';
import DashboardPage from '../support/pages/DashboardPage';
import MyInfoPage from '../support/pages/MyInfoPage';
import ImmigrationPage from '../support/pages/ImmigrationPage';

describe('OrangeHRM Immigration Test with POM', () => {
  const username = "Admin";
  const password = "admin123";
  const passportNumber = "P1234567";

  beforeEach(() => {
    cy.session([username, password], () => {
      cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      LoginPage.login(username, password);
      DashboardPage.verifyDashboard();
    });
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  });

  it('Add and Delete Passport Record', () => {
    DashboardPage.verifyDashboard();
    MyInfoPage.navigateToImmigration();

    ImmigrationPage.addPassport(passportNumber);
    ImmigrationPage.deletePassport(passportNumber);

    DashboardPage.logout();
    cy.url().should('include', '/auth/login');
    cy.get('h5').should('contain.text', 'Login');
  });
});
