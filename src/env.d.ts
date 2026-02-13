declare module 'lucide-vue-next' {
  import type { FunctionalComponent, VNodeProps } from 'vue'
  type IconProps = VNodeProps & { [key: string]: any }
  export const ArrowRight: FunctionalComponent<IconProps>
  export const ArrowUp: FunctionalComponent<IconProps>
  export const Award: FunctionalComponent<IconProps>
  export const Car: FunctionalComponent<IconProps>
  export const ChevronDown: FunctionalComponent<IconProps>
  export const Clock: FunctionalComponent<IconProps>
  export const Eye: FunctionalComponent<IconProps>
  export const Facebook: FunctionalComponent<IconProps>
  export const GraduationCap: FunctionalComponent<IconProps>
  export const HandCoins: FunctionalComponent<IconProps>
  export const Heart: FunctionalComponent<IconProps>
  export const IdCard: FunctionalComponent<IconProps>
  export const Instagram: FunctionalComponent<IconProps>
  export const Leaf: FunctionalComponent<IconProps>
  export const Mail: FunctionalComponent<IconProps>
  export const MapPin: FunctionalComponent<IconProps>
  export const Menu: FunctionalComponent<IconProps>
  export const Newspaper: FunctionalComponent<IconProps>
  export const Phone: FunctionalComponent<IconProps>
  export const Receipt: FunctionalComponent<IconProps>
  export const Search: FunctionalComponent<IconProps>
  export const Store: FunctionalComponent<IconProps>
  export const Syringe: FunctionalComponent<IconProps>
  export const TrendingUp: FunctionalComponent<IconProps>
  export const Twitter: FunctionalComponent<IconProps>
  export const Users: FunctionalComponent<IconProps>
  export const Wifi: FunctionalComponent<IconProps>
  export const X: FunctionalComponent<IconProps>
  export const Youtube: FunctionalComponent<IconProps>
  // Export any other icons as needed with the same type
  const _default: { [key: string]: FunctionalComponent<IconProps> }
  export default _default
}

declare module '*.png' {
  const src: string
  export default src
}

declare module '*.jpg' {
  const src: string
  export default src
}

declare module '*.jpeg' {
  const src: string
  export default src
}
