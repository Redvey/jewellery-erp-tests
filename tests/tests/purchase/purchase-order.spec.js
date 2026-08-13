import { test, expect } from '@playwright/test';

import LoginPage from '../../pages/login.js';
import SelectLocationPage from '../../pages/select-location.js';
import PurchaseOrderPage from '../../pages/purchase-order.js';
import purchaseOrders from '../../test-data/purchase-order-data.js';


test.describe('Purchase Order Creation', () => {


    // ================================================================
    // BEFORE EACH
    // ================================================================

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);
        const selectLocation = new SelectLocationPage(page);

        await loginPage.login(
            '1234567890',
            'abc@123'
        );

        await selectLocation.selectLocation(
            'Demo Level1',
            'Demo Level2',
            'Super admin'
        );

        await expect(page).toHaveURL(
            /dashboard/,
            {
                timeout: 15000
            }
        );
    });


    // ================================================================
    // GOLD 18K RING
    // ================================================================

    test(
        'Create Gold 18K Ring Purchase Order',
        async ({ page }) => {

            const purchaseOrder =
                new PurchaseOrderPage(page);

            const item =
                purchaseOrders.gold18Ring;

            await purchaseOrder.openPurchaseOrderList();

            await purchaseOrder.createPurchaseOrder(
                item
            );

            await expect(page).toHaveURL(
                /purchase-order/,
                {
                    timeout: 15000
                }
            );

            // Keep browser open for 15 seconds after save
            await page.waitForTimeout(15000);
        }
    );


    // ================================================================
    // GOLD 20K BALA
    // ================================================================

    test(
        'Create Gold 20K Bala Purchase Order',
        async ({ page }) => {

            const purchaseOrder =
                new PurchaseOrderPage(page);

            const item =
                purchaseOrders.gold20Bala;

            await purchaseOrder.openPurchaseOrderList();

            await purchaseOrder.createPurchaseOrder(
                item
            );

            await expect(page).toHaveURL(
                /purchase-order/,
                {
                    timeout: 15000
                }
            );

            await page.waitForTimeout(15000);
        }
    );


    // ================================================================
    // GOLD 22K CHAIN
    // ================================================================

    test(
        'Create Gold 22K Chain Purchase Order',
        async ({ page }) => {

            const purchaseOrder =
                new PurchaseOrderPage(page);

            const item =
                purchaseOrders.gold22Chain;

            await purchaseOrder.openPurchaseOrderList();

            await purchaseOrder.createPurchaseOrder(
                item
            );

            await expect(page).toHaveURL(
                /purchase-order/,
                {
                    timeout: 15000
                }
            );

            await page.waitForTimeout(15000);
        }
    );


    // ================================================================
    // GOLD 24K RAW
    // ================================================================

    test(
        'Create Gold 24K Raw Purchase Order',
        async ({ page }) => {

            const purchaseOrder =
                new PurchaseOrderPage(page);

            const item =
                purchaseOrders.gold24Raw;

            await purchaseOrder.openPurchaseOrderList();

            await purchaseOrder.createPurchaseOrder(
                item
            );

            await expect(page).toHaveURL(
                /purchase-order/,
                {
                    timeout: 15000
                }
            );

            await page.waitForTimeout(15000);
        }
    );


    // ================================================================
    // SILVER RING
    // ================================================================

    test(
        'Create Silver Ring Purchase Order',
        async ({ page }) => {

            const purchaseOrder =
                new PurchaseOrderPage(page);

            const item =
                purchaseOrders.silverRing;

            await purchaseOrder.openPurchaseOrderList();

            await purchaseOrder.createPurchaseOrder(
                item
            );

            await expect(page).toHaveURL(
                /purchase-order/,
                {
                    timeout: 15000
                }
            );

            await page.waitForTimeout(15000);
        }
    );

});