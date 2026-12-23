import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const primaryRoutes = [
  { path: '/', heading: /Zareen Pharmaceuticals/i },
  { path: '/about-us', heading: /transparent pharmaceutical trading partner/i },
  { path: '/products', heading: /Pharmaceutical product portfolio/i },
  { path: '/our-services', heading: /clear execution/i },
  { path: '/quality-compliance', heading: /verified information/i },
  { path: '/business-partnerships', heading: /Work with Zareen Pharmaceuticals/i },
  { path: '/contact-us', heading: /pharmaceutical trade requirements/i },
];

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe('Primary pages', () => {
  for (const route of primaryRoutes) {
    test(`${route.path} renders heading, metadata, navigation, and CTA`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(route.heading);
      await expect(page).toHaveTitle(/Zareen Pharmaceuticals/);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBeTruthy();

      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
      await expect(page.getByRole('main')).toBeVisible();

      if (route.path === '/contact-us') {
        await expect(page.getByRole('form', { name: 'Business inquiry form' })).toBeVisible();
      } else {
        const contactLinks = page.locator('main a[href="/contact-us"]');
        expect(await contactLinks.count()).toBeGreaterThan(0);
      }

      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect((description ?? '').length).toBeGreaterThan(50);
    });
  }
});

test.describe('SEO files and internal links', () => {
  test('sitemap and robots expose the seven primary routes', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const sitemapBody = await sitemap.text();
    for (const route of primaryRoutes) {
      expect(sitemapBody).toContain(`http://127.0.0.1:3100${route.path}`);
    }

    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    const robotsBody = await robots.text();
    expect(robotsBody).toContain('Sitemap: http://127.0.0.1:3100/sitemap.xml');
    expect(robotsBody).toContain('Disallow: /api/');
  });

  test('all internal navigation links resolve', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page
      .locator('header a[href^="/"], footer a[href^="/"]')
      .evaluateAll((links) => Array.from(new Set(links.map((link) => link.getAttribute('href')!))));

    expect(hrefs).toEqual(expect.arrayContaining(primaryRoutes.map((route) => route.path)));

    for (const href of hrefs) {
      const response = await page.request.get(href);
      expect(response.status(), `Expected ${href} to load`).toBe(200);
    }
  });
});

test.describe('Responsive layout', () => {
  const viewports = [
    { name: 'mobile', width: 360, height: 740 },
    { name: 'tablet', width: 768, height: 1000 },
    { name: 'desktop', width: 1280, height: 900 },
  ];

  for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      for (const route of primaryRoutes) {
        await page.goto(route.path);
        await expectNoHorizontalOverflow(page);
      }
    });
  }

  test('mobile navigation opens, traps focus logically, closes on Escape, and navigates', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');

    const toggle = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeHidden();

    await toggle.click();
    await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    const mobileNav = page.getByRole('navigation', { name: 'Mobile primary navigation' });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Home' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(mobileNav).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await mobileNav.getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL(/\/about-us$/);
    await expect(page.getByRole('navigation', { name: 'Mobile primary navigation' })).toBeHidden();
    await expectNoHorizontalOverflow(page);
  });
});

test.describe('Accessibility (axe)', () => {
  test('primary pages have no serious or critical WCAG A/AA violations', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const route of primaryRoutes) {
      await page.goto(route.path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(
        blocking,
        `${route.path}: ${blocking.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`,
      ).toEqual([]);
    }
  });

  test('contact page and open mobile menu pass axe at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/contact-us');
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(blocking, blocking.map((v) => `${v.id} (${v.nodes.length})`).join(', ')).toEqual([]);
  });
});

