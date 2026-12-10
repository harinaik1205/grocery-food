describe('LoginProcess', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
    });

    await waitFor(element(by.id('login-screen')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('Login authentication flow', async () => {
    await element(by.id('phone-input')).typeText('9398476977');
    await element(by.id('continue-btn')).tap();
    await waitFor(element(by.id('OtpScreen')))
      .toBeVisible()
      .withTimeout(3000);

    for (let i = 0; i < 6; i++) {
      await element(by.id(`otp-input-${i}`)).typeText(String(i + 1));
    }

    await element(by.id('verify-button')).tap();

    await waitFor(element(by.id('GroceryHomeScreen'))).toBeVisible();
  });
});
