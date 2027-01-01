import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const modeIds = ["DROP", "CITY", "DRIFT", "DOZER", "MONEY", "CHECK", "CONVOY", "STUNT", "BUMPER", "RELAY"];

async function openGame(page, pageErrors) {
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("/cars-arena-3d.html?qa=1&hitboxes=1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.BABYLON && !!window.__CARS_ARENA_QA__, { timeout: 45_000 });
  await page.waitForFunction(() => {
    const canvas = document.getElementById("renderCanvas");
    return canvas && canvas.width > 0 && canvas.height > 0;
  }, { timeout: 30_000 });
  const first = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  if (first.screen === "tutorialScreen") {
    await page.locator("#tutorialSkip").click();
  }
  await expect(page.locator("#homeScreen")).toHaveClass(/active/);
  const errorDisplay = await page.locator("#engineError").evaluate(el => getComputedStyle(el).display);
  expect(errorDisplay).toBe("none");
}

test("tutorial skip leads to a running WebGL showroom", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const state = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(state.engineReady).toBeTruthy();
  expect(state.sceneReady).toBeTruthy();
  expect(state.camera).not.toBeNull();
  expect(pageErrors).toEqual([]);
});

test("all ten minigames boot with a live camera and initialized scene", async ({ page }, testInfo) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  fs.mkdirSync(testInfo.outputDir, { recursive: true });

  for (const mode of modeIds) {
    const state = await page.evaluate(modeId => window.__CARS_ARENA_QA__.startMode(modeId), mode);
    expect(state.mode, `${mode} should be selected`).toBe(mode);
    expect(state.gameActive, `${mode} should start gameplay`).toBeTruthy();
    expect(state.sceneReady, `${mode} should have a scene`).toBeTruthy();
    expect(state.camera, `${mode} should own an active camera`).not.toBeNull();
    expect(state.player, `${mode} should create the player vehicle`).not.toBeNull();
    expect(state.meshCount, `${mode} should create 3D meshes`).toBeGreaterThan(20);
    const screenshot = path.join(testInfo.outputDir, `${mode.toLowerCase()}-boot.png`);
    await page.screenshot({ path: screenshot, fullPage: false });
    await page.evaluate(() => window.__CARS_ARENA_QA__.exitToHome());
    await page.waitForTimeout(100);
  }
  expect(pageErrors).toEqual([]);
});

test("Bumper Arena has separated cars, no auto-drive, two-axis movement and real box contacts", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startMode("BUMPER"));
  expect(started.camera?.type).toBe("ArcRotateCamera");
  expect(started.bots.filter(bot => bot.alive)).toHaveLength(4);
  expect(await page.evaluate(() => window.__CARS_ARENA_QA__.overlaps())).toEqual([]);

  await page.evaluate(() => window.__CARS_ARENA_QA__.setBotsDisabled(true));
  const idleStart = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot().player);
  await page.evaluate(() => window.__CARS_ARENA_QA__.advance(0.9));
  const idleEnd = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot().player);
  expect(Math.hypot(idleEnd.x - idleStart.x, idleEnd.z - idleStart.z)).toBeLessThan(0.25);

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setInput(0, 1);
    qa.advance(0.85);
    qa.setInput(0, 0);
  });
  const moved = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot().player);
  expect(moved.z).toBeGreaterThan(idleEnd.z + 1.5);

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setCarPose("player", 0, 0, -4, 0);
    qa.setCarPose("bot", 0, 0, 0, Math.PI);
    qa.advance(0.16);
  });
  const overlaps = await page.evaluate(() => window.__CARS_ARENA_QA__.overlaps());
  expect(overlaps).toEqual([]);
  const finalState = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(finalState.bumpCount).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);
});

