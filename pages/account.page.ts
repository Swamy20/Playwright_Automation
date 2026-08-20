import { expect, type Locator, type Page } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly openNewAccountLink: Locator;
  readonly accountType: Locator;
  readonly openAccountButton: Locator;
  readonly newAccountNumber: Locator;
  readonly accountsOverviewLink: Locator;
  readonly overviewAccountNumber: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
    this.accountType = page.locator('#type');
    this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
    this.newAccountNumber = page.locator('#openAccountResult a').first();
    this.accountsOverviewLink = page.getByRole('link', { name: 'Accounts Overview' });
    this.overviewAccountNumber = page.locator('#accountTable tbody tr').first().locator('td').first().getByRole('link');
  }

  async openSavingsAccount(): Promise<string> {
    await this.openNewAccountLink.click();
    await expect(this.accountType).toBeVisible();
    await this.accountType.selectOption('SAVINGS');
    await Promise.all([
      this.page.waitForEvent('load'),
      this.openAccountButton.click(),
    ]);
    await expect(this.newAccountNumber).toHaveText(/^\d+$/);

    return (await this.newAccountNumber.textContent())?.trim() ?? '';
  }

  async openOverview(): Promise<void> {
    await this.accountsOverviewLink.click();
    await expect(this.page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
    await expect(this.overviewAccountNumber).toBeVisible();
  }

  async getOverviewAccountNumber(): Promise<string> {
    return (await this.overviewAccountNumber.textContent())?.trim() ?? '';
  }
}