test.describe('Business inquiry form', () => {
  const validValues = {
    fullName: 'Ayesha Khan',
    companyName: 'Example Pharma Distributors',
    email: 'ayesha.khan@example.com',
    phone: '+92 300 0000000',
    inquiryType: 'distributor',
    message: 'We are interested in distributing your product portfolio in our region.',
  };

  async function fillValidForm(page: Page) {
    await page.getByLabel('Full name').fill(validValues.fullName);
    await page.getByLabel('Company name').fill(validValues.companyName);
    await page.getByLabel('Business email').fill(validValues.email);
    await page.getByLabel(/Phone number/).fill(validValues.phone);
    await page.getByLabel('Inquiry type').selectOption(validValues.inquiryType);
    await page.getByLabel('Message').fill(validValues.message);
  }

  test('contact page shows approved direct contact methods and the inquiry form', async ({
    page,
  }) => {
    await page.goto('/contact-us');
    await expect(page.locator('main a[href="mailto:contact@zareen.test"]').first()).toBeVisible();
    await expect(
      page.locator('main a[href="https://wa.me/923001234567"]').first(),
    ).toBeVisible();
    await expect(page.getByRole('form', { name: 'Business inquiry form' })).toBeVisible();
    await expect(page.getByLabel(/Phone number/)).not.toHaveAttribute('required', '');
    await expect(page.getByLabel('Phone number')).toBeVisible();
  });

  test('client-side validation shows accessible errors and retains values', async ({ page }) => {
    await page.goto('/contact-us');
    const form = page.getByRole('form', { name: 'Business inquiry form' });

    await form.getByLabel('Business email').fill('not-an-email');
    await form.getByLabel('Message').fill('too short');
    await form.getByRole('button', { name: 'Send business inquiry' }).click();

    const alert = page.locator('form [role="alert"]');
    await expect(alert).toBeVisible();
    await expect(alert).toBeFocused();
    await expect(alert).toContainText('Please correct the following fields');
    await expect(alert).toContainText('Full name:');
    await expect(alert).toContainText('Business email:');
    await expect(alert).toContainText('Message:');

    await expect(form.getByLabel('Business email')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.getByLabel('Business email')).toHaveValue('not-an-email');
    await expect(form.getByLabel('Message')).toHaveValue('too short');
    await expect(alert.getByRole('link', { name: /Full name/ })).toBeVisible();
  });

  test('successful submission posts the contract payload and shows confirmation', async ({
    page,
  }) => {
    await page.goto('/contact-us');
    let payload: Record<string, unknown> | null = null;

    await page.route('**/api/inquiries', async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: true,
          message: 'Thank you. Your business inquiry has been received.',
        }),
      });
    });

    await fillValidForm(page);
    await page.getByRole('button', { name: 'Send business inquiry' }).click();

    await expect(
      page.getByRole('heading', { name: 'Thank you. Your business inquiry has been received.' }),
    ).toBeVisible();
    await expect(page.getByRole('form', { name: 'Business inquiry form' })).toHaveCount(0);

    expect(payload).toMatchObject({
      fullName: validValues.fullName,
      companyName: validValues.companyName,
      email: validValues.email,
      phone: validValues.phone,
      inquiryType: 'distributor',
      message: validValues.message,
      website: '',
    });
    expect(typeof payload!.formToken).toBe('string');
    expect((payload!.formToken as string).length).toBeGreaterThan(10);
  });

  test('delivery failure shows an error with email and WhatsApp alternatives', async ({
    page,
  }) => {
    await page.goto('/contact-us');
    await page.route('**/api/inquiries', (route) =>
      route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'We could not send your inquiry right now. Please try again or reach us directly by email or WhatsApp.',
        }),
      }),
    );

    await fillValidForm(page);
    await page.getByRole('button', { name: 'Send business inquiry' }).click();

    const alert = page.locator('form [role="alert"]');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Your inquiry could not be sent');
    await expect(alert.locator('a[href="mailto:contact@zareen.test"]')).toBeVisible();
    await expect(alert.locator('a[href="https://wa.me/923001234567"]')).toBeVisible();
    await expect(page.getByText('Thank you. Your business inquiry has been received.')).toHaveCount(
      0,
    );
    await expect(page.getByRole('button', { name: 'Send business inquiry' })).toBeEnabled();
  });

  test('products page shows honest empty-catalog state when no approved products exist', async ({
    page,
  }) => {
    await page.goto('/products');
    await expect(page.getByRole('heading', { name: /being updated/i })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Submit a business inquiry' })).toBeVisible();
  });
});
