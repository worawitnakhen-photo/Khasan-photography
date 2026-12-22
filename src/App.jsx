import React, { useState, useEffect } from 'react'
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
  return <header className="header"><Link to="/" className="brand"><span>KHASAN</span><small>PHOTOGRAPHY</small></Link><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="เปิดเมนู">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}><a href="/#services" onClick={()=>setOpen(false)}>บริการ</a><a href="/#portfolio" onClick={()=>setOpen(false)}>ผลงาน</a><a href="/#contact" onClick={()=>setOpen(false)}>ติดต่อ</a><Link className="nav-cta" to="/admin" onClick={()=>setOpen(false)}>Admin</Link></nav></header>
}
function Footer(){return <footer className="footer" id="contact"><div><div className="brand footer-brand"><span>KHASAN</span><small>PHOTOGRAPHY</small></div><p>เก็บทุกความทรงจำ ให้เป็นภาพที่มีความหมาย</p></div><div className="socials"><a href="https://facebook.com/" target="_blank" rel="noreferrer"><Facebook/></a><a href="https://line.me/" target="_blank" rel="noreferrer"><MessageCircle/></a><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram/></a></div><small>© {new Date().getFullYear()} Khasan Photography. All rights reserved.</small></footer>}
function ContactButtons(){return <div className="contact-actions"><a className="button gold" href="https://line.me/" target="_blank" rel="noreferrer">ติดต่อผ่าน LINE <ArrowUpRight size={17}/></a><a className="button outline" href="https://facebook.com/" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={17}/></a></div>}
function PackageCard({item}) { return <article className="package-card"><Link to={`/p/${item.slug}`} className="package-image"><img src={item.cover || ''} alt={item.title}/><span>ดูรายละเอียด <ArrowUpRight size={16}/></span></Link><div className="package-info"><div className="eyebrow">{item.title}</div><h3>{item.subtitle}</h3><p className="price">฿{Number(item.price||0).toLocaleString('th-TH')} <small>{item.unit||'เริ่มต้น'}</small></p><Link className="text-link" to={`/p/${item.slug}`}>ดูแพ็กเกจ <ArrowUpRight size={16}/></Link></div></article> }
function Home() {
 const {packages,loading}=usePackages()
 return <><Header/><main><section className="hero"><img className="hero-bg" src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=2200&q=90" alt="Wedding photography"/><div className="hero-shade"/><div className="hero-content"><div className="eyebrow light">PHOTOGRAPHY • STORY • MEMORY</div><h1>เก็บทุกความทรงจำ<br/><em>ให้เป็นภาพที่มีความหมาย</em></h1><p>บันทึกเรื่องราวและช่วงเวลาสำคัญ ด้วยภาพถ่ายที่เล่าเรื่องราวแทนคำพูด</p><a className="button gold" href="#services">เลือกชมแพ็กเกจ <ArrowUpRight size={17}/></a></div><div className="hero-index">KHASAN PHOTOGRAPHY — THAILAND</div></section>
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
 if(!isConfigured)return <><Header/><div className="admin-wrap"><div className="admin-card"><ShieldCheck size={32}/><h1>ตั้งค่าระบบก่อนใช้งาน</h1><p>ยังไม่ได้เชื่อมต่อ Supabase กรุณาสร้างโปรเจกต์และใส่ค่า Environment Variables ตามคู่มือ README_TH.md ก่อนเข้าสู่ระบบ Admin</p></div></div><Footer/></>
 return <><Header/><main className="admin-wrap"><div className="admin-top"><div><div className="eyebrow">CONTENT MANAGEMENT</div><h1>จัดการเว็บไซต์</h1></div>{session&&<button className="button outline dark-outline" onClick={()=>supabase.auth.signOut()}><LogOut size={16}/> ออกจากระบบ</button>}</div>{notice&&<div className="notice">{notice}</div>}{!session?<form className="admin-card login-form" onSubmit={login}><ShieldCheck size={32}/><h2>Admin Login</h2><label>อีเมล<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>รหัสผ่าน<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="button gold" disabled={busy}>เข้าสู่ระบบ</button></form>:<><div className="admin-toolbar"><h2>แพ็กเกจทั้งหมด ({rows.length})</h2><button className="button gold" onClick={()=>setEditing({...blank})}><Plus size={17}/> เพิ่มแพ็กเกจ</button></div>
{editing&&<form className="editor" onSubmit={save}>
  <h2>{editing.id?'แก้ไขแพ็กเกจ':'เพิ่มแพ็กเกจใหม่'}</h2>

  <label>ชื่อแพ็กเกจ
    <input value={editing.title||''} onChange={e=>setEditing({...editing,title:e.target.value})} required/>
  </label>

  <label>ลิงก์แพ็กเกจ (Slug)
    <input value={editing.slug||''} onChange={e=>setEditing({...editing,slug:e.target.value})} required/>
  </label>

  <label>ชื่อรอง
    <input value={editing.subtitle||''} onChange={e=>setEditing({...editing,subtitle:e.target.value})}/>
  </label>

  <label>ราคา
    <input type="number" value={editing.price||''} onChange={e=>setEditing({...editing,price:e.target.value})} required/>
  </label>

  <label>หน่วยราคา
    <input value={editing.unit||''} onChange={e=>setEditing({...editing,unit:e.target.value})}/>
  </label>

  <label>รายละเอียด
    <textarea value={editing.description||''} onChange={e=>setEditing({...editing,description:e.target.value})}/>
  </label>

  <label>รายละเอียดเพิ่มเติม (แยกบรรทัดละ 1 รายการ)
    <textarea value={editing.featuresText||''} onChange={e=>setEditing({...editing,featuresText:e.target.value})}/>
  </label>

  <label>รูปภาพแพ็กเกจ
    <input type="file" accept="image/*" onChange={e=>upload(e.target.files?.[0])}/>
  </label>

  {editing.cover&&<img src={editing.cover} alt="ภาพแพ็กเกจ" style={{width:'200px',maxWidth:'100%',borderRadius:'8px'}}/>}

  <label>
    <input type="checkbox" checked={!!editing.active} onChange={e=>setEditing({...editing,active:e.target.checked})}/>
    เปิดแสดงแพ็กเกจบนเว็บไซต์
  </label>

  <div className="editor-actions">
    <button className="button gold" type="submit" disabled={busy}>
      {busy?'กำลังบันทึก...':'บันทึกแพ็กเกจ'}
    </button>
    <button className="button outline" type="button" onClick={()=>setEditing(null)}>
      ยกเลิก
    </button>
  </div>
</form>}

<div className="package-grid">
  {rows.map(r=><article className="package-card" key={r.id}>
    <div className="package-image">
      <img src={r.cover||''} alt={r.title||r.name}/>
    </div>
    <div className="package-info">
      <h3>{r.title||r.name}</h3>
      <p>{r.subtitle}</p>
      <p className="price">฿{Number(r.price||0).toLocaleString('th-TH')}</p>
      <button className="button outline" onClick={()=>setEditing({...blank,...r,title:r.title||r.name,featuresText:(r.features||[]).join('\n')})}>
        แก้ไข
      </button>
      <button className="button outline" onClick={()=>remove(r.id)}>
        ลบ
      </button>
    </div>
  </article>)}
</div>
</main>
<Footer/>
</>
}
   export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/p/:slug" element={<PackageDetail/>}/><Route path="/admin" element={<Admin/>}/></Routes>}
