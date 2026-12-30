import { describe, it, expect } from 'vitest';
import { 
  LoadingIcon, 
  CloseIcon, 
  EyeIcon, 
  EyeOffIcon, 
  ClearIcon,
  ArrowIcon,
  SearchIcon,
  CalendarIcon,
  ClockIcon,
  SuccessIcon,
  InfoIcon,
  WarningIcon,
  ErrorIcon,
  ChevronRightIcon,
  CheckIcon,
  DeleteIcon,
  Icons
} from '../icons';

describe('Icons', () => {
  describe('LoadingIcon', () => {
    it('应该生成加载图标SVG', () => {
      const svg = LoadingIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('ew-loading-spinner');
      expect(svg).toContain('width: 16px');
      expect(svg).toContain('height: 16px');
    });
  });

  describe('CloseIcon', () => {
    it('应该生成关闭图标SVG', () => {
      const svg = CloseIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('EyeIcon', () => {
    it('应该生成眼睛图标SVG', () => {
      const svg = EyeIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('EyeOffIcon', () => {
    it('应该生成眼睛关闭图标SVG', () => {
      const svg = EyeOffIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('ClearIcon', () => {
    it('应该生成清除图标SVG', () => {
      const svg = ClearIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('ArrowIcon', () => {
    it('应该生成箭头图标SVG', () => {
      const svg = ArrowIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('SearchIcon', () => {
    it('应该生成搜索图标SVG', () => {
      const svg = SearchIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('CalendarIcon', () => {
    it('应该生成日历图标SVG', () => {
      const svg = CalendarIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('ClockIcon', () => {
    it('应该生成时钟图标SVG', () => {
      const svg = ClockIcon({ size: '16px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox="0 0 24 24"');
    });
  });

  describe('状态图标', () => {
    it('SuccessIcon 应该生成成功图标', () => {
      const svg = SuccessIcon({ size: '20px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('width: 20px');
      expect(svg).toContain('polyline');
    });

    it('InfoIcon 应该生成信息图标', () => {
      const svg = InfoIcon({ size: '20px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('<circle');
    });

    it('WarningIcon 应该生成警告图标', () => {
      const svg = WarningIcon({ size: '20px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('path');
    });

    it('ErrorIcon 应该生成错误图标', () => {
      const svg = ErrorIcon({ size: '20px' });
      expect(svg).toContain('<svg');
      expect(svg).toContain('line');
    });

    it('状态图标应该支持自定义颜色', () => {
      expect(SuccessIcon({ color: '#10b981' })).toContain('color: #10b981');
      expect(ErrorIcon({ color: '#ef4444' })).toContain('color: #ef4444');
    });
  });

  describe('图标尺寸', () => {
    it('应该支持不同的尺寸', () => {
      const smallIcon = LoadingIcon({ size: '12px' });
      const largeIcon = LoadingIcon({ size: '24px' });
      
      expect(smallIcon).toContain('width: 12px');
      expect(smallIcon).toContain('height: 12px');
      expect(largeIcon).toContain('width: 24px');
      expect(largeIcon).toContain('height: 24px');
    });
  });

  describe('图标集合', () => {
    it('Icons 映射应该包含全部图标', () => {
      // 当前内置 128 个图标，新增图标时同步维护该数量
      expect(Object.keys(Icons).length).toBe(128);
    });

    it('每个图标都能生成完整的 SVG', () => {
      Object.entries(Icons).forEach(([name, icon]) => {
        const svg = icon({ size: '16px' });
        expect(svg, name).toContain('<svg');
        expect(svg, name).toContain('viewBox="0 0 24 24"');
        expect(svg, name).toContain('</svg>');
        expect(svg, name).toContain('width: 16px');
      });
    });
  });

  describe('新增图标', () => {
    it('ChevronRightIcon 应该生成右向箭头且不写入内联 transform', () => {
      const svg = ChevronRightIcon({ size: '14px' });
      expect(svg).toContain('polyline');
      // 不写内联 transform，方便使用方通过 CSS 控制展开旋转
      expect(svg).not.toContain('transform');
    });

    it('CheckIcon 与 DeleteIcon 应该生成对应图形', () => {
      expect(CheckIcon()).toContain('polyline');
      expect(DeleteIcon()).toContain('path');
    });
  });
}); 