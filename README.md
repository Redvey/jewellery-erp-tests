````md
# Jewellery ERP — Playwright Automation Framework


End-to-end test automation for the Jewellery ERP web application at **<https://gold.av6.co.in>**.

Built with **Playwright + JavaScript** using the **Page Object Model (POM)** pattern.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Project Structure](#project-structure)
5. [How It Works — Architecture Overview](#how-it-works--architecture-overview)
6. [Page Objects](#page-objects)
7. [Test Data](#test-data)
8. [Test Suites](#test-suites)
9. [Running the Tests](#running-the-tests)
10. [Business Flow Being Automated](#business-flow-being-automated)
11. [Locator Strategy](#locator-strategy)
12. [Adding a New Test](#adding-a-new-test)
13. [Known Limitations & Notes](#known-limitations--notes)

---

## Tech Stack

| Tool | Purpose |
| --- | --- |
| [Playwright](https://playwright.dev) | Browser automation framework |
| JavaScript (ES Modules) | Language |
| Page Object Model | Test architecture pattern |
| Chromium | Target browser |
| Node.js | Runtime |

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

Check your versions:

```bash
node -v
npm -v
````

---

## Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd jewellery-erp-tests

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium
```

---

## Project Structure

```text
jewellery-erp-tests/
│
├── playwright.config.js
├── package.json
│
└── tests/
    │
    ├── assets/
    │   ├── gold18-ring.jpeg
    │   ├── gold20-bala.jpeg
    │   ├── gold22-chain.jpeg
    │   ├── gold24-raw.jpeg
    │   └── silver-ring.jpeg
    │
    ├── pages/
    │   ├── login.js
    │   ├── select-location.js
    │   ├── purchase-order.js
    │   ├── metal.js
    │   └── create-item.js
    │
    ├── test-data/
    │   ├── purchase-order-data.js
    │   └── item-data.js
    │
    └── tests/
        ├── auth/
        │   └── login.spec.js
        ├── navigation/
        │   └── select-location.spec.js
        ├── purchase/
        │   └── purchase-order.spec.js
        ├── stock/
        │   ├── metal.spec.js
        │   └── item-creation.spec.js
        └── making-charge/
            └── making-charge.spec.js
```

---

## How It Works — Architecture Overview

### Page Object Model (POM)

POM separates **what the test does** from **how the browser interacts with the application**.

```text
Test file  →  Page Object  →  Browser
(spec.js)     (pages/*.js)    (the app)
```

* **Test files** — describe the test flow.
* **Page Objects** — contain locators and reusable browser actions.
* **Test data** — contains input values separately from test logic.

This means UI locator changes can generally be handled inside the relevant Page Object instead of modifying every test.

### Data Flow

```text
test-data/purchase-order-data.js
        │
        ▼
tests/purchase/purchase-order.spec.js
        │
        │ passes item object
        ▼
pages/purchase-order.js
        │
        │ interacts with
        ▼
https://gold.av6.co.in
```

---

## Page Objects

### `pages/login.js` — `LoginPage`

Handles navigating to the login page and authenticating.

| Method                      | What it does                                                                    |
| --------------------------- | ------------------------------------------------------------------------------- |
| `login(username, password)` | Goes to `/login`, fills credentials, clicks Login, waits for `/select-location` |

**Locator notes:**

* Username: `getByLabel('Username')`
* Password: `getByLabel('Password')`
* Login button: `getByRole('button', { name: 'Login' })`
* Waits for successful authentication and navigation to `/select-location`

---

### `pages/select-location.js` — `SelectLocationPage`

Handles the location/role selection screen shown after login.

| Method                                 | What it does                                                             |
| -------------------------------------- | ------------------------------------------------------------------------ |
| `selectLocation(level1, level2, role)` | Selects Level 1, Level 2 and Role, then saves and waits for `/dashboard` |

**Locator notes:**

* Level 1: `#level1`
* Level 2: `#level2`
* Role: `#role`
* Save: `getByRole('button', { name: 'Save' })`

Level 2 is waited on until it becomes enabled after Level 1 is selected.

---

### `pages/purchase-order.js` — `PurchaseOrderPage`

Handles the Purchase Order list page and creation drawer.

> **Important:** The creation form opens as a MUI Drawer alongside the list DOM. Both the list and creation form can exist simultaneously, so form locators should be scoped carefully to the creation form.

| Method                      | What it does                                               |
| --------------------------- | ---------------------------------------------------------- |
| `openPurchaseOrderList()`   | Opens the Purchase section and navigates to Purchase Order |
| `clickAdd()`                | Clicks the Add icon and waits for the creation form        |
| `selectSupplier(value)`     | Selects the supplier                                       |
| `selectStatus(value)`       | Selects the Purchase Order status                          |
| `fillRemarks(value)`        | Fills the remarks field                                    |
| `selectItemType(value)`     | Selects Item Type                                          |
| `selectItemPurity(value)`   | Selects Item Purity                                        |
| `selectItemCategory(value)` | Selects Item Category                                      |
| `fillQuantity(value)`       | Fills purchase quantity                                    |
| `fillWeight(value)`         | Fills purchase weight                                      |
| `save()`                    | Saves the Purchase Order                                   |
| `createPurchaseOrder(item)` | Executes the complete PO creation flow                     |
| `expectListVisible()`       | Confirms that the PO list is visible                       |

---

### `pages/metal.js` — `MetalPage`

Handles Metal/Stock creation.

| Method                        | What it does                               |
| ----------------------------- | ------------------------------------------ |
| `openMetalPage()`             | Opens the Metal page                       |
| `clickAdd()`                  | Opens the Metal creation form              |
| `selectType(typeKey)`         | Selects metal type                         |
| `selectCategory(categoryKey)` | Selects item category                      |
| `selectGrams()`               | Selects Grams as UOM                       |
| `fillWeights(...)`            | Fills weight and purchase-price fields     |
| `fillMakingCharge(value)`     | Fills making charge                        |
| `uploadImage(filePath)`       | Uploads the primary image                  |
| `save()`                      | Saves the item                             |
| `waitAfterSave()`             | Waits for successful navigation after save |

**Type key map:**

| Key      | Display value |
| -------- | ------------- |
| `gold18` | Gold - 18K    |
| `gold20` | Gold - 20K    |
| `gold22` | Gold - 22K    |
| `gold24` | Gold - 24K    |
| `silver` | Silver - 1GM  |

**Category key map:**

| Key        | Display value |
| ---------- | ------------- |
| `goldRing` | Gold Ring     |
| `rawGold`  | Raw Gold      |
| `bala`     | Bala          |
| `chain`    | Chain         |

---

### `pages/create-item.js` — `CreateItemPage`

Handles the detailed item creation form.

It contains locators and methods for:

* Type selection
* Category selection
* General information
* Weight fields
* Making charge configuration
* Calculation type
* Calculation basis
* Making charge value
* Image upload

---

## Test Data

### `test-data/purchase-order-data.js`

Contains the data for each Purchase Order scenario.

The same objects also contain the corresponding Metal creation data.

```js
gold18Ring: {
    // Purchase Order fields
    supplier:     'Aniket Sarkar',
    status:       'COMPLETED',
    remarks:      'Automation test - Gold 18K Ring',
    itemType:     'Gold',
    itemPurity:   '18K',
    itemCategory: 'Gold Ring',
    quantity:     1,
    weight:       10,

    // Metal creation fields
    metalType:          'gold18',
    metalCategory:      'goldRing',
    uom:                'Grams',
    grossWeight:        10,
    netWeight:          10,
    grossPurchasePrice: 10000,
    netPurchasePrice:   10000,
    makingCharge:       500,
    image:              'gold18-ring.jpeg'
}
```

Available scenarios:

* `gold18Ring`
* `gold20Bala`
* `gold22Chain`
* `gold24Raw`
* `silverRing`

---

## Test Suites

### `tests/auth/login.spec.js`

Verifies that valid credentials navigate to `/select-location`.

### `tests/navigation/select-location.spec.js`

Verifies that selecting Level 1, Level 2 and Role navigates to `/dashboard`.

### `tests/purchase/purchase-order.spec.js`

Creates Purchase Orders for five item types.

Each test:

1. Logs in.
2. Selects location.
3. Opens Purchase Order.
4. Opens the creation form.
5. Fills all PO fields.
6. Saves the PO.
7. Verifies the PO list.
8. Waits 15 seconds for visual inspection.

**Tests:**

* Create Gold 18K Ring Purchase Order
* Create Gold 20K Bala Purchase Order
* Create Gold 22K Chain Purchase Order
* Create Gold 24K Raw Purchase Order
* Create Silver Ring Purchase Order

### `tests/stock/metal.spec.js`

Navigates to the Metal page and verifies the page.

### `tests/stock/item-creation.spec.js`

Creates Metal items for the supported item types.

### `tests/making-charge/making-charge.spec.js`

Tests the supported making charge configurations:

* Fixed
* Percentage
* Per Unit Percentage
* Per Unit Fixed

---

## Running the Tests

### Run all tests

```bash
npx playwright test
```

### Run Purchase Order tests

```bash
npx playwright test tests/tests/purchase/purchase-order.spec.js
```

### Run Login tests

```bash
npx playwright test tests/tests/auth/login.spec.js
```

### Run Stock Item Creation tests

```bash
npx playwright test tests/tests/stock/item-creation.spec.js
```

### Run with browser visible

```bash
npx playwright test --headed
```

### Run a single test

```bash
npx playwright test -g "Create Gold 18K Ring Purchase Order"
```

### Run with Playwright Inspector

```bash
npx playwright test --debug
```

### Keep browser open after save

For Metal item creation:

```bash
KEEP_OPEN=1 npx playwright test tests/tests/stock/item-creation.spec.js -g "Gold 18K" --headed --project=chromium
```

### View HTML report

```bash
npx playwright show-report
```

---

## Business Flow Being Automated

The intended Jewellery ERP purchase-to-stock flow is:

```text
LOGIN
  │
  ▼
SELECT LOCATION
  │
  ▼
PURCHASE ORDER LIST
  │
  ▼
CREATE PURCHASE ORDER
  │
  ▼
METAL CREATION
  │
  ▼
CREATE GRN
  │
  ▼
SETTLE PAYMENT
  │
  ▼
VERIFY STOCK UPDATED
```

**Currently automated:**

```text
Login
  ↓
Select Location
  ↓
Purchase Order Creation
```

The `purchase-order-data.js` objects are already structured to support the future Metal creation flow without duplicating test data.

---

## Locator Strategy

The application uses **React + Material UI**.

MUI generates dynamic IDs that can change between renders, so dynamic IDs should not be used as primary locators.

Locators should generally be chosen in this order:

| Priority | Strategy               | Example                                               |
| -------- | ---------------------- | ----------------------------------------------------- |
| 1        | Accessible role + name | `getByRole('button', { name: 'Login' })`              |
| 2        | Label association      | `getByLabel('Username')`                              |
| 3        | `name` attribute       | `locator('input[name="purchaseDetails.0.quantity"]')` |
| 4        | Stable explicit ID     | `locator('#level1')`                                  |
| 5        | Scoped CSS             | `locator('button:has(svg.lucide-circle-plus)')`       |
| 6        | Scoped table locator   | `getByRole('row').nth(1).getByRole('combobox')`       |
| 7        | `nth()` / `first()`    | Use only when necessary and document why              |

### Material UI Autocomplete

MUI Autocomplete fields should be interacted with by opening the combobox and selecting the resulting option.

```js
await combobox.click();

const option = page.getByRole('option', {
    name: 'Gold Ring',
    exact: true
});

await expect(option).toBeVisible();
await option.click();
```

Avoid relying on `fill()` alone for an Autocomplete because typing does not necessarily select an option.

---

## Adding a New Test

### 1. Add test data

Open:

```text
tests/test-data/purchase-order-data.js
```

Add a new object:

```js
myNewItem: {
    supplier:     'Supplier Name',
    status:       'COMPLETED',
    remarks:      'Automation test - My New Item',
    itemType:     'Gold',
    itemPurity:   '22K',
    itemCategory: 'Chain',
    quantity:     2,
    weight:       8
}
```

### 2. Add the test case

Open:

```text
tests/tests/purchase/purchase-order.spec.js
```

Add:

```js
test('Create My New Item Purchase Order', async ({ page }) => {

    const purchaseOrder = new PurchaseOrderPage(page);
    const item = purchaseOrders.myNewItem;

    await purchaseOrder.openPurchaseOrderList();
    await purchaseOrder.createPurchaseOrder(item);

    await expect(page).toHaveURL(/purchase-order/, {
        timeout: 15000
    });

    // Keep the browser open briefly for visual inspection.
    await page.waitForTimeout(15000);
});
```

---

## Known Limitations & Notes

* **Live application:** Tests run against the shared application at `gold.av6.co.in`.
* **Real records:** Test execution creates real Purchase Orders in the database.
* **Single worker:** Tests should run sequentially to reduce conflicts when writing to the shared application.
* **15-second inspection wait:** Purchase Order tests currently use `page.waitForTimeout(15000)` after successful completion for visual inspection. Remove this for CI/headless execution.
* **Metal inspection:** `KEEP_OPEN=1` can be used for local headed debugging.
* **Dynamic MUI IDs:** Avoid using generated React/MUI IDs as permanent locators.
* **Credentials:** Credentials are currently hardcoded and should eventually be moved to environment variables or a secrets manager before the repository is shared publicly.

---

## Recommended Environment Variables

Instead of hardcoding credentials:

```bash
TEST_USERNAME=1234567890
TEST_PASSWORD=abc@123
```

Then access them in Playwright:

```js
await loginPage.login(
    process.env.TEST_USERNAME,
    process.env.TEST_PASSWORD
);
```

This keeps credentials out of the source code and makes the test suite easier to configure across environments.

```
```
