import { describe, it, expect, afterEach, vi } from 'vitest';
import { EwForm } from '../../index';
import { EwFormItem } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

const setAttrs = (element: HTMLElement, attrs: Record<string, string> = {}): void => {
  Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
};

const createItem = async (
  attrs: Record<string, string> = {},
  inner = '<ew-input></ew-input>'
): Promise<EwFormItem> => {
  const item = document.createElement('ew-form-item') as EwFormItem;
  setAttrs(item, attrs);
  item.innerHTML = inner;
  document.body.appendChild(item);
  await tick();
  return item;
};

const createFormWithItem = async (
  model: Record<string, any>,
  itemAttrs: Record<string, string> = {},
  formAttrs: Record<string, string> = {},
  inner = '<ew-input></ew-input>'
): Promise<{ form: EwForm; item: EwFormItem }> => {
  const form = document.createElement('ew-form') as EwForm;
  setAttrs(form, { model: JSON.stringify(model), ...formAttrs });

  const item = document.createElement('ew-form-item') as EwFormItem;
  setAttrs(item, itemAttrs);
  item.innerHTML = inner;

  form.appendChild(item);
  document.body.appendChild(form);
  await tick();

  return { form, item };
};

const getLabel = (item: EwFormItem) =>
  item.shadowRoot?.querySelector('.ew-form-item__label') as HTMLElement;
const getLabelText = (item: EwFormItem) =>
  item.shadowRoot?.querySelector('.ew-form-item__label-text') as HTMLElement;
const getErrorElement = (item: EwFormItem) =>
  item.shadowRoot?.querySelector('.ew-form-item__error') as HTMLElement;

