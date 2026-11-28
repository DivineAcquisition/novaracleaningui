/**
 * Page layout for admin screens, Selestial's widths and rhythm (its Page component: wide / detail).
 * The shell (AdminLayout) already pads the content area, so screens add no padding of their own.
 *
 *   PAGE_WIDE    working screens: lists, boards, dashboards, the booker.
 *   PAGE_DETAIL  documents and settings that read better narrower.
 *
 * Both stack sections 24px apart.
 */
export const PAGE_WIDE = "mx-auto w-full min-w-0 max-w-[93.75rem] space-y-6";
export const PAGE_DETAIL = "mx-auto w-full min-w-0 max-w-[72rem] space-y-6";
