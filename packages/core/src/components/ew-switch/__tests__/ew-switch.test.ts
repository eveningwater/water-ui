import { describe, it, expect, afterEach, vi } from 'vitest';
import { EwSwitch } from '../index';
import { EwForm } from '../../ew-form/index';
import type { EwFormItem } from '../../ew-form/ew-form-item/index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

const createSwitch = async (attrs: Record<string, string> = {}): Promise<EwSwitch> => {
  const element = document.createElement('ew-switch') as EwSwitch;
  Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
  document.body.appendChild(element);
  await tick();
  return element;
};

const getRoot = (element: EwSwitch) =>
  element.shadowRoot?.querySelector('.ew-switch') as HTMLButtonElement;
const getCore = (element: EwSwitch) =>
  element.shadowRoot?.querySelector('.ew-switch__core') as HTMLElement;
const getAction = (element: EwSwitch) =>
  element.shadowRoot?.querySelector('.ew-switch__action') as HTMLElement;
const getInnerChecked = (element: EwSwitch) =>
  element.shadowRoot?.querySelector('.ew-switch__label--inner-checked') as HTMLElement;
const getInnerUnchecked = (element: EwSwitch) =>
  element.shadowRoot?.querySelector('.ew-switch__label--inner-unchecked') as HTMLElement;
const getOuterLabels = (element: EwSwitch) =>
  element.shadowRoot?.querySelectorAll('.ew-switch__label--outer') as NodeListOf<HTMLElement>;

