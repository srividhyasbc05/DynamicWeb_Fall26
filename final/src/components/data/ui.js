// Shared class names, so every widget and panel draws edges and buttons the same way.
export const card = 'rounded-lg border-2 border-[#1f3537] shadow-[3px_3px_0_rgba(31,53,55,0.35)]'

const circle = 'grid shrink-0 cursor-pointer place-items-center rounded-full disabled:cursor-not-allowed disabled:opacity-50'
export const editButton = `${circle} h-7 w-7 bg-[#f1ecfb] text-[#5b3fb5]`
export const deleteButton = `${circle} h-7 w-7 bg-[#fbede6] text-[#b0432f]`
export const roundButton = `${circle} h-10 w-10 bg-white text-[#17282b]`
export const roundButtonMain = `${circle} h-11 w-11 bg-[#255873] text-white`

export const primaryButton = 'flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#255873] px-4 py-2 text-sm font-semibold text-white'
export const secondaryButton = 'cursor-pointer rounded-md border border-[#9db7b4] bg-white px-4 py-2 text-sm text-[#17282b]'
export const field = 'min-w-0 rounded-md border border-[#9db7b4] bg-white px-3 py-2 text-sm text-[#17282b]'
