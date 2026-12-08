import type { SVGProps } from 'react';
import { Icon as IconifyIcon } from '@iconify/react';
import { interfaceIcons } from '../../data/interfaceIcons';

export type IconName = keyof typeof interfaceIcons;
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'name' | 'mode' | 'onLoad' | 'rotate'> & { readonly name: IconName; readonly size?: number; readonly label?: string };
export function Icon({ name, size = 24, label, className = '', ...props }: IconProps) {
  return <IconifyIcon icon={interfaceIcons[name]} aria-hidden={label ? undefined : true} aria-label={label} role={label ? 'img' : undefined} focusable="false" width={size} height={size} className={className} {...props} />;
}
