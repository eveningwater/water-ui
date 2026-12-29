import type { TooltipPlacement } from '../types';

/**
 * 浮层定位通用计算
 * tooltip、颜色面板、下拉框等 12 方位浮层共用，只做几何计算，不关心 DOM 归属
 * 实现参考 ew-color-picker-v2/packages/utils/src/popper.ts，并补充箭头位置计算
 */

/** 浮层与锚点的默认间距 */
export const POPPER_OFFSET = 5;
/** 浮层与视口边缘的最小留白 */
export const POPPER_PADDING = 5;

/** 兼容旧命名 */
export const DEFAULT_BOUNDARY_MARGIN = POPPER_PADDING;

/** 主方向 */
export type PlacementSide = 'top' | 'bottom' | 'left' | 'right';
/** 交叉轴对齐方式，默认 center */
export type PlacementAlign = 'start' | 'center' | 'end';
/** 浮层的通用位置类型，组件可复用 */
export type Placement = TooltipPlacement;

export const PLACEMENTS: Placement[] = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
  'right',
  'right-start',
  'right-end'
];

/** 锚点几何信息，DOMRect 可直接传入 */
export interface PositionRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

/** 浮层尺寸 */
export interface PopperSize {
  width: number;
  height: number;
}

/** 视口尺寸 */
export interface ViewportSize {
  width: number;
  height: number;
}

/** 可用边界：视口或视口与自定义容器的交集 */
export interface PopperBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export type ArrowPosition = {
  /** 垂直方向（top / bottom）时的箭头水平位置 */
  x: number;
  /** 水平方向（left / right）时的箭头垂直位置 */
  y: number;
};

export interface ComputePositionOptions {
  /** 触发元素矩形 */
  anchor: PositionRect;
  /** 浮层尺寸 */
  popper: PopperSize;
  /** 期望的位置，默认 bottom */
  placement?: Placement;
  /** 与锚点的间距，默认 POPPER_OFFSET */
  offset?: number;
  /** 箭头尺寸，大于 0 时计算箭头位置 */
  arrowSize?: number;
  /** 视口尺寸，默认取 documentElement 尺寸 */
  viewport?: ViewportSize;
  /** 可用边界，优先级高于 viewport */
  bounds?: PopperBounds;
  /** 距边界的最小留白，默认 POPPER_PADDING */
  boundaryMargin?: number;
  /** 首选方位放不下时的候选方位列表，默认仅尝试反方向 */
  fallbackPlacements?: Placement[];
  /** 是否自动翻转，默认 true */
  flip?: boolean;
}

export interface ComputePositionResult {
  /** 实际使用的位置（可能因翻转与传入值不同） */
  placement: Placement;
  top: number;
  left: number;
  arrow: ArrowPosition;
}

/** 反方向映射，用于首选方位放不下时翻转 */
const OPPOSITE_SIDE: Record<PlacementSide, PlacementSide> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left'
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function isPlacement(value: unknown): value is Placement {
  return PLACEMENTS.indexOf(value as Placement) > -1;
}

export function parsePlacement(placement: Placement): {
  side: PlacementSide;
  align: PlacementAlign;
} {
  const parts = placement.split('-');
  return {
    side: parts[0] as PlacementSide,
    align: (parts[1] || 'center') as PlacementAlign
  };
}

/**
 * 视口边界
 * 优先用 documentElement 的 client 尺寸，排除滚动条宽度
 */
export function getViewportBounds(): PopperBounds {
  if (typeof window === 'undefined') {
    return { left: 0, top: 0, right: 0, bottom: 0 };
  }

  const doc = document.documentElement;
  const width = doc?.clientWidth || window.innerWidth || 0;
  const height = doc?.clientHeight || window.innerHeight || 0;
  return { left: 0, top: 0, right: width, bottom: height };
}

/** 获取当前视口尺寸 */
export function getViewportSize(): ViewportSize {
  const bounds = getViewportBounds();
  return { width: bounds.right, height: bounds.bottom };
}

/** 翻转方位，保留原有的 start / end 对齐 */
export function getOppositePlacement(placement: Placement): Placement {
  const { side, align } = parsePlacement(placement);
  const opposite = OPPOSITE_SIDE[side];
  return (align === 'center' ? opposite : `${opposite}-${align}`) as Placement;
}

/**
 * 计算指定方位下浮层左上角的视口坐标
 * 只算偏移，不做边界处理
 */
export function computePlacementCoords(
  placement: Placement,
  anchorRect: PositionRect,
  size: PopperSize,
  offset: number = POPPER_OFFSET
): { left: number; top: number } {
  const { side, align } = parsePlacement(placement);
  const alignX =
    align === 'start'
      ? anchorRect.left
      : align === 'end'
        ? anchorRect.right - size.width
        : anchorRect.left + (anchorRect.width - size.width) / 2;
  const alignY =
    align === 'start'
      ? anchorRect.top
      : align === 'end'
        ? anchorRect.bottom - size.height
        : anchorRect.top + (anchorRect.height - size.height) / 2;

  switch (side) {
    case 'top':
      return { left: alignX, top: anchorRect.top - offset - size.height };
    case 'left':
      return { left: anchorRect.left - offset - size.width, top: alignY };
    case 'right':
      return { left: anchorRect.right + offset, top: alignY };
    case 'bottom':
    default:
      return { left: alignX, top: anchorRect.bottom + offset };
  }
}

