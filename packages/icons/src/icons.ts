// 图标定义
export interface IconProps {
  size?: string | number;
  color?: string;
  class?: string;
}

// Loading 图标
export const LoadingIcon = (props: IconProps = {}): string => {
  const { size = '14px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="ew-loading-spinner ${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="31.416" stroke-dashoffset="31.416" stroke-linecap="round">
        <animate attributeName="stroke-dasharray" dur="1.5s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
        <animate attributeName="stroke-dashoffset" dur="1.5s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
      </circle>
    </svg>
  `;
};

// 关闭图标
export const CloseIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `;
};

// 眼睛图标（显示密码）
export const EyeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  `;
};

// 眼睛关闭图标（隐藏密码）
export const EyeOffIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  `;
};

// 清除图标
export const ClearIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
  `;
};

// 箭头图标
export const ArrowIcon = (props: IconProps & { direction?: 'up' | 'down' | 'left' | 'right' } = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '', direction = 'down' } = props;
  
  const rotations = {
    up: 'rotate(180deg)',
    down: 'rotate(0deg)',
    left: 'rotate(90deg)',
    right: 'rotate(-90deg)'
  };
  
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color}; transform: ${rotations[direction]};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="6,9 12,15 18,9"></polyline>
    </svg>
  `;
};

// 搜索图标
export const SearchIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  `;
};

// 日历图标
export const CalendarIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  `;
};

// 时钟图标
export const ClockIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12,6 12,12 16,14"></polyline>
    </svg>
  `;
};

// 增加图标（加号）
export const PlusIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  `;
};

// 减少图标（减号）
export const MinusIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  `;
};

// 链接图标
export const LinkIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
    </svg>
  `;
};

// 外部链接图标
export const ExternalLinkIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15,3 21,3 21,9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  `;
};

// 邮件图标
export const MailIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  `;
};

// 设置图标
export const SettingsIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  `;
};

// 主页图标
export const HomeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9,22 9,12 15,12 15,22"></polyline>
    </svg>
  `;
};

// 成功图标
export const SuccessIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="7,12.5 10.5,16 17,8.5"></polyline>
    </svg>
  `;
};

// 信息图标
export const InfoIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="10.5" x2="12" y2="17"></line>
      <circle cx="12" cy="7" r="1"></circle>
    </svg>
  `;
};

// 警告图标
export const WarningIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13.5"></line>
      <circle cx="12" cy="17" r="1"></circle>
    </svg>
  `;
};

// 错误图标
export const ErrorIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
  `;
};

// 对勾图标
export const CheckIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  `;
};

// 右向箭头图标（不含内联旋转，便于通过 CSS 控制展开/收起）
export const ChevronRightIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9 6 15 12 9 18"></polyline>
    </svg>
  `;
};

// 下拉箭头图标
export const ChevronDownIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `;
};

// 上传图标
export const UploadIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="17 8 12 3 7 8"></polyline>
      <line x1="12" y1="3" x2="12" y2="15"></line>
    </svg>
  `;
};

// 下载图标
export const DownloadIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  `;
};

// 删除图标（垃圾桶）
export const DeleteIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
      <path d="M10 11v6"></path>
      <path d="M14 11v6"></path>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
    </svg>
  `;
};

// 编辑图标（铅笔）
export const EditIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9"></path>
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"></path>
    </svg>
  `;
};

// 复制图标
export const CopyIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  `;
};

// 刷新图标
export const RefreshIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path>
      <path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
  `;
};

// 更多图标（横向省略号）
export const MoreIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="5" cy="12" r="1"></circle>
      <circle cx="12" cy="12" r="1"></circle>
      <circle cx="19" cy="12" r="1"></circle>
    </svg>
  `;
};

// 菜单图标
export const MenuIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  `;
};

// 用户图标
export const UserIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  `;
};

// 锁图标
export const LockIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  `;
};

// 铃铛图标
export const BellIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  `;
};

// 星标图标
export const StarIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  `;
};

// 心形图标
export const HeartIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  `;
};

// 筛选图标
export const FilterIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </svg>
  `;
};

// 排序图标（上下箭头）
export const SortIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="7 8 12 3 17 8"></polyline>
      <polyline points="7 16 12 21 17 16"></polyline>
    </svg>
  `;
};

// 文件夹图标
export const FolderIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>
  `;
};

// 文件图标
export const FileIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
    </svg>
  `;
};

