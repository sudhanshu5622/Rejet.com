// Single source of truth for employee permissions. Admin implicitly has all of them.
const PERMISSIONS = {
  INWARD_CREATE: 'inward.create',
  INWARD_VIEW_ALL: 'inward.view_all',
  REPAIR_UPDATE: 'repair.update',
  OUTWARD_REQUEST: 'outward.request',
  OUTWARD_COMPLETE: 'outward.complete',
  SEARCH_ALL: 'search.all',
};
module.exports = { PERMISSIONS, ALL_PERMISSIONS: Object.values(PERMISSIONS) };