describe('EwFormItem', () => {
  let hosts: HTMLElement[] = [];

  const mount = (element: HTMLElement): void => {
    hosts.push(element);
  };

  afterEach(() => {
    hosts.forEach((host) => {
      if (host.parentNode) host.parentNode.removeChild(host);
    });
    hosts = [];
  });

  describe('基础渲染', () => {
    it('应该渲染标签、插槽与错误容器', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);

      expect(item.shadowRoot?.querySelector('.ew-form-item')).toBeTruthy();
      expect(item.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(getLabelText(item).textContent).toBe('用户名');
      expect(getErrorElement(item)).toBeTruthy();
      expect(item.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-form-item__label');
    });

    it('没有 label 时隐藏标签', async () => {
      const item = await createItem();
      mount(item);

      expect(getLabel(item).classList.contains('ew-form-item__label--hidden')).toBe(true);
    });

    it('控件应该包在独立的对齐容器里，错误信息与控件同级', async () => {
      const item = await createItem({ label: '启用' });
      mount(item);

      const control = item.shadowRoot?.querySelector('.ew-form-item__control');

      expect(control).toBeTruthy();
      expect(control?.querySelector('slot')).toBeTruthy();
      // 错误信息不能影响控件的垂直居中
      expect(control?.contains(getErrorElement(item))).toBe(false);
    });

    it('应该读取 prop', async () => {
      const item = await createItem({ prop: 'user.name' });
      mount(item);

      expect(item.getProp()).toBe('user.name');
    });

    it('required 属性应该显示必填星号', async () => {
      const item = await createItem({ label: '用户名', required: '' });
      mount(item);

      expect(item.classList.contains('ew-form-item--required')).toBe(true);
    });

    it('规则中的 required 也会显示必填星号', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);

      item.rules = [{ required: true }];
      await tick();

      expect(item.classList.contains('ew-form-item--required')).toBe(true);
    });

    it('应该把 for 传递到 label', async () => {
      const item = await createItem({ label: '用户名', for: 'username-input' });
      mount(item);

      expect(getLabel(item).getAttribute('for')).toBe('username-input');
    });

    it('点击标签应该聚焦控件', async () => {
      const item = await createItem({ label: '用户名' }, '<ew-input id="item-input"></ew-input>');
      mount(item);

      const input = item.querySelector('ew-input') as HTMLElement;
      const focusSpy = vi.fn();
      (input as any).focus = focusSpy;

      getLabel(item).click();

      expect(focusSpy).toHaveBeenCalled();
    });
  });

  describe('布局', () => {
    it('应该跟随表单的标签对齐方式', async () => {
      const { form, item } = await createFormWithItem({}, { label: '用户名' });
      mount(form);

      expect(item.classList.contains('ew-form-item--right')).toBe(true);

      form.setAttribute('label-position', 'top');
      await tick();

      expect(item.classList.contains('ew-form-item--top')).toBe(true);
      expect(item.classList.contains('ew-form-item--right')).toBe(false);
    });

    it('应该跟随表单的标签宽度，并支持表单项覆盖', async () => {
      const { form, item } = await createFormWithItem(
        {},
        { label: '用户名' },
        { 'label-width': '100px' }
      );
      mount(form);

      expect(getLabel(item).style.width).toBe('100px');

      item.setAttribute('label-width', '140px');
      await tick();

      expect(getLabel(item).style.width).toBe('140px');
    });

    it('top 对齐时不设置标签宽度', async () => {
      const { form, item } = await createFormWithItem(
        {},
        { label: '用户名' },
        { 'label-position': 'top', 'label-width': '100px' }
      );
      mount(form);

      expect(getLabel(item).style.width).toBe('');
    });
  });

  describe('错误展示', () => {
    it('setError 应该显示错误信息', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);

      item.setError('出错了');

      expect(item.getError()).toBe('出错了');
      expect(getErrorElement(item).textContent).toBe('出错了');
      expect(getErrorElement(item).style.display).toBe('block');
      expect(item.classList.contains('ew-form-item--error')).toBe(true);
    });

    it('error 属性作为手动错误信息展示', async () => {
      const item = await createItem({ label: '用户名', error: '手动错误' });
      mount(item);

      expect(item.getError()).toBe('手动错误');
      expect(getErrorElement(item).textContent).toBe('手动错误');
      expect(getErrorElement(item).style.display).toBe('block');
    });

    it('show-message=false 时不展示错误信息', async () => {
      const item = await createItem({ label: '用户名', 'show-message': 'false' });
      mount(item);

      item.setError('出错了');

      expect(getErrorElement(item).textContent).toBe('出错了');
      expect(getErrorElement(item).style.display).toBe('none');
    });

    it('表单 show-message=false 时不展示错误信息', async () => {
      const { form, item } = await createFormWithItem(
        {},
        { label: '用户名' },
        { 'show-message': 'false' }
      );
      mount(form);

      item.setError('出错了');

      expect(getErrorElement(item).style.display).toBe('none');
    });

    it('clearValidate 应该清空错误信息', async () => {
      const item = await createItem({ label: '用户名', error: '手动错误' });
      mount(item);

      item.setError('出错了');
      item.clearValidate();

      expect(item.getError()).toBe('');
      expect(getErrorElement(item).style.display).toBe('none');
      expect(item.hasAttribute('error')).toBe(false);
    });
  });

  describe('校验规则', () => {
    it('required 使用默认提示文案', async () => {
      const item = await createItem({ label: '用户名', required: '' });
      mount(item);

      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('用户名不能为空');
    });

    it('required 支持自定义提示文案', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);

      item.rules = [{ required: true, message: '请输入用户名' }];
      await tick();

      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('请输入用户名');
    });

    it('空值不触发非必填规则', async () => {
      const item = await createItem({ label: '邮箱' });
      mount(item);

      item.rules = [{ type: 'email' }];
      await tick();

      await expect(item.validate()).resolves.toBe(true);
    });

    it('type=email 校验格式', async () => {
      const item = await createItem({ label: '邮箱' });
      mount(item);
      item.rules = [{ type: 'email' }];
      await tick();

      item.setValue('bad');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('邮箱格式不正确');

      item.setValue('a@b.com');
      await expect(item.validate()).resolves.toBe(true);
    });

    it('type=number 校验数值', async () => {
      const item = await createItem({ label: '年龄' });
      mount(item);
      item.rules = [{ type: 'number' }];
      await tick();

      item.setValue('abc');
      await expect(item.validate()).resolves.toBe(false);

      item.setValue('18');
      await expect(item.validate()).resolves.toBe(true);
    });

    it('数值范围使用 min / max', async () => {
      const item = await createItem({ label: '年龄' });
      mount(item);
      item.rules = [{ type: 'number', min: 18, max: 60 }];
      await tick();

      item.setValue('10');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('年龄不能小于 18');

      item.setValue('100');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('年龄不能大于 60');

      item.setValue('30');
      await expect(item.validate()).resolves.toBe(true);
    });

    it('字符串长度使用 min / max / len', async () => {
      const item = await createItem({ label: '昵称' });
      mount(item);
      item.rules = [{ min: 3, max: 5 }];
      await tick();

      item.setValue('ab');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('昵称长度不能少于 3');

      item.setValue('abcdef');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('昵称长度不能超过 5');

      item.rules = [{ len: 4 }];
      await tick();
      item.setValue('abc');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('昵称长度必须为 4');

      item.setValue('abcd');
      await expect(item.validate()).resolves.toBe(true);
    });

    it('pattern 支持正则与字符串', async () => {
      const item = await createItem({ label: '编码' });
      mount(item);
      item.rules = [{ pattern: /^\d+$/ }];
      await tick();

      item.setValue('abc');
      await expect(item.validate()).resolves.toBe(false);

      item.rules = [{ pattern: '^[a-z]+$' }];
      await tick();
      item.setValue('abc');
      await expect(item.validate()).resolves.toBe(true);
    });

    it('whitespace 禁止纯空格', async () => {
      const item = await createItem({ label: '昵称' });
      mount(item);
      item.rules = [{ whitespace: true }];
      await tick();

      item.setValue('   ');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('昵称不能只包含空格');
    });

    it('validator 支持返回字符串与异步校验', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);
      item.rules = [{ validator: (value) => (value === 'water' ? null : '用户名已被占用') }];
      await tick();

      item.setValue('admin');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('用户名已被占用');

      item.rules = [{ validator: async () => '异步校验失败' }];
      await tick();
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('异步校验失败');
    });

    it('validator 抛错时使用错误信息', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);
      item.rules = [
        {
          validator: () => {
            throw new Error('服务异常');
          }
        }
      ];
      await tick();

      item.setValue('water');
      await expect(item.validate()).resolves.toBe(false);
      expect(item.getError()).toBe('服务异常');
    });

    it('trigger 用于按触发时机过滤规则', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);
      item.rules = [{ required: true, message: '失焦必填', trigger: 'blur' }];
      await tick();

      await expect(item.validate('change')).resolves.toBe(true);
      await expect(item.validate('blur')).resolves.toBe(false);
      expect(item.getError()).toBe('失焦必填');
    });

    it('未设置 trigger 的规则在两种时机都会校验', async () => {
      const item = await createItem({ label: '用户名' });
      mount(item);
      item.rules = [{ required: true, message: '必填' }];
      await tick();

      await expect(item.validate('change')).resolves.toBe(false);
      await expect(item.validate('blur')).resolves.toBe(false);
    });

    it('validate 派发 validate 事件且不冒泡', async () => {
      const item = await createItem({ label: '用户名', required: '' });
      mount(item);
      const handler = vi.fn();
      item.addEventListener('validate', handler);

      await item.validate();

      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual({
        prop: '',
        valid: false,
        message: '用户名不能为空'
      });
      expect(handler.mock.calls[0][0].bubbles).toBe(false);
    });

    it('rules 属性可以读写', async () => {
      const item = await createItem({ label: '用户名', rules: '[{"required":true}]' });
      mount(item);

      expect(item.rules).toEqual([{ required: true }]);

      const next = [{ required: true, message: '覆盖' }];
      item.rules = next;
      expect(item.rules).toBe(next);
    });
  });

  describe('数据联动', () => {
    it('控件输入应该同步到表单模型', async () => {
      const { form, item } = await createFormWithItem({ username: '' }, { prop: 'username' });
      mount(form);

      const input = item.querySelector('ew-input') as HTMLElement;
      input.dispatchEvent(
        new CustomEvent('input', { detail: 'water', bubbles: true, composed: true })
      );

      expect(form.getFieldValue('username')).toBe('water');
    });

    it('change 事件触发校验并根据结果更新错误', async () => {
      const { form, item } = await createFormWithItem(
        { username: '' },
        { prop: 'username', label: '用户名', required: '' }
      );
      mount(form);

      const input = item.querySelector('ew-input') as HTMLElement;

      input.dispatchEvent(new CustomEvent('change', { detail: '', bubbles: true, composed: true }));
      await tick();
      expect(item.getError()).toBe('用户名不能为空');

      input.dispatchEvent(
        new CustomEvent('change', { detail: 'water', bubbles: true, composed: true })
      );
      await tick();
      expect(item.getError()).toBe('');
    });

    it('blur 事件触发 blur 规则校验', async () => {
      const { form, item } = await createFormWithItem(
        { username: '' },
        { prop: 'username', label: '用户名' }
      );
      mount(form);

      item.rules = [{ required: true, trigger: 'blur', message: '失焦必填' }];
      await tick();

      const input = item.querySelector('ew-input') as HTMLElement;
      input.dispatchEvent(new CustomEvent('blur', { bubbles: true, composed: true }));
      await tick();

      expect(item.getError()).toBe('失焦必填');
    });

    it('getValue 读取表单模型中的值', async () => {
      const { form, item } = await createFormWithItem(
        { user: { name: 'water' } },
        { prop: 'user.name' }
      );
      mount(form);

      expect(item.getValue()).toBe('water');
    });

    it('setValue 应该同时更新模型与控件', async () => {
      const { form, item } = await createFormWithItem({ username: '' }, { prop: 'username' });
      mount(form);

      item.setValue('changed');
      await tick();

      const input = item.querySelector('ew-input') as HTMLElement;
      expect(input.getAttribute('value')).toBe('changed');
      expect(form.getFieldValue('username')).toBe('changed');
    });

    it('resetField 恢复初始值并清空错误', async () => {
      const { form, item } = await createFormWithItem(
        { username: 'initial' },
        { prop: 'username', label: '用户名', required: '' },
        {},
        '<ew-input value="initial"></ew-input>'
      );
      mount(form);

      item.setValue('changed');
      await item.validate();
      expect(item.getError()).toBe('');

      item.setValue('');
      await item.validate();
      expect(item.getError()).toBe('用户名不能为空');

      item.resetField();
      await tick();

      const input = item.querySelector('ew-input') as HTMLElement;
      expect(input.getAttribute('value')).toBe('initial');
      expect(item.getError()).toBe('');
      expect(form.getFieldValue('username')).toBe('initial');
    });

    it('syncFromForm 会刷新布局', async () => {
      const { form, item } = await createFormWithItem({}, { label: '用户名' });
      mount(form);

      form.setAttribute('label-position', 'left');
      item.syncFromForm();

      expect(item.classList.contains('ew-form-item--left')).toBe(true);
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-form-item', () => {
      expect(customElements.get('ew-form-item')).toBe(EwFormItem);
    });

    it('应该声明观察的属性', () => {
      expect(EwFormItem.observedAttributes).toEqual([
        'prop',
        'label',
        'required',
        'rules',
        'show-message',
        'label-width',
        'error',
        'for'
      ]);
    });
  });
});