// 图片图标
export const ImageIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <circle cx="8.5" cy="8.5" r="1.5"></circle>
      <polyline points="21 15 16 10 5 21"></polyline>
    </svg>
  `;
};

// 播放图标
export const PlayIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="6 3 20 12 6 21 6 3"></polygon>
    </svg>
  `;
};

// 左向箭头图标
export const ChevronLeftIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  `;
};

// 上向箭头图标
export const ChevronUpIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;
};

// 向上箭头图标（带箭头尾部）
export const ArrowUpIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  `;
};

// 向下箭头图标（带箭头尾部）
export const ArrowDownIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  `;
};

// 向左箭头图标（带箭头尾部）
export const ArrowLeftIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  `;
};

// 向右箭头图标（带箭头尾部）
export const ArrowRightIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  `;
};

// 疑问/帮助图标
export const QuestionIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  `;
};

// 定位图标
export const LocationIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  `;
};

// 电话图标
export const PhoneIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  `;
};

// 相机图标
export const CameraIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  `;
};

// 视频图标
export const VideoIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"></polygon>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
    </svg>
  `;
};

// 音量图标
export const VolumeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  `;
};

// 静音图标
export const VolumeOffIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>
  `;
};

// 无线网络图标
export const WifiIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
      <line x1="12" y1="20" x2="12.01" y2="20"></line>
    </svg>
  `;
};

// 云图标
export const CloudIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
    </svg>
  `;
};

// 数据库图标
export const DatabaseIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </svg>
  `;
};

// 代码图标
export const CodeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  `;
};

// 终端图标
export const TerminalIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="4 17 10 11 4 5"></polyline>
      <line x1="12" y1="19" x2="20" y2="19"></line>
    </svg>
  `;
};

// 缺陷图标
export const BugIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 2l1.88 1.88"></path>
      <path d="M14.12 3.88 16 2"></path>
      <path d="M9 7.13v-1a3 3 0 1 1 6 0v1"></path>
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z"></path>
      <path d="M12 20v-9"></path>
      <path d="M6.53 9C4.6 8.8 3 7.1 3 5"></path>
      <path d="M6 13H2"></path>
      <path d="M3 21c0-2.1 1.7-3.9 3.8-4"></path>
      <path d="M17.47 9c1.93-.2 3.53-1.9 3.53-4"></path>
      <path d="M18 13h4"></path>
      <path d="M21 21c0-2.1-1.7-3.9-3.8-4"></path>
    </svg>
  `;
};

// 火箭图标
export const RocketIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91 0z"></path>
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
    </svg>
  `;
};

// 图层图标
export const LayersIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
  `;
};

// 宫格图标
export const GridIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"></rect>
      <rect x="14" y="3" width="7" height="7" rx="1"></rect>
      <rect x="14" y="14" width="7" height="7" rx="1"></rect>
      <rect x="3" y="14" width="7" height="7" rx="1"></rect>
    </svg>
  `;
};

// 列表图标
export const ListIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"></line>
      <line x1="8" y1="12" x2="21" y2="12"></line>
      <line x1="8" y1="18" x2="21" y2="18"></line>
      <line x1="3" y1="6" x2="3.01" y2="6"></line>
      <line x1="3" y1="12" x2="3.01" y2="12"></line>
      <line x1="3" y1="18" x2="3.01" y2="18"></line>
    </svg>
  `;
};

// 分享图标
export const ShareIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </svg>
  `;
};

// 发送图标
export const SendIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  `;
};

// 保存图标
export const SaveIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
      <polyline points="17 21 17 13 7 13 7 21"></polyline>
      <polyline points="7 3 7 8 15 8"></polyline>
    </svg>
  `;
};

// 撤销图标
export const UndoIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 7v6h6"></path>
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>
    </svg>
  `;
};

// 重做图标
export const RedoIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 7v6h-6"></path>
      <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"></path>
    </svg>
  `;
};

// 放大图标
export const ZoomInIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>
  `;
};

// 缩小图标
export const ZoomOutIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>
  `;
};

// 全屏图标
export const MaximizeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 3H5a2 2 0 0 0-2 2v3"></path>
      <path d="M21 8V5a2 2 0 0 0-2-2h-3"></path>
      <path d="M3 16v3a2 2 0 0 0 2 2h3"></path>
      <path d="M16 21h3a2 2 0 0 0 2-2v-3"></path>
    </svg>
  `;
};

