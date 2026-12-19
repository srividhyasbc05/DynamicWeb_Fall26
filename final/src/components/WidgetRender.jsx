// widgetRenderer will decide which component to render based on the widget type.
// there will be a list of widgets
// using the list of widgets the renderer will look at the type to inject the correct component into shell and send it to App
import { useState } from 'react'
import ListWidget from './widgets/ListWidget'
import JournalWidget from './widgets/JournalWidget'
import TimerWidget from './widgets/TimerWidget'
import ProgressWidget from './widgets/ProgressWidget'
import TextWidget from './widgets/TextWidget'

import WidgetShell from './WidgetShell'
import { columnOf } from './data/columns'


const WidgetRenderer = ({ widget }) => {

  const [editing, setEditing] = useState(false)
  const hasEditButton = widget.type === 'text' || widget.type === 'progress'

  let content

  switch (widget.type) {
    case 'list':
      content = <ListWidget listId={widget.id} />
      break
    case 'timer':
      content = <TimerWidget />
      break
    case 'text':
      content = <TextWidget widgetId={widget.id} editing={editing} />
      break
    case 'journal':
      content = <JournalWidget widgetId={widget.id} editing={editing} />
      break
    case 'progress':
      content = <ProgressWidget widgetId={widget.id} choosing={editing} />
      break
    default:
      content = <p>Unknown widget type: {widget.type}</p>
  }

  return (
    <WidgetShell
      id={widget.id}
      type={widget.type}
      column={columnOf(widget)}
      title={widget.title}
      editing={editing}
      onEdit={hasEditButton ? () => setEditing(!editing) : undefined}
    >
      {content}
    </WidgetShell>
  )
}
  export default WidgetRenderer