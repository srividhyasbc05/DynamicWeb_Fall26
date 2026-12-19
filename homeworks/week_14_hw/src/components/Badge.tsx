import cx from 'classnames'
import {twMerge} from 'tailwind-merge'


type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
type Size = 'sm' | 'md' | 'lg'

type WithIcon = {
  icon: React.ReactElement
  iconLabel: string
}

type WithoutIcon = {
  icon?: undefined
  iconLabel?: undefined
}


interface BaseProps extends React.ComponentPropsWithoutRef<'span'> {
    children: React.ReactNode
    variant: Variant
    size?: Size
    // for these requirements: If there is an icon, there must also be an iconLabel for screen readers. An icon with a label is fine. Neither is fine. An icon with no label should be an error.
    // we cannot use the same approach as we did with the variant prop, because the icon and iconLabel props are not mutually exclusive. Instead, we can use a conditional type to enforce the requirement that if icon is provided, then iconLabel must also be provided.
    // We can do this by defining a type that represents the props when icon is provided, and another type that represents the props when icon is not provided. Then we can use a union of these two types to define the BadgeProps interface.
    // When icon is provided, iconLabel must also be provided. When icon is not provided, iconLabel must not be provided.
    // This way, TypeScript will enforce the requirement that if icon is provided, then iconLabel must also be provided.
    icon?: React.ReactElement
    iconLabel?: string
}

//only type can say "or" not interface. So we define two interfaces, one for the case when icon is provided and one for the case when icon is not provided. Then we use a union of these two interfaces to define the BadgeProps type.
type BadgeProps = BaseProps & (WithIcon | WithoutIcon)

const Badge = (props: BadgeProps) => {
  const {children, variant = 'primary', size = 'md', className, ...rest} = props

    const baseClasses = 'inline-flex items-center gap-1 rounded-full'

    const classes = twMerge(
    cx(baseClasses, {
      'bg-blue-100 text-blue-800': variant === 'primary',
      'bg-gray-100 text-gray-800': variant === 'secondary',
      'bg-green-100 text-green-800': variant === 'success',
      'bg-yellow-100 text-yellow-800': variant === 'warning',
      'bg-red-100 text-red-800': variant === 'danger',
      'text-xs': size === 'sm',
      'text-sm': size === 'md',
      'text-base': size === 'lg',
    }, className)
  )
    return (
        <span {...rest} className={classes}>
            {children}
        </span>
    )
}

export default Badge