// 退出全屏图标
export const MinimizeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 3v3a2 2 0 0 1-2 2H3"></path>
      <path d="M21 8h-3a2 2 0 0 1-2-2V3"></path>
      <path d="M3 16h3a2 2 0 0 1 2 2v3"></path>
      <path d="M16 21v-3a2 2 0 0 1 2-2h3"></path>
    </svg>
  `;
};

// 月亮图标（暗色主题）
export const MoonIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `;
};

// 太阳图标（亮色主题）
export const SunIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `;
};

// 调色板图标
export const PaletteIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"></path>
      <circle cx="7" cy="11" r="1"></circle>
      <circle cx="10" cy="6.5" r="1"></circle>
      <circle cx="15" cy="6.5" r="1"></circle>
      <circle cx="18" cy="11" r="1"></circle>
    </svg>
  `;
};

// 书签图标
export const BookmarkIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
  `;
};

// 点赞图标
export const ThumbsUpIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3z"></path>
      <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
    </svg>
  `;
};

// 消息图标
export const MessageIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
  `;
};

// 盾牌图标
export const ShieldIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  `;
};

// 标签图标
export const TagIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
      <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </svg>
  `;
};

// 用户组图标
export const UsersIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  `;
};

// 添加用户图标
export const UserPlusIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="8.5" cy="7" r="4"></circle>
      <line x1="20" y1="8" x2="20" y2="14"></line>
      <line x1="23" y1="11" x2="17" y2="11"></line>
    </svg>
  `;
};

// 退出登录图标
export const LogoutIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  `;
};

// 密钥图标
export const KeyIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 2l-2 2"></path>
      <path d="M15.5 7.5l3 3L22 7l-3-3"></path>
      <path d="M11.39 11.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78z"></path>
      <path d="M11.39 11.61L15.5 7.5"></path>
    </svg>
  `;
};

// 解锁图标
export const UnlockIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
    </svg>
  `;
};

// 钱包图标
export const WalletIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"></path>
      <path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4z"></path>
    </svg>
  `;
};

// 银行卡图标
export const CreditCardIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
      <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>
  `;
};

// 购物车图标
export const ShoppingCartIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
  `;
};

// 礼物图标
export const GiftIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 12 20 22 4 22 4 12"></polyline>
      <rect x="2" y="7" width="20" height="5"></rect>
      <line x1="12" y1="22" x2="12" y2="7"></line>
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
    </svg>
  `;
};

// 优惠券图标
export const TicketIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path>
      <path d="M13 5v2"></path>
      <path d="M13 17v2"></path>
      <path d="M13 11v2"></path>
    </svg>
  `;
};

// 柱状图图标
export const ChartBarIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="20" x2="12" y2="10"></line>
      <line x1="18" y1="20" x2="18" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="16"></line>
    </svg>
  `;
};

// 折线图图标
export const ChartLineIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 3v18h18"></path>
      <polyline points="7 15 11 10 15 13 20 6"></polyline>
    </svg>
  `;
};

// 饼图图标
export const ChartPieIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
      <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
    </svg>
  `;
};

// 趋势上升图标
export const TrendingUpIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  `;
};

// 趋势下降图标
export const TrendingDownIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
      <polyline points="17 18 23 18 23 12"></polyline>
    </svg>
  `;
};

// 显示器图标
export const MonitorIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="8" y1="21" x2="16" y2="21"></line>
      <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
  `;
};

// 手机图标
export const SmartphoneIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
      <line x1="12" y1="18" x2="12.01" y2="18"></line>
    </svg>
  `;
};

// 笔记本电脑图标
export const LaptopIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9"></path>
      <path d="M4 16h16l1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16z"></path>
    </svg>
  `;
};

// 打印机图标
export const PrinterIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 6 2 18 2 18 9"></polyline>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
      <rect x="6" y="14" width="12" height="8"></rect>
    </svg>
  `;
};

// 耳机图标
export const HeadphonesIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"></path>
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
    </svg>
  `;
};

// 麦克风图标
export const MicIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
      <line x1="12" y1="19" x2="12" y2="23"></line>
      <line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
  `;
};

// 音乐图标
export const MusicIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  `;
};

// 地图图标
export const MapIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
      <line x1="8" y1="2" x2="8" y2="18"></line>
      <line x1="16" y1="6" x2="16" y2="22"></line>
    </svg>
  `;
};

// 地球/语言图标
export const GlobeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  `;
};

// 旗帜图标
export const FlagIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
      <line x1="4" y1="22" x2="4" y2="15"></line>
    </svg>
  `;
};

// 附件图标
export const PaperclipIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
    </svg>
  `;
};

// 历史记录图标
export const HistoryIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 3v5h5"></path>
      <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path>
      <path d="M12 7v5l4 2"></path>
    </svg>
  `;
};

