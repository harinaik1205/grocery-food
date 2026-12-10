describe('LoginScreen', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
    });
    await waitFor(element(by.id('login-screen')))
      .toBeVisible()
      .withTimeout(5000);
  });

  it('should fill phone input', async () => {
    const inputElement = await element(by.id('phone-input'));
    await expect(inputElement).toBeVisible();
    await inputElement.typeText('9398476971');
    await expect(inputElement).toHaveText('9398476971');
  });

  it('should navigate to otp screen', async () => {
    const continueBtn = await element(by.id('continue-btn'));
    await continueBtn.tap();
    await waitFor(element(by.id('OtpScreen'))).toBeVisible();
  });
});
