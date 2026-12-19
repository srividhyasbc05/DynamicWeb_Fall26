const messages = {
  saving: 'Saving…',
  saved: 'Saved',
  error: 'Not saved. Check that the server is running.',
}

const SaveStatus = ({ status }) => (
  <p role="status" className={`mt-1 min-h-4 text-xs ${status === 'error' ? 'text-red-700' : 'opacity-60'}`}>
    {messages[status]}
  </p>
)

export default SaveStatus