// 踩图标
export const ThumbsDownIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3z"></path>
      <path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path>
    </svg>
  `;
};

// 话题标签图标
export const HashIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" y1="9" x2="20" y2="9"></line>
      <line x1="4" y1="15" x2="20" y2="15"></line>
      <line x1="10" y1="3" x2="8" y2="21"></line>
      <line x1="16" y1="3" x2="14" y2="21"></line>
    </svg>
  `;
};

// 归档图标
export const ArchiveIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="21 8 21 21 3 21 3 8"></polyline>
      <rect x="1" y="3" width="22" height="5"></rect>
      <line x1="10" y1="12" x2="14" y2="12"></line>
    </svg>
  `;
};

// 收件箱图标
export const InboxIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
    </svg>
  `;
};

// 包裹图标
export const PackageIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  `;
};

// 物流图标
export const TruckIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="1" y="3" width="15" height="13"></rect>
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>
  `;
};

// 楼宇图标
export const BuildingIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"></path>
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
      <path d="M10 6h4"></path>
      <path d="M10 10h4"></path>
      <path d="M10 14h4"></path>
      <path d="M10 18h4"></path>
    </svg>
  `;
};

// 公文包图标
export const BriefcaseIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
  `;
};

// 奖章图标
export const AwardIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="8" r="7"></circle>
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
    </svg>
  `;
};

// 目标图标
export const TargetIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>
  `;
};

// 闪电图标
export const ZapIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  `;
};

// 火焰图标
export const FlameIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
    </svg>
  `;
};

// 笑脸图标
export const SmileIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
      <line x1="9" y1="9" x2="9.01" y2="9"></line>
      <line x1="15" y1="9" x2="15.01" y2="9"></line>
    </svg>
  `;
};

// 滑块设置图标
export const SlidersIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" y1="21" x2="4" y2="14"></line>
      <line x1="4" y1="10" x2="4" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12" y2="3"></line>
      <line x1="20" y1="21" x2="20" y2="16"></line>
      <line x1="20" y1="12" x2="20" y2="3"></line>
      <line x1="1" y1="14" x2="7" y2="14"></line>
      <line x1="9" y1="8" x2="15" y2="8"></line>
      <line x1="17" y1="16" x2="23" y2="16"></line>
    </svg>
  `;
};

// 表格图标
export const TableIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
      <path d="M3 9h18"></path>
      <path d="M3 15h18"></path>
      <path d="M12 3v18"></path>
    </svg>
  `;
};

// 指纹图标
export const FingerprintIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"></path>
      <path d="M14 13.12c0 2.38 0 6.38-1 8.88"></path>
      <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"></path>
      <path d="M2 12a10 10 0 0 1 18-6"></path>
      <path d="M2 16h.01"></path>
      <path d="M21.8 16c.2-2 .131-5.354 0-6"></path>
      <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"></path>
      <path d="M8.65 22c.21-.66.45-1.32.57-2"></path>
      <path d="M9 6.8a6 6 0 0 1 9 5.2v2"></path>
    </svg>
  `;
};

// 二维码图标
export const QrCodeIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="5" height="5" rx="1"></rect>
      <rect x="16" y="3" width="5" height="5" rx="1"></rect>
      <rect x="3" y="16" width="5" height="5" rx="1"></rect>
      <path d="M21 16h-3a2 2 0 0 0-2 2v3"></path>
      <path d="M21 21v.01"></path>
      <path d="M12 7v3a2 2 0 0 1-2 2H7"></path>
      <path d="M3 12h.01"></path>
      <path d="M12 3h.01"></path>
      <path d="M12 16v.01"></path>
      <path d="M16 12h1"></path>
      <path d="M21 12v.01"></path>
      <path d="M12 21v-1"></path>
    </svg>
  `;
};

// 电源图标
export const PowerIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
      <line x1="12" y1="2" x2="12" y2="12"></line>
    </svg>
  `;
};

// 侧边栏图标
export const PanelLeftIcon = (props: IconProps = {}): string => {
  const { size = '16px', color = 'currentColor', class: className = '' } = props;
  return `
    <svg class="${className}" style="width: ${size}; height: ${size}; color: ${color};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
      <line x1="9" y1="3" x2="9" y2="21"></line>
    </svg>
  `;
};

