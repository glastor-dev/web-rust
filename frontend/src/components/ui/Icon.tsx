import type { CSSProperties, HTMLAttributes, SVGProps } from 'react';

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: number | string;
  strokeWidth?: number;
  fill?: string;
}

export type LucideIcon = React.ComponentType<IconProps>;

const TAILWIND_SIZE_MAP: Record<string, string> = {
  '2.5': '10px',
  '3': '12px',
  '3.5': '14px',
  '4': '16px',
  '4.5': '18px',
  '5': '20px',
  '6': '24px',
  '7': '28px',
  '8': '32px',
  '9': '36px',
  '10': '40px',
  '12': '48px',
  '14': '56px',
  '16': '64px',
};

function inferSizeFromClassName(className: string): string | undefined {
  const arbitrary = className.match(/(?:^|\s)(?:w|h)-\[([^\]]+)\]/);
  if (arbitrary) return arbitrary[1];
  const token = className.match(/(?:^|\s)(?:w|h)-(\d+(?:\.\d+)?)(?:\s|$)/);
  if (token && TAILWIND_SIZE_MAP[token[1]]) {
    return TAILWIND_SIZE_MAP[token[1]];
  }
  return undefined;
}

function buildIconStyle(
  size: number | string | undefined,
  fill: string | undefined,
  className: string,
  style: CSSProperties | undefined,
): CSSProperties {
  const explicitSize = typeof size === 'number' ? `${size}px` : size;
  const resolvedSize = explicitSize ?? inferSizeFromClassName(className);
  const hasFillProp = Boolean(fill && fill !== 'none');
  const isFilled = hasFillProp || /(?:^|\s)fill-(?!none\b)/.test(className);
  const fillColor = hasFillProp && fill !== 'currentColor' ? fill : undefined;

  return {
    ...(resolvedSize ? { fontSize: resolvedSize, width: resolvedSize, height: resolvedSize } : {}),
    ...(isFilled ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : {}),
    ...(fillColor ? { color: fillColor } : {}),
    ...style,
  };
}

function createMaterialIcon(glyphName: string) {
  function MaterialGlyph({ size, fill, className = '', style, ...rest }: IconProps) {
    const mergedStyle = buildIconStyle(size, fill, className, style);

    return (
      <span
        aria-hidden="true"
        className={`material-symbols-outlined select-none inline-flex items-center justify-center leading-none shrink-0 ${className}`.trim()}
        style={mergedStyle}
        {...rest}
      >
        {glyphName}
      </span>
    );
  }

  MaterialGlyph.displayName = `MaterialIcon(${glyphName})`;
  return MaterialGlyph;
}

