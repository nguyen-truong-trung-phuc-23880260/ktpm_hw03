import { test, expect } from './_helpers';

// TC-NAV-003 | FR-NAV-03 | BVA on viewport width + state transition (menu closed ↔ open)
test('TC-NAV-003: Menu collapses to a working toggle on a narrow screen', {
  annotation: [{ type: 'requirement', description: 'FR-NAV-03' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  const toggle = page.locator('button.navbar-toggle');
  const links = page.locator('#mainMenu a');
  // Bootstrap 3 ignores a toggle click while the menu is still animating, so wait for the transition to end.
  const settled = () => expect(page.locator('.navbar-collapse')).not.toHaveClass(/collapsing/);

  await test.step('1200 px: inline menu, no toggle', async () => {
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto('/');
    await expect.soft(links.first()).toBeVisible();
    await expect.soft(toggle, 'no toggle at 1200 px').toBeHidden();
  });

  await test.step('768 px: record the state (breakpoint is an assumption)', async () => {
    await page.setViewportSize({ width: 768, height: 800 });
    await page.goto('/');
    const state = `toggle visible: ${await toggle.isVisible()}, links visible: ${await links.first().isVisible()}`;
    testInfo.annotations.push({ type: 'observation-768px', description: state });
  });

  await test.step('375 px: links hidden, toggle shown', async () => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect.soft(toggle, 'toggle at 375 px').toBeVisible();
    await expect.soft(links.first(), 'links hidden while closed').toBeHidden();
  });

  await test.step('Open toggle → links appear → Register works', async () => {
    await toggle.click();
    await settled();
    await expect.soft(links.first(), 'links visible after opening').toBeVisible();
    await links.filter({ hasText: 'Register' }).click();
    await expect.soft(page).toHaveURL(/\/register$/);
  });

  await test.step('Back → open → close again', async () => {
    await page.goBack();
    await toggle.click();
    await settled();
    await expect.soft(links.first(), 'open').toBeVisible();
    await toggle.click();
    await settled();
    await expect.soft(links.first(), 'closed again').toBeHidden();
  });
});