// 导出所有图标
export const Icons = {
  Loading: LoadingIcon,
  Close: CloseIcon,
  Eye: EyeIcon,
  EyeOff: EyeOffIcon,
  Clear: ClearIcon,
  Arrow: ArrowIcon,
  Search: SearchIcon,
  Calendar: CalendarIcon,
  Clock: ClockIcon,
  Plus: PlusIcon,
  Minus: MinusIcon,
  Link: LinkIcon,
  ExternalLink: ExternalLinkIcon,
  Mail: MailIcon,
  Settings: SettingsIcon,
  Home: HomeIcon,
  Success: SuccessIcon,
  Info: InfoIcon,
  Warning: WarningIcon,
  Error: ErrorIcon,
  Check: CheckIcon,
  ChevronRight: ChevronRightIcon,
  ChevronDown: ChevronDownIcon,
  Upload: UploadIcon,
  Download: DownloadIcon,
  Delete: DeleteIcon,
  Edit: EditIcon,
  Copy: CopyIcon,
  Refresh: RefreshIcon,
  More: MoreIcon,
  Menu: MenuIcon,
  User: UserIcon,
  Lock: LockIcon,
  Bell: BellIcon,
  Star: StarIcon,
  Heart: HeartIcon,
  Filter: FilterIcon,
  Sort: SortIcon,
  Folder: FolderIcon,
  File: FileIcon,
  Image: ImageIcon,
  Play: PlayIcon,
  ChevronLeft: ChevronLeftIcon,
  ChevronUp: ChevronUpIcon,
  ArrowUp: ArrowUpIcon,
  ArrowDown: ArrowDownIcon,
  ArrowLeft: ArrowLeftIcon,
  ArrowRight: ArrowRightIcon,
  Question: QuestionIcon,
  Location: LocationIcon,
  Phone: PhoneIcon,
  Camera: CameraIcon,
  Video: VideoIcon,
  Volume: VolumeIcon,
  VolumeOff: VolumeOffIcon,
  Wifi: WifiIcon,
  Cloud: CloudIcon,
  Database: DatabaseIcon,
  Code: CodeIcon,
  Terminal: TerminalIcon,
  Bug: BugIcon,
  Rocket: RocketIcon,
  Layers: LayersIcon,
  Grid: GridIcon,
  List: ListIcon,
  Share: ShareIcon,
  Send: SendIcon,
  Save: SaveIcon,
  Undo: UndoIcon,
  Redo: RedoIcon,
  ZoomIn: ZoomInIcon,
  ZoomOut: ZoomOutIcon,
  Maximize: MaximizeIcon,
  Minimize: MinimizeIcon,
  Moon: MoonIcon,
  Sun: SunIcon,
  Palette: PaletteIcon,
  Bookmark: BookmarkIcon,
  ThumbsUp: ThumbsUpIcon,
  Message: MessageIcon,
  Shield: ShieldIcon,
  Tag: TagIcon,
  Users: UsersIcon,
  UserPlus: UserPlusIcon,
  Logout: LogoutIcon,
  Key: KeyIcon,
  Unlock: UnlockIcon,
  Wallet: WalletIcon,
  CreditCard: CreditCardIcon,
  ShoppingCart: ShoppingCartIcon,
  Gift: GiftIcon,
  Ticket: TicketIcon,
  ChartBar: ChartBarIcon,
  ChartLine: ChartLineIcon,
  ChartPie: ChartPieIcon,
  TrendingUp: TrendingUpIcon,
  TrendingDown: TrendingDownIcon,
  Monitor: MonitorIcon,
  Smartphone: SmartphoneIcon,
  Laptop: LaptopIcon,
  Printer: PrinterIcon,
  Headphones: HeadphonesIcon,
  Mic: MicIcon,
  Music: MusicIcon,
  Map: MapIcon,
  Globe: GlobeIcon,
  Flag: FlagIcon,
  Paperclip: PaperclipIcon,
  History: HistoryIcon,
  ThumbsDown: ThumbsDownIcon,
  Hash: HashIcon,
  Archive: ArchiveIcon,
  Inbox: InboxIcon,
  Package: PackageIcon,
  Truck: TruckIcon,
  Building: BuildingIcon,
  Briefcase: BriefcaseIcon,
  Award: AwardIcon,
  Target: TargetIcon,
  Zap: ZapIcon,
  Flame: FlameIcon,
  Smile: SmileIcon,
  Sliders: SlidersIcon,
  Table: TableIcon,
  Fingerprint: FingerprintIcon,
  QrCode: QrCodeIcon,
  Power: PowerIcon,
  PanelLeft: PanelLeftIcon
}; 