/**
 * 指定方位在主方向上是否有足够空间
 * 交叉方向由 shiftIntoBounds 处理
 */
export function fitsBounds(
  placement: Placement,
  anchorRect: PositionRect,
  size: PopperSize,
  bounds: PopperBounds,
  offset: number = POPPER_OFFSET,
  padding: number = POPPER_PADDING
): boolean {
  const { side } = parsePlacement(placement);

  switch (side) {
    case 'top':
      return anchorRect.top - offset - size.height >= bounds.top + padding;
    case 'left':
      return anchorRect.left - offset - size.width >= bounds.left + padding;
    case 'right':
      return anchorRect.right + offset + size.width <= bounds.right - padding;
    case 'bottom':
    default:
      return anchorRect.bottom + offset + size.height <= bounds.bottom - padding;
  }
}

/**
 * 首选方位放不下时按候选方位翻转
 * @returns 最终采用的方位，都放不下时返回首选方位
 */
export function resolvePlacement(
  preferred: Placement,
  anchorRect: PositionRect,
  size: PopperSize,
  bounds: PopperBounds,
  fallbackPlacements: Placement[] = [],
  offset: number = POPPER_OFFSET,
  padding: number = POPPER_PADDING
): Placement {
  if (fitsBounds(preferred, anchorRect, size, bounds, offset, padding)) {
    return preferred;
  }

  const candidates = fallbackPlacements.length
    ? fallbackPlacements
    : [getOppositePlacement(preferred)];

  for (const placement of candidates) {
    if (isPlacement(placement) && fitsBounds(placement, anchorRect, size, bounds, offset, padding)) {
      return placement;
    }
  }

  return preferred;
}

/**
 * 把坐标沿交叉轴夹进边界
 * 上/下方位夹水平位置，左/右方位夹垂直位置
 * 保持浮层贴合锚点，且不越出边界
 */
export function shiftIntoBounds(
  placement: Placement,
  coords: { left: number; top: number },
  size: PopperSize,
  bounds: PopperBounds,
  padding: number = POPPER_PADDING
): { left: number; top: number } {
  const { side } = parsePlacement(placement);
  const { left, top } = coords;

  if (side === 'top' || side === 'bottom') {
    return {
      left: clamp(left, bounds.left + padding, Math.max(bounds.left + padding, bounds.right - padding - size.width)),
      top
    };
  }

  return {
    left,
    top: clamp(top, bounds.top + padding, Math.max(bounds.top + padding, bounds.bottom - padding - size.height))
  };
}

/**
 * 计算浮层相对视口的位置，供 Tooltip / Select / DatePicker 等浮层类组件复用。
 * 返回值中的 top / left 为相对视口的坐标，配合 `position: fixed` 使用。
 */
export function computePosition(options: ComputePositionOptions): ComputePositionResult {
  const { anchor, popper, placement = 'bottom', arrowSize = 0, flip = true } = options;
  const offset = options.offset ?? POPPER_OFFSET;
  const padding = options.boundaryMargin ?? POPPER_PADDING;
  const bounds =
    options.bounds ??
    (options.viewport
      ? {
          left: 0,
          top: 0,
          right: options.viewport.width,
          bottom: options.viewport.height
        }
      : getViewportBounds());

  const resolved = flip
    ? resolvePlacement(placement, anchor, popper, bounds, options.fallbackPlacements, offset, padding)
    : placement;
  const coords = computePlacementCoords(resolved, anchor, popper, offset);
  const { left, top } = shiftIntoBounds(resolved, coords, popper, bounds, padding);

  // 箭头指向锚点中心，并限制在浮层范围内
  const arrow: ArrowPosition = { x: 0, y: 0 };

  if (arrowSize > 0) {
    const { side } = parsePlacement(resolved);

    if (side === 'top' || side === 'bottom') {
      const min = Math.min(10, popper.width / 2);
      const max = Math.max(popper.width - min, min);
      arrow.x = clamp(anchor.left + anchor.width / 2 - left, min, max);
    } else {
      const min = Math.min(10, popper.height / 2);
      const max = Math.max(popper.height - min, min);
      arrow.y = clamp(anchor.top + anchor.height / 2 - top, min, max);
    }
  }

  return { placement: resolved, top, left, arrow };
}

/** 将计算结果应用到浮层元素上 */
export function applyPosition(
  popper: HTMLElement,
  result: ComputePositionResult,
  arrowElement?: HTMLElement | null
): void {
  popper.style.top = `${Math.round(result.top)}px`;
  popper.style.left = `${Math.round(result.left)}px`;
  popper.setAttribute('data-placement', result.placement);

  if (!arrowElement) return;

  const isVertical = result.placement.startsWith('top') || result.placement.startsWith('bottom');

  if (isVertical) {
    arrowElement.style.left = `${Math.round(result.arrow.x)}px`;
    arrowElement.style.top = '';
  } else {
    arrowElement.style.top = `${Math.round(result.arrow.y)}px`;
    arrowElement.style.left = '';
  }
}
