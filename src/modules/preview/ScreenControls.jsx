import React,{createContext,useContext} from 'react'
export const ScreenContext=createContext(null)
export const destinations={Dashboard:'Dashboard',Houses:'Houses',Tenants:'Tenants','Rent Approvals':'Approvals',Approvals:'Approvals','Manual Payments':'Manual','Water Bills':'Water','EB Bills':'Electricity','Payment History':'History',Announcements:'Notices',Notices:'Notices',Maintenance:'Maintenance',Documents:'Documents',Reports:'History',Settings:'Settings',Home:'Tenant',Payments:'History',Bills:'Water'}
export const homes={F1:['Arun Kumar',8500],F2:['Priya Raman',9000],F3:['Karthik Selvan',8000],S1:['Meena Subramanian',10000],S2:['Ravi Krishnan',9500],S3:['Vacant',0]}
const money=n=>'₹'+n.toLocaleString('en-IN')
function clickable(props,fn,children,label){
  return <div {...props} role="button" tabIndex={0} aria-label={label} onClick={e=>{e.stopPropagation();fn()}} onKeyDown={e=>{if(e.currentTarget===e.target&&['Enter',' '].includes(e.key)){e.preventDefault();fn()}}}>{children}</div>
}
export function Region({children,caption='',field='',...props}){
 const s=useContext(ScreenContext), name=props['data-name'], text=caption.trim(), unit=text.match(/\b([FS][1-3])\b/)?.[1]
 const action=()=>s.act(text,name,unit)
 const row=/Submission$|House ledger row|House record$|Queue record|Submission card|Water allocation row|EB bill row|House allocation|Queue submission/.test(name)
 if(row && unit){
   const paid=s.decisions[unit], occupant=homes[unit]?.[0]||''
   const filter=s.filter.toLowerCase(), raw=text.toLowerCase()
   if(s.query && !(text+' '+occupant).toLowerCase().includes(s.query.toLowerCase()))return null
   if(s.page==='Houses' && ((filter.startsWith('vacant')&&unit!=='S3')||(filter.startsWith('occupied')&&unit==='S3')))return null
   if(s.page==='Approvals' && ((filter.startsWith('approved')&&paid!=='Approved')||(filter.startsWith('rejected')&&paid!=='Rejected')||(!/^(approved|rejected)/.test(filter)&&paid)))return null
   if(['Water','Electricity'].includes(s.page) && filter && !filter.startsWith('all') && !raw.includes(filter.replace(/\s*\d+$/,'')))return null
   return clickable(props,action,children,text)
 }
 if(name==='Workspace search')return clickable(props,()=>s.open('Search workspace'),children,'Search workspace')
 if(name==='Input'&&/search|find a house|find a tenant/i.test(field+' '+text)){
   return <label {...props}><input type="search" className="rm-screen-input" value={s.query} onChange={e=>s.setQuery(e.target.value)} aria-label={text} placeholder={text}/></label>
 }
 if(name==='Reason input')return <textarea {...props} aria-label="Rejection reason" value={s.reason} onChange={e=>s.setReason(e.target.value)}/>
 if(name==='Input'&&s.page==='Manual' && !/house|rent month/i.test(field)){
   return <label {...props}><input className="rm-screen-input" aria-label={field} value={s.form[field]??text} onChange={e=>s.setForm({...s.form,[field]:e.target.value})}/></label>
 }
 if(name==='Input'&&s.page==='SignIn')return <div {...props}><input className="rm-screen-input" type={text.includes('•')?'password':'text'} aria-label={text.includes('•')?'Password':'Email or phone'} placeholder={text} autoComplete="off"/></div>
 
 if(/^(Occupancy filter|Filter)$/.test(name))return <button {...props} type="button" data-selected={s.filter===text||undefined} onClick={()=>s.setFilter(text)}>{children}</button>
 if(/^(Button|Navigation item|Quick action|Action|Review entry|Workspace identity|Owner identity|Profile|Notifications|Task|Overdue alert|Overdue task|Activity|arrow-left|bell|Payment status filter|Optional receipt|Optional receipt attachment)$/.test(name))return clickable(props,action,children,text||name)
 if(name==='Fictional payment proof')return clickable(props,()=>s.open('Payment proof'),children,'View sample proof')
 return <div {...props}>{children}</div>
}
export function Copy({children,aggregateReceived,...props}){
 const s=useContext(ScreenContext), original=React.Children.toArray(children).join('').trim()
 let str=original
 if(s.page==='Review'&&s.unit!=='F2'){
   str=str.replaceAll('F2',s.unit).replaceAll('Priya Raman',homes[s.unit][0]).replaceAll('₹9,000',money(homes[s.unit][1])).replaceAll('628410629031','Sample reference unavailable')
 }
 if(s.page==='Confirm' && s.amount!==9500)str=str.replaceAll('₹9,500',money(s.amount))
 if(['Dashboard','Approvals','Houses','Manual','Confirm'].includes(s.page)){
   if(!/· Arun|F1 ·|September/.test(str)&&['₹36,500','₹8,500','₹27,000'].includes(str) && (props['data-node-id']||'').length && s.page!=='Houses'){
     if(str==='₹36,500')str=money(45000-s.received)
   }
   if(s.received!==8500||s.pending!==27000){
     str=str.replace(/₹36,500/g,money(45000-s.received)).replace(/₹27,000/g,money(s.pending)).replace(/\b19%/g,Math.round(s.received/450)+'%')
     str=str.replace(/3 (rent submissions|submissions|tenant submissions|pending)/g,s.count+' $1').replace(/Pending 3/,'Pending '+s.count).replace(/Approvals · 3/,'Approvals · '+s.count)
     if(original==='₹8,500'&&aggregateReceived)str=money(s.received)
   }
 }
 if((/[→↗]$/.test(str)||/^View (notice|request|report|all)/i.test(str))&&!str.includes('₹9,500 →'))return <button {...props} type="button" onClick={e=>{e.stopPropagation();s.act(str,'Link',e.currentTarget.closest('[data-name="Submission"],[data-name="Queue record"]')?.textContent.match(/\b([FS][1-3])\b/)?.[1])}}>{str}</button>
 return <p {...props}>{str||children}</p>
}
