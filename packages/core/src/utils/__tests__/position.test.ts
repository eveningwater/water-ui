import { describe, it, expect } from 'vitest';
import {
  POPPER_OFFSET,
  POPPER_PADDING,
  applyPosition,
  computePlacementCoords,
  computePosition,
  fitsBounds,
  getOppositePlacement,
  getViewportBounds,
  getViewportSize,
  isPlacement,
  parsePlacement,
  resolvePlacement,
  shiftIntoBounds,
  type Placement,
  type PositionRect
} from '../position';

const anchor: PositionRect = {
  top: 300,
  left: 300,
  right: 400,
  bottom: 340,
  width: 100,
  height: 40
};

const viewport = { width: 1024, height: 768 };
const bounds = { left: 0, top: 0, right: 1024, bottom: 768 };

const createRect = (rect: Partial<PositionRect>): PositionRect => ({ ...anchor, ...rect });

describe('方位词表', () => {
  it('应该导出默认间距与留白', () => {
    expect(POPPER_OFFSET).toBe(5);
    expect(POPPER_PADDING).toBe(5);
  });

  it('parsePlacement 应该解析主方向与对齐方式', () => {
    expect(parsePlacement('top')).toEqual({ side: 'top', align: 'center' });
    expect(parsePlacement('left-end')).toEqual({ side: 'left', align: 'end' });
    expect(parsePlacement('bottom-start')).toEqual({ side: 'bottom', align: 'start' });
  });

  it('isPlacement 应该校验方位是否合法', () => {
    expect(isPlacement('top-start')).toBe(true);
    expect(isPlacement('bottom')).toBe(true);
    expect(isPlacement('diagonal')).toBe(false);
    expect(isPlacement(undefined)).toBe(false);
  });

  it('getOppositePlacement 应该翻转方向并保留对齐', () => {
    expect(getOppositePlacement('top')).toBe('bottom');
    expect(getOppositePlacement('bottom-start')).toBe('top-start');
    expect(getOppositePlacement('right-end')).toBe('left-end');
  });
});

