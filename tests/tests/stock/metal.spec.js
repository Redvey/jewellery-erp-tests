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


test('Navigate to Metal', async ({ page }) => {

    const loginPage =
        new LoginPage(page);

    const selectLocation =
        new SelectLocationPage(page);

    const metalPage =
        new MetalPage(page);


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


    // Verify Metal page

    await expect(page)
        .toHaveURL(/item/);
});