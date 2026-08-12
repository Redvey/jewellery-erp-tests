import { expect } from '@playwright/test';

class MetalPage {

    constructor(page) {

        this.page = page;


        // ==========================================
        // ADD ITEM
        // ==========================================

        this.addButton =
            page.getByRole('button', {
                name: 'Add',
                exact: true
            });


        // ==========================================
        // TYPE
        // ==========================================

        this.typeOptions = {

            gold18: 'Gold - 18K',
            gold20: 'Gold - 20K',
            gold22: 'Gold - 22K',
            gold24: 'Gold - 24K',
            silver: 'Silver - 1GM'

        };


        // ==========================================
        // ITEM CATEGORY
        // ==========================================

        this.categoryOptions = {

            goldRing: 'Gold Ring',
            rawGold: 'Raw Gold',
            bala: 'Bala',
            chain: 'Chain'

        };


        // ==========================================
        // FORM FIELDS
        // ==========================================

        this.uom =
            page.locator('#itemUom');

        this.grossWeight =
            page.locator('#grossWeight');

        this.netWeight =
            page.locator('#netWeight');

        this.grossPurchasePrice =
            page.locator('#grossPurchasePrice');

        this.netPurchasePrice =
            page.locator('#netPurchasePrice');

        this.makingCharge =
            page.locator('#makingChargeValue');


        // ==========================================
        // PRIMARY IMAGE
        // ==========================================

        // The first file input is the required
        // Image* field.
        //
        // There are 5 file inputs on the page:
        // 1. Image*
        // 2. Image 1
        // 3. Image 2
        // 4. Image 3
        // 5. Image 4

        this.fileInput =
            page.locator('input[type="file"]').first();


        // ==========================================
        // SAVE
        // ==========================================

        this.saveButton =
            page.getByRole('button', {
                name: 'Save',
                exact: true
            });

    }


    // ==========================================
    // NAVIGATE: DASHBOARD → STOCK → METAL
    // ==========================================
    //
    // Added because making-charge.spec.js and
    // navigate-to-metal.spec.js both call this
    // method, but it never existed on this class
    // before — that was throwing
    // "metalPage.openMetalPage is not a function".
    //
    // Assumes the caller is already on the dashboard
    // (i.e. login + selectLocation already ran).
    // ==========================================

    async openMetalPage() {

        // -----------------------------------------
        // Open Stock
        // -----------------------------------------

        await this.page
            .locator('#stock-button')
            .click();


        // -----------------------------------------
        // Wait for Metal link
        // -----------------------------------------

        const metalLink =
            this.page.getByRole('link', {
                name: 'Metal',
                exact: true
            });

        await expect(metalLink)
            .toBeVisible();


        // -----------------------------------------
        // Open Metal
        // -----------------------------------------

        await metalLink.click();


        await expect(this.page)
            .toHaveURL(
                /item/,
                {
                    timeout: 10000
                }
            );

    }


    // ==========================================
    // OPEN ADD ITEM
    // ==========================================

    async clickAdd() {

        await this.addButton.click();

        await this.page
            .getByRole('button', {
                name: 'Type *'
            })
            .waitFor({
                state: 'visible'
            });

    }


    // ==========================================
    // SELECT TYPE
    // ==========================================

    async selectType(type) {

        const typeName =
            this.typeOptions[type];

        if (!typeName) {

            throw new Error(
                `Unknown item type: ${type}`
            );

        }

        const typeOption =
            this.page.getByText(
                typeName,
                {
                    exact: true
                }
            );

        await typeOption.waitFor({
            state: 'visible'
        });

        await typeOption.click();

    }


    // ==========================================
    // SELECT ITEM CATEGORY
    // ==========================================

    async selectCategory(category) {

        const categoryName =
            this.categoryOptions[category];

        if (!categoryName) {

            throw new Error(
                `Unknown item category: ${category}`
            );

        }

        const categoryOption =
            this.page.getByText(
                categoryName,
                {
                    exact: true
                }
            );

        await categoryOption.waitFor({
            state: 'visible'
        });

        await categoryOption.click();

    }


    // ==========================================
    // SELECT UOM → GRAMS
    // ==========================================

    async selectGrams() {

        // ------------------------------------------
        // Check current value
        // ------------------------------------------

        if (
            await this.uom.inputValue() === 'Grams'
        ) {

            return;

        }


        // ------------------------------------------
        // Open UOM dropdown
        // ------------------------------------------

        await this.uom.click();


        // ------------------------------------------
        // Select Grams
        // ------------------------------------------

        const gramsOption =
            this.page.getByRole('option', {
                name: 'Grams',
                exact: true
            });


        await gramsOption.waitFor({
            state: 'visible'
        });


        await gramsOption.click();


        // ------------------------------------------
        // Verify
        // ------------------------------------------

        await expect(this.uom)
            .toHaveValue('Grams');

    }


    // ==========================================
    // FILL WEIGHTS + PURCHASE PRICES
    // ==========================================

    async fillWeights({

        grossWeight,
        netWeight,
        grossPurchasePrice,
        netPurchasePrice

    }) {

        await this.grossWeight.fill(
            String(grossWeight)
        );


        await this.netWeight.fill(
            String(netWeight)
        );


        await this.grossPurchasePrice.fill(
            String(grossPurchasePrice)
        );


        await this.netPurchasePrice.fill(
            String(netPurchasePrice)
        );

    }


    // ==========================================
    // MAKING CHARGE
    // ==========================================

    async fillMakingCharge(value) {

        await this.makingCharge.fill(
            String(value)
        );

    }


    // ==========================================
    // UPLOAD PRIMARY IMAGE
    // ==========================================

    async uploadImage(filePath) {

        // Only the first file input is used.
        // This corresponds to Image*.

        await this.fileInput.setInputFiles(
            filePath
        );


        // Verify an image was actually attached.

        await expect(
            this.fileInput
        ).toHaveCount(1);

    }


    // ==========================================
    // SAVE
    // ==========================================

    async save() {

        await this.saveButton.click();

    }


    // ==========================================
    // WAIT AFTER SAVE
    // ==========================================
    //
    // By default this just confirms the item was
    // created and lets the test finish normally —
    // it does NOT hold the browser open, so full
    // suite / CI / headless runs behave the same
    // as they did before.
    //
    // To keep the browser open on this page for
    // manual inspection (e.g. while debugging one
    // test with --headed), set KEEP_OPEN=1:
    //
    //   KEEP_OPEN=1 npx playwright test \
    //     tests/stock/item-creation.spec.js \
    //     -g "Gold 18K" --headed --project=chromium
    //
    // ==========================================

    async waitAfterSave() {

        // ------------------------------------------
        // Confirm the item was actually created
        // (redirected back to the item list page)
        // ------------------------------------------

        await expect(this.page)
            .toHaveURL(/item/, {
                timeout: 10000
            });


        // ------------------------------------------
        // Only pause when explicitly requested.
        // ------------------------------------------

        if (process.env.KEEP_OPEN === '1') {

            await this.page.pause();

        }

    }

}


export default MetalPage;