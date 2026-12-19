import { useDispatch, useSelector } from 'react-redux';
import SaveStatus from '../shared/SaveStatus';
import { changeContent, selectContent, selectContentStatus } from '../../features/contentSlice';

const JournalWidget = ({ widgetId }) => {
  const dispatch = useDispatch();
  const entry = useSelector((state) => selectContent(state, widgetId));
  const status = useSelector(selectContentStatus);

  if (!widgetId) return <p role="alert">This widget has no id. Check WidgetRenderer.</p>;
  if (status === 'failed') return <p role="alert">Could not load your journal. Is `npm run server` running?</p>;
  if (status !== 'succeeded') return <p>Loading…</p>;

  return (
    <div>
      <textarea
        aria-label="Journal entry"
        value={entry?.content ?? ''}
        onChange={(event) => dispatch(changeContent({ widgetId, type: 'journal', content: event.target.value }))}
        placeholder="Start writing..."
        rows={8}
        className="w-full resize-y rounded-md p-3 leading-relaxed outline-none focus:ring-2 focus:ring-[#255873]"
      />
      <SaveStatus status={entry?.saveStatus} />
    </div>
  );
};

export default JournalWidget;