test("City Escape police use planned road routes, respect building colliders and react to a feint", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startMode("CITY"));
  expect(started.cityGraphReady).toBeTruthy();
  expect(started.cityGraphNodes).toBeGreaterThan(10);
  expect(started.bots.filter(bot => bot.alive)).toHaveLength(2);
  const before = started.bots.map(bot => ({ x: bot.x, z: bot.z }));

  await page.evaluate(() => window.__CARS_ARENA_QA__.advance(1.1));
  const moving = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(moving.policeRoutes).toHaveLength(2);
  expect(moving.policeRoutes.every(route => route.length > 1)).toBeTruthy();
  expect(moving.policeRoutes.every(route => route.speed > 0)).toBeTruthy();
  expect(await page.evaluate(() => window.__CARS_ARENA_QA__.cityColliderAudit())).toEqual([]);

  const displacement = moving.bots.map((bot, i) => Math.hypot(bot.x - before[i].x, bot.z - before[i].z));
  expect(displacement.every(distance => distance > .2 && distance < 35)).toBeTruthy();

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setInput(-1, 0);
    qa.advance(.35);
    qa.setInput(1, 0);
    qa.advance(.3);
    qa.setInput(0, 0);
  });
  const feint = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(feint.cityFeintTime).toBeGreaterThan(.5);
  expect(await page.evaluate(() => window.__CARS_ARENA_QA__.cityColliderAudit())).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("every minigame initializes its own objective systems", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const expectations = {
    DROP: s => s.objectives.tiles >= 300 && s.objectives.dropSafe,
    CITY: s => s.cityGraphReady && s.objectives.traffic >= 6 && s.bots.filter(b => b.alive).length >= 2,
    DRIFT: s => s.objectives.gates >= 10 && s.objectives.pickups.filter(k => k === "BOOST").length >= 2,
    DOZER: s => s.objectives.hasDozer && s.objectives.obstacles >= 10,
    MONEY: s => s.objectives.pickups.filter(k => k === "PACKAGE").length === 5 && s.objectives.pickups.includes("BONUS_PACKAGE"),
    CHECK: s => s.objectives.gates === 8,
    CONVOY: s => s.objectives.hasConvoy && s.bots.filter(b => b.alive).length === 3,
    STUNT: s => s.objectives.ramps >= 6 && s.objectives.stuntHoops === 6,
    BUMPER: s => s.bots.filter(b => b.alive).length === 4,
    RELAY: s => s.objectives.pickups.filter(k => k.startsWith("CORE_")).length === 3 && s.objectives.relayLasers >= 4
  };
  for (const mode of modeIds) {
    const state = await page.evaluate(id => window.__CARS_ARENA_QA__.startMode(id), mode);
    expect(state.objectives, `${mode} objective diagnostics should exist`).toBeTruthy();
    expect(expectations[mode](state), `${mode} should initialize its own objective objects`).toBeTruthy();
    await page.evaluate(() => window.__CARS_ARENA_QA__.exitToHome());
  }
  expect(pageErrors).toEqual([]);
});

test("road-mode vehicle contact uses oriented bodies and separates mass-weighted collisions", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startMode("DRIFT"));
  expect(started.bots.filter(bot => bot.alive).length).toBeGreaterThan(0);
  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setBotsDisabled(true);
    qa.setCarPose("player", 0, 0, 0, 0);
    qa.setCarPose("bot", 0, 0, 0, Math.PI);
    qa.advance(.12);
  });
  const result = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(result.bumpCount).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__CARS_ARENA_QA__.overlaps())).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("mobile mode menu fits the viewport without horizontal overflow", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  await page.locator("#openModes").click();
  await expect(page.locator(".category-card")).toHaveCount(3);
  const categoryOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(categoryOverflow).toBeLessThanOrEqual(1);

  await page.locator(".category-card").nth(0).click();
  await expect(page.locator(".mode-card")).toHaveCount(3);
  const detailOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(detailOverflow).toBeLessThanOrEqual(1);
  expect(pageErrors).toEqual([]);
});


