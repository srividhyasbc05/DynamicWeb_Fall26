import { useDispatch, useSelector } from 'react-redux';
import SaveStatus from '../shared/SaveStatus';
import { changeContent, selectContent, selectContentStatus } from '../../features/contentSlice';
//import EditableTitle from '../shared/EditableTitle';

const TextWidget = ({ widgetId, editing }) => {
  // Store the widget's title.
  //but we'll use the WidgetShell to handle the title.


  // Store the text the user writes.
  const dispatch = useDispatch();
  const entry = useSelector((state) => selectContent(state, widgetId));
  const status = useSelector(selectContentStatus);
  const text = entry?.content ?? '';

  // no typing until the saved text has arrived, or it would be overwritten
  if (!widgetId) return <p role="alert">This widget has no id. Check WidgetRenderer.</p>;
  if (status === 'failed') return <p role="alert">Could not load your note. Is `npm run server` running?</p>;
  if (status !== 'succeeded') return <p>Loading…</p>;

  const handleChange = (event) => {
    dispatch(changeContent({ widgetId, type: 'text', content: event.target.value }));
  }

  // no typing until the saved text has arrived, or it would be overwritten
  if (status === 'failed') return <p role="alert">Could not load your note. Is `npm run server` running?</p>;
  if (status !== 'succeeded') return <p>Loading…</p>;
  
  return (
    <div className="rounded-md p-3">
      <p className="font-mono text-[10px] uppercase opacity-60">Note</p>
      {editing ? (
        <textarea
          autoFocus
          aria-label="Note text"
          placeholder="What do I want to accomplish today?"
          value={text}
          onChange={handleChange}
          rows={3}
          className="mt-1 w-full resize-y rounded-md border border-[#9db7b4] p-2"
        />
      ) : (
        <p className="font-heading mt-1 whitespace-pre-line break-words text-lg font-bold leading-snug">
          {text || 'What do I want to accomplish today?'}
        </p>
      )}
      <SaveStatus status={entry?.saveStatus} />
    </div>
  );
};

export default TextWidget;