import { LuBookOpen, LuChartNoAxesColumn, LuClock, LuList, LuStickyNote } from 'react-icons/lu'

export const widgetTypes = {
  list: { defaultColumn: 0, icon: LuList, label: 'Todo list', defaultTitle: 'New List' },
  timer: { defaultColumn: 1, icon: LuClock, label: 'Timer', defaultTitle: 'Focus Timer' },
  progress: { defaultColumn: 2, icon: LuChartNoAxesColumn, label: 'Progress', defaultTitle: 'Progress' },
  text: { defaultColumn: 3, icon: LuStickyNote, label: 'Text', defaultTitle: 'Intention' },
  journal: { defaultColumn: 3, icon: LuBookOpen, label: 'Journal', defaultTitle: 'Daily Journal' },}

  