import { Page } from '@playwright/test';

export class LandingPage {
  private page: Page;
  private productsButton: any;
  private donationsButton: any;
  public textOnDonationPage: any;

 

  constructor(page: Page) {
    this.page = page;
    this.productsButton = this.page.getByRole('button', { name: 'Products Arrow down'})
    this.donationsButton = this.page.getByRole('menuitem', { name: 'Donations Send donations to'});
    this.textOnDonationPage = this.page.getByText('Raise more, stress less');
  }

  // //open Donation Page
  // async openDonationsPage() {
    
  //   await this.page.getByRole('button', { name: 'Fundraising Arrow down' }).click();
    
  // }
  // Method to go to the "Non profit" page
  async clickForNonProfitButton() {
    await this.page.getByRole('link', { name: 'For nonprofits' }).click();
  }

  // Method to click the "Donation-Tools" button
  async clickDonationToolsButton() {
    await this.page.getByText('×Search for relevant grants').click();
    await this.page.getByRole('button', { name: 'Close', exact: true }).click();
    await this.page.getByRole('button', { name: 'Fundraising Arrow down' }).click();
    await this.page.getByRole('menuitem', { name: 'Donation tools Collect' }).click();
  }

}


