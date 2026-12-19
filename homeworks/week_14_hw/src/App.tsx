/* The starter's placeholder, so the project runs the moment you copy it.
   Step 2 replaces this. */
import {GoBell, GoTrash} from 'react-icons/go'
import Button from './components/Button'
import Badge from './components/Badge'


const App = () => {
   // No annotation needed anywhere in this file. TypeScript reads the
    // 'Buy now' and concludes, on its own, that label is a string and will
    // always be a string. Inference does most of the work in a React app,
    // which is why typed React has far fewer annotations in it than people
    // expect to see.
    const label = 'Buy now'

  const handleBuy = () => {
    console.log('CLICK!')
  }

  return (
   
     <div className="mx-auto max-w-xl p-8 flex flex-col gap-3 items-start">
      <h1 className="text-3xl mb-2">Button, in TypeScript</h1>

{/* variant is optional, so leaving it off is legal and the default
          in Button.tsx fills in 'primary' */}
      <Button onClick={handleBuy}>
        <GoBell />
        {label}
      </Button>
       {/* rounded is optional, so this is legal and so is leaving it off.
          Try typing `round` and see what the editor offers you. */}
      <Button rounded>Rounded</Button>
      {/* variant is optional and defaults to primary */}

       <Button variant="secondary" rounded>
        Secondary
      </Button>

      <Button variant="danger" onClick={() => console.log('DELETE')}>
        <GoTrash />
        Delete
      </Button>

      <Button variant="warning" outline rounded>
        Are you sure?
      </Button>

      <Button variant="success" outline>
        Success
      </Button>

      {/* Type variant=" and stop. The editor lists the five. Now try
          typing 'purple' and watch it go red before you have run
          anything. */}
      <Button variant="success">Success</Button>

      {/* disabled is not a prop we declared. It works because our
          interface extends the real button's props. */}
      <Button variant="secondary" disabled>
        Disabled
      </Button>

{/* Type '"purple"' is not assignable to type 'Variant | undefined' */}
      <Badge size="sm" variant="primary">
        Small
      </Badge>

{/*Type '{ children: string; size: "md"; varient: string; }' is not assignable to type 'IntrinsicAttributes & BadgeProps'.
  Property 'varient' does not exist on type 'IntrinsicAttributes & BadgeProps'. Did you mean 'variant'?*/}
      <Badge size="md" variant="secondary">
        Medium
      </Badge>
{/*Property 'variant' is missing in type '{ children: string; }' but required in type 'BadgeProps*/}
      <Badge size="lg" variant="success">
        Large
      </Badge>
{/* Type 'string' is not assignable to type 'MouseEventHandler<HTMLSpanElement>' */}
      <Badge size="md" variant="warning" onClick = {() => console.log('clicked')}>
        Warning
      </Badge>
    </div>
  )
}

export default App
