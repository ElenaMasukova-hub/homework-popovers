const puppeteer = require('puppeteer');
const path = require('path');

describe('Popover widget', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: true });
    page = await browser.newPage();
    // Запускаем собранную страницу (нужно сначала выполнить npm run build)
    await page.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  });

  afterAll(async () => {
    await browser.close();
  });

  test('Popover appears on click with correct title and content', async () => {
    // Кликаем по кнопке
    await page.click('#popover-btn');
    // Ждем появления popover
    await page.waitForSelector('.popover', { visible: true });

    const title = await page.$eval('.popover-header', el => el.textContent);
    const body = await page.$eval('.popover-body', el => el.textContent);

    expect(title).toBe('Popover title');
    expect(body).toContain('And here\'s some amazing content');
  });

  test('Popover hides on second click', async () => {
    await page.click('#popover-btn'); // закрыть
    const display = await page.$eval('.popover', el => getComputedStyle(el).display);
    expect(display).toBe('none');
  });
});