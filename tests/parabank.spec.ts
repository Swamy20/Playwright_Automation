import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { AccountPage } from '../pages/account.page.js';
import { RegistrationPage } from '../pages/registration.page.js';

const Given = (description: string, action: () => Promise<void>) =>
  test.step(`Given ${description}`, action);
const When = (description: string, action: () => Promise<void>) =>
  test.step(`When ${description}`, action);
const Then = (description: string, action: () => Promise<void>) =>
  test.step(`Then ${description}`, action);
const And = (description: string, action: () => Promise<void>) =>
  test.step(`And ${description}`, action);

async function attachScreenshot(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await testInfo.attach(name, {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
}

test.describe('ParaBank account management', () => {
  test('register customer and verify savings account in BDD style', async ({ page }, testInfo) => {
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    let printedAccountNumber = '';

    await Given('I navigate to the ParaBank application', async () => {
      await page.goto('https://parabank.parasoft.com');
    });

    await When('I register a customer with the supplied details', async () => {
      await registrationPage.open();
      await registrationPage.register();
    });

    await When('I open a new Savings account', async () => {
      printedAccountNumber = await accountPage.openSavingsAccount();
    });

    await Then('the new account number is printed and captured', async () => {
      expect(printedAccountNumber).toMatch(/^\d+$/);
      console.log(`Created account number: ${printedAccountNumber}`);
      await attachScreenshot(page, testInfo, 'new-account');
    });

    await When('I navigate to Accounts Overview', async () => {
      await accountPage.openOverview();
      await attachScreenshot(page, testInfo, 'accounts-overview');
    });

    await Then('the Accounts Overview URL is correct', async () => {
      await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
    });

    await And('the visible account number matches the captured account number', async () => {
      await expect(accountPage.overviewAccountNumber).toHaveText(printedAccountNumber);
    });

    await And('I close the browser', async () => {
      await page.close();
    });
  });
});
