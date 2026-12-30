import { describe, it, expect, afterEach } from 'vitest';
import { EwCard } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createCard = async (
  attrs: Record<string, string> = {},
  inner = '卡片内容'
): Promise<EwCard> => {
  const card = document.createElement('ew-card') as EwCard;
  Object.entries(attrs).forEach(([name, value]) => card.setAttribute(name, value));
  if (inner) card.innerHTML = inner;
  document.body.appendChild(card);
  await tick();
  return card;
};

const getRoot = (card: EwCard) => card.shadowRoot?.querySelector('.ew-card') as HTMLElement;
const getHeader = (card: EwCard) =>
  card.shadowRoot?.querySelector('.ew-card__header') as HTMLElement;
const getBody = (card: EwCard) => card.shadowRoot?.querySelector('.ew-card__body') as HTMLElement;
const getFooter = (card: EwCard) =>
  card.shadowRoot?.querySelector('.ew-card__footer') as HTMLElement;

describe('EwCard', () => {
  let card: EwCard | null = null;

  afterEach(() => {
    if (card && card.parentNode) card.parentNode.removeChild(card);
    card = null;
  });

  describe('基础渲染', () => {
    it('应该渲染卡片容器与内容区', async () => {
      card = await createCard();

      expect(getRoot(card)).toBeTruthy();
      expect(getBody(card)).toBeTruthy();
      expect(getBody(card).querySelector('slot')).toBeTruthy();
      expect(card.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-card');
    });

    it('默认没有头部与底部', async () => {
      card = await createCard();

      expect(getRoot(card).classList.contains('ew-card--with-header')).toBe(false);
      expect(getRoot(card).classList.contains('ew-card--with-footer')).toBe(false);
    });

    it('默认使用 always 阴影', async () => {
      card = await createCard();

      expect(getRoot(card).classList.contains('ew-card--shadow-always')).toBe(true);
    });

    it.each(['hover', 'never'])('应该支持 shadow=%s', async (shadow) => {
      card = await createCard({ shadow });

      expect(getRoot(card).classList.contains(`ew-card--shadow-${shadow}`)).toBe(true);
      expect(getRoot(card).classList.contains('ew-card--shadow-always')).toBe(false);
    });

    it('非法 shadow 回退为 always', async () => {
      card = await createCard({ shadow: 'unknown' });

      expect(getRoot(card).classList.contains('ew-card--shadow-always')).toBe(true);
    });

    it('header 属性应该渲染头部', async () => {
      card = await createCard({ header: '卡片标题' });

      expect(getRoot(card).classList.contains('ew-card--with-header')).toBe(true);
      expect(getHeader(card).textContent).toBe('卡片标题');
    });

    it('footer 属性应该渲染底部', async () => {
      card = await createCard({ footer: '底部内容' });

      expect(getRoot(card).classList.contains('ew-card--with-footer')).toBe(true);
      expect(getFooter(card).textContent).toBe('底部内容');
    });

    it('支持 header 与 footer 插槽', async () => {
      card = await createCard(
        {},
        '<span slot="header">插槽标题</span>正文<span slot="footer">插槽底部</span>'
      );
      await tick();

      expect(getRoot(card).classList.contains('ew-card--with-header')).toBe(true);
      expect(getRoot(card).classList.contains('ew-card--with-footer')).toBe(true);
      expect(card.textContent).toContain('插槽标题');
      expect(card.textContent).toContain('插槽底部');
    });

    it('body-style 应该写入内容区行内样式', async () => {
      card = await createCard({ 'body-style': 'padding: 0' });

      expect(getBody(card).getAttribute('style')).toContain('padding: 0');
    });

    it('移除 body-style 后回到默认内边距', async () => {
      card = await createCard({ 'body-style': 'padding: 0' });

      card.removeAttribute('body-style');
      await tick();

      expect(getBody(card).getAttribute('style') || '').not.toContain('padding');
    });

    it('属性变化后视图同步更新', async () => {
      card = await createCard();

      card.setAttribute('header', '新标题');
      card.setAttribute('shadow', 'hover');
      await tick();

      expect(getRoot(card).classList.contains('ew-card--with-header')).toBe(true);
      expect(getHeader(card).textContent).toBe('新标题');
      expect(getRoot(card).classList.contains('ew-card--shadow-hover')).toBe(true);
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-card', () => {
      expect(customElements.get('ew-card')).toBe(EwCard);
    });

    it('应该声明观察的属性', () => {
      expect(EwCard.observedAttributes).toEqual(['header', 'footer', 'shadow', 'body-style']);
    });
  });
});
