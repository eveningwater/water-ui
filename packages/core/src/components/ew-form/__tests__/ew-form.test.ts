import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwForm } from '../index';
import type { EwFormItem } from '../ew-form-item';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

const createForm = async (attrs: Record<string, string> = {}, inner = ''): Promise<EwForm> => {
  const form = document.createElement('ew-form') as EwForm;
  Object.entries(attrs).forEach(([name, value]) => form.setAttribute(name, value));
  form.innerHTML = inner;
  document.body.appendChild(form);
  await tick();
  return form;
};

const getRoot = (form: EwForm) => form.shadowRoot?.querySelector('.ew-form') as HTMLElement;

describe('EwForm', () => {
  let form: EwForm | null = null;

  beforeEach(() => {
    form = null;
  });

  afterEach(() => {
    if (form && form.parentNode) form.parentNode.removeChild(form);
  });

  describe('基础渲染', () => {
    it('应该正确渲染容器与插槽', async () => {
      form = await createForm();

      expect(form.shadowRoot).toBeTruthy();
      expect(getRoot(form)).toBeTruthy();
      expect(form.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(form.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-form');
    });

    it('默认标签位置为 right', async () => {
      form = await createForm();

      expect(getRoot(form).classList.contains('ew-form--right')).toBe(true);
      expect(getRoot(form).classList.contains('ew-form--inline')).toBe(false);
    });

    it.each(['left', 'top'])('应该支持 label-position=%s', async (position) => {
      form = await createForm({ 'label-position': position });

      expect(getRoot(form).classList.contains(`ew-form--${position}`)).toBe(true);
    });

    it('非法 label-position 回退为 right', async () => {
      form = await createForm({ 'label-position': 'unknown' });

      expect(getRoot(form).classList.contains('ew-form--right')).toBe(true);
    });

    it('inline 为布尔属性，写 false 时关闭', async () => {
      form = await createForm({ inline: '' });
      expect(getRoot(form).classList.contains('ew-form--inline')).toBe(true);
      expect(form.getFormOptions().inline).toBe(true);

      form.setAttribute('inline', 'false');
      await tick();
      expect(getRoot(form).classList.contains('ew-form--inline')).toBe(false);
    });

    it('应该把行内配置同步给表单项', async () => {
      form = await createForm(
        { inline: '' },
        '<ew-form-item label="姓名"><ew-input></ew-input></ew-form-item>'
      );

      const item = form.querySelector('ew-form-item') as EwFormItem;
      expect(item.classList.contains('ew-form-item--inline')).toBe(true);
    });
  });

  describe('数据模型', () => {
    it('应该解析 model 属性', async () => {
      form = await createForm({ model: '{"username":"water","user":{"age":18}}' });

      expect(form.getModel()).toEqual({ username: 'water', user: { age: 18 } });
      expect(form.getFieldValue('username')).toBe('water');
      expect(form.getFieldValue('user.age')).toBe(18);
    });

    it('非法 JSON 时使用空对象', async () => {
      form = await createForm({ model: '{username:' });

      expect(form.getModel()).toEqual({});
    });

    it('数组 JSON 不会被当作模型对象', async () => {
      form = await createForm({ model: '[1,2]' });

      expect(form.getModel()).toEqual({});
    });

    it('hasFieldValue 用于区分未设置与空值', async () => {
      form = await createForm({ model: '{"username":""}' });

      expect(form.hasFieldValue('username')).toBe(true);
      expect(form.hasFieldValue('nickname')).toBe(false);
    });

    it('setFieldValue 支持多级路径并自动补全层级', async () => {
      form = await createForm();

      form.setFieldValue('profile.contact.email', 'a@b.com');
      expect(form.getModel()).toEqual({ profile: { contact: { email: 'a@b.com' } } });
    });

    it('setModel 应该同步 model 属性', async () => {
      form = await createForm();

      form.setModel({ username: 'updated' });
      await tick();

      expect(form.getModel()).toEqual({ username: 'updated' });
      expect(form.getAttribute('model')).toBe('{"username":"updated"}');
      expect(form.getFormOptions().labelPosition).toBe('right');
    });

    it('移除 model 属性后模型重置为空', async () => {
      form = await createForm({ model: '{"a":1}' });

      form.removeAttribute('model');
      await tick();

      expect(form.getModel()).toEqual({});
    });
  });

  describe('校验规则', () => {
    it('应该解析 rules 属性', async () => {
      form = await createForm({
        rules: '{"username":[{"required":true,"message":"请输入用户名"}],"age":{"min":18}}'
      });

      expect(form.getRulesFor('username')).toEqual([{ required: true, message: '请输入用户名' }]);
      expect(form.getRulesFor('age')).toEqual([{ min: 18 }]);
      expect(form.getRulesFor('unknown')).toEqual([]);
    });

    it('rules 属性可以设置函数校验并覆盖属性规则', async () => {
      form = await createForm({ rules: '{"username":[{"required":true}]}' });
      const validator = vi.fn(() => true);

      form.rules = { username: [{ validator }] };
      await tick();

      expect(form.getRulesFor('username')).toEqual([{ validator }]);
      expect(form.rules).toEqual({ username: [{ validator }] });
    });

    it('rules 变化后默认清空校验信息', async () => {
      form = await createForm(
        { model: '{"username":""}' },
        '<ew-form-item prop="username" label="用户名" rules="[{&quot;required&quot;:true}]"><ew-input></ew-input></ew-form-item>'
      );

      const item = form.querySelector('ew-form-item') as EwFormItem;
      await form.validate();
      expect(item.getError()).toBe('用户名不能为空');

      form.rules = { username: [] };
      await tick();

      expect(item.getError()).toBe('');
    });

    it('validate-on-rule-change=false 时保留校验信息', async () => {
      form = await createForm(
        {
          model: '{"username":""}',
          'validate-on-rule-change': 'false'
        },
        '<ew-form-item prop="username" label="用户名" rules="[{&quot;required&quot;:true}]"><ew-input></ew-input></ew-form-item>'
      );

      const item = form.querySelector('ew-form-item') as EwFormItem;
      await form.validate();
      expect(item.getError()).toBe('用户名不能为空');

      form.rules = { username: [] };
      await tick();

      expect(item.getError()).toBe('用户名不能为空');
    });
  });

  describe('校验方法', () => {
    const buildForm = async (attrs: Record<string, string> = {}) =>
      createForm(
        { model: '{"username":"","email":"bad"}', ...attrs },
        `<ew-form-item prop="username" label="用户名" required>
           <ew-input></ew-input>
         </ew-form-item>
         <ew-form-item prop="email" label="邮箱" rules="[{&quot;type&quot;:&quot;email&quot;,&quot;message&quot;:&quot;邮箱格式不正确&quot;}]">
           <ew-input></ew-input>
         </ew-form-item>`
      );

    it('validate 校验全部字段并派发 validate 事件', async () => {
      form = await buildForm();
      const handler = vi.fn();
      form.addEventListener('validate', handler);

      const valid = await form.validate();

      expect(valid).toBe(false);
      expect(handler).toHaveBeenCalledTimes(1);

      const detail = handler.mock.calls[0][0].detail;
      expect(detail.valid).toBe(false);
      expect(detail.errors).toEqual([
        { prop: 'username', message: '用户名不能为空' },
        { prop: 'email', message: '邮箱格式不正确' }
      ]);
    });

    it('字段合法后校验通过', async () => {
      form = await buildForm();
      form.setModel({ username: 'water', email: 'a@b.com' });

      const valid = await form.validate();

      expect(valid).toBe(true);
      expect((form.querySelector('ew-form-item') as EwFormItem).getError()).toBe('');
    });

    it('validateField 只校验指定字段', async () => {
      form = await buildForm();

      const valid = await form.validateField('email');
      const items = form.querySelectorAll('ew-form-item');

      expect(valid).toBe(false);
      expect((items[0] as EwFormItem).getError()).toBe('');
      expect((items[1] as EwFormItem).getError()).toBe('邮箱格式不正确');
    });

    it('validateField 支持数组', async () => {
      form = await buildForm();

      const valid = await form.validateField(['username', 'email']);

      expect(valid).toBe(false);
      expect((form.querySelectorAll('ew-form-item')[0] as EwFormItem).getError()).toBe(
        '用户名不能为空'
      );
    });

    it('resetFields 恢复初始值并清除校验信息', async () => {
      form = await createForm(
        { model: '{"username":"water"}' },
        '<ew-form-item prop="username" label="用户名" required><ew-input value="water"></ew-input></ew-form-item>'
      );

      const item = form.querySelector('ew-form-item') as EwFormItem;
      const input = form.querySelector('ew-input') as HTMLElement;
      const inner = input.shadowRoot?.querySelector('input') as HTMLInputElement;

      expect(inner.value).toBe('water');

      item.setValue('changed');
      expect(input.getAttribute('value')).toBe('changed');

      form.resetFields();
      await tick();

      expect(input.getAttribute('value')).toBe('water');
      expect(item.getError()).toBe('');
      expect(form.getFieldValue('username')).toBe('water');
    });

    it('resetFields 支持指定字段', async () => {
      form = await buildForm();

      await form.validate();
      form.resetFields('email');

      const items = form.querySelectorAll('ew-form-item');
      expect((items[0] as EwFormItem).getError()).toBe('用户名不能为空');
      expect((items[1] as EwFormItem).getError()).toBe('');
    });

    it('clearValidate 清空校验信息', async () => {
      form = await buildForm();

      await form.validate();
      form.clearValidate();

      form.querySelectorAll('ew-form-item').forEach((item) => {
        expect((item as EwFormItem).getError()).toBe('');
      });
    });

    it('submit 校验通过后派发 submit 事件', async () => {
      form = await createForm(
        { model: '{"username":"water"}' },
        '<ew-form-item prop="username" label="用户名" required><ew-input></ew-input></ew-form-item>'
      );
      const handler = vi.fn();
      form.addEventListener('submit', handler);

      await expect(form.submit()).resolves.toBe(true);
      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual({ username: 'water' });
    });

    it('submit 校验失败时不派发 submit 事件', async () => {
      form = await createForm(
        { model: '{"username":""}' },
        '<ew-form-item prop="username" label="用户名" required><ew-input></ew-input></ew-form-item>'
      );
      const handler = vi.fn();
      form.addEventListener('submit', handler);

      await expect(form.submit()).resolves.toBe(false);
      expect(handler).not.toHaveBeenCalled();
    });

    it('动态添加的表单项会被纳入校验', async () => {
      form = await createForm(
        { model: '{"username":""}' },
        '<ew-form-item prop="username" label="用户名" required><ew-input></ew-input></ew-form-item>'
      );

      const item = document.createElement('ew-form-item');
      item.setAttribute('prop', 'email');
      item.setAttribute('label', '邮箱');
      item.setAttribute('required', '');
      item.innerHTML = '<ew-input></ew-input>';
      form.appendChild(item);

      await tick();

      const valid = await form.validate();
      expect(valid).toBe(false);
      expect((item as EwFormItem).getError()).toBe('邮箱不能为空');
    });
  });

  describe('子控件状态', () => {
    const buildForm = async (attrs: Record<string, string> = {}) =>
      createForm(
        attrs,
        `<ew-form-item label="姓名"><ew-input id="form-ctl-a"></ew-input></ew-form-item>
         <ew-form-item label="年龄"><ew-input-number id="form-ctl-b"></ew-input-number></ew-form-item>`
      );

    it('size 应该下发给子控件', async () => {
      form = await buildForm({ size: 'large' });

      const input = form.querySelector('#form-ctl-a') as HTMLElement;
      const number = form.querySelector('#form-ctl-b') as HTMLElement;

      expect(input.getAttribute('size')).toBe('large');
      expect(number.getAttribute('size')).toBe('large');

      form.removeAttribute('size');
      await tick();

      expect(input.hasAttribute('size')).toBe(false);
      expect(number.hasAttribute('size')).toBe(false);
    });

    it('size 应该同步控件行高变量，保证标签与控件对齐', async () => {
      form = await buildForm({ size: 'small' });
      expect(form.style.getPropertyValue('--ew-form-control-height')).toBe('28px');

      form.setAttribute('size', 'large');
      await tick();
      expect(form.style.getPropertyValue('--ew-form-control-height')).toBe('44px');

      form.removeAttribute('size');
      await tick();
      expect(form.style.getPropertyValue('--ew-form-control-height')).toBe('');
    });

    it('disabled 应该下发给子控件并在取消后恢复', async () => {
      form = await buildForm();

      const input = form.querySelector('#form-ctl-a') as HTMLElement;
      input.setAttribute('disabled', '');
      input.removeAttribute('disabled');

      form.setAttribute('disabled', '');
      await tick();
      expect(input.hasAttribute('disabled')).toBe(true);

      form.removeAttribute('disabled');
      await tick();
      expect(input.hasAttribute('disabled')).toBe(false);
    });

    it('disabled 只影响表单内的控件，且恢复原有禁用状态', async () => {
      form = await buildForm();

      const input = form.querySelector('#form-ctl-a') as HTMLElement;
      const number = form.querySelector('#form-ctl-b') as HTMLElement;
      number.setAttribute('disabled', '');

      form.setAttribute('disabled', '');
      await tick();
      expect(input.hasAttribute('disabled')).toBe(true);

      form.removeAttribute('disabled');
      await tick();

      expect(input.hasAttribute('disabled')).toBe(false);
      expect(number.getAttribute('disabled')).toBe('');
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-form 与 ew-form-item', () => {
      expect(customElements.get('ew-form')).toBe(EwForm);
      expect(customElements.get('ew-form-item')).toBeTruthy();
    });

    it('应该声明观察的属性', () => {
      expect(EwForm.observedAttributes).toEqual([
        'model',
        'rules',
        'label-width',
        'label-position',
        'inline',
        'size',
        'disabled',
        'show-message',
        'validate-on-rule-change'
      ]);
    });
  });
});
