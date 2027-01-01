export const initials=(name='')=>name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
export function exportCSV(rows,filename='hiretrack-export.csv'){
 if(!rows.length){alert('There is no data to export.');return}
 const headers=Object.keys(rows[0]);
 const csv=[headers.join(','),...rows.map(row=>headers.map(h=>'"'+String(row[h]??'').replaceAll('"','""')+'"').join(','))].join('\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
export const today=()=>new Date().toISOString().slice(0,10);