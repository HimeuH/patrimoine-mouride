export const HOME          = '/';
export const SITES         = '/sites';
export const SITE_DETAIL   = '/site/:id';
export const OBJECT_DETAIL = '/object/:id';
export const MAP           = '/map';
export const SCAN          = '/scan';
export const ABOUT         = '/about';
export const ADMIN         = '/admin';

/** Build a site detail URL from a site id. */
export const siteUrl   = (id: string) => `/site/${id}`;

/** Build an object detail URL from an object id. */
export const objectUrl = (id: string) => `/object/${id}`;
