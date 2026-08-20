# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: parabank.spec.ts >> ParaBank account management >> register customer and verify savings account in BDD style
- Location: tests\parabank.spec.ts:22:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#openAccountResult a').first()
Expected pattern: /Is \d+ enough/
Received string:  ""
Timeout: 5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('#openAccountResult a').first()
    14 × locator resolved to <a href="" id="newAccountId"></a>
       - unexpected value ""

```

```yaml
- link:
  - /url: admin.htm
  - img
- link "ParaBank":
  - /url: index.htm
  - img "ParaBank"
- paragraph: Experience the difference
- list:
  - listitem: Solutions
  - listitem:
    - link "About Us":
      - /url: about.htm
  - listitem:
    - link "Services":
      - /url: services.htm
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
  - listitem:
    - link "Admin Page":
      - /url: admin.htm
- list:
  - listitem:
    - link "home":
      - /url: index.htm
  - listitem:
    - link "about":
      - /url: about.htm
  - listitem:
    - link "contact":
      - /url: contact.htm
- paragraph: Welcome Yadav Swamy
- heading "Account Services" [level=2]
- list:
  - listitem:
    - link "Open New Account":
      - /url: openaccount.htm
  - listitem:
    - link "Accounts Overview":
      - /url: overview.htm
  - listitem:
    - link "Transfer Funds":
      - /url: transfer.htm
  - listitem:
    - link "Bill Pay":
      - /url: billpay.htm
  - listitem:
    - link "Find Transactions":
      - /url: findtrans.htm
  - listitem:
    - link "Update Contact Info":
      - /url: updateprofile.htm
  - listitem:
    - link "Request Loan":
      - /url: requestloan.htm
  - listitem:
    - link "Log Out":
      - /url: logout.htm
- heading "Open New Account" [level=1]
- paragraph: What type of Account would you like to open?
- combobox:
  - option "CHECKING"
  - option "SAVINGS" [selected]
- paragraph: A minimum of $100.00 must be deposited into this account at time of opening. Please choose an existing account to transfer funds into the new account.
- combobox:
  - option "36987" [selected]
- button "Open New Account"
- list:
  - listitem:
    - link "Home":
      - /url: index.htm
    - text: "|"
  - listitem:
    - link "About Us":
      - /url: about.htm
    - text: "|"
  - listitem:
    - link "Services":
      - /url: services.htm
    - text: "|"
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
    - text: "|"
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
    - text: "|"
  - listitem:
    - link "Forum":
      - /url: http://forums.parasoft.com/
    - text: "|"
  - listitem:
    - link "Site Map":
      - /url: sitemap.htm
    - text: "|"
  - listitem:
    - link "Contact Us":
      - /url: contact.htm
- paragraph: © Parasoft. All rights reserved.
- list:
  - listitem: "Visit us at:"
  - listitem:
    - link "www.parasoft.com":
      - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { expect, type Locator, type Page } from '@playwright/test';
  2  | 
  3  | export class AccountPage {
  4  |   readonly page: Page;
  5  |   readonly openNewAccountLink: Locator;
  6  |   readonly accountType: Locator;
  7  |   readonly openAccountButton: Locator;
  8  |   readonly newAccountNumber: Locator;
  9  |   readonly accountsOverviewLink: Locator;
  10 |   readonly overviewAccountNumber: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     this.page = page;
  14 |     this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
  15 |     this.accountType = page.locator('#type');
  16 |     this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
  17 |     this.newAccountNumber = page.locator('#openAccountResult a').first();
  18 |     this.accountsOverviewLink = page.getByRole('link', { name: 'Accounts Overview' });
  19 |     this.overviewAccountNumber = page.locator('#accountTable tbody tr').first().locator('td').first().getByRole('link');
  20 |   }
  21 | 
  22 |   async openSavingsAccount(): Promise<string> {
  23 |     await this.openNewAccountLink.click();
  24 |     await expect(this.accountType).toBeVisible();
  25 |     await this.accountType.selectOption('SAVINGS');
  26 |     await this.openAccountButton.click();
> 27 |     await expect(this.newAccountNumber).toHaveText(/Is \d+ enough/);
     |                                         ^ Error: expect(locator).toHaveText(expected) failed
  28 | 
  29 |     return (await this.newAccountNumber.textContent())?.trim() ?? '';
  30 |   }
  31 | 
  32 |   async openOverview(): Promise<void> {
  33 |     await this.accountsOverviewLink.click();
  34 |     await expect(this.page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
  35 |     await expect(this.overviewAccountNumber).toBeVisible();
  36 |   }
  37 | 
  38 |   async getOverviewAccountNumber(): Promise<string> {
  39 |     return (await this.overviewAccountNumber.textContent())?.trim() ?? '';
  40 |   }
  41 | }
  42 | 
```