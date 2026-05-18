import { test, expect } from '@playwright/test';

test('Open new tab and verify context', async ({ page, context }, testInfo) => {
  await page.goto('https://the-internet.herokuapp.com/windows');
  const step1 = testInfo.outputPath('screenshot/step1-main.png');
  await page.screenshot({path:step1});
  await page.waitForTimeout(2000);

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Click Here'),
  ]);
  await newPage.waitForLoadState();
  const step2 = testInfo.outputPath('screenshot/step2-main.png');
  await page.screenshot({path:step2});
  await newPage.waitForTimeout(2000);


  await expect(newPage.locator('body')).toContainText('New Window')
  await newPage.close();
  
  const step3 = testInfo.outputPath('screenshot/step3-main.png');
  await page.screenshot({path:step3});
  await page.waitForTimeout(2000);
  await expect(page.locator('text=Click Here')).toBeVisible();
  // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
});
