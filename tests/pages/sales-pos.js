import { expect } from '@playwright/test';

class SalesPOSPage {

    constructor(page) {
        this.page = page;

        // ============================================================
        // NAVIGATION
        // ============================================================

        this.salesButton =
            page.locator('#sales-button');

        this.posLink =
            page.locator('a[href="/sales/pos"]');

        this.salesLink =
            page.locator('a[href="/sales/sales-table"]');


        // ============================================================
        // SALE FORM
        // ============================================================

        this.customer =
            page.getByRole('combobox', {
                name: 'Customer',
                exact: true
            });

        this.item =
            page.getByRole('combobox', {
                name: 'Item',
                exact: true
            });

        // Appears before an item is added.
        this.noSaleDetails =
            page.getByText('No Sale details added', {
                exact: true
            });


        // ============================================================
        // PAYMENT
        // ============================================================

        this.creditAmount =
            page.getByRole('spinbutton', {
                name: 'Credit Amount',
                exact: true
            });

        this.paymentSaveButton =
            page
                .locator('button[type="button"]')
                .filter({
                    has: page.locator('svg.lucide-save')
                })
                .first();


        // ============================================================
        // COMPLETE SALE
        // ============================================================

        this.completeSaleButton =
            page
                .locator('button[type="submit"]')
                .filter({
                    has: page.locator('svg.lucide-save')
                })
                .last();
    }


    // ============================================================
    // OPEN SALES
    // ============================================================
    //
    // Hovers to open the flyout and confirms the POS link inside it
    // is visible. Does not click — openPOS() owns the click so the
    // navigation-wait can be paired directly with it.
    // ============================================================

    async openSales() {

        await expect(
            this.salesButton
        ).toBeVisible({
            timeout: 10000
        });

        await this.salesButton.hover();

        await expect(
            this.posLink
        ).toBeVisible({
            timeout: 10000
        });
    }


    // ============================================================
    // OPEN POS
    // ============================================================

    async openPOS() {

        await expect(
            this.posLink
        ).toBeVisible({
            timeout: 10000
        });

        // Pair the click with the navigation wait to avoid a race
        // between the click resolving and the redirect firing.
        await Promise.all([
            this.page.waitForURL(
                /\/sales\/pos/,
                { timeout: 10000 }
            ),
            this.posLink.click()
        ]);

        // Now the POS form should exist
        await expect(
            this.customer
        ).toBeVisible({
            timeout: 10000
        });
    }


    // ============================================================
    // SELECT CUSTOMER
    // ============================================================

    async selectCustomer(customer) {

        await expect(
            this.customer
        ).toBeVisible({
            timeout: 10000
        });

        await this.customer.click();

        await this.customer.fill(customer);

        const option =
            this.page.getByRole('option', {
                name: customer,
                exact: true
            });

        await expect(
            option
        ).toBeVisible({
            timeout: 10000
        });

        await option.click();
    }


    // ============================================================
    // SELECT ITEM
    // ============================================================

    async selectItem(searchText, itemText) {

        await expect(
            this.item
        ).toBeVisible({
            timeout: 10000
        });

        await this.item.click();

        await this.item.fill(searchText);

        /*
         * Select only an IN-STOCK item.
         */

        const itemOption =
            this.page
                .getByText(itemText, {
                    exact: false
                })
                .filter({
                    hasText: 'In Stock'
                })
                .first();

        await expect(
            itemOption
        ).toBeVisible({
            timeout: 10000
        });

        await itemOption.click();


        /*
         * IMPORTANT:
         *
         * Wait until the application has processed the
         * selected item and removed "No Sale details added".
         *
         * This prevents the Payment Save button from being
         * clicked while the application is still loading.
         */

        await expect(
            this.noSaleDetails
        ).not.toBeVisible({
            timeout: 10000
        });
    }


    // ============================================================
    // FILL CREDIT AMOUNT
    // ============================================================

    async fillCreditAmount(amount) {

        await expect(
            this.creditAmount
        ).toBeVisible({
            timeout: 10000
        });

        await this.creditAmount.fill(
            String(amount)
        );
    }


    // ============================================================
    // SAVE PAYMENT
    // ============================================================

    async savePayment() {

        await expect(
            this.paymentSaveButton
        ).toBeVisible({
            timeout: 10000
        });

        await expect(
            this.paymentSaveButton
        ).toBeEnabled({
            timeout: 10000
        });

        await this.paymentSaveButton.click();
    }


    // ============================================================
    // COMPLETE SALE
    // ============================================================

    async completeSale() {

        await expect(
            this.completeSaleButton
        ).toBeVisible({
            timeout: 10000
        });

        await expect(
            this.completeSaleButton
        ).toBeEnabled({
            timeout: 10000
        });

        await this.completeSaleButton.click();
    }


    // ============================================================
    // OPEN SALES LIST
    // ============================================================
    //
    // Pure navigation — no sleep here. Any test that reuses this
    // method (e.g. to just check the Sales list renders) shouldn't
    // pay for a hold it didn't ask for. The 30s "keep sales-table
    // visible" behaviour after a completed purchase belongs in the
    // test itself (see sales-pos.spec.js), not in the page object.
    // ============================================================

    async openSalesList() {

        await expect(
            this.salesButton
        ).toBeVisible({
            timeout: 10000
        });

        await this.salesButton.hover();

        await expect(
            this.salesLink
        ).toBeVisible({
            timeout: 10000
        });

        await Promise.all([
            this.page.waitForURL(
                /\/sales\/sales-table/,
                { timeout: 10000 }
            ),
            this.salesLink.click()
        ]);
    }


    // ============================================================
    // COMPLETE SALE FLOW
    // ============================================================
    //
    // Ends on the Sales list once the sale is fully saved. Does NOT
    // hold the page open — see sales-pos.spec.js for the deliberate
    // 30s display of the completed sale, scoped only to that test.
    // ============================================================

    async createSale(sale) {

        // Open Sales menu
        await this.openSales();

        // Open POS
        await this.openPOS();

        // Select customer
        await this.selectCustomer(
            sale.customer
        );

        // Select IN-STOCK item
        await this.selectItem(
            sale.itemSearch,
            sale.itemText
        );

        // Fill credit amount
        await this.fillCreditAmount(
            sale.creditAmount
        );

        // Save Receipt / Payment
        await this.savePayment();

        // Complete sale
        await this.completeSale();

        // Go back to Sales list
        await this.openSalesList();
    }
}

export default SalesPOSPage;