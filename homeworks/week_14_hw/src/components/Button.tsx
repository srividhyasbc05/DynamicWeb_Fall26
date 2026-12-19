/* ==========================================================================
   The smallest component that is worth typing.

   It takes one thing, children, and renders a button. Everything else
   today is added on top of this.
   ========================================================================== */

import cx from 'classnames'
import {twMerge} from 'tailwind-merge'

// Read the | as "or". A Variant is one of exactly these five strings.
//
// Not `string`. Five specific strings. 'purple' is not a Variant and
// neither is 'Primary' with a capital P.
//
// This single line is the whole reason we are doing this lesson. Last
// step had five booleans and thirty-two combinations. This has one value
// and five possibilities, and four of the thirty-two were never valid
// anyway.
type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger'

// An INTERFACE is a written-down description of the shape of an object.
// That is the whole idea. This one describes the props object that this
// component expects to be handed.
//
// The name is ours. ButtonProps is a convention, not a rule, but calling
// it <ComponentName>Props is what everyone does and you should too.
// `extends React.ComponentPropsWithoutRef<'button'>` is doing a lot of
// work in a few words: it means "everything a real <button> accepts, plus
// the things below". That is how onClick, type, disabled, className and
// the other 200 button attributes stay available without us listing them,
// and how they stay CHECKED. Pass onClick a string and you will hear about
// it.
interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  // React.ReactNode is the type of "anything React can render": a string,
  // a number, an element, an array of them, null.
  //
  // It has to be that wide, because both of these have to be legal:
  //     <Button>Buy now</Button>
  //     <Button><GoBell />Buy now</Button>
  //
  // There is no question mark after children, which means it is REQUIRED.
  // A button with nothing in it is a bug, and this is us deciding that
  // nobody gets to ship that bug.
  children: React.ReactNode

  // THE QUESTION MARK MEANS OPTIONAL.
  //
  // With it, <Button>Hi</Button> is fine. Without it, leaving rounded off
  // would be an error, the same way leaving children off is.
  //
  // Optional props arrive as `undefined` when nobody passes them, and
  // TypeScript knows that. Hover rounded inside the component and it says
  // `boolean | undefined`, not `boolean`. That is it warning you, quite
  // correctly, that you cannot assume it is there.
  rounded?: boolean

  // Five colours, five independent booleans, exactly as in Week 4.
//   primary?: boolean
//   secondary?: boolean
//   success?: boolean
//   warning?: boolean
//   danger?: boolean



// One prop instead of five. Optional, because we are about to give it a
  // sensible default.
  //
  // Hover this in your editor and it offers you the five values. That
  // autocomplete is documentation that cannot go stale, because it IS the
  // code.
  variant?: Variant
  outline?: boolean

}

// `props: ButtonProps` is the only annotation in the file. One colon and
// one word, and from here on the editor knows what props contains.
//
// Compare with Week 4, where the component started `const Button = (props)
// => {` and the only way to learn what it accepted was to read the
// destructuring underneath and guess.
const Button = (props: ButtonProps) => {
  const {children,
    rounded,
    variant = 'primary', // default value, if nobody passes one
    outline,
    ...otherProps
} = props

  // And here is the problem, still here, still needing this block.
  //
  // Nothing in the interface above says "only one of these five". They are
  // five separate optional booleans, so <Button primary danger> typechecks
  // perfectly and produces a button with two conflicting colour classes.
  //
  // So we are still counting them at runtime, and still warning into a
  // console that nobody has open.
  /* THE COUNT CHECK IS GONE.
     Not commented out. Deleted. There is nothing for it to catch: variant
     holds one value, so two colours at once cannot be expressed, let alone
     passed. A whole category of bug stopped existing because we described
     the data better. */
//   const count =
//     Number(!!primary) +
//     Number(!!secondary) +
//     Number(!!success) +
//     Number(!!warning) +
//     Number(!!danger)

//   if (count > 1) {
//     console.warn(
//       'You silly goose! Only one of primary, secondary, success, warning, danger can be TRUE!'
//     )
//   }

const baseClass = 'flex items-center gap-2 px-8 py-3 border'
// Both ship their own type descriptions inside the package, so
  // TypeScript already knows what cx and twMerge take and return.
  //
  // Some older libraries do not, and for those you install a separate
  // @types/whatever package. That is what @types/react in package.json
  // is: React itself is not written in TypeScript.
  const classes = twMerge(
    cx(otherProps.className, baseClass, {
      'bg-blue-500 border-blue-500 text-white': variant === 'primary',
      'bg-gray-900 border-gray-900 text-white': variant === 'secondary',
      'bg-green-500 border-green-500 text-white': variant === 'success',
      'bg-orange-400 border-orange-500 text-white': variant === 'warning',
      'bg-red-600 border-red-600 text-white': variant === 'danger',
      'rounded-full': rounded,

      // outline turns the fill white and colours the text instead
      'bg-white': outline,
      'text-blue-500': outline && variant === 'primary',
      'text-gray-900': outline && variant === 'secondary',
      'text-green-500': outline && variant === 'success',
      'text-orange-400': outline && variant === 'warning',
      'text-red-600': outline && variant === 'danger',
    })
  )
  return (
    <button {...otherProps} className={classes}>
      {children}
    </button>
  )
}


export default Button