// First-play tutorial, played like a new player (touch). Runner: sbonholo/formigo scripts/tutorial-test/run.mjs
const drag = kind => async (page, t) => {
  const p = await page.evaluate(kind => { const c = document.getElementById('c').getBoundingClientRect(), L = __lb.cur, it = L.items.find(i => i.kind === kind && !i.slot), s = L.slots.find(s => s.kind === kind), k = c.width / 800;
    return { x: c.left + (it.x + it.w / 2) * k, y: c.top + (it.y + it.h / 2) * k, X: c.left + (s.x + s.w / 2) * k, Y: c.top + (s.y + s.h / 2) * k }; }, kind);
  await t.drag(p.x, p.y, p.X, p.Y, 700);
};
export default {
  name: "Luthier's Bench", root: '.', orient: 'both',
  start: async () => {},
  steps: [drag('spruce'), drag('maple'), async (page, t) => { await page.waitForTimeout(900); await t.shot('3b-scrolled'); const r = await page.locator('#btnNext').boundingBox(); t.ok(r.y > 0 && r.y + r.height < page.viewportSize().height, 'Continue is on the screen'); await t.tap(r.x + r.width / 2, r.y + r.height / 2); }],
  saves: { 'luthiers-bench:save:v1': { v: 1, si: 2, scores: { wood: 100, cut: 88 }, top: 's1', back: 'm1', varnish: null, maker: '', fit: {}, strung: [] } },
  after: async (page, t) => { if (t.size === 'phone') t.ok(await page.evaluate(() => __lb.cur.title !== 'Choose the tonewood' || !TutorialKit.active()), 'the bench is running'); },
};
