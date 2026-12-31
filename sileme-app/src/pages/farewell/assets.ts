export const asset=(art:string)=>'/prints/'+art+(['paper-actor','bike','pot','sedan','tea','seats','album','bus'].includes(art)?'.svg':'.webp')
