import { Locator, Page, expect } from '@playwright/test'
import exp from 'constants';

export class BbcPage {
    page: Page
    requestsSent: Request[] = []
    url: string

    public bbcLogo: Locator;
    public welcomeToBbcMessage: Locator;
    public bbcSignIn: Locator;
    public cookiePopUP: Locator;
    public email: Locator;
    public notification: Locator;
    public home: Locator;
    public news: Locator;
    public sports: Locator;
    public weather: Locator;
    public iPlayer: Locator;
    public sounds: Locator;
    public bitSize: Locator;
    public health: Locator;
    public arts: Locator;
    public culture: Locator;
    public travel: Locator;


    constructor(page: Page) {
        this.page = page
        this.url = 'https://www.bbc.co.uk/'
        this.bbcLogo = this.page.getByRole('link', { name: 'BBC Homepage' });
        this.welcomeToBbcMessage = this.page.getByText('Welcome to the BBC');
        this.bbcSignIn = this.page.getByRole('link', { name: 'Sign in' });
        this.cookiePopUP = this.page.getByRole('region', { name: 'Cookies on the BBC website' });
        this.email = this.page.getByTestId('input');
        this.notification = this.page.getByRole('link', { name: 'Notifications' });
        this.home = this.home = this.page.getByRole('link', {name: 'Home',exact: true}).first();
        this.news = this.page.getByRole('link', { name: 'News',exact: true }).first();
        this.sports = this.page.getByTestId('header-content').getByRole('link', { name: 'Sport' });
        this.weather = this.page.getByTestId('header-content').getByRole('link', { name: 'Weather' });
        this.iPlayer = this.page.getByTestId('header-content').getByRole('link', { name: 'iPlayer' });
        this.sounds = this.page.getByTestId('header-content').getByRole('link', { name: 'Sounds' });
        this.bitSize = this.page.getByTestId('header-content').getByRole('link', { name: 'Bitesize' });
        this.health = this.page.getByTestId('header-content').getByRole('link', { name: 'Health' });
        this.arts = this.page.getByTestId('header-content').getByRole('link', { name: 'Arts' });
        this.culture = this.page.getByTestId('header-content').getByRole('link', { name: 'Culture' });
        this.travel = this.page.getByTestId('header-content').getByRole('link', { name: 'Travel' });
    }

    async visit() {
    await this.page.goto(this.url, {
        waitUntil: 'domcontentloaded'
    });

    // Check whether BBC redirects to the international site
    await this.page.waitForURL(
        /https:\/\/www\.bbc\.(co\.uk|com)\//,
        { waitUntil: 'domcontentloaded' }
    );

    await expect(this.bbcLogo).toBeVisible();

    console.log('BBC URL:', this.page.url());
}

    // Method to click the "Sign In" button and verify the Sign In page is displayed
    async clickSignInAndCheckLoginPageIsDisplayed() {
        await expect(this.bbcSignIn).toBeVisible();
        await this.bbcSignIn.click();

        // Handle cookies pop-up if present
        const acceptCookies = this.cookiePopUP.getByTestId('accept-button');
        if (await acceptCookies.isVisible()) {
        await acceptCookies.waitFor();
        await acceptCookies.click();
        }

        // Wait for login page elements to appear
        await expect(this.email).toBeVisible();
    }

     // Method to to check all the header items on BBC homepage
    //  async checkHeadersOnBbcHomepage() {
    // //     const headerElementsUK = [
    // //         this.home,
    // //         this.news,
    // //         this.sports,
    // //         this.weather,
    // //         this.iPlayer,
    // //         this.sounds,
    // //         this.bitSize
    // //     ];

    // //     const headerElementsNotUK = [
    // //         this.home,
    // //         this.news,
    // //         this.sports,
    // //         this.health,
    // //         this.culture,
    // //         this.arts,
    // //         this.travel
    // //     ];

    // // // Links shared by the UK and international versions
    // // await expect(this.bbcLogo).toBeVisible();
    // // await expect(this.news).toBeVisible();

    // // const currentUrl = new URL(this.page.url());
    // // const isUKSite = currentUrl.hostname === 'www.bbc.co.uk';
    
    // // if (isUKSite) {
    // //     // UK-specific navigation
    // //     for (const element of headerElementsUK) {
    // //         await expect(element).toBeVisible();
    // //     }}
    // // else{
    // //     // International BBC navigation
    // //     for (const element of headerElementsNotUK) {
    // //         await expect(element).toBeVisible();
    // //     }
    // //     expect(currentUrl.hostname).toBe('www.bbc.com');
    // //     await expect(this.bbcLogo).toBeVisible();}

    
    
    // }

async checkHeadersOnBbcHomepage() {
    const headerElementsUK = [
        this.home,
        this.news,
        this.sports,
        this.weather,
        this.iPlayer,
        this.sounds,
        this.bitSize
    ];

    const headerElementsNotUK = [
        this.home,
        this.news,
        this.sports,
        this.health,
        this.culture,
        this.arts,
        this.travel
    ];

    await expect(async () => {
        const hostname = new URL(this.page.url()).hostname;

        expect(['www.bbc.co.uk', 'www.bbc.com']).toContain(hostname);
        console.log('Current URL:', this.page.url());

console.log(
    'Visible navigation links:',
    await this.page.locator('nav a:visible').allTextContents()
);

        const headerElements =
            hostname === 'www.bbc.co.uk'
                ? headerElementsUK
                : headerElementsNotUK;

        for (const element of headerElements) {
            await expect(element).toBeVisible({ timeout: 3000 });
        }

        // Check that the page has not changed domains
        // while the header assertions were running.
        expect(new URL(this.page.url()).hostname).toBe(hostname);

    }).toPass({
        timeout: 30000,
        intervals: [500, 1000, 2000]
    });
}


async returnToHomepage() {
    await this.page.getByRole('link', {
        name: 'BBC',
        exact: true
    }).click();
}


}