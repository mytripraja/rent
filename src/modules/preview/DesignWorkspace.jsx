import React,{useEffect,useRef,useState} from 'react'
import {ScreenContext,destinations,homes} from './ScreenControls'
import './workspace.css'
const files=import.meta.glob('./frames/*.tsx',{eager:true})
const screens=Object.fromEntries(Object.entries(files).map(([key,m])=>[key.split('/').pop().replace('.tsx',''),m.default]))
function current() {
  try {
    const name = decodeURIComponent(location.hash.slice(1))
    return Object.hasOwn(screens, name + '1') ? name : 'Dashboard'
  } catch {
    return 'Dashboard'
  }
}
const money=n=>'₹'+n.toLocaleString('en-IN')
export default function DesignWorkspace(){
 const [page,setPage]=useState(current),[small,setSmall]=useState(matchMedia('(max-width:850px)').matches)
 const [dark,setDark]=useState(false),[modal,open]=useState(''),[query,setQuery]=useState(''),[filter,setFilter]=useState('')
 const [unit,selectUnit]=useState('F2'),[decisions,setDecisions]=useState({}),[manual,setManual]=useState(0),[form,setForm]=useState({})
 const [reason,setReason]=useState(''),[find,setFind]=useState(''),[notice,setNotice]=useState('')
 const dialog=useRef(null)
 const pendingUnits=['F2','F3','S1'].filter(h=>!decisions[h]),pending=pendingUnits.reduce((n,h)=>n+homes[h][1],0)
 const received=8500+manual+Object.entries(decisions).reduce((n,[h,status])=>n+(status==='Approved'?homes[h][1]:0),0)
 const amount=Number(String(form['Amount received']??'9500').replace(/[₹, ]/g,''))
 function go(name){open('');setFind('');setQuery('');setFilter('');if(current()===name)setPage(name);location.hash=encodeURIComponent(name)}
 useEffect(()=>{const hash=()=>{setPage(current());setQuery('');setFilter('');open('')}, media=matchMedia('(max-width:850px)'),resize=()=>setSmall(media.matches), keys=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();open('Search workspace')}}
 window.addEventListener('hashchange',hash);media.addEventListener('change',resize);window.addEventListener('keydown',keys)
 return ()=>{window.removeEventListener('hashchange',hash);media.removeEventListener('change',resize);window.removeEventListener('keydown',keys)}},[])
 useEffect(()=>{if(modal&&!dialog.current.open)dialog.current.showModal();if(!modal&&dialog.current.open)dialog.current.close()},[modal])
 useEffect(()=>{if(notice){const t=setTimeout(()=>setNotice(''),4000);return ()=>clearTimeout(t)}},[notice])
 function act(text,name,id){
   id=id||text.match(/\b([FS][1-3])\b/)?.[1]
   const nav=text.replace(/\s*[·]?\s*\d+$/,'').trim()
   if(name==='Navigation item'&&destinations[nav])return go(destinations[nav])
   if(/Profile|identity/.test(name)||/^More$/.test(text))return open('Workspace menu')
   if(name==='arrow-left'||/Back to edit|Cancel entry|^Cancel$/.test(text))return go(page==='Confirm'?'Manual':page==='Review'?'Approvals':'Dashboard')
   if(/Notifications|^bell$/.test(name)||/notice|announcement/i.test(text))return go('Notices')
   if(/Add tenant/i.test(text))return go('AddTenant')
   if(/Add house/i.test(text))return open('Add house')
   if(/review before recording/i.test(text)){if(!(amount>0&&amount<=9500-manual))return setNotice('Enter an amount within the outstanding S2 balance.');return go('Confirm')}
   if(/Confirm and record|Record payment now/i.test(text)){if(manual+amount>9500)return setNotice('The amount exceeds the outstanding balance.');setManual(manual+amount);setNotice('Sample manual receipt recorded.');return go('Dashboard')}
   if(/reject/i.test(text)&&page==='Review')return open('Reject submission')
   if(/Approve/.test(text)&&page==='Review')return open('Confirm approval')
   if(/Review entry|Queue record|Queue submission|Submission card|^Submission$/.test(name)||/review.*(rent payment|F[23]|S1)|^Review →/i.test(text)){selectUnit(id||pendingUnits[0]||'F2');setReason('');return go('Review')}
   if(/approve rent|approval|rent submissions/i.test(text))return go('Approvals')
   if(/manual|add payment/i.test(text))return go('Manual')
   if(/proof/i.test(text))return open('Payment proof')
   if(/House (record|ledger row)|Overdue/.test(name)&&id){selectUnit(id);return id==='F1'?go('House'):open('House details')}
   if(/report|history|view all|all payments/i.test(text))return go('History')
   if(/water|add bill/i.test(text))return go('Water')
   if(/electricity|EB bill/i.test(text))return go('Electricity')
   if(/maintenance|leak|view request/i.test(text))return go('Maintenance')
   if(/document|PDF/i.test(text))return go('Documents')
   if(/sign in/i.test(text)&&page==='SignIn')return open('Choose sample workspace')
   if(/Optional receipt/.test(name))return open('Attach receipt')
   if(destinations[text])return go(destinations[text])
   open(text||name)
 }
 const state={page,unit,decisions,received,pending,count:pendingUnits.length,amount,form,setForm,reason,setReason,query,setQuery,filter,setFilter,act,open}
 const useSmall=small||!screens[page+'0'],view=dark&&page==='Dashboard'?'Dark':page
 const Frame=screens[view+(useSmall?'1':'0')]
 const menu=modal==='Workspace menu'||modal==='Search workspace'||modal==='Choose sample workspace'
 const navList={'Owner dashboard':'Dashboard',Houses:'Houses','Tenant directory':'Tenants','Tenant home':'Tenant','Rent approvals':'Approvals','Manual payment':'Manual','Water bills':'Water','Electricity bills':'Electricity','Payment history':'History',Announcements:'Notices',Maintenance:'Maintenance',Documents:'Documents',Settings:'Settings','Sign in':'SignIn'}
 function decide(status){if(!decisions[unit])setDecisions({...decisions,[unit]:status});setNotice(unit+' submission '+status.toLowerCase()+'.');go('Approvals')}
 return <ScreenContext.Provider value={state}><main className={'rm-figma '+(dark?'rm-night ':'')+(useSmall?'rm-narrow':'rm-wide')} key={page}><Frame/></main>
 <dialog className="rm-sheet" ref={dialog} onClose={()=>open('')}><div className="rm-sheet-head"><h2>{modal}</h2><button aria-label="Close" onClick={()=>open('')}>×</button></div>
 {menu?<>{modal==='Search workspace'&&<input aria-label="Search workspace destinations" autoFocus placeholder="Search your workspace" value={find} onChange={e=>setFind(e.target.value)}/>}<div className="rm-options">{Object.entries(navList).filter(([label])=>label.toLowerCase().includes(find.toLowerCase())).map(([label,n])=><button key={label} onClick={()=>go(n)}>{label}</button>)}<button onClick={()=>{setDark(!dark);open('')}}>{dark?'Light':'Dark'} theme</button></div></>:modal==='Confirm approval'||modal==='Reject submission'?<><p>{unit} · {homes[unit][0]} · {money(homes[unit][1])}</p><p>This updates the sample ledger for this session.</p>{modal==='Reject submission'&&<textarea aria-label="Reason for rejection" placeholder="Reason shown to tenant" value={reason} onChange={e=>setReason(e.target.value)}/>}<button disabled={modal==='Reject submission'&&!reason.trim()} onClick={()=>decide(modal==='Reject submission'?'Rejected':'Approved')}>Confirm {modal==='Reject submission'?'rejection':'approval'}</button></>:modal==='House details'?<><p>{unit} · {homes[unit][0]}</p><p>{unit==='S3'?'Available to let':'Monthly rent '+money(homes[unit][1])}</p></>:modal==='Payment proof'?<><p>Fictional payment evidence · {unit}</p><strong>{money(homes[unit][1])}</strong><p>{unit==='F2'?'18 Oct 2026 · UPI · UTR 628410629031':'The design includes a proof image for F2 only.'}</p></>:modal==='Attach receipt'?<input aria-label="Choose receipt" type="file" accept="image/*,application/pdf"/>:<p>This control is shown in the design. Live account actions require the configured Rental Manager app.</p>}</dialog>
 {notice&&<div className="rm-feedback" role="status">{notice}</div>}</ScreenContext.Provider>
}
