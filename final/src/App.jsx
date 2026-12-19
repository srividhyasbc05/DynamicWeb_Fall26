import Layout from './components/Layout'
import ActionBar from './components/ActionBar'
import { toRgba, bodyFonts, headingFonts } from './components/data/styleOptions'
import WorkspaceHeader from './components/WorkspaceHeader'

import {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchStyle,
  selectStyle,
  selectStyleStatus,
  selectStyleError,
} from './features/appearanceSlice'

import {
  fetchWidgets,
  selectWidgets,
  selectWidgetsStatus,
  selectWidgetsError,
  selectActionError,
} from './features/workspaceSlice'
import { fetchTasks } from './features/tasksSlice'
import { fetchContents } from './features/contentSlice'




const App = () => {
  const dispatch = useDispatch()

  // every value is a selector. App no longer knows where the data lives.
  const widgets = useSelector(selectWidgets)
  const widgetsStatus = useSelector(selectWidgetsStatus)
  const widgetsError = useSelector(selectWidgetsError)
  const actionError = useSelector(selectActionError)

  const styleSettings = useSelector(selectStyle)
  const styleStatus = useSelector(selectStyleStatus)
  const styleError = useSelector(selectStyleError)


  useEffect(() => {
    dispatch(fetchWidgets())
    dispatch(fetchStyle())
    dispatch(fetchTasks())
  }, [dispatch])

  useEffect(() => {
    if (widgetsStatus === 'succeeded') {
      dispatch(fetchContents(widgets.map((widget) => widget.id)))
    }
  }, [dispatch, widgets, widgetsStatus])



  // Loading: the workspace is loading OR the style is still on its first request.
  // 'idle' counts as loading because the effect above has not run yet on first render.
  const isLoading =
    ['idle', 'loading'].includes(widgetsStatus) || ['idle', 'loading'].includes(styleStatus)
  if (isLoading) {
    return <p className="p-8">Loading your workspace…</p>
  }

  // Error: either request failing shows a message that says what is true.
  const loadError = widgetsError || styleError
  if (loadError) {
    return <p className="p-8" role="alert">{loadError}</p>
  }

// useState is used to store the widgets because we want to be able to update the widgets when the user changes the title of a widget. 
// We need to store the widgets in state so that we can update them and re-render the App component when the title of a widget changes.

  return (
    <div className="relative isolate min-h-screen p-5 pb-24 sm:p-8 sm:pr-28"
      style={{
        backgroundColor: toRgba(styleSettings.pageColor, styleSettings.pageOpacity),
        color: styleSettings.textColor,
        fontFamily: bodyFonts[styleSettings.bodyFont],
        '--font-heading': headingFonts[styleSettings.headingFont],
        '--ink': styleSettings.textColor,
        '--paper': styleSettings.widgetColor,
      }}>
        <WorkspaceHeader />
      <ActionBar />
      {/* New, only visible on failure: a failed add, remove or rename used to be console-only. */}
      {actionError && (
        <p className="mb-4 rounded bg-red-50 p-3 text-red-700" role="alert">{actionError}</p>
      )}      {actionError && (
        <p className="mb-4 rounded bg-red-50 p-3 text-red-700" role="alert">{actionError}</p>
      )}
      <Layout widgets={widgets} />
    </div>
  )
}

export default App