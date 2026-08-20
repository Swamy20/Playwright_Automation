# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: parabank.spec.ts >> ParaBank account management >> register customer and verify savings account in BDD style
- Location: tests\parabank.spec.ts:22:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#type')
    - locator resolved to <select id="type" class="input">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    39 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e2]:
    - generic [ref=f3e3]:
      - link:
        - /url: admin.htm
        - img [ref=f3e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=f3e5] [cursor=pointer]
      - paragraph [ref=f3e6]: Experience the difference
    - generic [ref=f3e7]:
      - list [ref=f3e8]:
        - listitem [ref=f3e9]: Solutions
        - listitem [ref=f3e10]:
          - link "About Us" [ref=f3e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=f3e12]:
          - link "Services" [ref=f3e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=f3e14]:
          - link "Products" [ref=f3e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=f3e16]:
          - link "Locations" [ref=f3e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=f3e18]:
          - link "Admin Page" [ref=f3e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=f3e20]:
        - listitem [ref=f3e21]:
          - link "home" [ref=f3e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=f3e23]:
          - link "about" [ref=f3e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=f3e25]:
          - link "contact" [ref=f3e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=f3e27]:
      - generic [ref=f3e28]:
        - paragraph [ref=f3e29]: Welcome Yadav Swamy
        - heading "Account Services" [level=2] [ref=f3e30]
        - list [ref=f3e31]:
          - listitem [ref=f3e32]:
            - link "Open New Account" [ref=f3e33] [cursor=pointer]:
              - /url: openaccount.htm
          - listitem [ref=f3e34]:
            - link "Accounts Overview" [ref=f3e35] [cursor=pointer]:
              - /url: overview.htm
          - listitem [ref=f3e36]:
            - link "Transfer Funds" [ref=f3e37] [cursor=pointer]:
              - /url: transfer.htm
          - listitem [ref=f3e38]:
            - link "Bill Pay" [ref=f3e39] [cursor=pointer]:
              - /url: billpay.htm
          - listitem [ref=f3e40]:
            - link "Find Transactions" [ref=f3e41] [cursor=pointer]:
              - /url: findtrans.htm
          - listitem [ref=f3e42]:
            - link "Update Contact Info" [ref=f3e43] [cursor=pointer]:
              - /url: updateprofile.htm
          - listitem [ref=f3e44]:
            - link "Request Loan" [ref=f3e45] [cursor=pointer]:
              - /url: requestloan.htm
          - listitem [ref=f3e46]:
            - link "Log Out" [ref=f3e47] [cursor=pointer]:
              - /url: logout.htm
      - generic [ref=f3e50]:
        - heading "Open New Account" [level=1] [ref=f3e51]
        - generic [ref=f3e52]:
          - paragraph [ref=f3e53]: What type of Account would you like to open?
          - combobox [ref=f3e54]:
            - option "CHECKING" [selected]
            - option "SAVINGS"
          - paragraph [ref=f3e55]: A minimum of $100.00 must be deposited into this account at time of opening. Please choose an existing account to transfer funds into the new account.
          - combobox [ref=f3e56]:
            - option "35877" [selected]
          - button "Open New Account" [ref=f3e58] [cursor=pointer]
  - generic [ref=f3e60]:
    - list [ref=f3e61]:
      - listitem [ref=f3e62]:
        - link "Home" [ref=f3e63] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=f3e64]:
        - link "About Us" [ref=f3e65] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=f3e66]:
        - link "Services" [ref=f3e67] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=f3e68]:
        - link "Products" [ref=f3e69] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=f3e70]:
        - link "Locations" [ref=f3e71] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=f3e72]:
        - link "Forum" [ref=f3e73] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=f3e74]:
        - link "Site Map" [ref=f3e75] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=f3e76]:
        - link "Contact Us" [ref=f3e77] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=f3e78]: © Parasoft. All rights reserved.
    - list [ref=f3e79]:
      - listitem [ref=f3e80]: "Visit us at:"
      - listitem [ref=f3e81]:
        - link "www.parasoft.com" [ref=f3e82] [cursor=pointer]:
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
> 25 |     await this.accountType.selectOption({ label: 'Savings' });
     |                            ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  26 |     await this.openAccountButton.click();
  27 |     await expect(this.newAccountNumber).toBeVisible();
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