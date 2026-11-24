/** 骨架形状。 */
export interface SkeletonShape {
  /** 形状类型。 */
  type: 'rect' | 'circle' | 'text';
  /** 相对容器的左边距。 */
  x: number;
  /** 相对容器的上边距。 */
  y: number;
  /** 宽度。 */
  width: number;
  /** 高度。 */
  height: number;
  /** 圆角。 */
  radius?: number;
  /** 文本行数。 */
  rows?: number;
  /** 文本行间距。 */
  gap?: number;
}

/** 生成选项。 */
export interface SkeletonOptions {
  /** 页面地址。 */
  url?: string;
  /** 直接提供的 HTML 内容。 */
  content?: string;
  /** 目标容器选择器。 */
  selector: string;
  /** 浏览器视口。 */
  viewport?: { width: number; height: number };
  /** 页面就绪后的等待时间（毫秒）。 */
  wait?: number;
  /** 排除的选择器。 */
  exclude?: string[];
}

/** 生成结果。 */
export interface SkeletonResult {
  /** 目标容器选择器。 */
  selector: string;
  /** 浏览器视口。 */
  viewport: { width: number; height: number };
  /** 容器尺寸。 */
  container: { width: number; height: number };
  /** 形状列表。 */
  shapes: SkeletonShape[];
}

/** 默认视口。 */
export declare const DEFAULT_VIEWPORT: { width: number; height: number };

/** 基于真实 DOM 生成骨架形状。 */
export declare const generateSkeleton: (options: SkeletonOptions) => Promise<SkeletonResult>;

/** 输出可直接使用的 Vue SFC。 */
export declare const renderVue: (shapes: SkeletonShape[]) => string;

/** 执行命令行。 */
export declare const runCli: (argv?: string[]) => Promise<void>;
