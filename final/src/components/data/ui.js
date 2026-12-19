// Shared class names, so every widget and panel draws edges and buttons the same way.
export const card = 'rounded-lg border-2 border-[#1f3537] shadow-[3px_3px_0_rgba(31,53,55,0.35)]'

const circle = 'grid shrink-0 cursor-pointer place-items-center rounded-full disabled:cursor-not-allowed disabled:opacity-50'
export const editButton = `${circle} h-7 w-7 bg-[#f1ecfb] text-[#5b3fb5]`
export const deleteButton = `${circle} h-7 w-7 bg-[#fbede6] text-[#b0432f]`
// Theme variables are set on the App root so widget and panel controls share the workspace palette.
export const roundButton = `${circle} h-10 w-10 border border-[var(--ink)] bg-transparent text-[var(--ink)]`
export const roundButtonMain = `${circle} h-11 w-11 bg-[var(--ink)] text-[var(--paper)]`

export const primaryButton = 'flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-[var(--paper)]'
export const secondaryButton = 'cursor-pointer rounded-md border border-[var(--ink)] bg-[var(--paper)] px-4 py-2 text-sm text-[var(--ink)]'
export const field = 'min-w-0 rounded-md border border-[var(--ink)] bg-[#f1ecfb] px-3 py-2 text-sm text-[var(--ink)]'
