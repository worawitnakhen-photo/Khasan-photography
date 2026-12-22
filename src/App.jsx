import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useParams } from 'react-router-dom'
import { Camera, Menu, X, ArrowUpRight, Instagram, Facebook, MessageCircle, ShieldCheck, Plus, Pencil, Trash2, LogOut, Upload, Image as ImageIcon } from 'lucide-react'
import { supabase, isConfigured } from './supabase'
import heroBanner from './ปกเฟซ2.jpg'
import logo from './LOGO ช่างภาพขาว.png'

const demoPackages = [
  { id:'demo-wedding', slug:'wedding', title:'Wedding', subtitle:'บันทึกทุกช่วงเวลาสำคัญของวันแต่งงาน', price:'4,990', unit:'เริ่มต้น', description:'บริการถ่ายภาพงานแต่งงาน เก็บภาพบรรยากาศ พิธีการ และช่วงเวลาสำคัญอย่างเป็นธรรมชาติ', features:['ช่างภาพ 1 คน','ถ่ายภาพต่อเนื่องตามแพ็กเกจ','คัดเลือกและปรับแต่งภาพ','ส่งไฟล์ภาพออนไลน์'], cover:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85', active:true },
  { id:'demo-ordination', slug:'ordination', title:'Ordination', subtitle:'เก็บภาพความทรงจำในวันอุปสมบท', price:'3,500', unit:'สอบถามรายละเอียด', description:'ถ่ายภาพพิธีอุปสมบทและบรรยากาศภายในงาน', features:['ช่างภาพ 1 คน','ภาพพิธีการและบรรยากาศ','คัดเลือกและปรับแต่งภาพ','ส่งไฟล์ภาพออนไลน์'], cover:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85', active:true },
  { id:'demo-graduation', slug:'graduation', title:'Graduation', subtitle:'ภาพแห่งความสำเร็จที่น่าจดจำ', price:'2,500', unit:'เริ่มต้น', description:'ถ่ายภาพรับปริญญา ทั้งภาพเดี่ยว ภาพครอบครัว และภาพบรรยากาศ', features:['ถ่ายภาพบุคคลและครอบครัว','แนะนำท่าโพส','คัดเลือกและปรับแต่งภาพ','ส่งไฟล์ภาพออนไลน์'], cover:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85', active:true },
  { id:'demo-portrait', slug:'portrait', title:'Portrait & Event', subtitle:'ภาพบุคคลและงานกิจกรรมทุกรูปแบบ', price:'500', unit:'ต่อชั่วโมง', description:'บริการถ่ายภาพบุคคล คาเฟ่ กิจกรรม และงานอีเวนต์', features:['ปรึกษารูปแบบการถ่ายภาพ','ถ่ายภาพตามเวลาที่จอง','คัดเลือกและปรับแต่งภาพ','ส่งไฟล์ภาพออนไลน์'], cover:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85', active:true }
]

function usePackages() {
  const [packages,setPackages] = useState(demoPackages)
  const [loading,setLoading] = useState(isConfigured)
  const refresh = async () => {
    if (!isConfigured) { setLoading(false); return }
    const {data,error} = await supabase.from('packages').select('*').eq('active',true).order('sort_order')
    if (!error && data?.length) setPackages(data)
    else if (!error) setPackages([])
    setLoading(false)
  }
  useEffect(()=>{ refresh() },[])
  return {packages,loading,refresh}
}

function Header() {
  const [open,setOpen] = useState(false)
  return <header className="header"><Link to="/" className="brand">
  <img src={logo} alt="KHASAN PHOTOGRAPHY" className="site-logo" />
</Link><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="เปิดเมนู">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}><a href="/#services" onClick={()=>setOpen(false)}>บริการ</a><a href="/#portfolio" onClick={()=>setOpen(false)}>ผลงาน</a><a href="/#contact" onClick={()=>setOpen(false)}>ติดต่อ</a><Link className="nav-cta" to="/admin" onClick={()=>setOpen(false)}>Admin</Link></nav></header>
}
function Footer(){return <footer className="footer" id="contact"><div><div className="brand footer-brand">
  <img src={logo} alt="KHASAN PHOTOGRAPHY" className="site-logo" />
</div><p>เก็บทุกความทรงจำ ให้เป็นภาพที่มีความหมาย</p></div><div className="socials"><a href="https://www.facebook.com/worawit.nakhen" target="_blank" rel="noreferrer"><Facebook/></a><a href="https://line.me/ti/p/UbjA1_tus3" target="_blank" rel="noreferrer"><MessageCircle/></a><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram/></a></div><small>© {new Date().getFullYear()} Khasan Photography. All rights reserved.</small></footer>}
function ContactButtons(){return <div className="contact-actions"><a className="button gold" href="https://line.me/ti/p/UbjA1_tus3" target="_blank" rel="noreferrer">ติดต่อผ่าน LINE <ArrowUpRight size={17}/></a><a className="button outline" href="https://www.facebook.com/worawit.nakhen" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={17}/></a></div>}
function PackageCard({item}) { return <article className="package-card"><Link to={`/p/${item.slug}`} className="package-image"><img src={item.cover || ''} alt={item.title}/><span>ดูรายละเอียด <ArrowUpRight size={16}/></span></Link><div className="package-info"><div className="eyebrow">{item.title}</div><h3>{item.subtitle}</h3><p className="price">฿{Number(item.price||0).toLocaleString('th-TH')} <small>{item.unit||'เริ่มต้น'}</small></p><Link className="text-link" to={`/p/${item.slug}`}>ดูแพ็กเกจ <ArrowUpRight size={16}/></Link></div></article> }
function Home() {
 const {packages,loading}=usePackages()
 return <><Header/><main><section className="hero"><img className="hero-bg" src={heroBanner} alt="Khasan Photography"/><div className="hero-shade"/><div className="hero-content"><div className="eyebrow light">PHOTOGRAPHY • STORY • MEMORY</div><h1>เก็บทุกความทรงจำ<br/><em>ให้เป็นภาพที่มีความหมาย</em></h1><p>บันทึกเรื่องราวและช่วงเวลาสำคัญ ด้วยภาพถ่ายที่เล่าเรื่องราวแทนคำพูด</p><a className="button gold" href="#services">เลือกชมแพ็กเกจ <ArrowUpRight size={17}/></a></div><div className="hero-index">KHASAN PHOTOGRAPHY — THAILAND</div></section>
 <section className="intro section"><div className="eyebrow">THE ART OF YOUR MOMENTS</div><h2>ทุกช่วงเวลา<br/><em>มีเรื่องราวที่ควรถูกจดจำ</em></h2><p>บริการถ่ายภาพงานพิธี งานแต่งงาน งานบวช รับปริญญา ภาพบุคคล และกิจกรรมพิเศษ ใส่ใจในทุกรายละเอียดตั้งแต่เริ่มต้นจนส่งมอบภาพ</p></section>
 <section className="section services" id="services"><div className="section-heading"><div><div className="eyebrow">OUR SERVICES</div><h2>แพ็กเกจถ่ายภาพ</h2></div><p>เลือกรูปแบบบริการที่เหมาะกับวันสำคัญของคุณ<br/>เปิดดูรายละเอียดและส่งลิงก์ให้คนในครอบครัวได้</p></div>{loading?<p>กำลังโหลดแพ็กเกจ...</p>:<div className="package-grid">{packages.map(p=><PackageCard key={p.id} item={p}/>)}</div>}</section>
 <section className="portfolio section" id="portfolio"><div className="section-heading"><div><div className="eyebrow">SELECTED WORKS</div><h2>ภาพถ่ายที่เล่าเรื่อง</h2></div><p>คัดสรรช่วงเวลาที่มีความหมาย<br/>และความทรงจำที่อยากเก็บไว้</p></div><div className="portfolio-grid"><img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85" alt="Wedding"/><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85" alt="Portrait"/><img src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85" alt="Wedding detail"/></div></section>
 <section className="contact-band"><div className="eyebrow light">LET'S MAKE MEMORIES</div><h2>มีวันสำคัญในใจแล้วหรือยัง?</h2><p>พูดคุยรายละเอียดและสอบถามคิวถ่ายภาพได้เลย</p><ContactButtons/></section></main><Footer/></>
}
function PackageDetail() {
 const {slug}=useParams(); const [item,setItem]=useState(null); const [loading,setLoading]=useState(true)
 useEffect(()=>{(async()=>{if(isConfigured){const {data}=await supabase.from('packages').select('*').eq('slug',slug).eq('active',true).maybeSingle();setItem(data)}else setItem(demoPackages.find(p=>p.slug===slug)||null);setLoading(false)})()},[slug])
 if(loading)return <div className="center-page">กำลังโหลด...</div>
 if(!item)return <><Header/><div className="center-page"><h2>ไม่พบแพ็กเกจนี้</h2><Link className="button gold" to="/">กลับหน้าแรก</Link></div><Footer/></>
 return <><Header/><main className="detail-page"><div className="detail-cover"><img src={item.cover} alt={item.title}/><div className="detail-cover-text"><div className="eyebrow light">{item.title}</div><h1>{item.subtitle}</h1></div></div><div className="detail-content"><div><div className="eyebrow">PACKAGE DETAILS</div><h2>รายละเอียดบริการ</h2><p>{item.description}</p><ul className="feature-list">{(item.features||[]).map((f,i)=><li key={i}>{f}</li>)}</ul></div><aside className="price-panel"><div className="eyebrow">PACKAGE PRICE</div><div className="detail-price">฿{Number(item.price||0).toLocaleString('th-TH')}</div><p>{item.unit||'เริ่มต้น'}</p><ContactButtons/><p className="small-note">สามารถสอบถามรายละเอียดเพิ่มเติมและตรวจสอบคิวว่างก่อนจองได้</p><button className="copy-link" onClick={()=>navigator.clipboard?.writeText(location.href)}>คัดลอกลิงก์แพ็กเกจ</button></aside></div></main><Footer/></>
}
function Admin() {
  const [session,setSession]=useState(null),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[rows,setRows]=useState([]),[editing,setEditing]=useState(null),[busy,setBusy]=useState(false),[notice,setNotice]=useState('')
 const blank={title:'',slug:'',subtitle:'',price:'',unit:'เริ่มต้น',description:'',featuresText:'',cover:'',active:true,sort_order:0}
 useEffect(()=>{if(!isConfigured)return;supabase.auth.getSession().then(({data})=>setSession(data.session));const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>subscription.unsubscribe()},[])
 const load=async()=>{if(!isConfigured)return;const {data,error}=await supabase.from('packages').select('*').order('sort_order');if(error)setNotice(error.message);else setRows(data||[])}
 useEffect(()=>{if(session)load()},[session])
 const login=async(e)=>{e.preventDefault();setBusy(true);const {error}=await supabase.auth.signInWithPassword({email,password});setNotice(error?.message||'เข้าสู่ระบบแล้ว');setBusy(false)}
 const save=async(e)=>{e.preventDefault();setBusy(true);const d={...editing,name:editing.title,price:Number(editing.price),features:(editing.featuresText||'').split('\n').map(x=>x.trim()).filter(Boolean)};delete d.featuresText;let result=editing.id?await supabase.from('packages').update(d).eq('id',editing.id):await supabase.from('packages').insert(d);setNotice(result.error?.message||'บันทึกข้อมูลเรียบร้อย');setEditing(null);await load();setBusy(false)}
 const remove=async(id)=>{if(!confirm('ยืนยันลบแพ็กเกจนี้?'))return;const {error}=await supabase.from('packages').delete().eq('id',id);setNotice(error?.message||'ลบเรียบร้อย');load()}
 const upload=async(file)=>{if(!file)return;setBusy(true);const ext=file.name.split('.').pop();const path=`${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;const {error}=await supabase.storage.from('package-images').upload(path,file,{upsert:false});if(error)setNotice(error.message);else{const {data}=supabase.storage.from('package-images').getPublicUrl(path);setEditing(v=>({...v,cover:data.publicUrl}));setNotice('อัปโหลดภาพแล้ว อย่าลืมกดบันทึกแพ็กเกจ')}setBusy(false)}
 if(!isConfigured)return <><Header/><div className="admin-wrap"><div className="admin-card"><ShieldCheck size={32}/><h1>ตั้งค่าระบบก่อนใช้งาน</h1><p>ยังไม่ได้เชื่อมต่อ Supabase กรุณาตั้งค่า Environment Variables ก่อนเข้าสู่ระบบ Admin</p></div></div><Footer/></>

return <><Header/><main className="admin-wrap">
<div className="admin-top">
  <div><div className="eyebrow">CONTENT MANAGEMENT</div><h1>จัดการเว็บไซต์</h1></div>
  {session&&<button className="button outline dark-outline" onClick={()=>supabase.auth.signOut()}><LogOut size={16}/> ออกจากระบบ</button>}
</div>
{notice&&<div className="notice">{notice}</div>}

{!session?<form className="admin-card login-form" onSubmit={login}>
  <ShieldCheck size={32}/><h2>Admin Login</h2>
  <label>อีเมล<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
  <label>รหัสผ่าน<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
  <button className="button gold" disabled={busy}>เข้าสู่ระบบ</button>
</form>:<>
  <div className="admin-toolbar">
    <h2>แพ็กเกจทั้งหมด ({rows.length})</h2>
    <button className="button gold" onClick={()=>setEditing({...blank})}><Plus size={17}/> เพิ่มแพ็กเกจ</button>
  </div>

  {editing&&<form className="editor" onSubmit={save}>
    <h2>{editing.id?'แก้ไขแพ็กเกจ':'เพิ่มแพ็กเกจใหม่'}</h2>
    <div className="form-grid">
      <label>ชื่อหมวดหมู่<input value={editing.title} onChange={e=>setEditing({...editing,title:e.target.value})} required/></label>
      <label>Slug สำหรับลิงก์<input value={editing.slug} onChange={e=>setEditing({...editing,slug:e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,'-')})} placeholder="wedding" required/><small>ลิงก์จะเป็น /p/slug</small></label>
      <label>หัวข้อแพ็กเกจ<input value={editing.subtitle} onChange={e=>setEditing({...editing,subtitle:e.target.value})} required/></label>
      <label>ราคา (บาท)<input type="number" value={editing.price} onChange={e=>setEditing({...editing,price:e.target.value})} required/></label>
      <label>หน่วยราคา<input value={editing.unit||''} onChange={e=>setEditing({...editing,unit:e.target.value})}/></label>
      <label>ลำดับการแสดง<input type="number" value={editing.sort_order||0} onChange={e=>setEditing({...editing,sort_order:Number(e.target.value)})}/></label>
      <label className="full">รายละเอียด<textarea rows="3" value={editing.description||''} onChange={e=>setEditing({...editing,description:e.target.value})}/></label>
      <label className="full">สิ่งที่ลูกค้าจะได้รับ (1 บรรทัดต่อ 1 รายการ)<textarea rows="4" value={editing.featuresText??(editing.features||[]).join('\n')} onChange={e=>setEditing({...editing,featuresText:e.target.value})}/></label>
      <label className="full">URL รูปหน้าปก<input value={editing.cover||''} onChange={e=>setEditing({...editing,cover:e.target.value})}/></label>
      <label className="full upload-label"><Upload size={17}/> อัปโหลดรูปภาพ<input type="file" accept="image/*" onChange={e=>upload(e.target.files?.[0])}/></label>
      <label className="check-label"><input type="checkbox" checked={editing.active!==false} onChange={e=>setEditing({...editing,active:e.target.checked})}/> เผยแพร่บนเว็บไซต์</label>
    </div>
    {editing.cover&&<img className="preview-image" src={editing.cover} alt="preview"/>}
    <div className="editor-actions">
      <button type="button" className="button outline dark-outline" onClick={()=>setEditing(null)}>ยกเลิก</button>
      <button className="button gold" disabled={busy}>บันทึก</button>
    </div>
  </form>}

  <div className="admin-list">
    {rows.map(row=><div className="admin-row" key={row.id}>
      <img src={row.cover} alt=""/>
      <div className="admin-row-info">
        <b>{row.title} — {row.subtitle}</b>
        <small>฿{Number(row.price).toLocaleString('th-TH')} · /p/{row.slug} · {row.active?'เผยแพร่':'ซ่อน'}</small>
        <Link to={`/p/${row.slug}`} target="_blank">เปิดหน้าลูกค้า <ArrowUpRight size={13}/></Link>
      </div>
      <button aria-label="แก้ไข" onClick={()=>setEditing({...row,featuresText:(row.features||[]).join('\n')})}><Pencil/></button>
      <button aria-label="ลบ" onClick={()=>remove(row.id)}><Trash2/></button>
    </div>)}
  </div>
</>}
</main><Footer/></>
}

export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/p/:slug" element={<PackageDetail/>}/><Route path="/admin" element={<Admin/>}/></Routes>}

