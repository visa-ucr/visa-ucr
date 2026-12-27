import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url =
  process.env.LANDING_URL ||
  (process.argv.includes("--preview")
    ? "http://localhost:3240"
    : "http://127.0.0.1:3253");
const output = process.env.LANDING_OUTPUT || "output/playwright/events";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const posters = process.argv.includes("--posters");
  for (const [width, height, mode] of posters
    ? [
        [1800, 900, "webgl"],
        [844, 844, "webgl"],
      ]
    : [
        [1440, 900, "webgl"],
        [390, 844, "webgl"],
        [320, 640, "reduce"],
        [1280, 800, "reduce"],
        [412, 915, "blocked"],
        [375, 812, "failed"],
        [1024, 768, "webgl"],
        [768, 1024, "reduce"],
        [360, 640, "webgl"],
        [820, 1180, "webgl"],
      ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: width <= 740,
      reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
      deviceScaleFactor: posters && width > 1000 ? 1 : 1.5,
    });
    const audit = width === 1440 || width === 390;
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    if (audit) {
      await page.addInitScript(() => {
        window.drawCount = 0;
        const prototype = WebGL2RenderingContext.prototype;
        for (const key of ["drawElements", "drawArrays"]) {
          const draw = prototype[key];
          prototype[key] = function (...args) {
            window.drawCount++;
            return draw.apply(this, args);
          };
        }
      });
    }
    if (mode === "blocked")
      await page.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type === "webgl2" ? null : original.call(this, type, ...args);
        };
      });
    const failures = [];
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    // Hold one campus texture to check the welcome before the scene can mount.
    let release;
    if (mode === "failed") {
      const gate = new Promise((resolve) => {
        release = resolve;
      });
      await page.route("**/campus/springs-small.webp", async (route) => {
        await gate;
        await route.abort("failed");
      });
    }
    const texture =
      mode === "failed" && page.waitForRequest("**/campus/springs-small.webp");
    await page.goto(url, { waitUntil: "domcontentloaded" });
    if (width === 1440) {
      const icons = page.locator('link[rel="icon"]');
      assert.deepEqual(
        await icons.evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
        ["/visa-bird.png", "/visa-bird.svg"],
      );
      await icons.evaluateAll((links) =>
        Promise.all(links.map((link) => {
          const image = new Image();
          image.src = link.href;
          return image.decode();
        })),
      );
    }
    if (texture) {
      const request = await texture;
      assert.ok(await page.locator(".hero h1").isVisible());
      assert.ok(await page.locator(".hero .primary").isVisible());
      assert.equal(await page.locator("canvas").count(), 0);
      const failed = page.waitForEvent("requestfailed", (r) => r === request);
      release();
      await failed;
    }
    await page.waitForLoadState("load");
    await page.waitForFunction(async () => {
      const bg = getComputedStyle(
        document.querySelector(".campus"),
      ).backgroundImage;
      const poster = new Image();
      poster.src = bg.slice(5, -2);
      await poster.decode();
      return poster.naturalWidth > 0;
    });
    const hero = page.locator(".hero");
    const shot = async (name) => {
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      await page.mouse.move(1, 1);
      return page.screenshot({
        path: output + "/" + width + "-" + name + ".png",
        scale: "css",
      });
    };
    if (mode === "webgl") {
      await page.locator(".campus canvas").waitFor({ timeout: 15000 });
      if (posters) {
        await page.addStyleTag({
          content:
            "header, .wash, .intro, .edge, .scenery:after {visibility:hidden !important}",
        });
        await page.screenshot({
          path:
            output +
            "/" +
            (width > 1000 ? "desktop" : "mobile") +
            "-poster.png",
        });
        await page.close();
        continue;
      }
    }
    await page.evaluate(() => document.fonts.ready);
    if (mode === "webgl") {
      assert.equal(
        await page
          .locator("#about")
          .evaluate((el) => getComputedStyle(el, "::before").opacity),
        "0",
      );
    }
    await shot("en");
    for (const lang of ["vi", "en"]) {
      await page.locator('button[lang="' + lang + '"]').click();
      await page.locator('html[lang="' + lang + '"]').waitFor();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      assert.ok(
        await hero
          .locator("h1")
          .innerText()
          .then((text) => text.includes(lang === "en" ? "Welcome" : "Chào")),
      );
      const join = hero.locator(".primary");
      const membershipForm =
        "'+url+'";
      for (const selector of ["header .short", ".mobile-join", ".hero .primary", "#join .primary"]) {
        assert.equal(await page.locator(selector).getAttribute("href"), membershipForm);
      }
      assert.equal(
        await hero.locator(".tour").getAttribute("href"),
        "https://virtualtour.ucr.edu/",
      );
      assert.equal(await hero.locator(".learn").getAttribute("href"), "#about");
      const box = await join.boundingBox();
      assert.ok(box.y + box.height <= height);
      if (lang === "vi") await shot("vi");
      await page.evaluate(() => { location.hash = "join"; });
      await page.waitForURL("**/#join");
      await page.locator("#join img").evaluate((img) => img.decode());
      await page.locator('header[data-compact="true"]').waitFor();
      const navJoin = page.locator("header .short");
      assert.ok(
        (await navJoin.boundingBox()).height <= 50,
        "Compact Join stays on one line",
      );
      await shot("join-" + lang);
      assert.ok(
        await page
          .locator("#join")
          .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
      );
      await page.locator("footer .brand").click();
      await page.waitForURL("**/#home");
    }
    if (width <= 900) {
      const toggle = page.locator(".toggle");
      await toggle.focus();
      await page.keyboard.press("Enter");
      await page.locator("header nav a:focus").waitFor();
      await page.keyboard.press("Escape");
      await page.locator("header nav").waitFor({ state: "hidden" });
      assert.ok(await toggle.evaluate((el) => el === document.activeElement));
      await toggle.click();
    }
    await page.locator("header nav a[href='#programs']").click();
    await page.waitForURL("**/#programs");
    await shot("programs");
    await page.locator("footer .brand").click();
    await page.waitForURL("**/#home");
    await hero.locator(".learn").click();
    await page.waitForURL("**/#about");
    await page.locator("#about img").evaluate((img) => img.decode());
    await shot("mission");
    await page.locator("footer .brand").click();
    await page.waitForURL("**/#home");
    // Exercise native wheel scrolling before jumping to individual chapters.
    const settle = () =>
      page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
    if (audit) {
      await page.mouse.move(width / 2, height / 2);
      for (const dy of [70, 80, 100, 100, 400, -125, -625, 750]) {
        const top = await page.evaluate(() => scrollY);
        await page.mouse.wheel(0, dy);
        await page.waitForFunction((y) => Math.abs(scrollY - y) < 2, top + dy);
      }
      for (const lang of ["en", "vi"]) {
        await page.locator('button[lang="' + lang + '"]').click();
        await page.locator('html[lang="' + lang + '"]').waitFor();
        await page.evaluate(() => scrollTo(0, 750));
        await settle();
        const heading = await page.locator("#about h2").boundingBox();
        assert.ok(
          heading.y >= 60 && heading.y + heading.height < height,
          "Full mission title by 750px",
        );
        await shot("arrival-" + lang);
        const stop = Math.ceil(height * (width === 390 ? 0.45 : 0.39));
        let draws;
        for (const [label, offset] of [
          ["first", 150],
          ["stop", stop],
          ["hold", stop + 90],
          ["past", height + 200],
          ["reverse", stop],
          ["return", 150],
          ["jump", stop + 90],
        ]) {
          await page.evaluate((y) => scrollTo(0, y), offset);
          await settle();
          const count = await page.evaluate(() => window.drawCount);
          if (["hold", "past", "reverse"].includes(label)) {
            assert.equal(count, draws, "Camera must hold the tower stop");
          } else if (label !== "first") {
            assert.ok(count > draws, "Camera must redraw on " + label);
          }
          draws = count;
          await shot(label + "-" + lang);
        }
      }
      await page.locator('button[lang="en"]').click();
      for (const [name, selector] of [
        ["festival", ".culture"],
        ["story", "#stories"],
        ["closing", "#join"],
      ]) {
        const start = await page
          .locator(selector)
          .evaluate((el) => el.getBoundingClientRect().top + scrollY);
        const target = Math.round(start - height * 0.52);
        const delta = target - (await page.evaluate(() => scrollY));
        await page.mouse.wheel(0, delta);
        await page.waitForFunction((y) => Math.abs(scrollY - y) < 2, target);
        await page
          .locator(selector + " img")
          .first()
          .evaluate((img) => img.decode());
        await settle();
        await shot(name + "-enter");
        await page.mouse.wheel(0, Math.round(height * 0.28));
        await page.waitForFunction((y) => scrollY > y, target);
        await settle();
        await shot(name + "-reveal");
        await page.mouse.wheel(0, -Math.round(height * 0.28));
        await page.waitForFunction((y) => Math.abs(scrollY - y) < 2, target);
      }
    }
    const resources = await page
      .locator(".chapter a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    assert.deepEqual(resources, [
      "https://arc.ucr.edu/tap",
      "https://library.ucr.edu/using-the-library/study-spaces/open-study-spaces",
      "https://arc.ucr.edu/ace",
      "#events",
      "https://housing.ucr.edu/",
      "https://housing.ucr.edu/ucr-housing-options/residence-halls/pentland-hills",
    ]);
    const still = await page
      .locator(".culture .arch")
      .evaluate((el) => getComputedStyle(el).animationName === "none");
    const revealed = await page
      .locator(".culture .arch")
      .evaluate((el) => el.hasAttribute("data-revealed"));
    assert.equal(still, mode === "reduce" || revealed);
    for (const lang of ["en", "vi"]) {
      await page.locator('button[lang="' + lang + '"]').click();
      await page.locator('html[lang="' + lang + '"]').waitFor();
      for (const chapter of ["study", "mentoring", "culture", "housing"]) {
        const node = page.locator("." + chapter);
        await node.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await node.locator("img").evaluate((img) => img.decode());
        await settle();
        const bounds = await node.locator("figure").boundingBox();
        const content = await node.locator("h3").boundingBox();
        if (width <= 740) assert.ok(bounds.y + bounds.height <= content.y);
        else
          assert.equal(
            bounds.x < content.x,
            ["study", "culture"].includes(chapter),
          );
        if (lang === "en" || width === 390 || width === 1440)
          await shot(chapter + "-" + lang);
      }
      for (const id of ["stories", "events"]) {
        const section = page.locator("#" + id);
        await section.evaluate((el) => el.scrollIntoView({ block: "start" }));
        const rail = section.locator(".rail");
        const buttons = section.locator(".browse button");
        const start = buttons.first(),
          end = buttons.last();
        if (lang === "vi") {
          await rail.press("Home");
          await page.waitForFunction(
            (id) => document.querySelector("#" + id + " .rail").scrollLeft < 2,
            id,
          );
        }
        await page.waitForFunction(
          (id) =>
            [...document.querySelectorAll("#" + id + "-list img")].every(
              (img) => img.complete && img.naturalWidth && img.alt.trim(),
            ),
          id,
          { timeout: 7000 },
        );
        if (id === "stories") {
          await page.evaluate(() => document.fonts.ready);
          const text = section.locator("h2, h3, p");
          assert.equal(await text.count(), 21);
          assert.deepEqual(
            await text.evaluateAll((nodes) =>
              nodes.filter((node) => {
                const style = getComputedStyle(node);
                const family = node.matches("h2,h3")
                  ? "Fraunces Variable"
                  : "Be Vietnam Pro";
                return (
                  !style.fontFamily.includes(family) ||
                  !document.fonts.check(
                    style.fontWeight + ' ' + style.fontSize + ' "' + family + '"',
                    node.textContent,
                  ) ||
                  node.scrollWidth > node.clientWidth + 1 ||
                  parseFloat(style.fontSize) < 12
                );
              }).map((node) => node.textContent),
            ),
            [],
          );
        }
        if (id === "events") {
          assert.equal(await rail.locator("img").count(), 10);
          assert.equal(await rail.locator(".read-story").count(), 10);
          assert.equal(await section.locator(".upcoming time").count(), 0);
          assert.deepEqual(
            await rail
              .locator("time")
              .evaluateAll((nodes) => nodes.map((n) => n.dateTime)),
            ["2024", "2025", "2026", "2026", "2026", "2026-11-25"],
          );
          assert.equal(await rail.locator('img[src$="full-moon-480.webp"]').count(), 1);
          assert.ok(!(await section.innerText()).includes("2027"));
        }
        await rail.evaluate(async (list) => {
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
          await Promise.all(
            list
              .getAnimations({ subtree: true })
              .filter((a) => a.timeline === document.timeline)
              .map((a) => a.finished),
          );
        });
        await shot(id + "-" + lang);
        assert.equal(
          await rail.locator("li").count(),
          id === "stories" ? 6 : 10,
        );
        assert.ok(
          await start.isDisabled(),
          id + " first card at " + width + " in " + lang,
        );
        if (id === "events" && audit) {
          const open = rail.locator("button.read-story").first();
          await open.click();
          const reader = page.locator("dialog[open]");
          const names =
            lang === "vi"
              ? [
                  "UCR thăm các trường tại Việt Nam",
                  "Triển lãm giáo dục AAE",
                  "Chúc mừng tân sinh viên UCR 2024",
                  "Chúc mừng tân sinh viên UCR 2025",
                  "Chúc mừng tân sinh viên UCR 2026",
                  "Tết Về Nhà 6",
                  "Tết cùng Lãnh sự quán",
                  "Đêm Hội Trăng Rằm",
                  "Gian hàng VISA UCR 2026",
                  "VISA Friendsgiving 2026",
                ]
              : [
                  "UCR School Visits in Vietnam",
                  "AAE Education Fair",
                  "UCR Admitted Student Celebration 2024",
                  "UCR Admitted Student Celebration 2025",
                  "UCR Admitted Student Celebration 2026",
                  "Tết Về Nhà 6",
                  "Tết with the Consulate",
                  "Full Moon Festival Night",
                  "Tabling 2026",
                  "VISA Friendsgiving 2026",
                ];
          for (const [i, name] of names.entries()) {
            await page.waitForFunction(
              (title) =>
                document.querySelector("dialog h2")?.textContent === title,
              name,
            );
            assert.equal(await reader.locator(".highlights li").count(), i < 5 || i === 8 ? 3 : 5);
            const photos = reader.locator(".event-gallery img");
            assert.equal(await photos.count(), [1, 0, 1, 1, 2, 4, 0, 4, 3, 3][i]);
            assert.equal(await reader.locator(".event-copy p").count(), 2);
            await reader.locator("figure img").evaluate((img) => img.decode());
            if (i === 7)
              assert.equal(await reader.locator('img[src$="star-lanterns-480.webp"]').count(), 1);
            assert.ok(
              await reader.evaluate(
                (el) => el.scrollWidth <= el.clientWidth && el.scrollTop === 0,
              ),
            );
            await shot("reader-" + i + "-" + lang);
            if (i === 0)
              await reader.locator(".reader-tools button").last().click();
            else await page.keyboard.press("ArrowRight");
          }
          await page.waitForFunction(
            (title) => document.querySelector("dialog h2")?.textContent === title,
            names[0],
          );
          await page.keyboard.press("ArrowLeft");
          await page.waitForFunction(
            (title) =>
              document.querySelector("dialog h2")?.textContent === title,
            names.at(-1),
          );
          await page.keyboard.press("Escape");
          await reader.waitFor({ state: "detached" });
          assert.ok(await open.evaluate((el) => el === document.activeElement));
          await section.evaluate((el) => el.scrollIntoView({ block: "start" }));
        }
        if (lang === "vi" && width !== 1440 && width !== 390) continue;
        await end.click();
        await page.waitForFunction(
          (id) => document.querySelector("#" + id + " .rail").scrollLeft > 10,
          id,
        );
        await rail.press("End");
        await page.waitForFunction(
          (id) =>
            document.querySelector("#" + id + " .browse button:last-child")
              .disabled,
          id,
        );
        await start.click();
        await page.waitForFunction(
          (id) =>
            !document.querySelector("#" + id + " .browse button:last-child")
              .disabled,
          id,
        );
        await rail.press("End");
        await page.waitForFunction(
          (id) =>
            document.querySelector("#" + id + " .browse button:last-child")
              .disabled,
          id,
        );
        await rail.press("ArrowLeft");
        await page.waitForFunction(
          (id) =>
            !document.querySelector("#" + id + " .browse button:last-child")
              .disabled,
          id,
        );
        await rail.press("Home");
        await page.waitForFunction(
          (id) => document.querySelector("#" + id + " .browse button").disabled,
          id,
        );
        if (width === 390 && lang === "en") {
          await rail.evaluate((el) => el.scrollIntoView({ block: "center" }));
          await rail.evaluate((el) => {
            el.dataset.swipe = "moving";
            el.addEventListener(
              "scrollend",
              () => {
                el.dataset.swipe = "settled";
              },
              { once: true },
            );
          });
          const client = await page.context().newCDPSession(page);
          const point = { x: width * 0.86, y: height * 0.43 };
          await client.send("Input.dispatchTouchEvent", {
            type: "touchStart",
            touchPoints: [point],
          });
          for (let i = 1; i <= 8; i++)
            await client.send("Input.dispatchTouchEvent", {
              type: "touchMove",
              touchPoints: [{ ...point, x: point.x - i * 31 }],
            });
          await client.send("Input.dispatchTouchEvent", {
            type: "touchEnd",
            touchPoints: [],
          });
          await client.detach();
          await section
            .locator('[data-swipe="settled"]')
            .waitFor({ timeout: 4000 });
          await page.waitForFunction(
            (id) => document.querySelector("#" + id + " .rail").scrollLeft > 40,
            id,
          );
          await rail.press("Home");
          await page.waitForFunction(
            (id) =>
              document.querySelector("#" + id + " .browse button").disabled,
            id,
          );
        }
      }
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await page.locator("footer .brand").click();
      await page.waitForURL("**/#home");
    }
    await page.locator('button[lang="en"]').click();
    if (mode === "webgl") {
      const opening = await page.locator(".intro").boundingBox();
      for (const position of [0.2, 0.4, 0.55, 0.7, 0.85, 1]) {
        await page.evaluate(async (n) => {
          const journey = document.querySelector(".journey");
          window.scrollTo(0, (journey.offsetHeight - innerHeight) * n);
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
        }, position);
        const canvas = await page.locator(".campus canvas").boundingBox();
        assert.ok(canvas.y <= 1 && canvas.y + canvas.height >= height - 1);
        const intro = await page.locator(".intro").boundingBox();
        const y = await page.evaluate(() => scrollY);
        assert.ok(Math.abs(intro.y + y - opening.y) < 1);
        const shade = await page
          .locator(".scenery")
          .evaluate((el) => getComputedStyle(el, "::after").opacity);
        assert.equal(shade, "0");
        await shot("travel-" + position);
      }
      await page.evaluate(() => window.scrollBy(0, innerHeight * 0.45));
      await shot("program-handoff");
      const end = await page.locator(".campus canvas").boundingBox();
      const programs = await page.locator("#programs").boundingBox();
      assert.ok(
        Math.abs(end.y + end.height - programs.y) < 2,
        "Canvas must stop at Programs",
      );
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('button[lang="vi"]').click();
      await hero.locator(".learn").click();
      await page.waitForURL("**/#about");
      await shot("mission-vi");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.locator("canvas").waitFor({ state: "detached" });
    }
    assert.equal(await page.locator("canvas").count(), 0);
    if (audit) {
      for (const id of ["programs", "events", "join"]) {
        // A fresh navigation must resolve the fragment without a prior scroll position.
        await page.locator('button[lang="en"]').click();
        await page.locator('html[lang="en"]').waitFor();
        await page.goto("about:blank");
        await page.emulateMedia({ reducedMotion: "no-preference" });
        await page.goto(url + "/#" + id);
        await page.evaluate(() => document.fonts.ready);
        await settle();
        await page.waitForFunction((id) => {
          const top = document.getElementById(id).getBoundingClientRect().top;
          return top >= -1 && top < innerHeight / 2;
        }, id);
        if (id === "events") {
          assert.equal(await page.locator("#events time").count(), 6);
        } else {
          await page
            .locator("#" + id + " img")
            .first()
            .evaluate((img) => img.decode());
        }
        await settle();
        await page.locator("header[data-compact=true]").waitFor();
        await shot("direct-" + id);
        const position = await page.locator("#" + id).boundingBox();
        await page.locator('button[lang="vi"]').click();
        await page.locator('html[lang="vi"]').waitFor();
        const translated = await page.locator("#" + id).boundingBox();
        assert.ok(
          Math.abs(translated.y - position.y) < 3,
          id + " moved on language switch",
        );
        await shot("direct-" + id + "-vi");
        if (id === "events") {
          assert.equal(await page.locator("#events-list.arriving").count(), 0);
          await page.locator("#events-list .read-story").first().press("Enter");
          await page.locator("dialog[open]").waitFor();
          await page.keyboard.press("Escape");
          await page.locator("dialog[open]").waitFor({ state: "detached" });
          await page.locator("#events").evaluate((el) => el.scrollIntoView());
        }
        await page.reload();
        await page.locator('html[lang="vi"]').waitFor();
        await page.evaluate(() => document.fonts.ready);
        await settle();
        const title = await page.locator("#" + id + " h2").boundingBox();
        assert.ok(
          title.y >= 55 && title.y + title.height <= height,
          id + " title on reload at " + width + " y=" + title.y,
        );
      }
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(failures, []);
    console.log(width, height, mode, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
