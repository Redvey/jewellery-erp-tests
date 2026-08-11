class SelectLocationPage {

    constructor(page) {
        this.page = page;

        this.level1 = page.locator('#level1');
        this.level2 = page.locator('#level2');
        this.role = page.locator('#role');

        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });
    }

    async selectLocation(level1, level2, role) {

        // Level 1
        await this.level1.click();

        await this.page.getByRole('option', {
            name: level1,
            exact: true
        }).click();


        // Level 2
        await this.level2.click();

        await this.page.getByRole('option', {
            name: level2,
            exact: true
        }).click();


        // Role
        await this.role.click();

        await this.page.getByRole('option', {
            name: role,
            exact: true
        }).click();


        // Save
        await this.saveButton.click();
    }
}

export default SelectLocationPage;