class CreateItemPage {

    constructor(page) {

        this.page = page;


        // =====================================================
        // TYPE
        // =====================================================

        this.typeButtons = {
            gold18: page.getByRole('button', {
                name: /Gold\s*[-–]\s*18K/i
            }),

            gold20: page.getByRole('button', {
                name: /Gold\s*[-–]\s*20K/i
            }),

            gold22: page.getByRole('button', {
                name: /Gold\s*[-–]\s*22K/i
            }),

            gold24: page.getByRole('button', {
                name: /Gold\s*[-–]\s*24K/i
            }),

            silver: page.getByRole('button', {
                name: /Silver\s*[-–]\s*1GM/i
            })
        };


        // =====================================================
        // ITEM CATEGORY
        // =====================================================

        this.categoryButtons = {

            goldRing: page.getByRole('button', {
                name: 'Gold Ring',
                exact: true
            }),

            rawGold: page.getByRole('button', {
                name: 'Raw Gold',
                exact: true
            }),

            bala: page.getByRole('button', {
                name: 'Bala',
                exact: true
            }),

            chain: page.getByRole('button', {
                name: 'Chain',
                exact: true
            })
        };


        // =====================================================
        // GENERAL INFORMATION
        // =====================================================

        this.itemCode = page.getByLabel('Item Code');

        this.uom = page.locator('#uom');

        this.po = page.locator('#po');

        this.hsnCode = page.getByLabel('HSN Code');

        this.hallMarkCode = page.getByLabel(
            'Hall Mark Code'
        );

        this.mrp = page.getByLabel('MRP');

        this.storage = page.locator('#storage');

        this.remarks = page.getByLabel('Remarks');


        // =====================================================
        // WEIGHT
        // =====================================================

        this.tunch = page.getByLabel('Tunch');

        this.wastage = page.getByLabel('Wastage');

        this.grossWeight = page.getByLabel(
            'Gross Weight'
        );

        this.netWeight = page.getByLabel(
            'Net Weight'
        );

        this.grossPurchasePrice = page.getByLabel(
            'Gross Purchase Price'
        );

        this.netPurchasePrice = page.getByLabel(
            'Net Purchase Price'
        );


        // =====================================================
        // MAKING CHARGE
        // =====================================================

        this.makingChargeType = page.locator(
            '#makingChargeType'
        );

        this.makingChargeValue = page.locator(
            '#makingChargeValue'
        );

        this.makingChargeCalculationOn = page.locator(
            '#makingChargeCalculationOn'
        );

        this.calculationType = page.locator(
            '#calculationType'
        );


        // =====================================================
        // MAIN METAL
        // =====================================================

        this.mainMetalWeight = page.getByLabel(
            'Main Metal Weight'
        );

        this.mainMetalPurchasePrice = page.getByLabel(
            'Main Metal Purchase Price'
        );


        // =====================================================
        // OTHER METAL
        // =====================================================

        this.otherMetalWeight = page.getByLabel(
            'Other Metal Weight'
        );

        this.otherMetalPurchasePrice = page.getByLabel(
            'Other Metal Purchase Price'
        );


        // =====================================================
        // IMAGE
        // =====================================================

        this.fileInput = page.locator(
            'input[type="file"]'
        );


        // =====================================================
        // SAVE
        // =====================================================

        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });
    }


    // =========================================================
    // TYPE
    // =========================================================

    async selectType(type) {

        const button = this.typeButtons[type];

        if (!button) {
            throw new Error(
                `Unknown item type: ${type}`
            );
        }

        await button.click();
    }


    // =========================================================
    // CATEGORY
    // =========================================================

    async selectCategory(category) {

        const button =
            this.categoryButtons[category];

        if (!button) {
            throw new Error(
                `Unknown item category: ${category}`
            );
        }

        await button.click();
    }


    // =========================================================
    // GENERAL INFORMATION
    // =========================================================

    async fillGeneralInfo(item) {

        await this.itemCode.fill(
            item.itemCode
        );

        // UOM
        await this.uom.click();

        await this.page.getByRole('option', {
            name: item.uom,
            exact: true
        }).click();


        // PO
        if (item.po !== null) {

            await this.po.click();

            await this.page.getByRole('option', {
                name: item.po,
                exact: true
            }).click();
        }


        // HSN
        await this.hsnCode.fill(
            String(item.hsnCode)
        );


        // Hall Mark Code
        if (item.hallMarkCode) {

            await this.hallMarkCode.fill(
                item.hallMarkCode
            );
        }


        // MRP
        await this.mrp.fill(
            String(item.mrp)
        );


        // Storage
        if (item.storage !== null) {

            await this.storage.click();

            await this.page.getByRole('option', {
                name: item.storage,
                exact: true
            }).click();
        }


        // Remarks
        await this.remarks.fill(
            item.remarks
        );
    }


    // =========================================================
    // WEIGHT
    // =========================================================

    async fillWeight(item) {

        /*
         * Tunch and Wastage are automatically calculated
         * by the application based on metal type.
         *
         * Therefore we DON'T fill them.
         */

        await this.grossWeight.fill(
            String(item.grossWeight)
        );

        await this.netWeight.fill(
            String(item.netWeight)
        );

        await this.grossPurchasePrice.fill(
            String(item.grossPurchasePrice)
        );

        await this.netPurchasePrice.fill(
            String(item.netPurchasePrice)
        );
    }


    // =========================================================
    // MAKING CHARGE TYPE
    // =========================================================

    async selectMakingChargeType(type) {

        await this.makingChargeType.click();

        await this.page.getByRole('option', {
            name: type,
            exact: true
        }).click();
    }


    // =========================================================
    // CALCULATION TYPE
    // =========================================================

    async selectCalculationType(type) {

        await this.calculationType.click();

        await this.page.getByRole('option', {
            name: type,
            exact: true
        }).click();
    }


    // =========================================================
    // MAKING CHARGE CALCULATION ON
    // =========================================================

    async selectMakingChargeCalculationOn(value) {

        await this.makingChargeCalculationOn.click();

        await this.page.getByRole('option', {
            name: value,
            exact: true
        }).click();
    }


    // =========================================================
    // MAKING CHARGE VALUE
    // =========================================================

    async enterMakingChargeValue(value) {

        await this.makingChargeValue.fill(
            String(value)
        );
    }


    // =========================================================
    // COMPLETE MAKING CHARGE
    // =========================================================

    async fillMakingCharge(item) {

        await this.selectMakingChargeType(
            item.makingChargeType
        );

        if (item.calculationType !== undefined) {

            await this.selectCalculationType(
                item.calculationType
            );
        }

        if (
            item.makingChargeCalculationOn !==
            undefined
        ) {

            await this.selectMakingChargeCalculationOn(
                item.makingChargeCalculationOn
            );
        }

        if (
            item.makingChargeValue !==
            undefined
        ) {

            await this.enterMakingChargeValue(
                item.makingChargeValue
            );
        }
    }


    // =========================================================
    // IMAGE
    // =========================================================

    async uploadImage(imagePath) {

        await this.fileInput.first().setInputFiles(
            imagePath
        );
    }


    // =========================================================
    // SAVE
    // =========================================================

    async save() {

        await this.saveButton.click();
    }
}

export default CreateItemPage;