describe('computePosition', () => {
  describe('方向定位', () => {
    it.each([
      ['top', { top: 255, left: 290 }],
      ['top-start', { top: 255, left: 300 }],
      ['top-end', { top: 255, left: 280 }],
      ['bottom', { top: 345, left: 290 }],
      ['bottom-start', { top: 345, left: 300 }],
      ['bottom-end', { top: 345, left: 280 }],
      ['left', { top: 300, left: 175 }],
      ['left-start', { top: 300, left: 175 }],
      ['left-end', { top: 300, left: 175 }],
      ['right', { top: 300, left: 405 }],
      ['right-start', { top: 300, left: 405 }],
      ['right-end', { top: 300, left: 405 }]
    ] as const)('placement="%s" 应该返回正确坐标', (placement, expected) => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement,
        viewport
      });

      expect(result.placement).toBe(placement);
      expect(result.top).toBe(expected.top);
      expect(result.left).toBe(expected.left);
    });

    it('水平方向应该支持 start / end 对齐', () => {
      const popper = { width: 120, height: 60 };

      expect(computePosition({ anchor, popper, placement: 'left', viewport })).toMatchObject({
        top: 290
      });
      expect(computePosition({ anchor, popper, placement: 'left-start', viewport })).toMatchObject({
        top: 300
      });
      expect(computePosition({ anchor, popper, placement: 'left-end', viewport })).toMatchObject({
        top: 280
      });
      expect(computePosition({ anchor, popper, placement: 'right-end', viewport })).toMatchObject({
        top: 280
      });
    });

    it('未传 placement 时默认为 bottom', () => {
      const result = computePosition({ anchor, popper: { width: 120, height: 40 }, viewport });
      expect(result.placement).toBe('bottom');
    });
  });

  describe('间距与箭头', () => {
    it('offset 应该影响与锚点的距离', () => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement: 'top',
        offset: 12,
        viewport
      });

      expect(result.top).toBe(248);
    });

    it('水平方向 offset 应该影响左右距离', () => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement: 'right',
        offset: 12,
        viewport
      });

      expect(result.left).toBe(412);
    });

    it('箭头应该指向锚点中心', () => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement: 'top',
        arrowSize: 6,
        viewport
      });

      expect(result.arrow.x).toBe(60);
    });

    it('水平方向的箭头应该返回 y 坐标', () => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement: 'left',
        arrowSize: 6,
        viewport
      });

      expect(result.arrow.y).toBe(20);
    });

    it('arrowSize 为 0 时不计算箭头', () => {
      const result = computePosition({
        anchor,
        popper: { width: 120, height: 40 },
        placement: 'top',
        viewport
      });

      expect(result.arrow).toEqual({ x: 0, y: 0 });
    });

    it('箭头不应该超出浮层边缘', () => {
      const result = computePosition({
        anchor: createRect({ left: 0, right: 20, width: 20 }),
        popper: { width: 120, height: 40 },
        placement: 'top',
        arrowSize: 6,
        viewport
      });

      expect(result.left).toBe(5);
      expect(result.arrow.x).toBe(10);
    });
  });

  describe('翻转', () => {
    it('顶部空间不足时应该翻转到下方', () => {
      const result = computePosition({
        anchor: createRect({ top: 10, bottom: 50 }),
        popper: { width: 120, height: 40 },
        placement: 'top',
        offset: 8,
        viewport
      });

      expect(result.placement).toBe('bottom');
      expect(result.top).toBe(58);
    });

    it('底部空间不足时应该翻转到上方', () => {
      const result = computePosition({
        anchor: createRect({ top: 700, bottom: 740 }),
        popper: { width: 120, height: 40 },
        placement: 'bottom',
        offset: 8,
        viewport
      });

      expect(result.placement).toBe('top');
      expect(result.top).toBe(652);
    });

    it('左侧空间不足时应该翻转到右侧', () => {
      const result = computePosition({
        anchor: createRect({ left: 10, right: 110 }),
        popper: { width: 120, height: 40 },
        placement: 'left',
        offset: 8,
        viewport
      });

      expect(result.placement).toBe('right');
      expect(result.left).toBe(118);
    });

    it('翻转时应该保留对齐方式', () => {
      const result = computePosition({
        anchor: createRect({ top: 10, bottom: 50 }),
        popper: { width: 120, height: 40 },
        placement: 'top-start',
        viewport
      });

      expect(result.placement).toBe('bottom-start');
    });

    it('应该支持候选方位列表', () => {
      const result = computePosition({
        anchor: createRect({ top: 10, bottom: 50 }),
        popper: { width: 120, height: 40 },
        placement: 'top',
        offset: 5,
        viewport: { width: 1024, height: 70 },
        fallbackPlacements: ['right']
      });

      expect(result.placement).toBe('right');
      expect(result.left).toBe(405);
    });

    it('flip=false 时不应该翻转，也不夹取主方向', () => {
      const result = computePosition({
        anchor: createRect({ top: 10, bottom: 50 }),
        popper: { width: 120, height: 40 },
        placement: 'top',
        flip: false,
        viewport
      });

      expect(result.placement).toBe('top');
      expect(result.top).toBe(-35);
    });
  });

  describe('视口平移', () => {
    it('左侧超出视口时应该沿交叉轴平移', () => {
      const result = computePosition({
        anchor: createRect({ left: 0, right: 100 }),
        popper: { width: 120, height: 40 },
        placement: 'top-start',
        viewport
      });

      expect(result.left).toBe(5);
    });

    it('右侧超出视口时应该沿交叉轴平移', () => {
      const result = computePosition({
        anchor: createRect({ left: 950, right: 1024 }),
        popper: { width: 120, height: 40 },
        placement: 'bottom-end',
        viewport
      });

      expect(result.left).toBe(899);
    });

    it('应该支持自定义视口尺寸', () => {
      const result = computePosition({
        anchor: createRect({ top: 100, left: 150, right: 250, bottom: 140 }),
        popper: { width: 120, height: 40 },
        placement: 'bottom',
        viewport: { width: 200, height: 100 }
      });

      expect(result.left).toBe(75);
    });

    it('应该支持自定义边界留白', () => {
      const result = computePosition({
        anchor: createRect({ left: 0, right: 100 }),
        popper: { width: 120, height: 40 },
        placement: 'top-start',
        boundaryMargin: 20,
        viewport
      });

      expect(result.left).toBe(20);
    });

    it('应该支持自定义 bounds', () => {
      const result = computePosition({
        anchor: createRect({ left: 0, right: 100 }),
        popper: { width: 120, height: 40 },
        placement: 'top-start',
        bounds: { left: 10, top: 10, right: 300, bottom: 300 }
      });

      expect(result.left).toBe(15);
    });
  });
});

