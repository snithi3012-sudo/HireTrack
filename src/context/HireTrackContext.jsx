import { createContext,useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { initialData } from '../data/initialData';
const HireTrackContext=createContext(null);
export function HireTrackProvider({children}){
 const [data,setData]=useLocalStorage('hiretrack-data-v1',initialData);
 const add=(key,item)=>setData(prev=>({...prev,[key]:[...prev[key],{...item,id:Math.max(0,...prev[key].map(x=>Number(x.id)||0))+1}]}));
 const update=(key,id,patch)=>setData(prev=>({...prev,[key]:prev[key].map(x=>x.id===id?{...x,...patch}:x)}));
 const remove=(key,id)=>setData(prev=>({...prev,[key]:prev[key].filter(x=>x.id!==id)}));
 const reset=()=>setData(initialData);
 return <HireTrackContext.Provider value={{data,setData,add,update,remove,reset}}>{children}</HireTrackContext.Provider>
}
export const useHireTrack=()=>useContext(HireTrackContext);