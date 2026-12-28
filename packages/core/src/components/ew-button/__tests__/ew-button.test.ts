import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwButton } from '../index';

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwButton', () => {
  let button: EwButton;
  let host: HTMLElement;

  const getInnerButton = () =>
    button.shadowRoot?.querySelector('button') as HTMLButtonElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    button = document.createElement('ew-button') as EwButton;
    host.appendChild(button);
  });

  afterEach(() => {
    host.remove();
    delete (window as any).__ewButtonTest;
    delete (window as any).__ewButtonEvent;
  });

  it('应该正确渲染按钮与默认插槽', async () => {
    button.textContent = '按钮内容';
    await wait();

    expect(button.shadowRoot).toBeTruthy();
    const innerButton = getInnerButton();
    expect(innerButton).toBeTruthy();
    expect(innerButton.classList.contains('ew-button')).toBe(true);
    expect(innerButton.getAttribute('type')).toBe('button');

    const slot = innerButton.querySelector('slot');
    expect(slot).toBeTruthy();
    expect(button.textContent).toBe('按钮内容');
  });

  it('应该为所有 type 应用对应样式类', async () => {
    const types = ['primary', 'success', 'warning', 'danger', 'info'];
    for (const type of types) {
      button.setAttribute('type', type);
      await wait();
      expect(getInnerButton().classList.contains(`ew-button--${type}`)).toBe(true);
    }

    button.setAttribute('type', 'default');
    await wait();
    expect(getInnerButton().className).toBe('ew-button');
  });

  it('应该应用正确的尺寸样式', async () => {
    button.setAttribute('size', 'small');
    await wait();
    expect(getInnerButton().classList.contains('ew-button--small')).toBe(true);

    button.setAttribute('size', 'large');
    await wait();
    expect(getInnerButton().classList.contains('ew-button--large')).toBe(true);
    expect(getInnerButton().classList.contains('ew-button--small')).toBe(false);

    button.setAttribute('size', 'medium');
    await wait();
    expect(getInnerButton().className).not.toContain('ew-button--medium');
  });

  it('应该支持 plain、round、circle、text、link 外观属性', async () => {
    button.setAttribute('plain', '');
    button.setAttribute('round', '');
    button.setAttribute('circle', '');
    button.setAttribute('text', '');
    button.setAttribute('link', '');
    await wait();

    const innerButton = getInnerButton();
    expect(innerButton.classList.contains('ew-button--plain')).toBe(true);
    expect(innerButton.classList.contains('ew-button--round')).toBe(true);
    expect(innerButton.classList.contains('ew-button--circle')).toBe(true);
    expect(innerButton.classList.contains('ew-button--text')).toBe(true);
    expect(innerButton.classList.contains('ew-button--link')).toBe(true);

    button.removeAttribute('plain');
    button.removeAttribute('round');
    button.removeAttribute('circle');
    button.removeAttribute('text');
    button.removeAttribute('link');
    await wait();

    expect(getInnerButton().className).toBe('ew-button');
  });

  it('应该在禁用状态下正确渲染并阻止内联事件', async () => {
    button.setAttribute('disabled', '');
    button.setAttribute('onclick', 'window.__ewButtonTest = true');
    await wait();

    const innerButton = getInnerButton();
    expect(innerButton.hasAttribute('disabled')).toBe(true);
    expect(innerButton.classList.contains('ew-button--disabled')).toBe(true);

    innerButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect((window as any).__ewButtonTest).toBeUndefined();
  });

  it('应该在加载状态下显示加载图标并阻止内联事件', async () => {
    button.setAttribute('loading', '');
    button.setAttribute('onclick', 'window.__ewButtonTest = true');
    await wait();

    const innerButton = getInnerButton();
    const loadingElement = button.shadowRoot?.querySelector('.ew-button__loading');
    expect(loadingElement).toBeTruthy();
    expect(loadingElement?.innerHTML).toContain('svg');
    expect(innerButton.classList.contains('ew-button--loading')).toBe(true);
    expect(innerButton.hasAttribute('disabled')).toBe(true);

    innerButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect((window as any).__ewButtonTest).toBeUndefined();
  });

  it('应该渲染 icon 属性传入的 SVG 图标', async () => {
    const icon = '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7z"/></svg>';
    button.setAttribute('icon', icon);
    await wait();

    const iconElement = button.shadowRoot?.querySelector('.ew-button__icon');
    expect(iconElement).toBeTruthy();
    expect(iconElement?.innerHTML).toContain('<svg');
    expect(iconElement?.innerHTML).toContain('M12 2l3 7h7z');
  });

  it('应该支持 native-type 属性', async () => {
    expect(getInnerButton().getAttribute('type')).toBe('button');

    button.setAttribute('native-type', 'submit');
    await wait();
    expect(getInnerButton().getAttribute('type')).toBe('submit');

    button.setAttribute('native-type', 'reset');
    await wait();
    expect(getInnerButton().getAttribute('type')).toBe('reset');

    button.removeAttribute('native-type');
    await wait();
    expect(getInnerButton().getAttribute('type')).toBe('button');
  });

  it('native-type="submit" 应该提交宿主所在的表单', async () => {
    const form = document.createElement('form');
    const submitButton = document.createElement('ew-button') as EwButton;
    submitButton.setAttribute('native-type', 'submit');
    form.appendChild(submitButton);
    document.body.appendChild(form);

    const requestSubmit = vi.fn(() => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    (form as any).requestSubmit = requestSubmit;
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    form.addEventListener('submit', onSubmit);

    const innerButton = submitButton.shadowRoot?.querySelector('button') as HTMLButtonElement;
    innerButton.click();

    expect(requestSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledTimes(1);

    form.remove();
  });

  it('native-type="reset" 应该重置宿主所在的表单', async () => {
    const form = document.createElement('form');
    const input = document.createElement('input');
    const resetButton = document.createElement('ew-button') as EwButton;
    resetButton.setAttribute('native-type', 'reset');
    form.appendChild(input);
    form.appendChild(resetButton);
    document.body.appendChild(form);

    input.value = '测试内容';
    const onReset = vi.fn();
    form.addEventListener('reset', onReset);

    const innerButton = resetButton.shadowRoot?.querySelector('button') as HTMLButtonElement;
    innerButton.click();

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(input.value).toBe('');

    form.remove();
  });

  it('没有 autofocus 时不应给内部按钮添加 autofocus', async () => {
    await wait();
    expect(getInnerButton().hasAttribute('autofocus')).toBe(false);
  });

  it('设置 autofocus 时应该自动聚焦内部按钮', async () => {
    const focusButton = document.createElement('ew-button') as EwButton;
    focusButton.setAttribute('autofocus', '');
    host.appendChild(focusButton);
    await wait(10);

    const innerButton = focusButton.shadowRoot?.querySelector('button') as HTMLButtonElement;
    expect(innerButton.hasAttribute('autofocus')).toBe(true);
    expect(
      document.activeElement === focusButton ||
        focusButton.shadowRoot?.activeElement === innerButton
    ).toBe(true);
  });

  it('应该支持 onclick、onmouseenter、onmouseleave、onfocus、onblur 内联事件', async () => {
    const events: string[] = [];
    (window as any).__ewButtonTest = events;

    button.setAttribute('onclick', 'window.__ewButtonTest.push("click"); window.__ewButtonEvent = event.type');
    button.setAttribute('onmouseenter', 'window.__ewButtonTest.push("mouseenter")');
    button.setAttribute('onmouseleave', 'window.__ewButtonTest.push("mouseleave")');
    button.setAttribute('onfocus', 'window.__ewButtonTest.push("focus")');
    button.setAttribute('onblur', 'window.__ewButtonTest.push("blur")');
    await wait();

    const innerButton = getInnerButton();
    innerButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    innerButton.dispatchEvent(new MouseEvent('mouseenter'));
    innerButton.dispatchEvent(new MouseEvent('mouseleave'));
    innerButton.dispatchEvent(new FocusEvent('focus'));
    innerButton.dispatchEvent(new FocusEvent('blur'));

    expect(events).toEqual(['click', 'mouseenter', 'mouseleave', 'focus', 'blur']);
    expect((window as any).__ewButtonEvent).toBe('click');
  });

  it('更新内联事件属性时不应该重新渲染按钮', async () => {
    const events: string[] = [];
    (window as any).__ewButtonTest = events;

    button.setAttribute('onclick', 'window.__ewButtonTest.push("first")');
    await wait();
    const innerButton = getInnerButton();

    button.setAttribute('onclick', 'window.__ewButtonTest.push("second")');
    await wait();

    expect(getInnerButton()).toBe(innerButton);
    innerButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(events).toEqual(['second']);
  });

  it('组件卸载时应该清理内联事件监听器', async () => {
    (window as any).__ewButtonTest = [];
    button.setAttribute('onclick', 'window.__ewButtonTest.push("click")');
    await wait();

    const innerButton = getInnerButton();
    host.removeChild(button);
    innerButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect((window as any).__ewButtonTest).toEqual([]);
  });

  it('属性变化时应该更新按钮样式类', async () => {
    button.setAttribute('type', 'primary');
    await wait();
    expect(getInnerButton().classList.contains('ew-button--primary')).toBe(true);

    button.setAttribute('type', 'danger');
    await wait();
    expect(getInnerButton().classList.contains('ew-button--danger')).toBe(true);
    expect(getInnerButton().classList.contains('ew-button--primary')).toBe(false);
  });
});