describe('底层几何函数', () => {
  it('computePlacementCoords 应该只处理偏移', () => {
    expect(computePlacementCoords('top', anchor, { width: 120, height: 40 }, 8)).toEqual({
      left: 290,
      top: 252
    });
    expect(computePlacementCoords('right-end', anchor, { width: 120, height: 60 }, 8)).toEqual({
      left: 408,
      top: 280
    });
  });

  it('fitsBounds 应该判断主方向空间', () => {
    expect(fitsBounds('top', anchor, { width: 120, height: 40 }, bounds, 5, 5)).toBe(true);
    expect(
      fitsBounds('top', createRect({ top: 10, bottom: 50 }), { width: 120, height: 40 }, bounds, 5, 5)
    ).toBe(false);
    expect(
      fitsBounds('bottom', createRect({ top: 700, bottom: 740 }), { width: 120, height: 40 }, bounds, 5, 5)
    ).toBe(false);
  });

  it('resolvePlacement 应该返回首个可用方位', () => {
    expect(resolvePlacement('top', anchor, { width: 120, height: 40 }, bounds)).toBe('top');

    expect(
      resolvePlacement(
        'top',
        createRect({ top: 10, bottom: 50 }),
        { width: 120, height: 40 },
        bounds
      )
    ).toBe('bottom');

    // 所有候选都放不下时返回首选方位
    expect(
      resolvePlacement(
        'top',
        createRect({ top: 10, bottom: 50 }),
        { width: 120, height: 40 },
        { left: 0, top: 0, right: 1024, bottom: 70 },
        [],
        5,
        5
      )
    ).toBe('top');
  });

  it('resolvePlacement 应该按候选顺序选择', () => {
    const result = resolvePlacement(
      'top',
      createRect({ top: 10, bottom: 50 }),
      { width: 120, height: 40 },
      { left: 0, top: 0, right: 1024, bottom: 70 },
      ['bottom', 'right'],
      5,
      5
    );

    expect(result).toBe('right');
  });

  it('shiftIntoBounds 只夹取交叉轴', () => {
    expect(
      shiftIntoBounds('bottom', { left: -50, top: 100 }, { width: 120, height: 40 }, bounds, 5)
    ).toEqual({ left: 5, top: 100 });

    expect(
      shiftIntoBounds('right', { left: 500, top: -20 }, { width: 120, height: 40 }, bounds, 5)
    ).toEqual({ left: 500, top: 5 });
  });
});

describe('视口信息', () => {
  it('getViewportBounds 应该优先使用 documentElement 尺寸', () => {
    expect(getViewportBounds()).toEqual({
      left: 0,
      top: 0,
      right: document.documentElement.clientWidth || window.innerWidth,
      bottom: document.documentElement.clientHeight || window.innerHeight
    });
  });

  it('getViewportSize 应该返回视口宽高', () => {
    const boundsValue = getViewportBounds();
    expect(getViewportSize()).toEqual({ width: boundsValue.right, height: boundsValue.bottom });
  });
});

describe('applyPosition', () => {
  it('应该写入位置与方向，并设置垂直方向箭头', () => {
    const popper = document.createElement('div');
    const arrow = document.createElement('span');

    applyPosition(
      popper,
      { placement: 'top' as Placement, top: 100.4, left: 200.6, arrow: { x: 30, y: 0 } },
      arrow
    );

    expect(popper.style.top).toBe('100px');
    expect(popper.style.left).toBe('201px');
    expect(popper.getAttribute('data-placement')).toBe('top');
    expect(arrow.style.left).toBe('30px');
    expect(arrow.style.top).toBe('');
  });

  it('水平方向应该设置箭头 y 坐标并清除 x', () => {
    const popper = document.createElement('div');
    const arrow = document.createElement('span');
    arrow.style.left = '20px';

    applyPosition(
      popper,
      { placement: 'right-start', top: 10, left: 20, arrow: { x: 0, y: 15 } },
      arrow
    );

    expect(arrow.style.top).toBe('15px');
    expect(arrow.style.left).toBe('');
  });

  it('没有箭头元素时只设置浮层位置', () => {
    const popper = document.createElement('div');

    applyPosition(popper, { placement: 'bottom', top: 10, left: 20, arrow: { x: 0, y: 0 } });

    expect(popper.style.top).toBe('10px');
    expect(popper.style.left).toBe('20px');
  });
});
