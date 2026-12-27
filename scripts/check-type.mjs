// Capture actual glyphs with space outside the line box, including the rise.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const output = process.env.LANDING_OUTPUT || "output/playwright/events";
const url = process.env.LANDING_URL || "http://127.0.0.1:3253";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [741, 740],
    [390, 844],
    [320, 640],
  ]) {
    for (const lang of ["en", "vi"]) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1.5,
      });
      await page.goto(url);
      if (lang === "vi") await page.locator("button[lang=vi]").click();
      await page.locator("canvas").waitFor();
      await page.evaluate(() => document.fonts.ready);
      const scroll = async (y) => {
        await page.evaluate((pos) => scrollTo(0, pos), y);
        await page.waitForTimeout(120);
      };
      const capture = async (selector, name) => {
        const box = await page.locator(selector).first().boundingBox();
        const x = Math.max(0, Math.floor(box.x) - 12);
        const y = Math.max(0, Math.floor(box.y) - 12);
        assert.ok(
          box.x >= -1 && box.x + box.width <= width + 1,
          name + " runs out of the viewport",
        );
        assert.ok(
          box.y >= 0 && box.y + box.height <= height + 1,
          name + " crosses the fold at " + width,
        );
        await page.screenshot({
          path: output + "/" + width + "-type-" + name + "-" + lang + ".png",
          clip: {
            x,
            y,
            width: Math.min(width - x, Math.ceil(box.width) + 24),
            height: Math.min(height - y, Math.ceil(box.height) + 24),
          },
        });
      };
      const top = (sel) =>
        page
          .locator(sel)
          .evaluate((el) => scrollY + el.getBoundingClientRect().top);
      await capture(".actions", "buttons");
      for (const id of ["study", "mentoring", "culture", "housing"]) {
        const title = "." + id + " h3";
        const start = (await top(title)) - height;
        const size = await page
          .locator(title)
          .evaluate((el) => el.clientHeight);
        await scroll(start + (height + size) * 0.21 * 0.63);
        const state = await page.locator(title).evaluate((el) => ({
          overflow: getComputedStyle(el).overflow,
          y: new DOMMatrix(getComputedStyle(el.firstElementChild).transform)
            .m42,
          bottom: el.firstElementChild.getBoundingClientRect().bottom,
          copy: el.nextElementSibling.getBoundingClientRect().top,
        }));
        assert.equal(state.overflow, "visible");
        assert.ok(
          state.y > 0 && state.bottom < state.copy,
          JSON.stringify({ id, width, lang, state }),
        );
        if (id === "culture" || id === "housing")
          await capture(title + " span", id + "-rise");
        await scroll(start + height * 0.62);
        await capture(title, id);
        assert.equal(
          await page
            .locator(title + " span")
            .evaluate((el) => getComputedStyle(el).transform),
          "none",
        );
      }
      await scroll((await top("#join h2")) - height * 0.32);
      await capture("#join h2", "join");
      await capture("#join .chapter-links", "links");
      await capture("header .short", "compact");
      const overflow = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll(
            "h1,h2,h3,button,summary,.chapter-links a,.primary,.tour,figcaption",
          ),
        )
          .filter(
            (el) =>
              el.clientWidth &&
              el.scrollWidth > el.clientWidth + 8 &&
              !el.querySelector("svg"),
          )
          .map((el) => el.innerText),
      );
      assert.deepEqual(overflow, []);
      await page.close();
      console.log(width, lang, "heading and control checks passed");
    }
  }
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  await page.goto(url + "/#events");
  const details = page.locator("#events details");
  assert.equal(await details.count(), 10);
  for (const [index, item] of (await details.all()).entries()) {
    await item.locator("summary").click();
    assert.equal(await item.locator(".highlights li:visible").count(), index < 5 || index === 8 ? 3 : 5);
    assert.equal(await item.locator(".event-gallery img:visible").count(), [1, 0, 1, 1, 2, 4, 0, 4, 3, 3][index]);
    await item.locator("summary").click();
  }
  await page.locator("#events summary").first().click();
  await page
    .locator("#events summary")
    .first()
    .evaluate((el) => el.scrollIntoView());
  await page.screenshot({ path: output + "/390-static-story.png" });
  console.log("No-script reader passed");
} finally {
  await browser.close();
}
