import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const output = process.env.LANDING_OUTPUT || "output/playwright/events";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: width === 390,
    });
    const shot = async (name) =>
      page.screenshot({
        path: output + "/" + width + "-" + name + ".png",
        scale: "css",
      });
    const top = (selector) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => el.getBoundingClientRect().top + scrollY);
    const scroll = async (y) =>
      page.evaluate(async (pos) => {
        window.scrollTo(0, pos);
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
      }, y);
    const pose = (selector) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => {
          const style = getComputedStyle(el),
            m = new DOMMatrix(style.transform);
          return {
            x: m.m41,
            y: m.m42,
            scale: m.a,
            opacity: Number(style.opacity),
          };
        });
    await page.goto(process.env.LANDING_URL || "http://127.0.0.1:3253");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("canvas").waitFor();
    await scroll(0);
    for (const [name, anchor, layer] of [
      ["study", ".study figure", ".study .arch"],
      ["mentoring", ".mentoring figure", ".mentoring .arch"],
      ["culture", ".culture figure", ".culture .arch"],
      ["housing", ".housing figure", ".housing .arch"],
      ["gallery", "#stories .rail", "#stories .rail"],
      ["portrait", "#join figure", "#join .arch"],
    ]) {
      const start = (await top(anchor)) - height;
      const size = await page.locator(anchor).evaluate((el) => el.offsetHeight);
      const range = name === "gallery" ? Math.min(340, 0.94 * size) : size;
      await scroll(start + range * 0.15);
      await page
        .locator(anchor + " img")
        .first()
        .evaluate((el) => el.decode());
      const before = await pose(layer);
      await shot(name + "-start");
      await scroll(start + range * 0.46);
      const middle = await pose(layer);
      await shot(name + "-middle");
      await scroll(start + height * 0.78);
      const after = await pose(layer);
      await shot(name + "-settled");
      await scroll(start + range * 0.46);
      const reverse = await pose(layer);
      console.log(width, name, before, middle, after);
      assert.ok(
        Math.abs(reverse.x) < 1 &&
          Math.abs(reverse.scale - 1) < 0.01 &&
          reverse.opacity === 1,
        name + " should remain settled on reverse scroll",
      );
      if (name === "portrait") {
        assert.ok(
          before.scale < 0.8 &&
            middle.scale > before.scale &&
            after.scale > 0.99,
        );
        assert.equal((await pose("#join .invitation")).scale, 1);
      } else {
        const side = ["mentoring", "housing", "gallery"].includes(name)
          ? 1
          : -1;
        assert.ok(
          before.x * side > 12 && middle.x * side > 2 && Math.abs(after.x) < 1,
        );
      }
      if (name === "gallery") {
        await scroll(start + height * 0.72);
        const photo = "#stories li:nth-child(2) img";
        const first = await pose(photo);
        await shot("depth-before");
        await page.locator("#stories .browse button").last().click();
        await page.waitForFunction(
          () => document.querySelector("#stories-list").scrollLeft > 30,
        );
        await page.waitForTimeout(650);
        const last = await pose(photo);
        assert.ok(last.x - first.x > 6);
        await shot("depth-after");
        console.log(width, "photo offset", first.x, last.x);
      }
    }
    await scroll((await top(".study h3")) - height + 14);
    assert.equal((await pose(".study h3 span")).opacity, 1);
    // A fresh document gets a new first entrance for Events.
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await scroll((await top("#events")) - 80);
    await page.waitForSelector("#events-list.arriving", { timeout: 3000 });
    const list = page.locator("#events-list");
    const delays = await list
      .locator("li")
      .evaluateAll((cards) =>
        cards.map((el) => getComputedStyle(el).animationDelay),
      );
    assert.deepEqual(delays, ["0s", "0.09s", "0.18s", "0.27s", ...Array(6).fill("0.36s")]);
    await shot("recaps-start");
    await page.waitForTimeout(145);
    await shot("recaps-middle");
    await page.waitForTimeout(730);
    await shot("recaps-settled");
    await scroll(0);
    await scroll((await top("#events")) - 80);
    await page.waitForTimeout(120);
    assert.equal((await pose("#events li")).y, 0);
    assert.equal((await pose("#events li")).opacity, 1);
    if (width === 1440) {
      await list.locator("li").first().hover();
      await page.waitForTimeout(560);
      assert.ok((await pose("#events img")).scale > 1.05);
      await shot("recaps-hover");
      await page.mouse.move(0, 0);
    }
    await list.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(640);
    assert.ok(
      await list
        .locator("li:nth-child(2) .read-story")
        .evaluate((el) => el.matches(":focus-visible")),
    );
    assert.ok((await pose("#events li:nth-child(2) img")).scale > 1.05);
    await shot("recaps-keyboard");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("canvas").waitFor({ state: "detached" });
    for (const sel of [
      ".study .arch",
      ".study img",
      ".study h3 span",
      "#stories .rail",
      "#stories img",
      "#events li",
      "#events img",
      "#join .arch",
    ]) {
      assert.deepEqual(await pose(sel), { x: 0, y: 0, scale: 1, opacity: 1 });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
