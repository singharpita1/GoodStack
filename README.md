# Playwright Test Automation – GoodStack & BBC

## About the Project

This is a UI automation project using **Playwright with TypeScript**.

The project covers two websites:

- **GoodStack** – Testing navigation from the homepage to the donation tools page.
- **BBC** – Testing the homepage, navigation links and access to the sign-in page.

I have used Page Object Model (POM) to keep the test cases separate from the page locators and actions. My aim was to keep the automation simple, readable and easy to maintain.

## Background

This project originally started as part of a GoodStack technical exercise.

The exercise involved three tasks:

1. Improve an existing Playwright test that navigates to a Donations page and takes a screenshot.
2. Add automated tests for another public website, with the option to run them through GitHub Actions.
3. As an additional challenge, configure GitHub Actions to run the tests using Docker.

For the second task, I chose the BBC website and added tests for its homepage and navigation.

I have also revisited the project to update outdated locators and improve test reliability after changes to the websites.

The original exercise provided the starting point, and this README focuses on the work I completed and the improvements I made.

I have kept the original GoodStack technical exercise in docs/original-exercise.md for reference. This README focuses on the automation work I completed and the improvements I made.

## Tools and Technologies

- Playwright
- TypeScript
- Node.js and npm
- Page Object Model
- GitHub Actions
- Docker (initial setup)
- Git and GitHub

## Project Structure

```text
GoodStack/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── goodstack/
│   ├── pages/
│   │   ├── base.page.ts
│   │   └── landingPage.ts
│   ├── tests/
│   │   └── tests.spec.ts
│   └── playwright.config.ts
├── newsite/
│   ├── pages/
│   │   └── bbcPage.ts
│   ├── tests/
│   │   └── bbc.spec.ts
│   └── playwright.config.ts
├── Dockerfile
├── package.json
└── README.md
```

Each website has its own page objects, tests and Playwright configuration.

I have kept locators and reusable actions inside the page files so that when a website changes, I can update the relevant Page Object without rewriting the test cases.

## Test Coverage

### GoodStack

The GoodStack test covers the following user journey:

- Open the GoodStack homepage.
- Navigate through the nonprofit and donation tools menus.
- Verify the expected content appears.
- Capture a screenshot of the page.

### BBC

I added the following automated scenarios:

- Check that the BBC homepage loads successfully.
- Verify the BBC logo and welcome message are visible.
- Check that the main navigation links are displayed.
- Navigate to BBC News and return to the homepage.
- Click Sign In and verify that the login page is displayed.

These are functional UI tests that could form part of a wider smoke and regression test suite.

## Setup and Installation

### Prerequisites

- Node.js and npm
- Git
- VS Code or another code editor

Clone the repository:

```bash
git clone https://github.com/singharpita1/GoodStack.git
cd GoodStack
```

Install the project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running the Tests

Run the GoodStack tests:

```bash
npm run test:goodstack
```

Run the BBC tests:

```bash
npm run test:newsite
```

Run with the browser visible:

```bash
npm run test:goodstack -- --headed
npm run test:newsite -- --headed
```

Debug tests using Playwright Inspector:

```bash
npm run test:goodstack -- --debug
npm run test:newsite -- --debug
```

## Test Reports

Playwright supports HTML reports, screenshots, traces and video recordings.

To generate an HTML report locally:

```bash
npm run test:goodstack -- --reporter=html
```

Open the report using:

```bash
npx playwright show-report
```

The Playwright configuration is also set up to capture screenshots when tests fail, and traces and videos on the first retry.

## GitHub Actions and CI/CD

I have included a GitHub Actions workflow to automate test execution.

The workflow is configured to:

- Run when code is pushed or a pull request is created against the main branches.
- Install Node.js and project dependencies.
- Install Playwright browsers.
- Execute the GoodStack and BBC test suites.
- Upload the Playwright HTML report as an artifact.

I have also included a Dockerfile as part of the original technical exercise.

Currently, the GitHub Actions workflow builds a Docker image, but the tests run directly on the GitHub runner rather than inside the container.

This is something I would improve further. I have not yet verified a successful GitHub Actions run.

## Improvements Made

### 1. Updating Tests When Websites Change

When I revisited the project, I noticed that some of the original locators no longer matched the current websites.

For GoodStack, I updated the navigation steps and locators to work with the newer page structure.

For BBC, I reviewed the main navigation links and updated the header test when the Notifications link was no longer found.

This helped me practise maintaining existing automation when an application changes.

### 2. Improving Test Reliability

The original GoodStack test contained a fixed wait:

`page.waitForTimeout(1000)`

I replaced it with Playwright's `toBeVisible()` assertion.

This is more reliable because Playwright waits for the element to become visible instead of waiting for a fixed amount of time.

### 3. Keeping Tests Maintainable

I used Page Object Model to separate reusable actions and locators from the test cases.

This makes the tests easier to understand and maintain when UI elements change.

## My Testing Approach

When testing an existing application, I would start by understanding the main user journeys and identifying areas with the highest business risk.

I would prioritise testing based on:

- Customer impact if something fails.
- Business-critical functionality.
- Areas with frequent changes or previous defects.
- Scenarios suitable for reliable automation.
- Areas requiring manual exploratory testing.

For this project, I focused on navigation and visible page content as an initial set of functional tests.

In a larger project, I would expand coverage to include API testing, integration testing and more detailed regression scenarios.

I would also decide which tests should run on every pull request and which should be part of a wider regression suite, depending on their risk and execution time.

## Current Limitations and Next Steps

This project currently focuses on UI automation.

If I continued developing it, I would:

- Add REST API tests using Playwright's API testing features.
- Improve URL assertions using Playwright's automatic waiting.
- Add negative and edge-case test scenarios.
- Improve screenshot filenames and test artifact management.
- Update the Docker configuration so tests run inside a container.
- Verify GitHub Actions execution and investigate any flaky tests.
- Add accessibility checks for important user journeys.

Because the tests run against public websites, changes to navigation, content or page structure may require updates to locators and assertions.

## Summary

This project demonstrates my experience with Playwright, TypeScript, Page Object Model and functional UI automation.

It also shows how I approach maintaining tests, investigating failures and improving reliability as websites change.

My focus is on keeping automation simple, maintainable and useful for providing feedback on application quality.