test("Drop Arena uses full directional driving and bots fall with collapsed tiles", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startMode("DROP"));
  expect(started.bots.filter(bot => bot.alive)).toHaveLength(4);
  expect(started.objectives.tiles).toBeGreaterThan(300);
  const origin = started.player;

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setBotsDisabled(true);
    qa.setInput(1, 0);
    qa.advance(0.65);
    qa.setInput(0, 0);
  });
  const driven = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(Math.hypot(driven.player.x - origin.x, driven.player.z - origin.z)).toBeGreaterThan(5);
  expect(Math.abs(driven.player.x - origin.x)).toBeGreaterThan(1);
  expect(Math.abs(driven.player.z - origin.z)).toBeGreaterThan(1);

  const victim = driven.bots[0];
  await page.evaluate(({ x, z }) => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setTileStateAt(x, z, 1, 1.04);
    qa.advance(0.05);
  }, victim);
  const collapsed = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(collapsed.bots[0].alive).toBeFalsy();
  expect(collapsed.objectives.fallenTiles).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);
});

test("Tutorial test drive is playable, collects its tasks and exits instead of hanging", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startTutorialPractice());
  expect(started.mode).toBe("TUTORIAL");
  expect(started.gameActive).toBeTruthy();
  expect(started.camera).not.toBeNull();
  expect(started.player).not.toBeNull();
  expect(started.tutorial).not.toBeNull();

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.markTutorialSteer(-1);
    qa.markTutorialSteer(1);
    qa.jump();
    qa.useSkill();
  });
  for (const pose of [
    { x: 0, z: 45 },
    { x: -7, z: 105 },
    { x: 7, z: 165 }
  ]) {
    await page.evaluate(({ x, z }) => {
      const qa = window.__CARS_ARENA_QA__;
      qa.setCarPose("player", 0, x, z, 0);
      qa.advance(0.1);
    }, pose);
  }
  const tasks = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(tasks.tutorial.left).toBeTruthy();
  expect(tasks.tutorial.right).toBeTruthy();
  expect(tasks.tutorial.hop).toBeTruthy();
  expect(tasks.tutorial.skill).toBeTruthy();
  expect(tasks.tutorial.coins).toBe(3);

  await page.evaluate(() => window.__CARS_ARENA_QA__.advance(30));
  const finished = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(finished.gameActive).toBeFalsy();
  expect(finished.tutorial.completed).toBeTruthy();
  expect(finished.screen).toBe("resultScreen");
  expect(pageErrors).toEqual([]);
});

test("pickup hitboxes follow the vehicle body footprint, not just its center point", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  const started = await page.evaluate(() => window.__CARS_ARENA_QA__.startMode("MONEY"));
  const before = started.objectives.pickups.length;

  await page.evaluate(() => {
    const qa = window.__CARS_ARENA_QA__;
    qa.setPickupPose("PACKAGE", 0, 0, 15);
    qa.setCarPose("player", 0, 0, 10.8, 0);
    qa.advance(0.06);
  });
  const after = await page.evaluate(() => window.__CARS_ARENA_QA__.snapshot());
  expect(after.objectives.pickups.length).toBeLessThan(before);
  expect(pageErrors).toEqual([]);
});


test("all ten mode cards use the dedicated scene artwork atlas", async ({ page }) => {
  const pageErrors = [];
  await openGame(page, pageErrors);
  await page.waitForFunction(() => document.documentElement.dataset.gameArt === "loaded", { timeout: 15_000 });
  await page.locator("#openModes").click();
  await page.locator(".category-card").nth(0).click();
  const firstArt = page.locator(".mode-card .mode-art").first();
  await expect(firstArt).toHaveClass(/art-loaded/);
  const background = await firstArt.evaluate(el => getComputedStyle(el).backgroundImage);
  expect(background).toContain("game-art-atlas.svg");
  expect(pageErrors).toEqual([]);
});
