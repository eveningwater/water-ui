import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwIcon } from '../index';

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwIcon', () => {
  let icon: EwIcon;
  let host: HTMLElement;

  const getIconElement = () =>
    icon.shadowRoot?.querySelector('.ew-icon') as HTMLElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    icon = document.createElement('ew-icon') as EwIcon;
    host.appendChild(icon);
  });

  afterEach(() => {
    host.remove();
  });

  it('应该正确渲染图标容器与默认插槽', async () => {
    await wait();
    expect(icon.shadowRoot).toBeTruthy();
    expect(getIconElement()).toBeTruthy();
    expect(getIconElement().className).toBe('ew-icon');
    expect(icon.shadowRoot?.querySelector('slot')).toBeTruthy();
  });

  it('默认情况下不应附加尺寸或颜色样式', async () => {
    await wait();
    const iconElement = getIconElement();
    expect(iconElement.className).toBe('ew-icon');
    expect(iconElement.style.fontSize).toBe('');
    expect(iconElement.style.color).toBe('');
  });

  it('应该保留默认插槽中的 SVG 内容', async () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svg.appendChild(path);
    icon.appendChild(svg);
    await wait();

    expect(icon.querySelector('svg')).toBe(svg);
    const slot = icon.shadowRoot?.querySelector('slot') as HTMLSlotElement;
    expect(slot).toBeTruthy();
  });

  it('应该设置 small 与 large 尺寸类', async () => {
    icon.setAttribute('size', 'small');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(true);

    icon.setAttribute('size', 'large');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--large')).toBe(true);
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(false);
  });

  it('应该支持数字和 CSS 长度作为自定义尺寸', async () => {
    icon.setAttribute('size', '20');
    await wait();
    expect(getIconElement().style.fontSize).toBe('20px');

    icon.setAttribute('size', '28px');
    await wait();
    expect(getIconElement().style.fontSize).toBe('28px');

    icon.setAttribute('size', '2rem');
    await wait();
    expect(getIconElement().style.fontSize).toBe('2rem');

    icon.removeAttribute('size');
    await wait();
    expect(getIconElement().style.fontSize).toBe('');
  });

  it('应该为所有语义色设置对应颜色类', async () => {
    const colors = ['primary', 'success', 'warning', 'danger', 'info'];
    for (const color of colors) {
      icon.setAttribute('color', color);
      await wait();
      expect(getIconElement().classList.contains(`ew-icon--${color}`)).toBe(true);
      expect(getIconElement().style.color).toBe('');
    }
  });

  it('应该支持自定义颜色值', async () => {
    icon.setAttribute('color', '#0ea5e9');
    await wait();
    expect(getIconElement().className).toBe('ew-icon');
    expect(getIconElement().style.color).toMatch(/#0ea5e9|rgb\(14, 165, 233\)/);

    icon.setAttribute('color', 'crimson');
    await wait();
    expect(getIconElement().style.color).toMatch(/crimson|rgb\(220, 20, 60\)/);

    icon.removeAttribute('color');
    await wait();
    expect(getIconElement().style.color).toBe('');
  });

  it('应该移除尺寸与颜色类', async () => {
    icon.setAttribute('size', 'small');
    icon.setAttribute('color', 'primary');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(true);
    expect(getIconElement().classList.contains('ew-icon--primary')).toBe(true);

    icon.removeAttribute('size');
    icon.removeAttribute('color');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(false);
    expect(getIconElement().classList.contains('ew-icon--primary')).toBe(false);
  });

  it('应该支持尺寸与颜色属性组合', async () => {
    icon.setAttribute('size', 'small');
    icon.setAttribute('color', 'primary');
    await wait();
    const iconElement = getIconElement();
    expect(iconElement.classList.contains('ew-icon--small')).toBe(true);
    expect(iconElement.classList.contains('ew-icon--primary')).toBe(true);
  });

  it('应该响应 size 属性变化', async () => {
    icon.setAttribute('size', 'small');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(true);

    icon.setAttribute('size', 'large');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--large')).toBe(true);
    expect(getIconElement().classList.contains('ew-icon--small')).toBe(false);
  });

  it('应该响应 color 属性变化', async () => {
    icon.setAttribute('color', 'primary');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--primary')).toBe(true);

    icon.setAttribute('color', 'success');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--success')).toBe(true);
    expect(getIconElement().classList.contains('ew-icon--primary')).toBe(false);
  });

  it('应该在语义色与自定义颜色之间切换', async () => {
    icon.setAttribute('color', 'danger');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--danger')).toBe(true);

    icon.setAttribute('color', '#10b981');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--danger')).toBe(false);
    expect(getIconElement().style.color).toMatch(/#10b981|rgb\(16, 185, 129\)/);
  });

  it('应该在预设尺寸与自定义尺寸之间切换', async () => {
    icon.setAttribute('size', 'large');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--large')).toBe(true);

    icon.setAttribute('size', '32');
    await wait();
    expect(getIconElement().classList.contains('ew-icon--large')).toBe(false);
    expect(getIconElement().style.fontSize).toBe('32px');
  });

  it('应该声明正确的 observedAttributes', () => {
    expect(EwIcon.observedAttributes).toEqual(['size', 'color']);
  });
});
