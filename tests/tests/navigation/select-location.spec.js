import {
    test,
    expect
} from '@playwright/test';

import LoginPage
    from '../../pages/login.js';

import SelectLocationPage
    from '../../pages/select-location.js';


test('Select location', async ({ page }) => {

    const loginPage =
        new LoginPage(page);

    const selectLocation =
        new SelectLocationPage(page);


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


    // Verify dashboard

    await expect(page)
        .toHaveURL(/dashboard/);
});