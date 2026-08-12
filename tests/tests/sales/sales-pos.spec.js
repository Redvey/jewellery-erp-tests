import {
    test,
    expect
} from '@playwright/test';

import LoginPage
    from '../../pages/login.js';

import SelectLocationPage
    from '../../pages/select-location.js';

import SalesPOSPage
    from '../../pages/sales-pos.js';

import sales
    from '../../test-data/sales-data.js';


test.describe(
    'Sales POS',
    () => {


        // ============================================================
        // BEFORE EACH
        // ============================================================
        //
        // Login + location selection chains an auth call, three
        // dropdown selections, and a save/redirect — give it more
        // than the 30s default so a slightly slow backend doesn't
        // time out the hook itself.
        // ============================================================

        test.beforeEach(
            async ({ page }) => {

                test.setTimeout(60000);

                // ----------------------------------------------------
                // LOGIN
                // ----------------------------------------------------

                const loginPage =
                    new LoginPage(page);

                await loginPage.login(
                    '1234567890',
                    'abc@123'
                );


                // ----------------------------------------------------
                // SELECT LOCATION
                // ----------------------------------------------------

                const selectLocation =
                    new SelectLocationPage(page);

                await selectLocation.selectLocation(
                    'Demo Level1',
                    'Demo Level2',
                    'Super admin'
                );


                // ----------------------------------------------------
                // VERIFY DASHBOARD
                // ----------------------------------------------------

                await expect(
                    page
                ).toHaveURL(
                    /dashboard/,
                    {
                        timeout: 15000
                    }
                );

            }
        );


        // ============================================================
        // GOLD 24K RING SALE
        // ============================================================

        test(
            'Create Gold 24K Ring Sale',
            async ({ page }) => {

                // createSale() ends on /sales/sales-table, then this
                // test deliberately holds there for 30s so the
                // completed sale is visible — that hold is scoped to
                // THIS test only, not baked into the page object, so
                // other tests that reuse openSalesList() stay fast.
                test.setTimeout(60000);

                const salesPOS =
                    new SalesPOSPage(page);

                const sale =
                    sales.gold24Ring;


                // ----------------------------------------------------
                // CREATE SALE (ends on the Sales list)
                // ----------------------------------------------------

                await salesPOS.createSale(
                    sale
                );


                // ----------------------------------------------------
                // VERIFY SALES PAGE
                // ----------------------------------------------------

                await expect(
                    page
                ).toHaveURL(
                    /sales\/sales-table/,
                    {
                        timeout: 10000
                    }
                );


                // ----------------------------------------------------
                // KEEP THE COMPLETED SALE VISIBLE FOR 30 SECONDS
                // ----------------------------------------------------
                //
                // Deliberate, one-off hold at the very end of the
                // full purchase flow — not a generic per-step wait.
                // ----------------------------------------------------

                await page.waitForTimeout(30000);

            }
        );

    }
);