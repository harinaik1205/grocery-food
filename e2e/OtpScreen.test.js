describe('otp screen', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
    });

    await waitFor(element(by.id('login-screen')))
      .toBeVisible()
      .withTimeout(3000);
  });

  it('should navigate to otp screen', async () => {
    await element(by.id('phone-input')).typeText('9398476977');
    await element(by.id('continue-btn')).tap();
    await waitFor(element(by.id('OtpScreen'))).toBeVisible();
  });

  it('should have 6 inputs', async () => {
    for (let i = 0; i < 6; i++) {
      console.log(`Checking otp-input-${i}`);
      await waitFor(element(by.id(`otp-input-${i}`))).toBeVisible();
    }
  });

  it('should fill otp inputs', async () => {
    await waitFor(element(by.id('otp-input-0')))
      .toBeVisible()
      .withTimeout(5000);
    for (let i = 0; i < 6; i++) {
      await element(by.id(`otp-input-${i}`)).typeText(String(i + 1));
    }
  });

  it('navigate to home screen', async () => {
    await element(by.id('verify-button')).tap();

    await waitFor(element(by.id('GroceryHomeScreen'))).toBeVisible();
  });
});
