/** 骨架形状。 @en Skeleton shape. */
export interface SkeletonShape {
  /** 形状类型。 @en Shape kind. */
  type: 'rect' | 'circle' | 'text';
  /** 相对容器的左边距。 @en Left offset relative to the target container. */
  x: number;
  /** 相对容器的上边距。 @en Top offset relative to the target container. */
  y: number;
  /** 宽度。 @en Width. */
  width: number;
  /** 高度。 @en Height. */
  height: number;
  /** 圆角。 @en Corner radius. */
  radius?: number;
  /** 文本行数。 @en Number of text rows. */
  rows?: number;
  /** 文本行间距。 @en Gap between text rows. */
  gap?: number;
}

/** 生成选项。 @en Generation options. */
export interface SkeletonOptions {
  /** 页面地址；与 `content` 二选一。 @en Page URL; provide either this or `content`. */
  url?: string;
  /** 直接提供的 HTML 内容。 @en Raw HTML content supplied directly. */
  content?: string;
  /** 目标容器选择器。 @en Target container selector. */
  selector: string;
  /** 浏览器视口，默认 1280×800。 @en Browser viewport; defaults to 1280×800. */
  viewport?: { width: number; height: number };
  /** 页面就绪后的等待时间（毫秒），默认 300。 @en Extra wait after the page is ready in milliseconds; defaults to 300. */
  wait?: number;
  /** 排除的选择器。 @en Selectors to exclude from shape extraction. */
  exclude?: string[];
}

/** 生成结果。 @en Generation result. */
export interface SkeletonResult {
  /** 目标容器选择器。 @en Target container selector. */
  selector: string;
  /** 浏览器视口。 @en Browser viewport. */
  viewport: { width: number; height: number };
  /** 容器尺寸。 @en Container size. */
  container: { width: number; height: number };
  /** 形状列表。 @en List of shapes. */
  shapes: SkeletonShape[];
}

/** 默认视口。 @en Default viewport. */
export declare const DEFAULT_VIEWPORT: { width: number; height: number };

/**
 * 基于真实 DOM 生成骨架形状。
 * 坐标相对目标容器，输出可直接传给 `<USkeleton :shapes="...">`。
 * @en Generate skeleton shapes from a real DOM. Coordinates are relative to the target container and can be passed directly to `<USkeleton :shapes="...">`.
 */
export declare const generateSkeleton: (options: SkeletonOptions) => Promise<SkeletonResult>;

/**
 * 输出可直接使用的 Vue SFC。
 * 生成的组件从 `@uilo/kit-skeleton` 导入 `USkeleton` 与 `SkeletonShape`。
 * @en Emit a ready-to-use Vue SFC. The generated component imports `USkeleton` and `SkeletonShape` from `@uilo/kit-skeleton`.
 */
export declare const renderVue: (shapes: SkeletonShape[]) => string;

/**
 * 执行命令行入口。
 * @en Run the command-line entry point.
 */
export declare const runCli: (argv?: string[]) => Promise<void>;
