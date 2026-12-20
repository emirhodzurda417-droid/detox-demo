import { device } from 'detox';
import loginPage from './pages/login-page';
import secureAreaPage from './pages/secure-area-page';
import credentials from './data/credentials.json';
import BasePage from './pages/base-page';

describe('Login Flow: ', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
    await loginPage.waitToLoad();
  });

  afterAll(async () => {
    BasePage.outputAllTestResults();
    await device.terminateApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
    BasePage.clearTestLogs();
  });

  afterEach(async () => {
    BasePage.collectTestResult();
  });

  it('Verify Heading and Instruction Text', async () => {
    await loginPage.waitToLoad();
    await loginPage.verifyHeading();
    await loginPage.verifyInstructionText();
  });

  it('Invalid credentials displays error message inside an error banner', async () => {
    await loginPage.loginAs(credentials.invalidUser.userName, credentials.invalidUser.password);
    await loginPage.verifyErrorMessage();
  });

  it('Login with valid username and invalid password is rejected', async () => {
    await loginPage.loginAs(
        credentials.validUser.userName,
        credentials.invalidUser.password
    );

    await loginPage.waitToLoad();
    await loginPage.verifyErrorMessage();
});

  it('Empty credentials are rejected and user stays on Login Page', async () => {
    await loginPage.waitToLoad();
    await loginPage.tapLoginButton();
    await loginPage.verifyErrorMessage();
    await loginPage.verifyStillOnLoginPage();
    await secureAreaPage.verifyNotDisplayed();
  });

  it('Successful login to Secure Area displays success message - @smoke', async () => {
    await loginPage.loginAs(credentials.validUser.userName, credentials.validUser.password);
    await secureAreaPage.waitToLoad();
    await secureAreaPage.verifySuccessBanner();
  });
});
