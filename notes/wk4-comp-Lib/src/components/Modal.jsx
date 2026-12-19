import {createPortal} from 'react-dom'
// createPortal can be used for things like Toasts, Modals, and other components 
// that need to visually break out of their parent container. 
// It is also useful for accessibility, as it allows us to place the modal at the end of the DOM tree, 
// which can help with screen readers and focus management.
import {useEffect} from 'react'

import cx from 'classnames'


const Modal = (props) => {
    const {onClose, title, children, actionBar, crazy} = props

    const overlayClass = crazy
    ? 'fixed inset-0 bg-teal-300 opacity-50'
    : 'fixed inset-0 bg-gray-300 opacity-50'

    // imported cx to indicate that we want the base class of 'fixed inset-40 p-10 bg-white' 
    // and then conditionally add the class of 'rounded-lg' if crazy is true.
  const windowClass = cx('fixed inset-40 p-10 bg-white', {
    'rounded-lg': crazy,
  })
  // `fixed` not `absolute`: absolute positions against the nearest positioned
  // ancestor, which breaks the moment somebody puts the modal inside a
  // `relative` container or scrolls the page.

  // createPortal(whatToRender, whereToPutIt) -- the modal's html ends up in
  // #portal at the bottom of index.html, no matter where <Modal /> lives
  // in our component tree.

  // Stop the page behind the modal from scrolling while it is open,
  // and undo that when the modal closes.
  useEffect(() => {
    document.body.classList.add('overflow-hidden')

    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [])

  return createPortal(
    <>
    {/* transparent overlay */}
      <div onClick={onClose} className={overlayClass}></div>
    {/* content */}
      <div className={windowClass}>
        <div className="flex flex-col justify-between h-full">
          {title && <h2 className="text-2xl">{title}</h2>}
          {children}
          <div className="flex flex-row justify-end">{actionBar}</div>
        </div>
      </div>
    </>
    ,
    document.getElementById('portal')
  )
}

export default Modal