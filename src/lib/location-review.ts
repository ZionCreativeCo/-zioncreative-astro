import review from '../data/location-review.json';
export const consolidatedLocations:Record<string,string>=review.redirects;
export const reviewedHref=(href:string)=>consolidatedLocations[href.replace(/\/$/,'')]??href;
export function reviewedPage<T extends {slug:string}>(page:T):T {
 const overrides=(review.overrides as Record<string,object>)[page.slug]??{};
 const value=JSON.parse(JSON.stringify({...page,...overrides}));
 const visit=(v:any):any=>Array.isArray(v)?v.map(visit):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,(k==='href'||k==='path')&&typeof x==='string'?reviewedHref(x):visit(x)])):v;
 return visit(value) as T;
}
