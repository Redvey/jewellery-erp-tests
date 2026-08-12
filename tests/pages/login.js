import { expect } from '@playwright/test';

class LoginPage {

    constructor(page) {
        this.page = page;

        // Username is a standard text input with a visible label.
        this.username = page.getByLabel('Username');

        // Password inputs have type="password" so they are NOT role=textbox.
        // Use the label instead.
        this.password = page.getByLabel('Password');

        this.loginButton = page.getByRole('button', {
            name: 'Login'
        });
    }

    async login(username, password) {

        await this.page.goto('https://gold.av6.co.in/login');

        // Wait for the form to be ready before filling
        await expect(this.username).toBeVisible();

        await this.username.fill(username);
        await this.password.fill(password);

        // The Login button starts disabled and only enables after
        // client-side validation runs on the filled fields. Clicking
        // while disabled is a no-op and leaves the test stuck on /login.
        await expect(this.loginButton).toBeEnabled({
            timeout: 10000
        });

        // Start listening for the auth response BEFORE clicking, to
        // avoid a race between the click and the network call.
        // Adjust the URL pattern to the real login endpoint if this
        // is too loose in your app (check the Network tab).
        const loginResponsePromise = this.page.waitForResponse(
            (response) =>
                /login|auth/i.test(response.url()) &&
                response.request().method() === 'POST'
        );

        await this.loginButton.click();

        const loginResponse = await loginResponsePromise;

        // Fail fast with a clear reason instead of a vague URL timeout
        // if the credentials/auth call itself failed.
        expect(
            loginResponse.ok(),
            `Login request failed: ${loginResponse.status()} ${loginResponse.statusText()}`
        ).toBeTruthy();

        // Wait for the app to navigate away from /login.
        // It goes to /select-location after successful authentication.
        await expect(this.page).toHaveURL(/select-location/, { timeout: 15000 });
    }
}

export default LoginPage;