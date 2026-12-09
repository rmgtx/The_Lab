const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const {transformSync} = require('esbuild');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  .replace('<script src="workbench-adapters.js"></script>', () => '<script>' + fs.readFileSync(path.join(root, 'workbench-adapters.js'), 'utf8') + '</script>')
  .replace('<script src="workbench.js"></script>', () => '<script>' + fs.readFileSync(path.join(root, 'workbench.js'), 'utf8') + '</script>');

function page(t, url = 'http://localhost/') {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => { if (e.type !== 'css-parsing') errors.push(e.message); });
  let copied = '';
  const dom = new JSDOM(source, {url, runScripts: 'dangerously', virtualConsole: vc, beforeParse(w) {
    w.matchMedia = () => ({matches: true});
    w.HTMLElement.prototype.scrollIntoView = () => {};
    Object.defineProperty(w.navigator, 'clipboard', {value: {writeText: async text => { copied = text; }}, configurable: true});
  }});
  t.after(() => dom.window.close());
  const doc = dom.window.document;
  const copy = async (cls, kind) => { doc.querySelector(`#${cls} [data-copy="${kind}"]`).click(); await Promise.resolve(); return copied; };
  return {dom, doc, $: s => doc.querySelector(s), copy, errors};
}
const ids = ['ui-holo', 'ui-spotgrid', 'ui-flip', 'ui-fan', 'ui-beam', 'ui-reveal', 'ui-rail', 'ui-coverflow', 'ui-swipe', 'ui-stories', 'ui-gallery', 'ui-panels'];

test('the library groups buttons and cards & carousels into filterable categories', t => {
  const f = page(t);
  assert.deepEqual(f.errors, []);
  assert.equal(f.doc.querySelectorAll('.card').length, 123);
  assert.equal(f.$('#count').textContent, '123 components');
  assert.deepEqual([...f.doc.querySelectorAll('#cat-cards .card')].map(c => c.id), ids);
  assert.equal(f.doc.querySelectorAll('#cat-buttons .card').length, 111);
  assert.deepEqual([...f.doc.querySelectorAll('#jump optgroup')].map(g => g.label), ['Buttons', 'Cards & Carousels']);
  f.$('#cats [data-cat="cards"]').click();
  assert.equal(f.$('#cat-buttons').hidden, true); assert.equal(f.$('#cat-cards').hidden, false);
  assert.equal(f.$('#cats [data-cat="cards"]').getAttribute('aria-pressed'), 'true');
  // Jumping to a section in a hidden category shows everything again.
  f.$('#jump').value = 'group-glow'; f.$('#jump').dispatchEvent(new f.dom.window.Event('change'));
  assert.equal(f.$('#cat-buttons').hidden, false);
  // Cards & carousels stay out of the button workbench.
  assert.equal(f.doc.querySelectorAll('#cat-cards [data-workbench-open]').length, 0);
  assert.equal(f.$('#lab-library-count').textContent, '123');
});

test('every card and carousel copies as runnable HTML and compilable React', async t => {
  const f = page(t);
  for (const id of ids) {
    for (const shared of [true, false]) {
      const box = f.$('#include-base');
      if (box.checked !== shared) { box.checked = shared; box.dispatchEvent(new f.dom.window.Event('change', {bubbles: true})); }
      const html = await f.copy(id, 'html');
      assert.equal(html.includes('.ui {'), shared, id);
      assert.ok(!html.includes('.cta {'), id);
      const errors = []; const vc = new VirtualConsole(); vc.on('jsdomError', e => { if (e.type !== 'css-parsing') errors.push(e.message); });
      const out = new JSDOM((shared ? '' : `<script>${f.dom.window.makeSpring.toString()}</script>`) + html, {runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, beforeParse(w) { w.matchMedia = () => ({matches: false}); }});
      assert.ok(out.window.document.querySelector('.ui.' + id), id);
      assert.deepEqual(errors, [], id); out.window.close();
    }
    const code = await f.copy(id, 'react');
    assert.ok(!/export default function \w+Button\(/.test(code), id);
    const compiled = transformSync(code, {loader: 'jsx', format: 'cjs'}).code;
    const module = {exports: {}}; new Function('require', 'module', 'exports', compiled)(require, module, module.exports);
    assert.ok(renderToStaticMarkup(React.createElement(module.exports.default)).includes(`class="ui ${id}"`), id);
  }
  assert.deepEqual(f.errors, []);
});

test('interactive cards and carousels are operable from the keyboard and announce changes', t => {
  const f = page(t);
  const key = (el, k) => el.dispatchEvent(new f.dom.window.KeyboardEvent('keydown', {key: k, bubbles: true}));
  // Flip: the hidden side is inert, focus follows the flip.
  const flip = f.$('.ui-flip'); const open = flip.querySelector('.front .turn');
  assert.ok(flip.querySelector('.back').hasAttribute('inert'));
  open.click();
  assert.ok(flip.classList.contains('flipped')); assert.equal(open.getAttribute('aria-expanded'), 'true');
  assert.ok(flip.querySelector('.front').hasAttribute('inert')); assert.equal(f.doc.activeElement, flip.querySelector('.back .turn'));
  f.doc.activeElement.click(); assert.equal(f.doc.activeElement, open);
  // Cover flow: arrows, dots and a live status.
  const cf = f.$('.ui-coverflow');
  key(cf.querySelector('.next'), 'ArrowRight');
  assert.equal(cf.querySelector('.status').textContent, 'Static Bloom, 4 of 5');
  cf.querySelector('[data-go="0"]').click();
  assert.equal(cf.querySelector('.dots [aria-current]').dataset.go, '0');
  assert.equal(cf.querySelector('.cover.now b').textContent, 'Night Drive');
  // Swipe deck: buttons and keys move through the pile.
  const sw = f.$('.ui-swipe');
  sw.querySelector('.btns .yes').click();
  assert.equal(sw.querySelector('.status').textContent, 'Saved Lisbon');
  return new Promise(done => setTimeout(() => {
    assert.equal(sw.querySelector('.scard[data-pos="0"]').dataset.name, 'Kyoto');
    key(sw.querySelector('.btns .no'), 'ArrowLeft');
    assert.equal(sw.querySelector('.status').textContent, 'Skipped Kyoto');
    // Gallery: thumbnails mark the current view.
    const g = f.$('.ui-gallery'); const thumbs = g.querySelectorAll('.thumbs button');
    thumbs[0].focus(); key(thumbs[0], 'ArrowRight');
    assert.equal(g.querySelector('.idx').textContent, '2 / 4'); assert.equal(f.doc.activeElement, thumbs[1]);
    assert.equal(thumbs[1].getAttribute('aria-current'), 'true');
    // Stories: a real pause control.
    const st = f.$('.ui-stories'); const pause = st.querySelector('.pause');
    pause.click(); assert.equal(pause.getAttribute('aria-pressed'), 'true'); assert.equal(pause.getAttribute('aria-label'), 'Play stories');
    st.querySelector('.zone.next').click();
    assert.equal(st.querySelector('.slide.now .title').textContent, 'Twice as quick to load');
    assert.equal(st.querySelectorAll('.slide[aria-hidden="false"]').length, 1);
    assert.deepEqual(f.errors, []);
    done();
  }, 20));
});
