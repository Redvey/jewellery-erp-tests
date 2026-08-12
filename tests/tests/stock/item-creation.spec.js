import {
    test,
    expect
} from '@playwright/test';

import path from 'path';

import LoginPage
    from '../../pages/login.js';

import SelectLocationPage
    from '../../pages/select-location.js';

import MetalPage
    from '../../pages/metal.js';

import items
    from '../../test-data/item-data.js';


test.describe(
    'Jewellery Item Creation',
    () => {


        // =====================================================
        // BEFORE EACH
        // =====================================================

        test.beforeEach(
            async ({ page }) => {

                // -----------------------------------------
                // Login
                // -----------------------------------------

                const loginPage =
                    new LoginPage(page);

                await loginPage.login(
                    '1234567890',
                    'abc@123'
                );


                // -----------------------------------------
                // Select Location
                // -----------------------------------------

                const selectLocation =
                    new SelectLocationPage(page);

                await selectLocation.selectLocation(
                    'Demo Level1',
                    'Demo Level2',
                    'Super admin'
                );


                // -----------------------------------------
                // Verify Dashboard
                // -----------------------------------------

                await expect(page)
                    .toHaveURL(
                        /dashboard/
                    );


                // -----------------------------------------
                // Open Stock
                // -----------------------------------------

                await page
                    .locator('#stock-button')
                    .click();


                // -----------------------------------------
                // Wait for Metal
                // -----------------------------------------

                const metalLink =
                    page.getByRole('link', {
                        name: 'Metal',
                        exact: true
                    });

                await expect(metalLink)
                    .toBeVisible();


                // -----------------------------------------
                // Open Metal
                // -----------------------------------------

                await metalLink.click();


                await expect(page)
                    .toHaveURL(
                        /item/,
                        {
                            timeout: 10000
                        }
                    );


                // -----------------------------------------
                // Create Item
                // -----------------------------------------

                const metalPage =
                    new MetalPage(page);

                await metalPage.clickAdd();


                // -----------------------------------------
                // Only disable the test timeout when
                // deliberately debugging with KEEP_OPEN=1
                // (waitAfterSave() will pause the browser
                // in that mode, which needs an unlimited
                // timeout). Normal runs keep the default
                // timeout so a real hang still fails fast.
                // -----------------------------------------

                if (process.env.KEEP_OPEN === '1') {

                    test.setTimeout(0);

                }

            }
        );


        // =====================================================
        // GOLD 18K + GOLD RING
        // =====================================================

        test(
            'Create Gold 18K Ring',
            async ({ page }) => {

                const metalPage =
                    new MetalPage(page);

                const item =
                    items.gold18Ring;


                await metalPage.selectType(
                    item.type
                );


                await metalPage.selectCategory(
                    item.category
                );


                await metalPage.selectGrams();


                await metalPage.fillWeights({

                    grossWeight:
                        item.grossWeight,

                    netWeight:
                        item.netWeight,

                    grossPurchasePrice:
                        item.grossPurchasePrice,

                    netPurchasePrice:
                        item.netPurchasePrice

                });


                await metalPage.fillMakingCharge(
                    item.makingCharge
                );


                await metalPage.uploadImage(
                    path.resolve(
                        'tests/assets',
                        item.image
                    )
                );


                await metalPage.save();


                await metalPage.waitAfterSave();

            }
        );


        // =====================================================
        // GOLD 20K + BALA
        // =====================================================

        test(
            'Create Gold 20K Bala',
            async ({ page }) => {

                const metalPage =
                    new MetalPage(page);

                const item =
                    items.gold20Bala;


                await metalPage.selectType(
                    item.type
                );


                await metalPage.selectCategory(
                    item.category
                );


                await metalPage.selectGrams();


                await metalPage.fillWeights({

                    grossWeight:
                        item.grossWeight,

                    netWeight:
                        item.netWeight,

                    grossPurchasePrice:
                        item.grossPurchasePrice,

                    netPurchasePrice:
                        item.netPurchasePrice

                });


                await metalPage.fillMakingCharge(
                    item.makingCharge
                );


                await metalPage.uploadImage(
                    path.resolve(
                        'tests/assets',
                        item.image
                    )
                );


                await metalPage.save();


                await metalPage.waitAfterSave();

            }
        );


        // =====================================================
        // GOLD 22K + CHAIN
        // =====================================================

        test(
            'Create Gold 22K Chain',
            async ({ page }) => {

                const metalPage =
                    new MetalPage(page);

                const item =
                    items.gold22Chain;


                await metalPage.selectType(
                    item.type
                );


                await metalPage.selectCategory(
                    item.category
                );


                await metalPage.selectGrams();


                await metalPage.fillWeights({

                    grossWeight:
                        item.grossWeight,

                    netWeight:
                        item.netWeight,

                    grossPurchasePrice:
                        item.grossPurchasePrice,

                    netPurchasePrice:
                        item.netPurchasePrice

                });


                await metalPage.fillMakingCharge(
                    item.makingCharge
                );


                await metalPage.uploadImage(
                    path.resolve(
                        'tests/assets',
                        item.image
                    )
                );


                await metalPage.save();


                await metalPage.waitAfterSave();

            }
        );


        // =====================================================
        // GOLD 24K + RAW GOLD
        // =====================================================

        test(
            'Create Gold 24K Raw Gold',
            async ({ page }) => {

                const metalPage =
                    new MetalPage(page);

                const item =
                    items.gold24Raw;


                await metalPage.selectType(
                    item.type
                );


                await metalPage.selectCategory(
                    item.category
                );


                await metalPage.selectGrams();


                await metalPage.fillWeights({

                    grossWeight:
                        item.grossWeight,

                    netWeight:
                        item.netWeight,

                    grossPurchasePrice:
                        item.grossPurchasePrice,

                    netPurchasePrice:
                        item.netPurchasePrice

                });


                await metalPage.fillMakingCharge(
                    item.makingCharge
                );


                await metalPage.uploadImage(
                    path.resolve(
                        'tests/assets',
                        item.image
                    )
                );


                await metalPage.save();


                await metalPage.waitAfterSave();

            }
        );


        // =====================================================
        // SILVER 1GM + GOLD RING
        // =====================================================

        test(
            'Create Silver Ring',
            async ({ page }) => {

                const metalPage =
                    new MetalPage(page);

                const item =
                    items.silverRing;


                await metalPage.selectType(
                    item.type
                );


                await metalPage.selectCategory(
                    item.category
                );


                await metalPage.selectGrams();


                await metalPage.fillWeights({

                    grossWeight:
                        item.grossWeight,

                    netWeight:
                        item.netWeight,

                    grossPurchasePrice:
                        item.grossPurchasePrice,

                    netPurchasePrice:
                        item.netPurchasePrice

                });


                await metalPage.fillMakingCharge(
                    item.makingCharge
                );


                await metalPage.uploadImage(
                    path.resolve(
                        'tests/assets',
                        item.image
                    )
                );


                await metalPage.save();


                await metalPage.waitAfterSave();

            }
        );

    }
);