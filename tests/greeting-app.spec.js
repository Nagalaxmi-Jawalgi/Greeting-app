const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('Modern Greeting Web Application', () => {
  test.beforeEach(async ({ page }) => {
    const filePath = path.join(__dirname, '..', 'index.html');
    await page.goto(`file://${filePath}`);
  });

  test('displays label "Enter Your Name" on load', async ({ page }) => {
    const label = page.locator('label.label, .label').first();
    await expect(label).toBeVisible();
    await expect(label).toHaveText('Enter Your Name');
  });

  test('has text input with placeholder "Type your name here"', async ({ page }) => {
    const input = page.locator('#nameInput');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('has Greet button', async ({ page }) => {
    const button = page.locator('#greetButton');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('Greet');
  });

  test('displays greeting with name when button is clicked', async ({ page }) => {
    const input = page.locator('#nameInput');
    const button = page.locator('#greetButton');
    const message = page.locator('#greetingMessage');

    await input.fill('Alice');
    await button.click();

    await expect(message).toHaveText('Hello Alice');
  });

  test('displays "Hello" when name is empty and button is clicked', async ({ page }) => {
    const button = page.locator('#greetButton');
    const message = page.locator('#greetingMessage');

    await button.click();

    await expect(message).toHaveText('Hello');
  });

  test('displays greeting below the button', async ({ page }) => {
    const button = page.locator('#greetButton');
    const message = page.locator('#greetingMessage');

    await page.locator('#nameInput').fill('Test');
    await button.click();

    const buttonBox = await button.boundingBox();
    const messageBox = await message.boundingBox();

    expect(messageBox.y).toBeGreaterThan(buttonBox.y + buttonBox.height - 5);
  });

  test('greeting updates when name changes and button clicked again', async ({ page }) => {
    const input = page.locator('#nameInput');
    const button = page.locator('#greetButton');
    const message = page.locator('#greetingMessage');

    await input.fill('First');
    await button.click();
    await expect(message).toHaveText('Hello First');

    await input.fill('Second');
    await button.click();
    await expect(message).toHaveText('Hello Second');
  });

  test('confetti animation container exists', async ({ page }) => {
    const canvas = page.locator('#confettiCanvas');
    await expect(canvas).toBeVisible();
  });

  test('party popper animation container exists', async ({ page }) => {
    const container = page.locator('#partyPopperContainer');
    await expect(container).toBeVisible();
  });

  test('glow burst animation container exists', async ({ page }) => {
    const container = page.locator('#glowBurstContainer');
    await expect(container).toBeVisible();
  });

  test('clicking Greet triggers animation - no overlap (containers empty initially)', async ({ page }) => {
    const input = page.locator('#nameInput');
    const button = page.locator('#greetButton');

    await input.fill('User');
    await button.click();

    await page.waitForTimeout(500);

    const partyContainer = page.locator('#partyPopperContainer');
    const glowContainer = page.locator('#glowBurstContainer');

    const hasPartyPoppers = (await partyContainer.locator('.party-popper').count()) > 0;
    const hasGlowBursts = (await glowContainer.locator('.glow-burst').count()) > 0;
    const hasConfetti = await page.evaluate(() => {
      const canvas = document.getElementById('confettiCanvas');
      const ctx = canvas.getContext('2d');
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i] !== 0 || pixels[i + 1] !== 0 || pixels[i + 2] !== 0) return true;
      }
      return false;
    });

    const exactlyOneAnimation = [hasPartyPoppers, hasGlowBursts, hasConfetti].filter(Boolean).length === 1;
    expect(exactlyOneAnimation).toBeTruthy();
  });

  test('Enter key triggers greet', async ({ page }) => {
    const input = page.locator('#nameInput');
    const message = page.locator('#greetingMessage');

    await input.fill('KeyPress');
    await input.press('Enter');

    await expect(message).toHaveText('Hello KeyPress');
  });

  test('UI is centered', async ({ page }) => {
    const card = page.locator('.greeting-card');
    await expect(card).toBeVisible();

    const viewport = page.viewportSize();
    const cardBox = await card.boundingBox();

    const cardCenterX = cardBox.x + cardBox.width / 2;
    const viewportCenterX = viewport.width / 2;

    expect(Math.abs(cardCenterX - viewportCenterX)).toBeLessThan(50);
  });
});
