import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { generateSkeleton } from '../src/generate.mjs';

const html = `<!doctype html>
<html>
  <body style="margin:0;font-family:sans-serif">
    <div id="card" style="width:300px;padding:16px">
      <div style="width:48px;height:48px;border-radius:50%;background:#ccc"></div>
      <div style="font-size:16px;line-height:24px;margin-top:8px">Card title</div>
      <div style="font-size:14px;line-height:20px;height:40px">Two lines of text here</div>
      <button style="width:120px;height:32px;border-radius:6px">Action</button>
      <button style="width:120px;height:32px;border-radius:9999px">Pill</button>
    </div>
  </body>
</html>`;

describe('skeleton generator', () => {
  it('从真实 DOM 抽象出圆形、文本与按钮形状', async () => {
    const result = await generateSkeleton({ content: html, selector: '#card', wait: 0 });
    const types = result.shapes.map((shape) => shape.type);
    assert.ok(types.includes('circle'));
    assert.ok(types.includes('text'));
    assert.ok(types.includes('rect'));
    assert.ok(result.shapes.length >= 4);
    const circle = result.shapes.find((shape) => shape.type === 'circle');
    assert.equal(circle.width, 48);
    assert.equal(circle.x, 16);
    const button = result.shapes.find((shape) => shape.type === 'rect' && shape.width === 120);
    assert.equal(button.height, 32);
    const pills = result.shapes.filter((shape) => shape.type === 'rect' && shape.width === 120);
    assert.equal(pills.length, 2);
    assert.equal(pills[1].radius, 16);
  });
});
