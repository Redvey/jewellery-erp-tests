import { expect } from '@playwright/test';

class SelectLocationPage {

    constructor(page) {
        this.page = page;

        this.level1 = page.locator('#level1');
        this.level2 = page.locator('#level2');
        this.role = page.locator('#role');

        this.saveButton = page.getByRole('button', {
            name: 'Save',
            exact: true
        });
    }

    async selectOption(locator, value) {
        await expect(locator).toBeVisible({
            timeout: 15000
        });

        await locator.click();

        const option = this.page.getByRole('option', {
            name: value,
            exact: true
        });

        await expect(option).toBeVisible({
            timeout: 10000
        });

        await option.click();
    }

    async selectLocation(level1, level2, role) {

        await this.selectOption(this.level1, level1);

        await expect(this.level2).toBeEnabled({
            timeout: 10000
        });

        await this.selectOption(this.level2, level2);

        await this.selectOption(this.role, role);

        await expect(this.saveButton).toBeEnabled({
            timeout: 10000
        });

        await this.saveButton.click();

        await expect(this.page).toHaveURL(
            /dashboard/,
            { timeout: 15000 }
        );
    }
}

export default SelectLocationPage;