describe('EwSwitch', () => {
  let element: EwSwitch | null = null;

  afterEach(() => {
    if (element && element.parentNode) element.parentNode.removeChild(element);
    element = null;
  });

  describe('基础渲染', () => {
    it('应该渲染 role=switch 的按钮结构', async () => {
      element = await createSwitch();

      expect(getRoot(element).tagName).toBe('BUTTON');
      expect(getRoot(element).getAttribute('role')).toBe('switch');
      expect(getCore(element)).toBeTruthy();
      expect(getAction(element)).toBeTruthy();
      expect(element.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-switch__core');
    });

    it('默认关闭', async () => {
      element = await createSwitch();

      expect(element.getChecked()).toBe(false);
      expect(element.getValue()).toBe(false);
      expect(getRoot(element).getAttribute('aria-checked')).toBe('false');
      expect(getRoot(element).classList.contains('ew-switch--checked')).toBe(false);
    });

    it('checked 属性表示默认打开', async () => {
      element = await createSwitch({ checked: '' });

      expect(element.getChecked()).toBe(true);
      expect(getRoot(element).getAttribute('aria-checked')).toBe('true');
    });

    it('model-value 等于 active-value 时打开', async () => {
      element = await createSwitch({ 'model-value': 'on', 'active-value': 'on', 'inactive-value': 'off' });

      expect(element.getChecked()).toBe(true);
      expect(element.getValue()).toBe('on');
    });

    it('model-value 不等于 active-value 时关闭', async () => {
      element = await createSwitch({ 'model-value': 'off', 'active-value': 'on', 'inactive-value': 'off' });

      expect(element.getChecked()).toBe(false);
      expect(element.getValue()).toBe('off');
    });

    it('value 属性可以作为 model-value 的别名', async () => {
      element = await createSwitch({ value: 'true' });

      expect(element.getChecked()).toBe(true);
    });

    it('size 应该生成对应类名', async () => {
      element = await createSwitch({ size: 'small' });
      expect(getRoot(element).classList.contains('ew-switch--small')).toBe(true);

      element.setAttribute('size', 'large');
      await tick();
      expect(getRoot(element).classList.contains('ew-switch--large')).toBe(true);
    });

    it('disabled 应该禁用按钮', async () => {
      element = await createSwitch({ disabled: '' });

      expect(getRoot(element).disabled).toBe(true);
      expect(getRoot(element).classList.contains('ew-switch--disabled')).toBe(true);
    });

    it('loading 应该显示加载图标', async () => {
      element = await createSwitch({ loading: '' });

      expect(getRoot(element).classList.contains('ew-switch--loading')).toBe(true);
      expect(getAction(element).innerHTML).toContain('<svg');
    });

    it('name 应该透传到按钮', async () => {
      element = await createSwitch({ name: 'enabled' });

      expect(getRoot(element).getAttribute('name')).toBe('enabled');
    });

    it('active-color / inactive-color 应该写入 CSS 变量', async () => {
      element = await createSwitch({ 'active-color': '#22c55e', 'inactive-color': '#94a3b8' });

      expect(getRoot(element).style.getPropertyValue('--ew-switch-active-color')).toBe('#22c55e');
      expect(getRoot(element).style.getPropertyValue('--ew-switch-inactive-color')).toBe('#94a3b8');
    });

    it('width 应该写入轨道宽度变量', async () => {
      element = await createSwitch({ width: '60' });

      expect(getRoot(element).style.getPropertyValue('--ew-switch-width')).toBe('60px');
    });
  });

  describe('文案', () => {
    it('默认把文案显示在轨道两侧', async () => {
      element = await createSwitch({ 'active-text': '开', 'inactive-text': '关' });
      const [left, right] = getOuterLabels(element);

      expect(left.textContent).toBe('关');
      expect(right.textContent).toBe('开');
      expect(left.classList.contains('ew-switch__label--hidden')).toBe(false);
      expect(right.classList.contains('ew-switch__label--hidden')).toBe(false);
    });

    it('inline-prompt 只显示当前状态的行内文案', async () => {
      element = await createSwitch({ 'active-text': '开', 'inactive-text': '关', 'inline-prompt': '' });

      expect(getInnerChecked(element).textContent).toBe('开');
      expect(getInnerChecked(element).classList.contains('ew-switch__label--hidden')).toBe(true);
      expect(getInnerUnchecked(element).classList.contains('ew-switch__label--hidden')).toBe(false);

      getRoot(element).click();
      await tick();

      expect(getInnerChecked(element).classList.contains('ew-switch__label--hidden')).toBe(false);
      expect(getInnerUnchecked(element).classList.contains('ew-switch__label--hidden')).toBe(true);
      expect(getOuterLabels(element)[0].classList.contains('ew-switch__label--hidden')).toBe(true);
    });

    it('文案变化后视图同步更新', async () => {
      element = await createSwitch({ 'active-text': '开' });

      element.setAttribute('active-text', '已开启');
      await tick();

      expect(getOuterLabels(element)[1].textContent).toBe('已开启');
    });
  });

  describe('切换', () => {
    it('点击应该切换状态并派发 change / input 事件', async () => {
      element = await createSwitch();
      const changeHandler = vi.fn();
      const inputHandler = vi.fn();
      element.addEventListener('change', changeHandler);
      element.addEventListener('input', inputHandler);

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(true);
      expect(getRoot(element).getAttribute('aria-checked')).toBe('true');
      expect(element.getAttribute('model-value')).toBe('true');
      expect(changeHandler).toHaveBeenCalledWith(expect.objectContaining({ detail: true }));
      expect(inputHandler).toHaveBeenCalledWith(expect.objectContaining({ detail: true }));
    });

    it('再次点击应该恢复关闭', async () => {
      element = await createSwitch({ checked: '' });

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(false);
      expect(element.getValue()).toBe(false);
    });

    it('支持自定义开关值', async () => {
      element = await createSwitch({ 'active-value': 'on', 'inactive-value': 'off' });
      const handler = vi.fn();
      element.addEventListener('change', handler);

      getRoot(element).click();
      await tick();

      expect(element.getValue()).toBe('on');
      expect(handler.mock.calls[0][0].detail).toBe('on');

      getRoot(element).click();
      await tick();

      expect(element.getValue()).toBe('off');
    });

    it('支持数字开关值', async () => {
      element = await createSwitch({ 'active-value': '1', 'inactive-value': '0' });

      getRoot(element).click();
      await tick();

      expect(element.getValue()).toBe(1);
      expect(element.getAttribute('model-value')).toBe('1');
    });

    it('禁用时点击不切换', async () => {
      element = await createSwitch({ disabled: '' });
      const handler = vi.fn();
      element.addEventListener('change', handler);

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(false);
      expect(handler).not.toHaveBeenCalled();
    });

    it('加载中点击不切换', async () => {
      element = await createSwitch({ loading: '' });

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(false);
    });

    it('beforeChange 返回 false 时阻止切换', async () => {
      element = await createSwitch();
      element.beforeChange = () => false;

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(false);
    });

    it('beforeChange 异步返回 false 时阻止切换', async () => {
      element = await createSwitch();
      element.beforeChange = async () => {
        await tick(5);
        return false;
      };

      getRoot(element).click();
      await tick(20);

      expect(element.getChecked()).toBe(false);
    });

    it('beforeChange 异步返回 true 时允许切换', async () => {
      element = await createSwitch();
      element.beforeChange = async () => true;

      getRoot(element).click();
      await tick(20);

      expect(element.getChecked()).toBe(true);
      expect(element.beforeChange).toBeTruthy();
    });

    it('beforeChange 抛错时阻止切换', async () => {
      element = await createSwitch();
      element.beforeChange = () => {
        throw new Error('失败');
      };

      getRoot(element).click();
      await tick();

      expect(element.getChecked()).toBe(false);
    });

    it('toggle 应该切换并派发事件', async () => {
      element = await createSwitch();
      const handler = vi.fn();
      element.addEventListener('change', handler);

      element.toggle();
      await tick();

      expect(element.getChecked()).toBe(true);
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('setValue 默认不派发事件，显式传入 true 时派发', async () => {
      element = await createSwitch();
      const handler = vi.fn();
      element.addEventListener('change', handler);

      element.setValue(true);
      expect(handler).not.toHaveBeenCalled();

      element.setValue(false, true);
      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toBe(false);
    });

    it('地址栏式外部 model-value 变化应该同步视图', async () => {
      element = await createSwitch();
      const button = getRoot(element);

      element.setAttribute('model-value', 'true');
      await tick();

      expect(element.getChecked()).toBe(true);
      // 状态变化不重建按钮，避免焦点丢失
      expect(getRoot(element)).toBe(button);
    });
  });

  describe('与 Form 联动', () => {
    const createForm = async (
      model: Record<string, any>,
      switchAttrs: Record<string, string> = {}
    ): Promise<{ form: EwForm; item: EwFormItem; switcher: EwSwitch }> => {
      const form = document.createElement('ew-form') as EwForm;
      form.setAttribute('model', JSON.stringify(model));

      const item = document.createElement('ew-form-item') as EwFormItem;
      item.setAttribute('prop', 'enabled');
      item.setAttribute('label', '启用');

      const switcher = document.createElement('ew-switch') as EwSwitch;
      Object.entries(switchAttrs).forEach(([name, value]) => switcher.setAttribute(name, value));

      item.appendChild(switcher);
      form.appendChild(item);
      document.body.appendChild(form);
      await tick();

      return { form, item, switcher };
    };

    it('切换后应该同步到表单模型', async () => {
      const { form, switcher } = await createForm({ enabled: false });
      element = switcher;

      getRoot(switcher).click();
      await tick();

      expect(form.getFieldValue('enabled')).toBe(true);
    });

    it('表单重置应该恢复开关初始值', async () => {
      const { form, switcher } = await createForm({ enabled: true }, { checked: '' });
      element = switcher;

      expect(switcher.getChecked()).toBe(true);

      getRoot(switcher).click();
      await tick();
      expect(switcher.getChecked()).toBe(false);

      form.resetFields();
      await tick();

      expect(switcher.getChecked()).toBe(true);
    });

    it('表单 disabled 应该禁用开关', async () => {
      const { form, switcher } = await createForm({ enabled: false });
      element = switcher;

      form.setAttribute('disabled', '');
      await tick();

      expect(getRoot(switcher).disabled).toBe(true);

      form.removeAttribute('disabled');
      await tick();

      expect(getRoot(switcher).disabled).toBe(false);
    });

    it('表单 size 应该下发给开关', async () => {
      const { form, switcher } = await createForm({ enabled: false });
      element = switcher;

      form.setAttribute('size', 'small');
      await tick();

      expect(switcher.getAttribute('size')).toBe('small');
      expect(getRoot(switcher).classList.contains('ew-switch--small')).toBe(true);
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-switch', () => {
      expect(customElements.get('ew-switch')).toBe(EwSwitch);
    });

    it('应该声明观察的属性', () => {
      expect(EwSwitch.observedAttributes).toEqual([
        'model-value',
        'value',
        'checked',
        'active-value',
        'inactive-value',
        'active-text',
        'inactive-text',
        'active-color',
        'inactive-color',
        'inline-prompt',
        'width',
        'loading',
        'disabled',
        'size',
        'name',
        'id'
      ]);
    });
  });
});
