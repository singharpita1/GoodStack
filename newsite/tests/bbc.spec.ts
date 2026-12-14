// This file is organized according to my preference:
// 1. All element locators are defined in separate .ts files.
// 2. All functions are also defined within these .ts files to maintain a clean .spec.ts file.
// This organization makes the test files clean and easy to read, with locators centralized 
// in one place for easy maintenance and changes.

import { expect, test } from '@playwright/test'
import { BbcPage } from '../pages/bbcPage';

test.describe.configure({ mode: 'parallel' });
test.describe('execute', () => {
  let bbcPage: BbcPage;

  test.beforeEach(async ({ page }) => {
    bbcPage = new BbcPage(page)
    console.log("bbcPage.url is:", bbcPage.url)
    await bbcPage.visit();  // Visit the homepage before each test
  });

  // Go to BBC and check if site is loading
  test('goto BBC and check its loading', async ({page}) => {
    await expect(bbcPage.bbcLogo).toBeVisible(); // Check if BBC logo is visible
    await expect(bbcPage.welcomeToBbcMessage).toBeVisible(); // Check welcome message appears
    await expect(bbcPage.welcomeToBbcMessage).toContainText("Welcome to the BBC") // check welcome to bbc message is displayed
  });

  // Go to BBC homepage and check the headers
  test('goto BBC and check its headers', async ({page}) => {
    await expect(bbcPage.bbcLogo).toBeVisible(); // Check BBc logo is visbile
    await bbcPage.checkHeadersOnBbcHomepage() // Check headers is displayed
  });

  // Navigate to the BBC website and verify that clicking the logo redirects to the correct page
// test('navigate to BBC News and return to homepage', async ({ page }) => {
//     await expect(bbcPage.news).toBeVisible();

//     await bbcPage.news.click();

//     await expect(page).toHaveURL(
//         /^https:\/\/www\.bbc\.(co\.uk|com)\/news\/?$/
//     );

//     //await bbcPage.bbcLogo.click();
//     await page.getByRole('navigation', { name: 'BBC', exact: true }).getByRole('link', { name: 'Home', exact: true }).click();

//     await expect(page).toHaveURL(
//         /^https:\/\/www\.bbc\.(co\.uk|com)\/?$/
//     );
// });


test('navigate to BBC News and return using browser back', async ({ page }) => {

    // Verify the News link is visible
    await expect(bbcPage.news).toBeVisible();

    // Navigate to BBC News
    await bbcPage.news.click();

    await expect(page).toHaveURL(
        /^https:\/\/www\.bbc\.(co\.uk|com)\/news\/?$/
    );

    // Return to homepage using browser Back
    await page.goBack({ waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(
        /^https:\/\/www\.bbc\.(co\.uk|com)\/?$/
    );
});




  // Verify that clicking the Sign In button navigates to the login page.
  test('click on sign in button and check login page is displayed', async ({page}) => {
   await bbcPage.clickSignInAndCheckLoginPageIsDisplayed() // This function will check login page is displayed
  })
})
