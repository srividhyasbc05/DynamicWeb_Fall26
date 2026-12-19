import axios from 'axios'

const URL = 'http://localhost:3000/widgetContent'

export const fetchContents = async () => (await axios.get(URL)).data

export const saveContent = async (widgetId, type, content) => {
  const records = await fetchContents()
  const existing = records.find((record) =>
    record.widgetId === widgetId || record.id === widgetId
  )

  if (existing) {
    return (await axios.patch(`${URL}/${existing.id}`, { widgetId, type, content })).data
  }

  return (await axios.post(URL, { id: widgetId, widgetId, type, content })).data
}

export const deleteContent = async (widgetId) => {
  const records = await fetchContents()
  const matches = records.filter((record) =>
    record.widgetId === widgetId || record.id === widgetId
  )
  await Promise.all(matches.map((record) => axios.delete(`${URL}/${record.id}`)))
}