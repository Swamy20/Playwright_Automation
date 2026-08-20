import { expect, type Locator, type Page } from '@playwright/test';

const username = process.env.PARABANK_USERNAME ?? 'Swamy';

export class RegistrationPage {
  readonly page: Page;
  readonly registerLink: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.firstName = page.locator('[name="customer.firstName"]');
    this.lastName = page.locator('[name="customer.lastName"]');
    this.address = page.locator('[name="customer.address.street"]');
    this.city = page.locator('[name="customer.address.city"]');
    this.state = page.locator('[name="customer.address.state"]');
    this.zipCode = page.locator('[name="customer.address.zipCode"]');
    this.phone = page.locator('[name="customer.phoneNumber"]');
    this.ssn = page.locator('[name="customer.ssn"]');
    this.username = page.locator('[name="customer.username"]');
    this.password = page.locator('[name="customer.password"]');
    this.confirmPassword = page.locator('[name="repeatedPassword"]');
    this.registerButton = page.getByRole('button', { name: 'Register' });
  }

  async open(): Promise<void> {
    await this.registerLink.click();
    await expect(this.firstName).toBeVisible();
  }

  async register(): Promise<void> {
    await this.firstName.fill('Yadav');
    await this.lastName.fill('Swamy');
    await this.address.fill('87-7');
    await this.city.fill('Hyderabad');
    await this.state.fill('Telangana');
    await this.zipCode.fill('500032');
    await this.phone.fill('86880626662');
    await this.ssn.fill('1223456789');
    await this.username.fill(username);
    await this.password.fill('demo');
    await this.confirmPassword.fill('demo');
    await this.registerButton.click();

    const successMessage = this.page.getByText('Your account was created successfully', { exact: false });
    const duplicateMessage = this.page.getByText('This username already exists.');

    if (await successMessage.isVisible()) {
      return;
    }

    await expect(duplicateMessage).toBeVisible();
    await this.page.goto('/');
    await this.page.locator('[name="username"]').fill(username);
    await this.page.locator('[name="password"]').fill('demo');
    await this.page.getByRole('button', { name: 'Log In' }).click();
    await expect(this.page.getByRole('link', { name: 'Open New Account' })).toBeVisible();
  }
}