export function MaterialIcon({
  name,
  size,
  fill,
  className = '',
  style,
  ...rest
}: IconProps & { name: string }) {
  const mergedStyle = buildIconStyle(size, fill, className, style);

  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined select-none inline-flex items-center justify-center leading-none shrink-0 ${className}`.trim()}
      style={mergedStyle}
      {...rest}
    >
      {name}
    </span>
  );
}

/** Clean vector GitHub brand mark (thesvg.org standard) */
export function GithubIcon({
  size,
  className = '',
  ...rest
}: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size ?? '1em'}
      height={size ?? '1em'}
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
      {...rest}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** Clean vector WhatsApp brand mark (thesvg.org standard) */
export function WhatsAppIcon({
  size,
  className = '',
  ...rest
}: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size ?? '1em'}
      height={size ?? '1em'}
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
      {...rest}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

/** Clean vector Telegram brand mark (thesvg.org standard) */
export function TelegramIcon({
  size,
  className = '',
  ...rest
}: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size ?? '1em'}
      height={size ?? '1em'}
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
      {...rest}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

/** Clean vector Instagram brand mark (thesvg.org standard) */
export function InstagramIcon({
  size,
  className = '',
  ...rest
}: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size ?? '1em'}
      height={size ?? '1em'}
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
      {...rest}
    >
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
  );
}

// Google Material Symbols Outlined mappings
export const Activity = createMaterialIcon('monitoring');
export const ActivityIcon = Activity;
export const Alert01Icon = createMaterialIcon('warning');
export const ArrowLeft = createMaterialIcon('arrow_back');
export const ArrowRightIcon = createMaterialIcon('arrow_forward');
export const ArrowRight01Icon = ArrowRightIcon;
export const ArrowUpIcon = createMaterialIcon('arrow_upward');
export const ArrowUpRight = createMaterialIcon('north_east');
export const Bold = createMaterialIcon('format_bold');
export const BookOpen = createMaterialIcon('menu_book');
export const Bookmark = createMaterialIcon('bookmark');
export const Building2 = createMaterialIcon('apartment');
export const CalculatorIcon = createMaterialIcon('calculate');
export const Calendar = createMaterialIcon('calendar_today');
export const ChartHistogramIcon = createMaterialIcon('bar_chart');
export const Check = createMaterialIcon('check');
export const CheckIcon = Check;
export const Tick01Icon = Check;
export const CheckCircle2 = createMaterialIcon('check_circle');
export const CheckCircle2Icon = CheckCircle2;
export const CheckmarkCircle01Icon = CheckCircle2;
export const ChevronDown = createMaterialIcon('expand_more');
export const ChevronRight = createMaterialIcon('chevron_right');
export const Clock = createMaterialIcon('schedule');
export const Clock01Icon = Clock;
export const CloudCogIcon = createMaterialIcon('cloud_sync');
export const Code2Icon = createMaterialIcon('code');
export const CodeIcon = Code2Icon;
export const FileCode = Code2Icon;
export const Coins01Icon = createMaterialIcon('payments');
export const Copy = createMaterialIcon('content_copy');
export const Cpu = createMaterialIcon('memory');
export const Database = createMaterialIcon('database');
export const DatabaseLightningIcon = Database;
export const Edit2Icon = createMaterialIcon('edit');
export const ExternalLink = ArrowUpRight;
export const Flame = createMaterialIcon('local_fire_department');
export const GitBranch = createMaterialIcon('alt_route');
export const GlobeIcon = createMaterialIcon('public');
export const Heading1 = createMaterialIcon('format_h1');
export const Heading2 = createMaterialIcon('format_h2');
export const Heart = createMaterialIcon('favorite');
export const Image = createMaterialIcon('image');
export const ImageIcon = Image;
export const Italic = createMaterialIcon('format_italic');
export const Layers = createMaterialIcon('layers');
export const LayersIcon = Layers;
export const List = createMaterialIcon('format_list_bulleted');
export const ListOrdered = createMaterialIcon('format_list_numbered');
export const Loader2Icon = createMaterialIcon('progress_activity');
export const Loading02Icon = Loader2Icon;
export const LockIcon = createMaterialIcon('lock');
export const LogOutIcon = createMaterialIcon('logout');
export const Mail = createMaterialIcon('mail');
export const Menu = createMaterialIcon('menu');
export const Message01Icon = createMaterialIcon('chat_bubble');
export const MinusSignIcon = createMaterialIcon('remove');
export const Package = createMaterialIcon('inventory_2');
export const PackageIcon = Package;
export const PlusIcon = createMaterialIcon('add');
export const PlusSignIcon = PlusIcon;
export const Quote = createMaterialIcon('format_quote');
export const RefreshCwIcon = createMaterialIcon('refresh');
export const RefreshIcon = RefreshCwIcon;
export const RocketIcon = createMaterialIcon('rocket_launch');
export const Rocket01Icon = RocketIcon;
export const SaveIcon = createMaterialIcon('save');
export const Search = createMaterialIcon('search');
export const SearchIcon = Search;
export const ServerIcon = createMaterialIcon('dns');
export const ServerStack01Icon = ServerIcon;
export const SettingsIcon = createMaterialIcon('settings');
export const Settings02Icon = SettingsIcon;
export const ShieldAlert = createMaterialIcon('gpp_maybe');
export const ShieldCheck = createMaterialIcon('verified_user');
export const ShieldCheckIcon = ShieldCheck;
export const ShoppingCartIcon = createMaterialIcon('shopping_cart');
export const ShoppingCart01Icon = ShoppingCartIcon;
export const Sparkles = createMaterialIcon('auto_awesome');
export const Star = createMaterialIcon('star');
export const StarHalf = createMaterialIcon('star_half');
export const Strikethrough = createMaterialIcon('strikethrough_s');
export const Terminal = createMaterialIcon('terminal');
export const Trash2Icon = createMaterialIcon('delete');
export const Truck = createMaterialIcon('local_shipping');
export const TypeIcon = createMaterialIcon('title');
export const UploadCloudIcon = createMaterialIcon('cloud_upload');
export const UsersIcon = createMaterialIcon('group');
export const UserGroupIcon = UsersIcon;
export const X = createMaterialIcon('close');
export const XIcon = X;
export const Zap = createMaterialIcon('bolt');
