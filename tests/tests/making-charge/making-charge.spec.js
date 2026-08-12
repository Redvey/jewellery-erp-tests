import {
    test,
    expect
} from '@playwright/test';

import LoginPage
    from '../../pages/login.js';

import SelectLocationPage
    from '../../pages/select-location.js';

import MetalPage
    from '../../pages/metal.js';

import CreateItemPage
    from '../../pages/create-item.js';


test.beforeEach(async ({ page }) => {

    const loginPage =
        new LoginPage(page);

    const selectLocation =
        new SelectLocationPage(page);

    const metalPage =
        new MetalPage(page);

    const createItem =
        new CreateItemPage(page);


    // Login

    await loginPage.login(
        '1234567890',
        'abc@123'
    );


    // Select location

    await selectLocation.selectLocation(
        'Demo Level1',
        'Demo Level2',
        'Super admin'
    );


    // Dashboard → Stock → Metal

    await metalPage.openMetalPage();


    // Open Create Item

    await metalPage.clickAdd();
});


// =====================================================
// FIXED
// =====================================================

test(
    'Making Charge - Fixed',
    async ({ page }) => {

        const createItem =
            new CreateItemPage(page);


        await createItem.fillMakingCharge({

            makingChargeType:
                'Fixed',

            calculationType:
                'Calculated',

            makingChargeCalculationOn:
                'Net',

            makingChargeValue:
                500
        });


        await expect(
            createItem.makingChargeType
        ).toHaveValue('Fixed');


        await expect(
            createItem.calculationType
        ).toHaveValue('Calculated');


        await expect(
            createItem.makingChargeCalculationOn
        ).toHaveValue('Net');


        await expect(
            createItem.makingChargeValue
        ).toHaveValue('500');
    }
);


// =====================================================
// PERCENTAGE
// =====================================================

test(
    'Making Charge - Percentage',
    async ({ page }) => {

        const createItem =
            new CreateItemPage(page);


        await createItem.fillMakingCharge({

            makingChargeType:
                'Percentage',

            calculationType:
                'Calculated',

            makingChargeCalculationOn:
                'Net',

            makingChargeValue:
                5
        });


        await expect(
            createItem.makingChargeType
        ).toHaveValue('Percentage');


        await expect(
            createItem.calculationType
        ).toHaveValue('Calculated');


        await expect(
            createItem.makingChargeCalculationOn
        ).toHaveValue('Net');


        await expect(
            createItem.makingChargeValue
        ).toHaveValue('5');
    }
);


// =====================================================
// PER UNIT PERCENTAGE
// =====================================================

test(
    'Making Charge - Per Unit Percentage',
    async ({ page }) => {

        const createItem =
            new CreateItemPage(page);


        await createItem.fillMakingCharge({

            makingChargeType:
                'Per Unit Percentage',

            calculationType:
                'Calculated',

            makingChargeCalculationOn:
                'Net',

            makingChargeValue:
                5
        });


        await expect(
            createItem.makingChargeType
        ).toHaveValue(
            'Per Unit Percentage'
        );


        await expect(
            createItem.calculationType
        ).toHaveValue(
            'Calculated'
        );


        await expect(
            createItem.makingChargeCalculationOn
        ).toHaveValue(
            'Net'
        );


        await expect(
            createItem.makingChargeValue
        ).toHaveValue('5');
    }
);


// =====================================================
// PER UNIT FIXED
// =====================================================

test(
    'Making Charge - Per Unit Fixed',
    async ({ page }) => {

        const createItem =
            new CreateItemPage(page);


        await createItem.fillMakingCharge({

            makingChargeType:
                'Per Unit Fixed',

            calculationType:
                'Calculated',

            makingChargeCalculationOn:
                'Net',

            makingChargeValue:
                500
        });


        await expect(
            createItem.makingChargeType
        ).toHaveValue(
            'Per Unit Fixed'
        );


        await expect(
            createItem.calculationType
        ).toHaveValue(
            'Calculated'
        );


        await expect(
            createItem.makingChargeCalculationOn
        ).toHaveValue(
            'Net'
        );


        await expect(
            createItem.makingChargeValue
        ).toHaveValue('500');
    }
);
