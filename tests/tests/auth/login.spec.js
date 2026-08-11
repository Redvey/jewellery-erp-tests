import {
    test,
    expect
} from '@playwright/test';

import LoginPage
    from '../../pages/login.js';


test('Login to Jewellery ERP', async ({ page }) => {

    const loginPage =
        new LoginPage(page);


    await loginPage.login(
        '1234567890',
        'abc@123'
    );


    await expect(page)
        .toHaveURL(/select-location/);
});