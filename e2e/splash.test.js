describe('Zesta Splash Screen', () => {
  beforeAll(async () => {
    await device.launchApp({
      newInstance: true,
    });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should display the Zesta logo', async () => {
    await expect(element(by.id('logo'))).toBeVisible();
  });

  it('should display the brand name', async () => {
    await expect(element(by.id('brand-name'))).toBeVisible();
    await expect(element(by.text('Zesta'))).toBeVisible();
  });

  it('should display the tagline', async () => {
    await expect(element(by.id('tagline'))).toBeVisible();

    await expect(element(by.text('Food & groceries, one app'))).toBeVisible();
  });

  it('should navigate to Login screen when user is logged out', async () => {
    await waitFor(element(by.id('login-screen')))
      .toBeVisible()
      .withTimeout(5000);
  });

  it('should navigate to Grocery Home Screen when user taps on skip button', async () => {
    const skipButton = element(by.id('skipBtn'));
    await expect(skipButton).toBeVisible();
    await skipButton.tap();
    await waitFor(element(by.id('GroceryHomeScreen')))
      .toBeVisible()
      .withTimeout(5000);
    await expect(element(by.id('GroceryHomeScreen'))).toBeVisible();
  });
});
