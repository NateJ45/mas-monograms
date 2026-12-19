// Safe to edit by hand
// =============================================================================
// Table panes for MAS Monograms (starter PORTS.md card 117): none since 2026-12-19
// =============================================================================
// "Clearance items as a table" and "Price tags as a table" were extra desk items
// beside the normal lists. The lists themselves are tables now (the shared
// interface, card 241; columns in worktable/collections.ts), so the extras would
// only repeat them. The kit still reads this file: an entry here adds a desk item
// through tableListItem() in src/sanity/workflow/.
// =============================================================================

import type { TableConfig } from '../lib/studio-table';

export const TABLES: TableConfig[] = [];
