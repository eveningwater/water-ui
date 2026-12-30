// 该文件由 scripts/generate-entry.ts 自动生成，请勿手动修改

// 导出所有组件
export * from './components';

// 导出类型定义
export type {
  BaseComponentProps, ButtonProps, InputProps, TableProps, TableColumn, ModalProps,
  ComponentEvents, CheckboxProps, CheckboxGroupProps, RadioProps, RadioGroupProps,
  InputNumberProps, ContainerProps, HeaderProps, AsideProps, MainProps, FooterProps, RowProps,
  ColProps, IconProps, LinkProps, TextProps, ScrollbarProps, SpaceProps, SpaceItemProps,
  SplitterProps, SplitterPaneProps, SelectProps, SelectOptionProps, SelectOptionGroupProps,
  TooltipPlacement, TooltipProps, FormLabelPosition, FormRuleTrigger, FormRule, FormRuleInput,
  FormRules, FormProps, FormItemProps, FormValidateError, FormValidateResult, AlertType,
  AlertEffect, AlertProps, SwitchValue, SwitchProps, TagType, TagEffect, TagProps, CardShadow,
  CardProps, SkeletonProps, LoadingProps, ResultIconType, ResultProps, EmptyProps, AvatarShape,
  AvatarProps, BadgeType, BadgeProps, DividerDirection, DividerPosition, DividerProps,
  ProgressType, ProgressStatus, ProgressProps, PaginationProps
} from './types';

// 导出基础组件类
export { BaseComponent } from './utils/base-component';

// 导出浮层定位工具（Tooltip / Select / DatePicker 等可复用）
export {
  POPPER_OFFSET, POPPER_PADDING, DEFAULT_BOUNDARY_MARGIN, PLACEMENTS, clamp, isPlacement,
  parsePlacement, getViewportBounds, getViewportSize, getOppositePlacement,
  computePlacementCoords, fitsBounds, resolvePlacement, shiftIntoBounds, computePosition,
  applyPosition
} from './utils/position';
export type {
  PlacementSide, PlacementAlign, Placement, PositionRect, PopperSize, ViewportSize,
  PopperBounds, ArrowPosition, ComputePositionOptions, ComputePositionResult
} from './utils/position';

// 自动注册所有组件
import './components/ew-alert';
import './components/ew-container/ew-aside';
import './components/ew-avatar';
import './components/ew-badge';
import './components/ew-button';
import './components/ew-card';
import './components/ew-checkbox';
import './components/ew-checkbox-button';
import './components/ew-checkbox/ew-checkbox-group';
import './components/ew-col';
import './components/ew-container';
import './components/ew-divider';
import './components/ew-empty';
import './components/ew-container/ew-footer';
import './components/ew-form';
import './components/ew-form/ew-form-item';
import './components/ew-container/ew-header';
import './components/ew-icon';
import './components/ew-input';
import './components/ew-input-number';
import './components/ew-link';
import './components/ew-loading';
import './components/ew-container/ew-main';
import './components/ew-modal';
import './components/ew-pagination';
import './components/ew-progress';
import './components/ew-radio';
import './components/ew-radio-button';
import './components/ew-radio-group';
import './components/ew-result';
import './components/ew-row';
import './components/ew-scrollbar';
import './components/ew-select';
import './components/ew-select/ew-select-option';
import './components/ew-select/ew-select-option-group';
import './components/ew-skeleton';
import './components/ew-space';
import './components/ew-space/ew-space-item';
import './components/ew-splitter';
import './components/ew-splitter/ew-splitter-pane';
import './components/ew-switch';
import './components/ew-table';
import './components/ew-table/ew-table-column';
import './components/ew-tag';
import './components/ew-text';
import './components/ew-tooltip';

// 确保所有组件都已注册
import {
  EwAlert, EwAside, EwAvatar, EwBadge, EwButton, EwCard, EwCheckbox, EwCheckboxButton,
  EwCheckboxGroup, EwCol, EwContainer, EwDivider, EwEmpty, EwFooter, EwForm, EwFormItem,
  EwHeader, EwIcon, EwInput, EwInputNumber, EwLink, EwLoading, EwMain, EwModal, EwPagination,
  EwProgress, EwRadio, EwRadioButton, EwRadioGroup, EwResult, EwRow, EwScrollbar, EwSelect,
  EwSelectOption, EwSelectOptionGroup, EwSkeleton, EwSpace, EwSpaceItem, EwSplitter,
  EwSplitterPane, EwSwitch, EwTable, EwTableColumn, EwTag, EwText, EwTooltip
} from './components';

// 手动注册组件（以防自动注册失败）
const components = [
  { name: 'ew-alert', component: EwAlert },
  { name: 'ew-aside', component: EwAside },
  { name: 'ew-avatar', component: EwAvatar },
  { name: 'ew-badge', component: EwBadge },
  { name: 'ew-button', component: EwButton },
  { name: 'ew-card', component: EwCard },
  { name: 'ew-checkbox', component: EwCheckbox },
  { name: 'ew-checkbox-button', component: EwCheckboxButton },
  { name: 'ew-checkbox-group', component: EwCheckboxGroup },
  { name: 'ew-col', component: EwCol },
  { name: 'ew-container', component: EwContainer },
  { name: 'ew-divider', component: EwDivider },
  { name: 'ew-empty', component: EwEmpty },
  { name: 'ew-footer', component: EwFooter },
  { name: 'ew-form', component: EwForm },
  { name: 'ew-form-item', component: EwFormItem },
  { name: 'ew-header', component: EwHeader },
  { name: 'ew-icon', component: EwIcon },
  { name: 'ew-input', component: EwInput },
  { name: 'ew-input-number', component: EwInputNumber },
  { name: 'ew-link', component: EwLink },
  { name: 'ew-loading', component: EwLoading },
  { name: 'ew-main', component: EwMain },
  { name: 'ew-modal', component: EwModal },
  { name: 'ew-pagination', component: EwPagination },
  { name: 'ew-progress', component: EwProgress },
  { name: 'ew-radio', component: EwRadio },
  { name: 'ew-radio-button', component: EwRadioButton },
  { name: 'ew-radio-group', component: EwRadioGroup },
  { name: 'ew-result', component: EwResult },
  { name: 'ew-row', component: EwRow },
  { name: 'ew-scrollbar', component: EwScrollbar },
  { name: 'ew-select', component: EwSelect },
  { name: 'ew-select-option', component: EwSelectOption },
  { name: 'ew-select-option-group', component: EwSelectOptionGroup },
  { name: 'ew-skeleton', component: EwSkeleton },
  { name: 'ew-space', component: EwSpace },
  { name: 'ew-space-item', component: EwSpaceItem },
  { name: 'ew-splitter', component: EwSplitter },
  { name: 'ew-splitter-pane', component: EwSplitterPane },
  { name: 'ew-switch', component: EwSwitch },
  { name: 'ew-table', component: EwTable },
  { name: 'ew-table-column', component: EwTableColumn },
  { name: 'ew-tag', component: EwTag },
  { name: 'ew-text', component: EwText },
  { name: 'ew-tooltip', component: EwTooltip }
];

components.forEach(({ name, component }) => {
  if (!customElements.get(name)) {
    customElements.define(name, component);
  }
});

// 默认导出
export default {
  install: () => {
    // 组件已经通过 import 自动注册
    console.log('Water UI components registered successfully!');
  }
};
