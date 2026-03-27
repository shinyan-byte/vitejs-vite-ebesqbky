import { useState } from "react";

// ═══════════════════════════════════════════════
// DESIGN TOKENS
// ═══════════════════════════════════════════════
const T = {
  paper:"#FAF8F4",paperDim:"#F2EFE9",ink:"#1C1917",inkLight:"#78716C",
  inkFaint:"#C4B9B0",line:"#E8E2DA",lineDark:"#D8D4CE",
  amber:"#C2621C",amberBg:"#FDF3EA",amberMid:"#E8A060",
  green:"#2D6A4F",greenBg:"#EAF4EF",
  red:"#B91C1C",redBg:"#FEF2F2",
  blue:"#1D4ED8",blueBg:"#EFF6FF",
  purple:"#6D28D9",purpleBg:"#F5F3FF",
  white:"#FFFFFF",
  sidebar:"#1C1917",
};

const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    ::-webkit-scrollbar{width:5px;height:5px}
    ::-webkit-scrollbar-thumb{background:#E8E2DA;border-radius:3px}
    body{font-family:'M PLUS Rounded 1c',sans-serif;background:#111110}
    button,input,textarea,select{font-family:'M PLUS Rounded 1c',sans-serif}
    @keyframes fu{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pop{0%{transform:scale(0.85);opacity:0}60%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}
    .fu{animation:fu 0.4s ease both}
    .fu1{animation:fu 0.4s 0.05s ease both}
    .fu2{animation:fu 0.4s 0.12s ease both}
    .fu3{animation:fu 0.4s 0.20s ease both}
    .fu4{animation:fu 0.4s 0.28s ease both}
    .pop{animation:pop 0.45s cubic-bezier(0.16,1,0.3,1) both}
  `}</style>
);

// ═══════════════════════════════════════════════
// 共通コンポーネント
// ═══════════════════════════════════════════════
const Logo = ({size=24,white:w=false})=>(
  <div style={{display:"flex",alignItems:"center",gap:7}}>
    <div style={{width:size,height:size,background:T.amber,borderRadius:size*0.28,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <span style={{fontSize:size*0.45,color:T.white,fontWeight:800}}>家</span>
    </div>
    <span style={{fontSize:size*0.7,fontWeight:800,color:w?"rgba(255,255,255,0.9)":T.ink}}>ielogi</span>
  </div>
);

const Btn=({children,onClick,v="primary",size="md",disabled,full,style:ex={}})=>{
  const vs={
    primary:{background:T.ink,color:T.white,border:"none"},
    amber:  {background:T.amber,color:T.white,border:"none"},
    ghost:  {background:"transparent",color:T.inkLight,border:"none"},
    outline:{background:"transparent",color:T.ink,border:`1.5px solid ${T.line}`},
    green:  {background:T.green,color:T.white,border:"none"},
    red:    {background:T.redBg,color:T.red,border:`1px solid ${T.red}22`},
  }[v];
  const ps={lg:"13px 26px",md:"9px 18px",sm:"6px 12px"}[size];
  const fs={lg:15,md:13,sm:11}[size];
  return <button onClick={onClick} disabled={disabled} style={{...vs,...ex,padding:ps,fontSize:fs,fontWeight:700,borderRadius:10,cursor:disabled?"default":"pointer",opacity:disabled?0.4:1,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,width:full?"100%":"auto",transition:"opacity 0.15s"}}>{children}</button>;
};

const Tag=({label,color=T.inkFaint,bg=T.paperDim,size=10})=>(
  <span style={{background:bg,color,borderRadius:5,padding:"2px 8px",fontSize:size,fontWeight:700}}>{label}</span>
);

const Field=({label,value,onChange,placeholder,type="text",note,required})=>(
  <div style={{marginBottom:16}}>
    {label&&<label style={{fontSize:11,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>
      {label}{required&&<span style={{color:T.red,marginLeft:3}}>*</span>}
    </label>}
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{width:"100%",padding:"10px 13px",borderRadius:9,border:`1.5px solid ${T.line}`,fontSize:14,color:T.ink,background:T.white,outline:"none"}}
      onFocus={e=>e.target.style.borderColor=T.ink}
      onBlur={e=>e.target.style.borderColor=T.line}/>
    {note&&<div style={{fontSize:11,color:T.inkFaint,marginTop:4,lineHeight:1.5}}>{note}</div>}
  </div>
);

const Card=({children,style:ex={}})=>(
  <div style={{background:T.white,borderRadius:16,border:`1px solid ${T.line}`,padding:"20px 22px",...ex}}>{children}</div>
);

const SectionHead=({title,sub,action})=>(
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
    <div>
      <div style={{fontSize:15,fontWeight:700,color:T.ink}}>{title}</div>
      {sub&&<div style={{fontSize:12,color:T.inkLight,marginTop:2}}>{sub}</div>}
    </div>
    {action}
  </div>
);

const StepDots=({current,total=9,size=6})=>(
  <div style={{display:"flex",gap:3}}>
    {Array.from({length:total},(_,i)=>i+1).map(i=>(
      <div key={i} style={{width:i===current?size*2.2:size,height:size,borderRadius:size/2,background:i<current?T.ink:i===current?T.amber:T.line,transition:"all 0.2s"}}/>
    ))}
  </div>
);

// ═══════════════════════════════════════════════
// デモナビゲーター
// ═══════════════════════════════════════════════
const SECTIONS = [
  {id:"lp",       label:"LP",          icon:"🌐", group:"公開"},
  {id:"signup",   label:"サインアップ", icon:"✍️", group:"公開"},
  {id:"onboard",  label:"オンボーディング",icon:"🚀",group:"公開"},
  {id:"admin",    label:"管理画面",     icon:"🖥",  group:"エージェント"},
  {id:"settings", label:"会社設定",     icon:"⚙️", group:"エージェント"},
  {id:"client",   label:"マイページ",   icon:"📱", group:"顧客"},
];

function DemoNav({current,setCurrent}){
  const groups=[...new Set(SECTIONS.map(s=>s.group))];
  return(
    <div style={{background:"rgba(255,255,255,0.05)",borderBottom:"1px solid rgba(255,255,255,0.08)",padding:"0 24px",display:"flex",alignItems:"center",gap:24,height:44,overflowX:"auto",flexShrink:0}}>
      <Logo size={20} white/>
      <div style={{width:1,height:20,background:"rgba(255,255,255,0.12)"}}/>
      {groups.map(g=>(
        <div key={g} style={{display:"flex",alignItems:"center",gap:4}}>
          <span style={{fontSize:10,color:"rgba(255,255,255,0.3)",marginRight:4}}>{g}</span>
          {SECTIONS.filter(s=>s.group===g).map(s=>(
            <button key={s.id} onClick={()=>setCurrent(s.id)} style={{
              background:current===s.id?"rgba(255,255,255,0.15)":"transparent",
              color:current===s.id?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.45)",
              border:current===s.id?"1px solid rgba(255,255,255,0.2)":"1px solid transparent",
              borderRadius:7,padding:"4px 12px",fontSize:12,fontWeight:current===s.id?700:400,
              cursor:"pointer",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:5,
            }}>
              <span style={{fontSize:13}}>{s.icon}</span>{s.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════
// 1. LP
// ═══════════════════════════════════════════════
function LP({go}){
  const [billing,setBilling]=useState("monthly");
  const plans=[
    {name:"Standard", price:{monthly:9800,yearly:8166},  agents:"10名まで",  highlight:false,
     features:["顧客数・ノート数 無制限","チーム管理・権限設定","診断機能すべて","Facilo連携","メール通知"]},
    {name:"Enterprise",price:{monthly:24800,yearly:20832},agents:"無制限",    highlight:true,
     features:["Standardの全機能","カスタムドメイン","専任サポート担当","利用状況レポート","請求書払い（ローンチ後）"]},
  ];
  return(
    <div style={{overflowY:"auto",height:"100%",background:T.white}}>
      {/* NAV */}
      <div style={{position:"sticky",top:0,background:"rgba(255,255,255,0.95)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${T.line}`,padding:"0 40px",height:56,display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:10}}>
        <Logo size={26}/>
        <div style={{display:"flex",gap:6}}>
          <Btn v="ghost" size="sm" onClick={()=>go("signup")}>ログイン</Btn>
          <Btn v="amber" size="sm" onClick={()=>go("signup")}>無料で始める</Btn>
        </div>
      </div>

      {/* HERO */}
      <div style={{padding:"80px 40px 60px",textAlign:"center",maxWidth:800,margin:"0 auto"}}>
        <div className="fu" style={{display:"inline-flex",alignItems:"center",gap:6,background:T.amberBg,borderRadius:20,padding:"5px 14px",marginBottom:20,border:`1px solid ${T.amber}33`}}>
          <span style={{fontSize:12}}>✨</span>
          <span style={{fontSize:12,fontWeight:700,color:T.amber}}>不動産エージェント向け 顧客体験ツール</span>
        </div>
        <div className="fu1" style={{fontSize:52,fontWeight:900,color:T.ink,lineHeight:1.15,marginBottom:20,letterSpacing:"-0.04em"}}>顧客体験で、<br/>差をつける。</div>
        <div className="fu2" style={{fontSize:17,color:T.inkLight,lineHeight:1.85,marginBottom:36}}>
          エージェントがノートを書いて送ると、顧客のスマホに届く。<br/>
          <strong style={{color:T.ink}}>ログイン不要・アプリDL不要</strong>の住宅購入伴走ツール。
        </div>
        <div className="fu3" style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
          <Btn v="amber" size="lg" onClick={()=>go("signup")}>14日間 無料で試す →</Btn>
          <Btn v="outline" size="lg" onClick={()=>go("client")}>デモを見る（顧客側）</Btn>
        </div>
        <div style={{marginTop:12,fontSize:12,color:T.inkFaint}}>クレジットカード不要 · いつでも解約可</div>
      </div>

      {/* PROBLEMS */}
      <div style={{background:T.paperDim,padding:"60px 40px"}}>
        <div style={{maxWidth:860,margin:"0 auto"}}>
          <div style={{fontSize:11,fontWeight:700,color:T.amber,letterSpacing:"0.1em",textAlign:"center",marginBottom:14}}>PROBLEM</div>
          <div style={{fontSize:28,fontWeight:800,color:T.ink,textAlign:"center",marginBottom:36,letterSpacing:"-0.02em"}}>こんな悩み、ありませんか？</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {[
              {e:"😓",t:"内見後に連絡が途絶える",s:"「検討します」の後、音沙汰がなくなる"},
              {e:"📝",t:"面談の内容が記録に残らない",s:"次回、また最初から確認する羽目に"},
              {e:"👫",t:"夫婦でバラバラのまま進む",s:"一方が乗り気、もう一方が不安のまま"},
            ].map(item=>(
              <Card key={item.t}>
                <div style={{fontSize:32,marginBottom:12}}>{item.e}</div>
                <div style={{fontSize:14,fontWeight:700,color:T.ink,marginBottom:6}}>{item.t}</div>
                <div style={{fontSize:12,color:T.inkLight,lineHeight:1.65}}>{item.s}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{padding:"60px 40px",maxWidth:860,margin:"0 auto"}}>
        <div style={{fontSize:11,fontWeight:700,color:T.amber,letterSpacing:"0.1em",textAlign:"center",marginBottom:14}}>SOLUTION</div>
        <div style={{fontSize:28,fontWeight:800,color:T.ink,textAlign:"center",marginBottom:48,letterSpacing:"-0.02em"}}>ielogiが解決する</div>
        {[
          {e:"🔗",t:"URLを送るだけ。アプリ不要。",d:"顧客はLINEでURLを受け取り、ブラウザで開くだけ。アプリのDLも会員登録も一切不要で、専用マイページが届きます。"},
          {e:"✉️",t:"ノートが顧客に届く。",d:"面談・内見後、エージェントが「決まったこと」「宿題」「ひとこと」をまとめて送信。顧客はリアクションやコメントで返信できます。"},
          {e:"✨",t:"診断で判断軸が見える化。",d:"条件・予算・ローン性格・住まいタイプの4診断。2人で答えると夫婦の意見の差分も一目でわかります。"},
        ].map((f,i)=>(
          <div key={f.t} style={{display:"flex",gap:28,alignItems:"flex-start",marginBottom:44,flexDirection:i%2===1?"row-reverse":"row"}}>
            <div style={{width:72,height:72,background:T.amberBg,borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:34}}>{f.e}</div>
            <div style={{flex:1,paddingTop:6}}>
              <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:8}}>{f.t}</div>
              <div style={{fontSize:14,color:T.inkLight,lineHeight:1.85}}>{f.d}</div>
            </div>
          </div>
        ))}
      </div>

      {/* PRICING */}
      <div style={{background:T.paperDim,padding:"60px 40px"}}>
        <div style={{maxWidth:700,margin:"0 auto"}}>
          <div style={{fontSize:11,fontWeight:700,color:T.amber,letterSpacing:"0.1em",textAlign:"center",marginBottom:14}}>PRICING</div>
          <div style={{fontSize:28,fontWeight:800,color:T.ink,textAlign:"center",marginBottom:8,letterSpacing:"-0.02em"}}>シンプルな料金体系</div>
          <div style={{fontSize:13,color:T.inkLight,textAlign:"center",marginBottom:28}}>14日間は無料。クレジットカード不要。</div>
          <div style={{display:"flex",justifyContent:"center",marginBottom:28}}>
            <div style={{background:T.white,borderRadius:10,padding:3,display:"flex",border:`1px solid ${T.line}`}}>
              {[{id:"monthly",l:"月払い"},{id:"yearly",l:"年払い（16%お得）"}].map(b=>(
                <button key={b.id} onClick={()=>setBilling(b.id)} style={{background:billing===b.id?T.ink:"transparent",color:billing===b.id?T.white:T.inkLight,border:"none",borderRadius:8,padding:"7px 16px",fontSize:12,fontWeight:billing===b.id?700:400,cursor:"pointer",fontFamily:"inherit"}}>
                  {b.l}
                </button>
              ))}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            {plans.map(p=>(
              <div key={p.name} style={{background:p.highlight?T.ink:T.white,borderRadius:20,padding:"26px 22px",border:`1px solid ${p.highlight?"transparent":T.line}`,position:"relative"}}>
                {p.highlight&&<div style={{position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:T.amber,color:T.white,borderRadius:20,padding:"3px 14px",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>✨ おすすめ</div>}
                <div style={{fontSize:16,fontWeight:800,color:p.highlight?T.white:T.ink,marginBottom:3}}>{p.name}</div>
                <div style={{fontSize:11,color:p.highlight?"rgba(255,255,255,0.4)":T.inkFaint,marginBottom:14}}>エージェント {p.agents}</div>
                <div style={{fontSize:32,fontWeight:900,color:p.highlight?T.white:T.ink,letterSpacing:"-0.03em",marginBottom:16}}>
                  ¥{p.price[billing].toLocaleString()}<span style={{fontSize:13,fontWeight:400,color:p.highlight?"rgba(255,255,255,0.4)":T.inkFaint}}>/月</span>
                </div>
                <div style={{height:1,background:p.highlight?"rgba(255,255,255,0.1)":T.line,marginBottom:16}}/>
                {p.features.map(f=>(
                  <div key={f} style={{display:"flex",gap:7,marginBottom:8,alignItems:"flex-start"}}>
                    <span style={{color:p.highlight?T.amberMid:T.green,fontWeight:700,fontSize:13,flexShrink:0}}>✓</span>
                    <span style={{fontSize:12,color:p.highlight?"rgba(255,255,255,0.75)":T.ink,lineHeight:1.4}}>{f}</span>
                  </div>
                ))}
                <button onClick={()=>go("signup")} style={{width:"100%",marginTop:18,background:p.highlight?T.amber:T.ink,color:T.white,border:"none",borderRadius:10,padding:"12px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  無料で始める
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{background:T.ink,padding:"64px 40px",textAlign:"center"}}>
        <div style={{fontSize:30,fontWeight:900,color:T.white,marginBottom:12,letterSpacing:"-0.02em"}}>まず、14日間 試してみてください。</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.45)",marginBottom:28}}>クレジットカード不要。いつでも解約できます。</div>
        <Btn v="amber" size="lg" onClick={()=>go("signup")}>無料で始める →</Btn>
      </div>

      <div style={{background:T.paperDim,padding:"20px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${T.line}`}}>
        <Logo size={20}/>
        <div style={{display:"flex",gap:20}}>{["利用規約","プライバシーポリシー","お問い合わせ"].map(l=><span key={l} style={{fontSize:12,color:T.inkLight,cursor:"pointer"}}>{l}</span>)}</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 2. サインアップ
// ═══════════════════════════════════════════════
function Signup({go}){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({company:"",name:"",email:"",password:""});
  const upd=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const steps=["会社情報","アカウント設定","完了"];
  return(
    <div style={{minHeight:"100%",background:T.paper,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 20px"}}>
      <div style={{marginBottom:28,cursor:"pointer"}} onClick={()=>go("lp")}><Logo size={28}/></div>
      <div style={{display:"flex",alignItems:"center",gap:0,marginBottom:28}}>
        {steps.map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center"}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:i+1<=step?T.ink:T.line,display:"flex",alignItems:"center",justifyContent:"center"}}>
                {i+1<step?<span style={{color:T.white,fontSize:10,fontWeight:700}}>✓</span>:<span style={{color:i+1===step?T.white:T.inkFaint,fontSize:10,fontWeight:700}}>{i+1}</span>}
              </div>
              <span style={{fontSize:9,color:i+1<=step?T.ink:T.inkFaint,fontWeight:i+1===step?700:400,whiteSpace:"nowrap"}}>{s}</span>
            </div>
            {i<steps.length-1&&<div style={{width:44,height:1,background:i+1<step?T.ink:T.line,margin:"0 6px",marginBottom:14}}/>}
          </div>
        ))}
      </div>
      <Card style={{width:"100%",maxWidth:440,boxShadow:"0 8px 32px rgba(0,0,0,0.06)"}}>
        {step===1&&<>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:4}}>会社情報を入力</div>
          <div style={{fontSize:13,color:T.inkLight,marginBottom:22}}>14日間無料。クレカ不要。</div>
          <Field label="会社名・屋号" value={form.company} onChange={upd("company")} placeholder="株式会社〇〇不動産" required/>
          <Field label="担当者名" value={form.name} onChange={upd("name")} placeholder="田中 一郎" required/>
          <Field label="メールアドレス" type="email" value={form.email} onChange={upd("email")} placeholder="taro@example.com" required/>
          <Btn v="primary" full size="lg" disabled={!form.company||!form.name||!form.email} onClick={()=>setStep(2)}>次へ →</Btn>
        </>}
        {step===2&&<>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:4}}>パスワードを設定</div>
          <div style={{fontSize:13,color:T.inkLight,marginBottom:22}}>{form.email}</div>
          <Field label="パスワード（8文字以上）" type="password" value={form.password} onChange={upd("password")} placeholder="••••••••" required/>
          <div style={{display:"flex",gap:8,marginTop:4,marginBottom:18}}>
            <input type="checkbox" id="ag" style={{marginTop:2,flexShrink:0}}/>
            <label htmlFor="ag" style={{fontSize:12,color:T.inkLight,lineHeight:1.6,cursor:"pointer"}}>
              <span style={{color:T.blue,textDecoration:"underline"}}>利用規約</span>および<span style={{color:T.blue,textDecoration:"underline"}}>プライバシーポリシー</span>に同意します
            </label>
          </div>
          <Btn v="amber" full size="lg" disabled={form.password.length<8} onClick={()=>setStep(3)}>アカウントを作成する 🎉</Btn>
          <button onClick={()=>setStep(1)} style={{background:"none",border:"none",color:T.inkLight,fontSize:12,marginTop:10,cursor:"pointer",display:"block",width:"100%",textAlign:"center",fontFamily:"inherit"}}>← 戻る</button>
        </>}
        {step===3&&<div style={{textAlign:"center",padding:"8px 0"}}>
          <div className="pop" style={{fontSize:56,marginBottom:14}}>🎉</div>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:6}}>登録完了！</div>
          <div style={{fontSize:13,color:T.inkLight,marginBottom:24}}>確認メールを送りました。</div>
          <Btn v="primary" full size="lg" onClick={()=>go("onboard")}>管理画面を開く →</Btn>
        </div>}
      </Card>
      <div style={{marginTop:14,fontSize:13,color:T.inkFaint}}>
        すでにアカウントをお持ちですか？{" "}
        <span style={{color:T.amber,fontWeight:700,cursor:"pointer"}} onClick={()=>go("admin")}>ログイン</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 3. オンボーディング
// ═══════════════════════════════════════════════
function Onboarding({go}){
  const [screen,setScreen]=useState(0);
  const [agentName,setAgentName]=useState("田中 一郎");
  const [greeting,setGreeting]=useState("");
  const [clientName,setClientName]=useState("");
  const [added,setAdded]=useState(false);
  const [agentMsg,setAgentMsg]=useState("");
  const [sent,setSent]=useState(false);
  const labels=["ようこそ","プロフィール","顧客登録","ノート作成","完了"];
  const PRESETS=["住宅購入のご不安や疑問、いつでもお気軽にご連絡ください。","家選びで迷ったときは、このページに気持ちを書いてみてください。","一緒に、しっくりくる家を見つけていきましょう。"];
  const HINTS=["今日のお話を聞いて、優先順位がとても明確だと感じました。","「住み替え前提」という視点を持てていることは大きな強みです。","ご不安なことを話してくださってありがとうございます。一つずつ整理していきますね。"];

  const Screen0=()=>(
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 40px",textAlign:"center"}}>
      <div className="pop" style={{fontSize:60,marginBottom:20}}>🎉</div>
      <div className="fu1" style={{fontSize:26,fontWeight:900,color:T.ink,marginBottom:10}}>登録完了！<br/>ようこそ。</div>
      <div className="fu2" style={{fontSize:14,color:T.inkLight,lineHeight:1.85,marginBottom:36}}>14日間、全機能を無料でお使いいただけます。<br/>まず<strong style={{color:T.ink}}>最初の顧客を登録</strong>するところから。</div>
      <div className="fu3"><Btn v="amber" size="lg" onClick={()=>setScreen(1)}>さっそく始める →</Btn></div>
      <div className="fu4" style={{marginTop:12,fontSize:12,color:T.inkFaint}}>所要時間：約5分</div>
    </div>
  );

  const Screen1=()=>(
    <div style={{flex:1,overflowY:"auto",padding:"28px 36px"}}>
      <div className="fu" style={{marginBottom:22}}>
        <div style={{fontSize:11,color:T.amber,fontWeight:700,letterSpacing:"0.08em",marginBottom:4}}>STEP 1 / 4</div>
        <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:4}}>プロフィールを設定しましょう</div>
        <div style={{fontSize:12,color:T.inkLight,lineHeight:1.7}}>顧客のノートに表示されます。丁寧に設定すると最初の印象が変わります。</div>
      </div>
      <Card style={{marginBottom:16}}>
        <Field label="エージェント名" value={agentName} onChange={e=>setAgentName(e.target.value)} required/>
        <div style={{marginBottom:12}}>
          <label style={{fontSize:11,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>ひとことメッセージ</label>
          <textarea value={greeting} onChange={e=>setGreeting(e.target.value)} rows={3} placeholder="例：住宅購入のご不安、いつでもご相談ください。"
            style={{width:"100%",padding:"10px 13px",borderRadius:9,border:`1.5px solid ${T.line}`,fontSize:14,color:T.ink,resize:"none",outline:"none",lineHeight:1.65}}/>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:5}}>
          {PRESETS.map((p,i)=>(
            <button key={i} onClick={()=>setGreeting(p)} style={{background:greeting===p?T.amberBg:"transparent",border:`1px solid ${greeting===p?T.amber:T.line}`,borderRadius:7,padding:"8px 12px",fontSize:12,color:greeting===p?T.amber:T.inkLight,cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>{p}</button>
          ))}
        </div>
      </Card>
      <div style={{background:T.ink,borderRadius:12,padding:"14px 16px",marginBottom:20}}>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginBottom:6}}>顧客側の見え方</div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,background:T.amber,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <span style={{fontSize:14,fontWeight:700,color:T.white}}>{agentName[0]||"？"}</span>
          </div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.75)",lineHeight:1.5}}>{greeting||"ひとことメッセージがここに表示されます"}</div>
        </div>
      </div>
      <Btn v="primary" full size="lg" disabled={!agentName.trim()} onClick={()=>setScreen(2)}>次へ →</Btn>
    </div>
  );

  const Screen2=()=>(
    <div style={{flex:1,overflowY:"auto",padding:"28px 36px"}}>
      {!added?<>
        <div className="fu" style={{marginBottom:20}}>
          <div style={{fontSize:11,color:T.amber,fontWeight:700,letterSpacing:"0.08em",marginBottom:4}}>STEP 2 / 4</div>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:4}}>最初の顧客を登録しましょう</div>
          <div style={{fontSize:12,color:T.inkLight,lineHeight:1.7}}>登録するとURLが発行されます。LINEで送るだけで完了です。</div>
        </div>
        <Card style={{marginBottom:14}}>
          <Field label="顧客名" value={clientName} onChange={e=>setClientName(e.target.value)} placeholder="山田 さくら" required/>
          <Btn v="amber" full size="lg" disabled={!clientName.trim()} onClick={()=>setAdded(true)}>顧客を追加してURLを発行する 🎉</Btn>
        </Card>
      </>:<>
        <div className="pop" style={{textAlign:"center",paddingTop:20}}>
          <div style={{fontSize:52,marginBottom:14}}>🎉</div>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:6}}>{clientName} さんの<br/>マイページができました</div>
          <div style={{fontSize:12,color:T.inkLight,marginBottom:20}}>URLをLINEで送ってください</div>
        </div>
        <Card style={{marginBottom:16}}>
          <div style={{fontSize:11,fontWeight:700,color:T.inkLight,marginBottom:6}}>マイページURL</div>
          <div style={{fontSize:13,color:T.ink,background:T.paperDim,borderRadius:8,padding:"10px 12px",marginBottom:10,wordBreak:"break-all"}}>https://ielogi.app/client/abc123</div>
          <Btn v="outline" size="sm">🔗 URLをコピーする</Btn>
        </Card>
        <div style={{background:T.amberBg,borderRadius:12,padding:"12px 14px",marginBottom:20,border:`1px solid ${T.amber}33`}}>
          <div style={{fontSize:11,fontWeight:700,color:T.amber,marginBottom:4}}>💡 送り方のヒント</div>
          <div style={{fontSize:12,color:T.ink,lineHeight:1.7}}>「こちらが専用のマイページです。ブックマークしておくといつでも確認できます 📱」</div>
        </div>
        <Btn v="amber" full size="lg" onClick={()=>setScreen(3)}>次のステップへ →</Btn>
      </>}
    </div>
  );

  const Screen3=()=>(
    <div style={{flex:1,overflowY:"auto",padding:"28px 36px"}}>
      {!sent?<>
        <div className="fu" style={{marginBottom:18}}>
          <div style={{fontSize:11,color:T.amber,fontWeight:700,letterSpacing:"0.08em",marginBottom:4}}>STEP 3 / 4</div>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:4}}>最初のノートを書いてみましょう</div>
          <div style={{fontSize:12,color:T.inkLight,lineHeight:1.7}}><strong style={{color:T.ink}}>「エージェントより」</strong>だけ書けば送れます。</div>
        </div>
        <div style={{background:`linear-gradient(135deg,${T.ink},#2C2420)`,borderRadius:14,padding:"16px",marginBottom:16}}>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginBottom:6}}>💡 なぜノートが大事か</div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.8)",lineHeight:1.8}}>内見後に連絡が途絶えることはよくあります。でも、ノートが届いていれば<span style={{color:T.amberMid}}>「ちゃんと見てくれている」</span>という印象が残ります。</div>
        </div>
        <Card style={{marginBottom:14}}>
          <div style={{fontSize:12,fontWeight:700,color:T.ink,marginBottom:8,display:"flex",alignItems:"center",gap:6}}>
            <div style={{width:18,height:18,background:T.paperDim,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800}}>A</div>
            エージェントより <span style={{color:T.red,fontWeight:700,fontSize:11}}>* 必須</span>
          </div>
          <textarea value={agentMsg} onChange={e=>setAgentMsg(e.target.value)} rows={4} placeholder="今日の面談を終えて、あなたが感じたことを書いてください。"
            style={{width:"100%",padding:"10px 13px",borderRadius:9,border:`1.5px solid ${agentMsg?T.ink:T.line}`,fontSize:13,color:T.ink,resize:"none",outline:"none",lineHeight:1.7,background:agentMsg?T.amberBg:T.white}}/>
          <div style={{display:"flex",flexDirection:"column",gap:4,marginTop:10}}>
            {HINTS.map((h,i)=>(
              <button key={i} onClick={()=>setAgentMsg(h)} style={{background:"transparent",border:`1px solid ${T.line}`,borderRadius:7,padding:"7px 11px",fontSize:11,color:T.inkLight,cursor:"pointer",textAlign:"left",fontFamily:"inherit",lineHeight:1.5}}>"{h}"</button>
            ))}
          </div>
        </Card>
        <Btn v={agentMsg.trim()?"amber":"outline"} full size="lg" disabled={!agentMsg.trim()} onClick={()=>setSent(true)}>顧客に送信する ✉️</Btn>
      </>:<>
        <div style={{textAlign:"center",paddingTop:20}}>
          <div className="pop" style={{fontSize:52,marginBottom:14}}>✉️</div>
          <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:6}}>ノートを送信しました</div>
          <div style={{fontSize:12,color:T.inkLight,marginBottom:24}}>顧客がリアクションやコメントをすると<br/>メールで通知されます</div>
          <div style={{background:T.paperDim,borderRadius:12,padding:"14px",marginBottom:20,textAlign:"left"}}>
            <div style={{fontSize:10,color:T.inkFaint,marginBottom:8}}>顧客側での見え方（イメージ）</div>
            <div style={{background:T.white,borderRadius:10,padding:"12px",border:`1px solid ${T.line}`}}>
              <div style={{background:T.white,borderRadius:8,padding:"9px 11px",borderLeft:`3px solid ${T.ink}`}}>
                <div style={{fontSize:9,color:T.inkFaint,marginBottom:3}}>エージェントより</div>
                <div style={{fontSize:12,color:T.ink,lineHeight:1.65}}>{agentMsg.slice(0,60)}{agentMsg.length>60?"…":""}</div>
              </div>
              <div style={{display:"flex",gap:5,marginTop:10}}>{["👍","💡","🙏"].map(e=><span key={e} style={{background:T.paperDim,borderRadius:20,padding:"3px 9px",fontSize:13}}>{e}</span>)}</div>
            </div>
          </div>
          <Btn v="amber" full size="lg" onClick={()=>setScreen(4)}>最後のステップへ →</Btn>
        </div>
      </>}
    </div>
  );

  const Screen4=()=>(
    <div style={{flex:1,overflowY:"auto"}}>
      <div style={{background:T.ink,padding:"32px 36px"}}>
        <div className="pop" style={{fontSize:48,textAlign:"center",marginBottom:14}}>🚀</div>
        <div style={{fontSize:22,fontWeight:900,color:T.white,textAlign:"center",marginBottom:8}}>準備完了です！</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.45)",textAlign:"center",lineHeight:1.7}}>ielogiが動き始めました。</div>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:16}}>
          {["✓  プロフィールを設定した","✓  最初の顧客を登録した","✓  最初のノートを送った"].map(i=>(
            <div key={i} style={{fontSize:13,color:T.amberMid,fontWeight:600}}>{i}</div>
          ))}
        </div>
      </div>
      <div style={{padding:"24px 36px"}}>
        {[
          {e:"👥",t:"担当顧客を全員登録する",s:"URLを送れば今すぐマイページが届きます",color:T.amber,bg:T.amberBg,badge:"おすすめ"},
          {e:"⚙️",t:"チームメンバーを招待する",s:"同僚もメールアドレスで招待できます",color:T.blue,bg:T.blueBg,badge:""},
          {e:"🔗",t:"Facilo URLを設定する",s:"顧客マイページに物件ボタンが追加されます",color:T.green,bg:T.greenBg,badge:""},
        ].map(a=>(
          <Card key={a.t} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
            <div style={{width:42,height:42,background:a.bg,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:20}}>{a.e}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                <span style={{fontSize:13,fontWeight:700,color:T.ink}}>{a.t}</span>
                {a.badge&&<Tag label={a.badge} color={a.color} bg={a.bg}/>}
              </div>
              <div style={{fontSize:11,color:T.inkLight}}>{a.s}</div>
            </div>
          </Card>
        ))}
        <div style={{background:T.amberBg,borderRadius:14,padding:"14px 16px",marginTop:8,border:`1px solid ${T.amber}33`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:T.amber}}>⏳ 無料トライアル中</div>
            <div style={{fontSize:11,color:T.inkLight}}>残り <strong style={{color:T.ink}}>14日</strong></div>
          </div>
          <Btn v="amber" size="sm">プランを選ぶ</Btn>
        </div>
        <Btn v="primary" full size="lg" style={{marginTop:16}} onClick={()=>go("admin")}>管理画面を使い始める →</Btn>
      </div>
    </div>
  );

  const STEPS_SCREENS=[Screen0,Screen1,Screen2,Screen3,Screen4];
  const Current=STEPS_SCREENS[screen];

  return(
    <div style={{height:"100%",display:"flex",flexDirection:"column"}}>
      {screen>0&&screen<4&&(
        <div style={{background:T.white,borderBottom:`1px solid ${T.line}`,padding:"14px 22px",flexShrink:0}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
            <Logo size={22}/><span style={{fontSize:11,color:T.inkFaint}}>ステップ {screen} / 4</span>
          </div>
          <div style={{display:"flex",gap:0}}>
            {labels.map((l,i)=>(
              <div key={l} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:i<screen?T.ink:i===screen?T.amber:T.line,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {i<screen?<span style={{color:T.white,fontSize:9,fontWeight:700}}>✓</span>:<span style={{fontSize:9,fontWeight:700,color:i===screen?T.white:T.inkFaint}}>{i+1}</span>}
                </div>
                <span style={{fontSize:8,color:i<=screen?T.ink:T.inkFaint,fontWeight:i===screen?700:400,textAlign:"center"}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <Current/>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 4. 管理画面
// ═══════════════════════════════════════════════
const CLIENTS_DATA=[
  {id:"abc123",name:"山田 さくら",kana:"ヤマダ サクラ",tag:"共働き・子育て中",step:4,budget:"5,500万円",area:"渋谷・目黒・世田谷",status:"active",lastAt:"3/24",unread:2},
  {id:"def456",name:"鈴木 健太",kana:"スズキ ケンタ",tag:"DINKS・資産形成",step:6,budget:"7,000万円",area:"港区・渋谷区",status:"active",lastAt:"3/22",unread:0},
  {id:"ghi789",name:"佐藤 みなみ",kana:"サトウ ミナミ",tag:"初回購入・情報収集中",step:2,budget:"未定",area:"未定",status:"new",lastAt:"3/20",unread:0},
  {id:"jkl012",name:"田中 誠",kana:"タナカ マコト",tag:"住み替え検討",step:9,budget:"6,500万円",area:"目黒区・世田谷区",status:"closing",lastAt:"3/26",unread:1},
];
const ST_MAP={"new":{l:"NEW",c:T.blue,bg:T.blueBg},"active":{l:"商談中",c:T.green,bg:T.greenBg},"closing":{l:"契約中",c:T.amber,bg:T.amberBg},"done":{l:"成約",c:T.inkLight,bg:T.paperDim}};
const STEP_NAMES=["","自己分析","疑問整理","初回面談","条件整理","予算設定","事前審査","内見","買付判断","契約決済"];

function Admin({go}){
  const [view,setView]=useState("dashboard");
  const [sel,setSel]=useState(null);
  const [noteMode,setNoteMode]=useState(false);

  const totalUnread=CLIENTS_DATA.reduce((s,c)=>s+c.unread,0);

  const Sidebar=()=>(
    <div style={{width:210,background:T.sidebar,display:"flex",flexDirection:"column",flexShrink:0,height:"100%"}}>
      <div style={{padding:"18px 16px 14px",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
        <Logo size={22} white/>
        <div style={{fontSize:9,color:"rgba(255,255,255,0.3)",marginTop:4,paddingLeft:30}}>エージェント管理画面</div>
      </div>
      <div style={{padding:"12px 10px",flex:1,display:"flex",flexDirection:"column",gap:2}}>
        {[{id:"dashboard",icon:"▦",label:"ダッシュボード"},{id:"clients",icon:"◉",label:"顧客一覧",badge:CLIENTS_DATA.length},{id:"new",icon:"+",label:"新規顧客を追加"}].map(item=>{
          const active=view===item.id||(view==="detail"&&item.id==="clients");
          return(
            <button key={item.id} onClick={()=>{setView(item.id);setNoteMode(false);}} style={{background:active?"rgba(255,255,255,0.12)":"transparent",border:"none",borderRadius:8,padding:"9px 10px",display:"flex",alignItems:"center",gap:9,cursor:"pointer",width:"100%"}}>
              <span style={{fontSize:14,color:active?T.white:"rgba(255,255,255,0.4)",width:16,textAlign:"center"}}>{item.icon}</span>
              <span style={{fontSize:12,fontWeight:active?700:400,color:active?T.white:"rgba(255,255,255,0.45)",flex:1,textAlign:"left"}}>{item.label}</span>
              {item.badge&&<span style={{background:"rgba(255,255,255,0.15)",color:T.white,borderRadius:10,padding:"1px 7px",fontSize:9,fontWeight:700}}>{item.badge}</span>}
            </button>
          );
        })}
        {totalUnread>0&&<div style={{margin:"10px 10px 0",background:T.redBg,borderRadius:10,padding:"10px 12px",border:`1px solid ${T.red}22`}}>
          <div style={{fontSize:10,color:T.red,fontWeight:700,marginBottom:2}}>💬 未読コメント</div>
          <div style={{fontSize:18,fontWeight:800,color:T.red}}>{totalUnread}<span style={{fontSize:10,fontWeight:400}}>件</span></div>
        </div>}
      </div>
      <div style={{padding:"12px 14px",borderTop:"1px solid rgba(255,255,255,0.08)",display:"flex",gap:8,alignItems:"center"}}>
        <div style={{width:28,height:28,background:"rgba(255,255,255,0.1)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontSize:14}}>🧑‍💼</span>
        </div>
        <div>
          <div style={{fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.7)"}}>田中 一郎</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",cursor:"pointer"}} onClick={()=>go("settings")}>⚙ 設定</div>
        </div>
      </div>
    </div>
  );

  const Dashboard=()=>(
    <div style={{flex:1,overflowY:"auto",padding:"28px 32px",background:T.paper}}>
      <div style={{fontSize:22,fontWeight:800,color:T.ink,marginBottom:6}}>ダッシュボード</div>
      <div style={{fontSize:12,color:T.inkLight,marginBottom:24}}>{new Date().toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"short"})}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:24}}>
        {[{l:"担当顧客数",v:CLIENTS_DATA.length+"名",c:T.ink},{l:"商談中",v:"2名",c:T.green},{l:"未読コメント",v:totalUnread+"件",c:totalUnread>0?T.red:T.inkFaint}].map(k=>(
          <Card key={k.l} style={{padding:"16px 18px"}}>
            <div style={{fontSize:10,color:T.inkLight,marginBottom:6}}>{k.l}</div>
            <div style={{fontSize:26,fontWeight:800,color:k.c,letterSpacing:"-0.04em"}}>{k.v}</div>
          </Card>
        ))}
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.line}`,display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:13,fontWeight:700,color:T.ink}}>顧客リスト</span>
          <span style={{fontSize:12,color:T.amber,cursor:"pointer",fontWeight:600}} onClick={()=>setView("clients")}>すべて見る →</span>
        </div>
        {CLIENTS_DATA.map((cl,i)=>{
          const st=ST_MAP[cl.status];
          return(
            <div key={cl.id} onClick={()=>{setSel(cl);setView("detail");}} style={{padding:"12px 18px",borderBottom:i<CLIENTS_DATA.length-1?`1px solid ${T.line}`:"none",display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}
              onMouseEnter={e=>e.currentTarget.style.background=T.paperDim}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{width:34,height:34,background:T.ink,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:T.white,fontSize:13,fontWeight:700}}>{cl.name[0]}</span>
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:13,fontWeight:700,color:T.ink}}>{cl.name}</span>
                  <Tag label={st.l} color={st.c} bg={st.bg}/>
                  {cl.unread>0&&<Tag label={`💬${cl.unread}`} color={T.red} bg={T.redBg}/>}
                </div>
                <div style={{fontSize:11,color:T.inkLight}}>{cl.tag} · STEP {cl.step}</div>
              </div>
              <StepDots current={cl.step}/>
            </div>
          );
        })}
      </Card>
    </div>
  );

  const ClientList=()=>(
    <div style={{flex:1,overflowY:"auto",padding:"28px 32px",background:T.paper}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:22}}>
        <div style={{fontSize:22,fontWeight:800,color:T.ink}}>顧客一覧</div>
        <Btn v="primary" size="sm" onClick={()=>setView("new")}>+ 新規顧客を追加</Btn>
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1.2fr 1fr 1.2fr 110px",padding:"10px 18px",background:T.paperDim,borderBottom:`1px solid ${T.line}`}}>
          {["顧客","ステップ","ステータス","予算・エリア",""].map(h=><span key={h} style={{fontSize:10,fontWeight:700,color:T.inkLight}}>{h}</span>)}
        </div>
        {CLIENTS_DATA.map((cl,i)=>{
          const st=ST_MAP[cl.status];
          return(
            <div key={cl.id} style={{display:"grid",gridTemplateColumns:"2fr 1.2fr 1fr 1.2fr 110px",padding:"12px 18px",borderBottom:i<CLIENTS_DATA.length-1?`1px solid ${T.line}`:"none",alignItems:"center",cursor:"pointer"}}
              onMouseEnter={e=>e.currentTarget.style.background=T.paperDim}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:30,height:30,background:T.ink,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{color:T.white,fontSize:12,fontWeight:700}}>{cl.name[0]}</span>
                </div>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:13,fontWeight:700,color:T.ink}}>{cl.name}</span>
                    {cl.unread>0&&<Tag label={`💬${cl.unread}`} color={T.red} bg={T.redBg}/>}
                  </div>
                  <div style={{fontSize:10,color:T.inkLight}}>{cl.tag}</div>
                </div>
              </div>
              <div>
                <div style={{fontSize:10,color:T.amber,fontWeight:700,marginBottom:3}}>STEP {cl.step}｜{STEP_NAMES[cl.step]}</div>
                <StepDots current={cl.step} size={5}/>
              </div>
              <Tag label={st.l} color={st.c} bg={st.bg}/>
              <div>
                <div style={{fontSize:12,color:T.ink}}>{cl.budget}</div>
                <div style={{fontSize:10,color:T.inkLight}}>{cl.area}</div>
              </div>
              <div style={{display:"flex",gap:5}}>
                <Btn v="primary" size="sm" onClick={()=>{setSel(cl);setView("detail");}}>詳細</Btn>
                <Btn v="outline" size="sm" style={{color:T.amber,borderColor:T.amber+"44",background:T.amberBg}} onClick={()=>{setSel(cl);setNoteMode(true);setView("detail");}}>✎</Btn>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );

  const Detail=()=>{
    const [tab,setTab]=useState(noteMode?"note":"notes");
    const [type,setType]=useState("meeting");
    const [noteStep,setNoteStep]=useState(sel?.step||1);
    const [title,setTitle]=useState("");
    const [agent,setAgent]=useState("");
    const cl=sel||CLIENTS_DATA[0];
    const NOTES_DATA=[
      {id:"n1",type:"meeting",step:3,title:"初回面談まとめ",date:"3/20",unread:false,comments:1},
      {id:"n2",type:"meeting",step:5,title:"資金計画の確認",date:"3/24",unread:true,comments:0},
    ];
    return(
      <div style={{flex:1,display:"flex",flexDirection:"column",background:T.paper,minHeight:0}}>
        <div style={{background:T.white,borderBottom:`1px solid ${T.line}`,padding:"16px 28px",flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <button onClick={()=>{setView("clients");setNoteMode(false);}} style={{background:T.paperDim,border:"none",borderRadius:7,padding:"6px 12px",fontSize:12,color:T.inkLight,cursor:"pointer"}}>← 一覧</button>
            <div style={{width:38,height:38,background:T.ink,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{color:T.white,fontSize:15,fontWeight:700}}>{cl.name[0]}</span>
            </div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:18,fontWeight:800,color:T.ink}}>{cl.name}</span>
                <Tag label={ST_MAP[cl.status].l} color={ST_MAP[cl.status].c} bg={ST_MAP[cl.status].bg}/>
              </div>
              <div style={{fontSize:11,color:T.inkLight}}>{cl.kana} · {cl.tag}</div>
            </div>
            <Btn v="primary" size="sm" onClick={()=>setTab("note")}>+ ノートを書く</Btn>
          </div>
          <div style={{display:"flex",gap:0}}>
            {[{id:"notes",l:"ノート"},{id:"note",l:"ノートを書く"},{id:"diag",l:"診断結果"},{id:"info",l:"基本情報"}].map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{background:"none",border:"none",cursor:"pointer",padding:"10px 14px",fontSize:12,fontWeight:tab===t.id?700:400,color:tab===t.id?T.ink:T.inkLight,borderBottom:`2px solid ${tab===t.id?T.amber:"transparent"}`,transition:"all 0.2s",fontFamily:"inherit"}}>
                {t.l}
              </button>
            ))}
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"20px 28px"}}>
          {tab==="notes"&&(
            <div>
              {NOTES_DATA.map(note=>(
                <Card key={note.id} style={{marginBottom:10,border:`1px solid ${note.unread?T.inkFaint:T.line}`}}>
                  <div style={{display:"flex",gap:6,marginBottom:8}}>
                    <Tag label={note.type==="meeting"?"面談":"内見"} color={T.amber} bg={T.amberBg}/>
                    <Tag label={`STEP ${note.step}`} color={T.inkFaint} bg={T.paperDim}/>
                    {note.unread&&<Tag label="未読コメントあり" color={T.red} bg={T.redBg}/>}
                    <span style={{fontSize:11,color:T.inkFaint,marginLeft:"auto"}}>{note.date}</span>
                  </div>
                  <div style={{fontSize:14,fontWeight:700,color:T.ink}}>{note.title}</div>
                  {note.comments>0&&<div style={{marginTop:8,fontSize:11,color:T.inkLight}}>💬 {note.comments}件のコメント</div>}
                </Card>
              ))}
            </div>
          )}
          {tab==="note"&&(
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:18}}>
                <div>
                  <label style={{fontSize:10,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>種類</label>
                  <div style={{display:"flex",gap:5}}>
                    {[{id:"meeting",l:"面談"},{id:"visit",l:"内見"}].map(t=>(
                      <button key={t.id} onClick={()=>setType(t.id)} style={{flex:1,padding:"8px",borderRadius:8,background:type===t.id?T.ink:"transparent",color:type===t.id?T.white:T.inkLight,border:type===t.id?"none":`1px solid ${T.line}`,fontSize:12,fontWeight:type===t.id?700:400,cursor:"pointer",fontFamily:"inherit"}}>
                        {t.l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{fontSize:10,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>ステップ</label>
                  <select value={noteStep} onChange={e=>setNoteStep(Number(e.target.value))} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.line}`,fontSize:12,color:T.ink,background:T.white,fontFamily:"inherit"}}>
                    {[1,2,3,4,5,6,7,8,9].map(s=><option key={s} value={s}>STEP {s}｜{STEP_NAMES[s]}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{fontSize:10,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>タイトル *</label>
                  <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="例：初回面談まとめ"
                    style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1.5px solid ${title?T.ink:T.line}`,fontSize:12,color:T.ink,outline:"none",fontFamily:"inherit"}}/>
                </div>
              </div>
              {[
                {key:"summary",icon:"≡",color:T.blue,label:"今日話したこと",ph:"1行ずつ入力（Enterで区切る）"},
                {key:"decided",icon:"✓",color:T.green,label:"決まったこと",ph:"1行ずつ入力（Enterで区切る）"},
                {key:"homework",icon:"!",color:T.amber,label:"宿題・確認事項",ph:"1行ずつ入力（Enterで区切る）"},
                {key:"agent",  icon:"A",color:T.ink,  label:"エージェントより ✳︎ 必須",ph:"顧客へのひとこと・気づき・次への橋渡し"},
              ].map(f=>(
                <div key={f.key} style={{marginBottom:14}}>
                  <label style={{fontSize:11,fontWeight:700,color:T.inkLight,display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
                    <span style={{width:17,height:17,background:T.paperDim,borderRadius:4,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:f.color}}>{f.icon}</span>
                    {f.label}
                  </label>
                  <textarea rows={f.key==="agent"?3:2} placeholder={f.ph}
                    onChange={e=>{if(f.key==="agent")setAgent(e.target.value);}}
                    style={{width:"100%",padding:"10px 12px",borderRadius:9,border:`1.5px solid ${T.line}`,fontSize:13,color:T.ink,resize:"none",outline:"none",lineHeight:1.65,fontFamily:"inherit"}}/>
                </div>
              ))}
              <Btn v={title&&agent?"amber":"outline"} full size="lg" disabled={!title||!agent}>顧客マイページに送信する →</Btn>
            </div>
          )}
          {tab==="diag"&&(
            <div>
              <Card style={{background:T.ink,marginBottom:14,padding:"18px 20px"}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",marginBottom:4}}>家選びタイプ</div>
                <div style={{fontSize:16,fontWeight:700,color:T.white}}>資産形成 × 住み替え思考型 🏙️</div>
              </Card>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <Card>
                  <div style={{fontSize:11,fontWeight:700,color:T.inkLight,marginBottom:10}}>🏠 お部屋探しの条件</div>
                  {[["エリア","渋谷・目黒・世田谷"],["広さ","50㎡以上"],["築年数","築20年以内"],["建物","マンション"]].map(([k,v])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${T.line}`}}>
                      <span style={{fontSize:12,color:T.inkLight}}>{k}</span>
                      <span style={{fontSize:12,fontWeight:600,color:T.ink}}>{v}</span>
                    </div>
                  ))}
                </Card>
                <Card>
                  <div style={{fontSize:11,fontWeight:700,color:T.inkLight,marginBottom:10}}>💰 資金計画</div>
                  {[["予算上限","5,500万円"],["頭金","500万円"],["借入可能額","4,800万円"],["月々返済","12.2万円"],["返済比率","22.4%"]].map(([k,v])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${T.line}`}}>
                      <span style={{fontSize:12,color:T.inkLight}}>{k}</span>
                      <span style={{fontSize:12,fontWeight:600,color:T.ink}}>{v}</span>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}
          {tab==="info"&&(
            <Card>
              {[["顧客名",cl.name],["ふりがな",cl.kana],["タグ",cl.tag],["予算",cl.budget],["エリア",cl.area],["マイページURL",`ielogi.app/client/${cl.id}`]].map(([k,v],i,arr)=>(
                <div key={k} style={{display:"flex",gap:16,padding:"11px 0",borderBottom:i<arr.length-1?`1px solid ${T.line}`:"none",alignItems:"center"}}>
                  <span style={{fontSize:12,color:T.inkLight,width:110,flexShrink:0}}>{k}</span>
                  <span style={{fontSize:13,color:T.ink,fontWeight:500,flex:1,wordBreak:"break-all"}}>{v}</span>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    );
  };

  const NewClient=()=>{
    const [name,setName]=useState("");
    const [done,setDone]=useState(false);
    if(done) return(
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px",textAlign:"center",background:T.paper}}>
        <div className="pop" style={{fontSize:56,marginBottom:16}}>🎉</div>
        <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:6}}>{name} さんを追加しました</div>
        <Card style={{width:"100%",maxWidth:460,marginTop:20,textAlign:"left",marginBottom:16}}>
          <div style={{fontSize:11,fontWeight:700,color:T.inkLight,marginBottom:6}}>マイページURL</div>
          <div style={{fontSize:13,color:T.ink,background:T.paperDim,borderRadius:8,padding:"10px 12px",marginBottom:10,wordBreak:"break-all"}}>https://ielogi.app/client/xyz789</div>
          <Btn v="outline" size="sm">🔗 URLをコピーしてLINEで送る</Btn>
        </Card>
        <Btn v="primary" onClick={()=>setView("clients")}>顧客一覧に戻る</Btn>
      </div>
    );
    return(
      <div style={{flex:1,overflowY:"auto",padding:"28px 32px",background:T.paper}}>
        <button onClick={()=>setView("clients")} style={{background:"none",border:"none",fontSize:12,color:T.inkLight,cursor:"pointer",marginBottom:16,fontFamily:"inherit"}}>← 一覧</button>
        <div style={{fontSize:22,fontWeight:800,color:T.ink,marginBottom:4}}>新規顧客を追加</div>
        <div style={{fontSize:13,color:T.inkLight,marginBottom:20}}>追加するとURLが自動発行されます</div>
        <Card style={{maxWidth:520}}>
          <Field label="顧客名" value={name} onChange={e=>setName(e.target.value)} placeholder="山田 さくら" required/>
          <Field label="ふりがな（任意）" value="" onChange={()=>{}} placeholder="ヤマダ サクラ"/>
          <Field label="タグ・メモ（任意）" value="" onChange={()=>{}} placeholder="例：共働き・子育て中"/>
          <Field label="予算目安（任意）" value="" onChange={()=>{}} placeholder="例：5,500万円"/>
          <Field label="希望エリア（任意）" value="" onChange={()=>{}} placeholder="例：渋谷・目黒・世田谷"/>
          <Field label="Facilo URL（任意）" value="" onChange={()=>{}} placeholder="https://facilo.jp/client/xxx"/>
          <div style={{marginBottom:18}}>
            <label style={{fontSize:10,fontWeight:700,color:T.inkLight,display:"block",marginBottom:5}}>開始ステップ</label>
            <select style={{width:"100%",padding:"9px 12px",borderRadius:9,border:`1px solid ${T.line}`,fontSize:13,color:T.ink,background:T.paperDim,fontFamily:"inherit"}}>
              {[1,2,3,4,5,6,7,8,9].map(s=><option key={s} value={s}>STEP {s}｜{STEP_NAMES[s]}</option>)}
            </select>
          </div>
          <Btn v="amber" full size="lg" disabled={!name.trim()} onClick={()=>setDone(true)}>顧客を作成してURLを発行する 🎉</Btn>
        </Card>
      </div>
    );
  };

  return(
    <div style={{height:"100%",display:"flex"}}>
      <Sidebar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {view==="dashboard"&&<Dashboard/>}
        {view==="clients"&&<ClientList/>}
        {view==="detail"&&<Detail/>}
        {view==="new"&&<NewClient/>}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 5. 設定画面
// ═══════════════════════════════════════════════
function Settings(){
  const [page,setPage]=useState("team");
  const [inviting,setInviting]=useState(false);
  const [billing,setBilling]=useState("monthly");
  const [notifyComment,setNC]=useState(true);
  const [notifyStep,setNS]=useState(true);
  const [digestFreq,setDF]=useState("daily");
  const [saved,setSaved]=useState("");
  const save=key=>{setSaved(key);setTimeout(()=>setSaved(""),2000);};

  const members=[
    {id:"u1",name:"田中 一郎",email:"tanaka@example.com",role:"company_admin",status:"active",lastAt:"本日",clients:25},
    {id:"u2",name:"佐藤 花子",email:"sato@example.com",role:"agent",status:"active",lastAt:"3/25",clients:12},
    {id:"u3",name:"山田 太郎",email:"yamada@example.com",role:"agent",status:"invited",lastAt:"—",clients:0},
  ];
  const RL={company_admin:{l:"管理者",c:T.amber,bg:T.amberBg},agent:{l:"エージェント",c:T.inkLight,bg:T.paperDim}};

  const Toggle=({checked,onChange})=>(
    <button onClick={()=>onChange(!checked)} style={{width:40,height:22,borderRadius:11,border:"none",cursor:"pointer",background:checked?T.ink:T.line,position:"relative",transition:"all 0.2s",flexShrink:0}}>
      <div style={{width:16,height:16,borderRadius:"50%",background:T.white,position:"absolute",top:3,left:checked?21:3,transition:"left 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"}}/>
    </button>
  );

  const NAV_ITEMS=[{id:"company",icon:"🏢",l:"会社情報"},{id:"team",icon:"👥",l:"チーム管理"},{id:"billing",icon:"💳",l:"プラン・請求"},{id:"integrations",icon:"🔗",l:"連携設定"},{id:"security",icon:"🔒",l:"セキュリティ"}];

  return(
    <div style={{height:"100%",display:"flex"}}>
      <div style={{width:200,background:T.white,borderRight:`1px solid ${T.line}`,display:"flex",flexDirection:"column",flexShrink:0,padding:"20px 10px"}}>
        <div style={{display:"flex",alignItems:"center",gap:7,padding:"0 8px",marginBottom:20}}><Logo size={22}/></div>
        <div style={{background:T.paperDim,borderRadius:9,padding:"9px 12px",marginBottom:18}}>
          <div style={{fontSize:9,color:T.inkFaint,marginBottom:2}}>現在の会社</div>
          <div style={{fontSize:12,fontWeight:700,color:T.ink}}>株式会社〇〇不動産</div>
          <div style={{fontSize:10,color:T.amber,fontWeight:600,marginTop:2}}>Standardプラン</div>
        </div>
        {NAV_ITEMS.map(item=>{
          const active=page===item.id;
          return(
            <button key={item.id} onClick={()=>setPage(item.id)} style={{background:active?T.amberBg:"transparent",border:"none",borderRadius:8,padding:"9px 10px",display:"flex",alignItems:"center",gap:8,cursor:"pointer",width:"100%",marginBottom:2}}>
              <span style={{fontSize:14}}>{item.icon}</span>
              <span style={{fontSize:12,fontWeight:active?700:400,color:active?T.amber:T.inkLight}}>{item.l}</span>
            </button>
          );
        })}
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{background:T.white,borderBottom:`1px solid ${T.line}`,padding:"16px 28px",flexShrink:0}}>
          <div style={{fontSize:18,fontWeight:800,color:T.ink}}>{NAV_ITEMS.find(n=>n.id===page)?.l}</div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"20px 28px",background:T.paper}}>

          {page==="company"&&(
            <div>
              <Card style={{marginBottom:16}}>
                <SectionHead title="会社の基本情報" sub="顧客マイページのヘッダーに使用されます"/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <Field label="会社名" value="株式会社〇〇不動産" onChange={()=>{}} required/>
                  <Field label="ふりがな" value="カブシキガイシャ〇〇フドウサン" onChange={()=>{}}/>
                  <Field label="住所" value="東京都渋谷区〇〇1-2-3" onChange={()=>{}}/>
                  <Field label="電話番号" value="03-0000-0000" onChange={()=>{}}/>
                  <div style={{gridColumn:"1/-1"}}><Field label="Webサイト" value="https://example-estate.com" onChange={()=>{}}/></div>
                </div>
                <Btn v="primary" onClick={()=>save("company")}>変更を保存する</Btn>
                {saved==="company"&&<span style={{fontSize:12,color:T.green,fontWeight:600,marginLeft:10}}>✓ 保存しました</span>}
              </Card>
            </div>
          )}

          {page==="team"&&(
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:16}}>
                {[{l:"メンバー数",v:`${members.filter(m=>m.status==="active").length}名 / 10名`,c:T.ink},{l:"招待中",v:"1名",c:T.blue},{l:"担当顧客合計",v:`${members.reduce((s,m)=>s+m.clients,0)}名`,c:T.green}].map(k=>(
                  <Card key={k.l} style={{padding:"14px 16px"}}>
                    <div style={{fontSize:10,color:T.inkLight,marginBottom:4}}>{k.l}</div>
                    <div style={{fontSize:20,fontWeight:800,color:k.c}}>{k.v}</div>
                  </Card>
                ))}
              </div>
              <Card style={{padding:0,overflow:"hidden",marginBottom:12}}>
                <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.line}`,display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:13,fontWeight:700,color:T.ink}}>メンバー一覧</span>
                  <Btn v="primary" size="sm" onClick={()=>setInviting(!inviting)}>+ メンバーを招待</Btn>
                </div>
                {inviting&&(
                  <div style={{padding:"14px 18px",background:T.amberBg,borderBottom:`1px solid ${T.line}`}}>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                      <input placeholder="メールアドレス" style={{flex:2,minWidth:180,padding:"8px 12px",borderRadius:8,border:`1px solid ${T.line}`,fontSize:13,fontFamily:"inherit",outline:"none"}}/>
                      <select style={{padding:"8px 10px",borderRadius:8,border:`1px solid ${T.line}`,fontSize:13,color:T.ink,fontFamily:"inherit"}}>
                        <option>エージェント</option><option>管理者</option>
                      </select>
                      <Btn v="amber" size="sm" onClick={()=>setInviting(false)}>送信する</Btn>
                      <Btn v="ghost" size="sm" onClick={()=>setInviting(false)}>キャンセル</Btn>
                    </div>
                  </div>
                )}
                <div style={{display:"grid",gridTemplateColumns:"2fr 1.2fr 1fr 80px",padding:"9px 18px",background:T.paperDim,borderBottom:`1px solid ${T.line}`}}>
                  {["名前・メール","役割","最終ログイン",""].map(h=><span key={h} style={{fontSize:10,fontWeight:700,color:T.inkFaint}}>{h}</span>)}
                </div>
                {members.map((m,i)=>(
                  <div key={m.id} style={{display:"grid",gridTemplateColumns:"2fr 1.2fr 1fr 80px",padding:"12px 18px",borderBottom:i<members.length-1?`1px solid ${T.line}`:"none",alignItems:"center"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div style={{width:30,height:30,background:m.status==="invited"?T.paperDim:T.ink,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        <span style={{color:T.white,fontSize:11,fontWeight:700}}>{m.name[0]}</span>
                      </div>
                      <div>
                        <div style={{display:"flex",alignItems:"center",gap:5}}>
                          <span style={{fontSize:12,fontWeight:600,color:T.ink}}>{m.name}</span>
                          {m.id==="u1"&&<Tag label="自分"/>}
                          {m.status==="invited"&&<Tag label="招待中" color={T.blue} bg={T.blueBg}/>}
                        </div>
                        <div style={{fontSize:10,color:T.inkFaint}}>{m.email}</div>
                      </div>
                    </div>
                    <Tag label={RL[m.role].l} color={RL[m.role].c} bg={RL[m.role].bg}/>
                    <span style={{fontSize:11,color:T.inkLight}}>{m.lastAt}</span>
                    <div>{m.id!=="u1"&&<span style={{fontSize:11,color:T.red,cursor:"pointer",fontWeight:600}}>削除</span>}</div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {page==="billing"&&(
            <div>
              <Card style={{background:T.ink,marginBottom:14,padding:"20px 22px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",marginBottom:4}}>契約中のプラン</div>
                    <div style={{fontSize:20,fontWeight:800,color:T.white}}>Standard</div>
                    <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:2}}>エージェント 10名まで · 顧客数無制限</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:28,fontWeight:900,color:T.amberMid}}>¥9,800<span style={{fontSize:12,fontWeight:400,color:"rgba(255,255,255,0.4)"}}>/月</span></div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",marginTop:2}}>次回更新：2026/04/01</div>
                  </div>
                </div>
              </Card>
              <Card style={{marginBottom:14}}>
                <SectionHead title="プランを変更する"/>
                <div style={{display:"flex",marginBottom:16}}>
                  {[{id:"monthly",l:"月払い"},{id:"yearly",l:"年払い（16%お得）"}].map(b=>(
                    <button key={b.id} onClick={()=>setBilling(b.id)} style={{background:billing===b.id?T.ink:"transparent",color:billing===b.id?T.white:T.inkLight,border:billing===b.id?"none":`1px solid ${T.line}`,borderRadius:8,padding:"7px 14px",fontSize:12,fontWeight:billing===b.id?700:400,cursor:"pointer",fontFamily:"inherit",marginRight:6}}>
                      {b.l}
                    </button>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  {[{name:"Standard",price:{monthly:9800,yearly:8166},agents:"10名まで",current:true},{name:"Enterprise",price:{monthly:24800,yearly:20832},agents:"無制限",current:false}].map(p=>(
                    <div key={p.name} style={{borderRadius:14,padding:"18px",border:`1.5px solid ${p.current?T.amber:T.line}`,background:p.current?T.amberBg:T.paper}}>
                      <div style={{fontSize:14,fontWeight:800,color:T.ink,marginBottom:2}}>{p.name}</div>
                      <div style={{fontSize:10,color:T.inkFaint,marginBottom:10}}>エージェント {p.agents}</div>
                      <div style={{fontSize:24,fontWeight:900,color:T.ink,marginBottom:10}}>¥{p.price[billing].toLocaleString()}<span style={{fontSize:11,color:T.inkFaint,fontWeight:400}}>/月</span></div>
                      <button disabled={p.current} style={{width:"100%",background:p.current?T.paperDim:T.ink,color:p.current?T.inkFaint:T.white,border:"none",borderRadius:8,padding:"9px",fontSize:12,fontWeight:700,cursor:p.current?"default":"pointer",fontFamily:"inherit"}}>
                        {p.current?"現在のプラン":"このプランに変更"}
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {page==="integrations"&&(
            <div>
              <Card style={{marginBottom:14}}>
                <SectionHead title="Facilo連携" sub="顧客マイページに「物件を見る」ボタンが表示されます"/>
                <Field label="会社共通のFacilo URL（全顧客のデフォルト）" value="https://facilo.jp/company/xxx" onChange={()=>{}} placeholder="https://facilo.jp/company/xxx" note="顧客ごとに個別URLを設定した場合はそちらが優先されます"/>
                <Btn v="primary" onClick={()=>save("facilo")}>保存する</Btn>
                {saved==="facilo"&&<span style={{fontSize:12,color:T.green,fontWeight:600,marginLeft:10}}>✓ 保存しました</span>}
              </Card>
              <Card style={{marginBottom:14}}>
                <SectionHead title="メール通知" sub="顧客のコメント・ステップ進行などをメールでお知らせします"/>
                <Field label="通知先メールアドレス" value="tanaka@example.com" onChange={()=>{}} required/>
                <Field label="CC（複数はカンマ区切り）" value="sato@example.com" onChange={()=>{}} note="チームリーダーにも同時に通知したい場合"/>
                <div style={{border:`1px solid ${T.line}`,borderRadius:12,overflow:"hidden",marginBottom:14}}>
                  {[{icon:"💬",l:"顧客がコメントを投稿したとき",checked:notifyComment,set:setNC},{icon:"📋",l:"顧客がステップを進めたとき",checked:notifyStep,set:setNS}].map((item,i,arr)=>(
                    <div key={item.l} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",borderBottom:i<arr.length-1?`1px solid ${T.line}`:"none"}}>
                      <span style={{fontSize:18}}>{item.icon}</span>
                      <span style={{flex:1,fontSize:13,fontWeight:500,color:T.ink}}>{item.l}</span>
                      <Toggle checked={item.checked} onChange={item.set}/>
                    </div>
                  ))}
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:11,fontWeight:700,color:T.inkLight,marginBottom:6}}>活動サマリーの配信頻度</div>
                  <div style={{display:"flex",gap:6}}>
                    {[{id:"daily",l:"毎日"},{id:"weekly",l:"週1回（月曜朝）"}].map(f=>(
                      <button key={f.id} onClick={()=>setDF(f.id)} style={{background:digestFreq===f.id?T.ink:"transparent",color:digestFreq===f.id?T.white:T.inkLight,border:`1px solid ${digestFreq===f.id?T.ink:T.line}`,borderRadius:8,padding:"6px 14px",fontSize:12,fontWeight:digestFreq===f.id?700:400,cursor:"pointer",fontFamily:"inherit"}}>
                        {f.l}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{display:"flex",gap:8}}>
                  <Btn v="primary" onClick={()=>save("notify")}>通知設定を保存する</Btn>
                  {saved==="notify"&&<span style={{fontSize:12,color:T.green,fontWeight:600,lineHeight:"36px"}}>✓ 保存しました</span>}
                  <Btn v="outline" size="sm">テスト送信</Btn>
                </div>
              </Card>
            </div>
          )}

          {page==="security"&&(
            <div>
              <Card style={{marginBottom:14}}>
                <SectionHead title="パスワード変更"/>
                <div style={{maxWidth:380}}>
                  <Field label="現在のパスワード" type="password" value="" onChange={()=>{}} placeholder="••••••••"/>
                  <Field label="新しいパスワード（8文字以上）" type="password" value="" onChange={()=>{}} placeholder="••••••••"/>
                  <Field label="確認" type="password" value="" onChange={()=>{}} placeholder="••••••••"/>
                  <Btn v="primary">パスワードを変更する</Btn>
                </div>
              </Card>
              <Card style={{background:T.redBg,border:`1px solid ${T.red}22`}}>
                <div style={{fontSize:13,fontWeight:700,color:T.red,marginBottom:4}}>会社アカウントを削除する</div>
                <div style={{fontSize:12,color:T.inkLight,marginBottom:12}}>削除するとすべてのデータが90日後に完全に消去されます。</div>
                <Btn v="red" size="sm">アカウントを削除する</Btn>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// 6. 顧客マイページ
// ═══════════════════════════════════════════════
function ClientPage(){
  const [tab,setTab]=useState("home");
  const STEP_NAMES_C=["","自己分析","疑問整理","初回面談","条件整理","予算設定","事前審査","内見","買付判断","契約決済"];
  const [checked,setChk]=useState({"1-0":true,"1-1":true,"1-2":true,"2-0":true,"2-1":true,"2-2":true,"3-0":true,"3-1":true,"3-2":true,"4-0":true});
  const [cur,setCur]=useState(4);
  const [noteOpen,setNoteOpen]=useState(null);
  const [picker,setPicker]=useState(false);
  const [comment,setComment]=useState("");
  const [quizId,setQuizId]=useState(null);
  const [quizQ,setQuizQ]=useState(0);
  const [quizAns,setQuizAns]=useState({});
  const [quizDone,setQuizDone]=useState(false);
  const STEPS_C=[
    {id:1,e:"🪞",name:"自己分析",desc:"何のために買うかを言葉にする",tasks:["家族の優先順位を話し合う","理想の暮らしを書き出す","イエロジ診断を受ける"]},
    {id:2,e:"🤔",name:"疑問整理",desc:"わからないことを全部出し切る",tasks:["わからないことをリストアップ","不安を書き出す","聞きたいことをまとめる"]},
    {id:3,e:"💬",name:"初回面談",desc:"エージェントと方向性を確認する",tasks:["診断結果を手元に用意する","疑問リストを共有する","面談ノートを確認する"]},
    {id:4,e:"📌",name:"条件整理",desc:"絶対条件と妥協できる条件を仕分ける",tasks:["絶対条件を3つに絞る","妥協できる条件を仕分ける","エリア・沿線を絞る"]},
    {id:5,e:"💴",name:"予算設定",desc:"無理なく払える数字を確定させる",tasks:["世帯年収・手取りを整理","頭金の額を決める","月々の上限返済額を決める"]},
    {id:6,e:"🏦",name:"事前審査",desc:"借りられる金額を銀行に確かめる",tasks:["源泉徴収票を用意する","仮物件を選ぶ","複数の銀行に申請する"]},
    {id:7,e:"🚪",name:"内見",desc:"候補物件を実際に体で確かめる",tasks:["内見リストを作る","現地で確かめる","内見ノートを確認する"]},
    {id:8,e:"⚖️",name:"買付判断",desc:"迷いを整理して答えを出す",tasks:["迷いを全部書き出す","エージェントと言語化する","買付書を提出する"]},
    {id:9,e:"🎉",name:"契約・決済",desc:"いよいよ自分の家になる",tasks:["重要事項説明を聞く","売買契約書に署名する","鍵を受け取る 🎉"]},
  ];
  const NOTES_C=[
    {id:"n1",step:3,date:"3月20日",type:"meeting",title:"初回面談まとめ",agentWords:"お二人の優先順位が「資産性 > エリア > 広さ」で揃っていたのが印象的でした。住み替え前提なら都心の中古マンションが特に向いています。次回は具体的な数字の話に入りましょう。",decided:["エリアは渋谷・目黒・世田谷","予算上限5,500万円"],homework:["源泉徴収票を用意する","ペアローンを検討する"],reactions:[{e:"👍",n:1,mine:true},{e:"🙏",n:1,mine:true}],comments:[{agent:false,text:"ペアローンについて夫婦で話してみます！"},{agent:true,text:"育休中の審査は次回しっかり説明しますね。"}],unread:false},
    {id:"n2",step:5,date:"3月24日",type:"meeting",title:"資金計画の確認",agentWords:"頭金を抑えて手元資金を厚くする判断は正解です。育休・教育費の増加を考えると、手元の余裕はローン金利の節約より価値があります。",decided:["頭金500万円で進める","変動金利で申請"],homework:["源泉徴収票を提出する","マイナンバーカードのコピーを用意"],reactions:[{e:"👍",n:1,mine:true},{e:"💡",n:1,mine:true}],comments:[],unread:true},
  ];
  const QUIZZES_C=[
    {id:"conditions",e:"🏠",t:"条件診断",s:"2人で答えて意見の差分を確認",color:T.blue,qs:[{e:"📍",q:"理想のエリアは？",opts:["都心","準都心","郊外でもOK","こだわらない"]},{e:"📐",q:"広さへのこだわりは？",opts:["コンパクト","普通","広め","こだわらない"]},{e:"📈",q:"資産性の重視度は？",opts:["最重視","重視する","ある程度","気にしない"]}]},
    {id:"budget",e:"💰",t:"予算診断",s:"年収・家族構成から予算を算出",color:T.green,qs:[{e:"💼",q:"本人の年収は？",opts:["300万円未満","300〜500万円","500〜800万円","800万円以上"]},{e:"🏡",q:"いまの家賃は？",opts:["〜8万円","8〜13万円","13〜18万円","18万円以上"]},{e:"💰",q:"使える自己資金は？",opts:["〜200万円","200〜500万円","500〜1,000万円","1,000万円以上"]}]},
    {id:"loan",e:"🏦",t:"ローン性格診断",s:"固定か変動か、性格から診断",color:T.purple,qs:[{e:"⚖️",q:"リスクへのスタンスは？",opts:["安心重視（固定向き）","バランス重視","コスト重視（変動向き）"]},{e:"📅",q:"保有期間の予定は？",opts:["〜10年（住み替え前提）","10〜20年","20年以上"]},{e:"📈",q:"将来の収入見通しは？",opts:["上がりそう","ほぼ変わらない","一時的に下がる可能性あり"]}]},
    {id:"type",e:"🏢",t:"住まいタイプ診断",s:"マンションか戸建てか",color:T.amber,qs:[{e:"🌆",q:"理想の暮らしは？",opts:["都心でコンパクトに","郊外でゆったり","どちらでも"]},{e:"📈",q:"資産性への考えは？",opts:["流動性重視","土地を持ちたい","どちらでも"]},{e:"🔧",q:"維持管理の手間は？",opts:["管理組合に任せたい","自分でカスタマイズ","どちらでも"]}]},
  ];
  const unread=NOTES_C.filter(n=>n.unread).length;
  const step=STEPS_C[cur-1];
  const presets=step.tasks.map((t,i)=>({id:`${cur}-${i}`,text:t}));
  const presetDone=presets.filter(t=>checked[t.id]).length;
  const allDone=presetDone===presets.length;

  const QDATA=quizId?QUIZZES_C.find(q=>q.id===quizId):null;
  const QQ=QDATA?QDATA.qs[quizQ]:null;

  const BottomNav=()=>(
    <div style={{height:68,background:T.white,borderTop:`1px solid ${T.line}`,display:"flex",alignItems:"center",justifyContent:"space-around",paddingBottom:6,flexShrink:0}}>
      {[{id:"home",e:"🏠",l:"ホーム"},{id:"steps",e:"📋",l:"ステップ"},{id:"logs",e:"✉️",l:`ノート`,badge:unread},{id:"quiz",e:"✨",l:"診断"}].map(t=>{
        const active=tab===t.id;
        return(
          <button key={t.id} onClick={()=>{setTab(t.id);setNoteOpen(null);setQuizId(null);}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"4px 12px",position:"relative"}}>
            {t.badge>0&&<div style={{position:"absolute",top:2,right:6,width:8,height:8,background:T.red,borderRadius:"50%"}}/>}
            <span style={{fontSize:18,opacity:active?1:0.35,lineHeight:1}}>{t.e}</span>
            <span style={{fontSize:9,fontWeight:active?700:400,color:active?T.ink:T.inkLight}}>{t.l}</span>
            <div style={{width:3,height:3,borderRadius:"50%",background:active?T.amber:"transparent"}}/>
          </button>
        );
      })}
    </div>
  );

  return(
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:T.paper}}>
      {/* Status bar */}
      <div style={{height:42,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 18px",background:T.white,borderBottom:`1px solid ${T.line}`,flexShrink:0}}>
        <span style={{fontSize:13,fontWeight:700,color:T.ink}}>9:41</span>
        <span style={{fontSize:10,color:T.inkFaint}}>ielogi.app</span>
        <span style={{fontSize:11,color:T.inkLight}}>●●●</span>
      </div>

      <div style={{flex:1,overflowY:"hidden",display:"flex",flexDirection:"column",minHeight:0}}>
        {/* HOME */}
        {tab==="home"&&(
          <div style={{flex:1,overflowY:"auto",background:T.paper}}>
            <div style={{background:T.white,padding:"16px 18px 12px",borderBottom:`1px solid ${T.line}`}}>
              <div style={{fontSize:11,color:T.inkLight,marginBottom:2}}>こんにちは 👋</div>
              <div style={{fontSize:20,fontWeight:800,color:T.ink,marginBottom:10}}>さくら さん</div>
              <div style={{display:"flex",alignItems:"center",gap:9,padding:"10px 0",borderTop:`1px solid ${T.line}`}}>
                <div style={{width:32,height:32,background:T.amberBg,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:16}}>{step.e}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10,color:T.amber,fontWeight:700,marginBottom:1}}>STEP {cur} / 9</div>
                  <div style={{fontSize:13,fontWeight:700,color:T.ink}}>{step.name}</div>
                </div>
                <StepDots current={cur}/>
              </div>
            </div>
            <div style={{padding:"12px 16px",display:"flex",flexDirection:"column",gap:10}}>
              {/* Facilo */}
              <a href="#" style={{display:"flex",alignItems:"center",gap:12,background:T.white,borderRadius:16,border:`1px solid ${T.line}`,padding:"14px 16px",textDecoration:"none",cursor:"pointer"}}>
                <div style={{width:40,height:40,background:T.blueBg,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:20}}>🏘️</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10,color:T.inkFaint,marginBottom:2}}>候補物件はこちら</div>
                  <div style={{fontSize:14,fontWeight:700,color:T.ink}}>物件提案ページを見る</div>
                  <div style={{fontSize:11,color:T.inkLight}}>Faciloでエージェントから提案中</div>
                </div>
                <div style={{width:28,height:28,background:T.ink,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{color:T.white,fontSize:13,fontWeight:700}}>→</span>
                </div>
              </a>
              {/* 未読ノート */}
              {NOTES_C.filter(n=>n.unread)[0]&&(
                <div onClick={()=>{setNoteOpen(NOTES_C.filter(n=>n.unread)[0]);setTab("logs");}} style={{background:`linear-gradient(135deg,${T.ink},#2C2420)`,borderRadius:16,padding:"18px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:10,right:12,width:8,height:8,background:T.red,borderRadius:"50%"}}/>
                  <div style={{fontSize:10,color:"rgba(255,255,255,0.4)",marginBottom:6}}>✉️ 新しいノートが届いています</div>
                  <div style={{fontSize:14,fontWeight:700,color:T.white,marginBottom:5}}>資金計画の確認</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.55)",lineHeight:1.6,marginBottom:12}}>頭金を抑えて手元資金を厚くする判断は…</div>
                  <div style={{display:"inline-flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.12)",borderRadius:20,padding:"5px 12px"}}>
                    <span style={{fontSize:11,fontWeight:700,color:T.white}}>読む →</span>
                  </div>
                </div>
              )}
              {/* 条件 */}
              <Card style={{padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <span style={{fontSize:13,fontWeight:700,color:T.ink}}>🏠 お部屋の条件</span>
                  <span style={{fontSize:11,color:T.amber,fontWeight:600,cursor:"pointer"}}>見直す</span>
                </div>
                {[["渋谷・目黒・世田谷"],["50㎡以上"],["築20年以内"],["マンション"],["学区","ペット可"]].flat().map((v,i)=>(
                  <span key={i} style={{display:"inline-block",background:T.paperDim,color:T.inkLight,borderRadius:20,padding:"3px 10px",fontSize:11,marginRight:5,marginBottom:4}}>{v}</span>
                ))}
              </Card>
              {/* 資金 */}
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"12px 16px 10px",display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:13,fontWeight:700,color:T.ink}}>💰 資金計画</span>
                  <span style={{fontSize:11,color:T.amber,fontWeight:600,cursor:"pointer"}}>見直す</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:1,background:T.line}}>
                  {[{l:"購入予算",v:"5,500万円"},{l:"月々返済",v:"12.2万円",n:"変動0.4%・35年"}].map(item=>(
                    <div key={item.l} style={{background:T.white,padding:"12px 14px"}}>
                      <div style={{fontSize:10,color:T.inkLight,marginBottom:3}}>{item.l}</div>
                      <div style={{fontSize:18,fontWeight:800,color:T.ink}}>{item.v}</div>
                      {item.n&&<div style={{fontSize:9,color:T.inkFaint,marginTop:1}}>{item.n}</div>}
                    </div>
                  ))}
                </div>
                <div style={{padding:"10px 14px",display:"flex",flexDirection:"column",gap:6}}>
                  {[{l:"借入可能額（審査3.0%）",v:"4,800万円"},{l:"返済比率",v:"22.4%",tag:"余裕あり",tc:T.green},{l:"家賃との差額",v:"月3.8万円↓"},{l:"住宅ローン控除",v:"最大336万円"}].map(row=>(
                    <div key={row.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:`1px solid ${T.line}`}}>
                      <span style={{fontSize:11,color:T.inkLight}}>{row.l}</span>
                      <div style={{display:"flex",alignItems:"center",gap:5}}>
                        <span style={{fontSize:12,fontWeight:700,color:T.ink}}>{row.v}</span>
                        {row.tag&&<Tag label={row.tag} color={row.tc} bg={T.greenBg}/>}
                      </div>
                    </div>
                  ))}
                  <div style={{background:T.paperDim,borderRadius:7,padding:"6px 10px"}}><span style={{fontSize:10,color:T.inkFaint,lineHeight:1.5}}>※ 参考概算。詳細はエージェントと確認ください。</span></div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* STEPS */}
        {tab==="steps"&&(
          <div style={{flex:1,display:"flex",flexDirection:"column",minHeight:0}}>
            <div style={{background:T.white,borderBottom:`1px solid ${T.line}`,flexShrink:0}}>
              <div style={{padding:"12px 18px 8px",display:"flex",alignItems:"flex-end",gap:8}}>
                <div style={{display:"flex",alignItems:"baseline",gap:5}}>
                  <span style={{fontSize:38,fontWeight:900,color:T.ink,lineHeight:1,letterSpacing:"-0.05em"}}>{String(cur).padStart(2,"0")}</span>
                  <span style={{fontSize:10,color:T.inkFaint,marginBottom:3}}>/ 09</span>
                </div>
                <div style={{paddingBottom:3}}>
                  <div style={{fontSize:16,fontWeight:700,color:T.ink}}>{step.name}</div>
                  <div style={{fontSize:10,color:T.inkLight}}>{step.desc}</div>
                </div>
                <span style={{marginLeft:"auto",fontSize:24,paddingBottom:2}}>{step.e}</span>
              </div>
              <div style={{height:3,background:T.line,margin:"0 18px",borderRadius:2,overflow:"hidden"}}>
                <div style={{width:`${(cur/9)*100}%`,height:"100%",background:`linear-gradient(90deg,${T.ink},${T.amber})`,borderRadius:2}}/>
              </div>
              <div style={{display:"flex",gap:5,overflowX:"auto",padding:"8px 18px 12px",scrollbarWidth:"none"}}>
                {STEPS_C.map(s=>{
                  const active=s.id===cur,done=s.id<cur;
                  return(
                    <button key={s.id} onClick={()=>setCur(s.id)} style={{flexShrink:0,background:active?T.ink:"transparent",color:active?T.white:done?T.muted:T.inkLight,border:active?"none":`1px solid ${T.line}`,borderRadius:20,padding:"5px 11px",fontSize:10,fontWeight:active?700:400,cursor:"pointer",fontFamily:"inherit",textDecoration:done?"line-through":"none"}}>
                      {done&&"✓ "}{s.e} {s.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"16px 18px 24px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                <div style={{display:"flex",alignItems:"center",gap:7}}>
                  <span style={{fontSize:12,fontWeight:600,color:T.inkLight}}>タスク</span>
                  <span style={{fontSize:11,color:T.inkFaint}}>{presetDone}/{presets.length}</span>
                </div>
              </div>
              <Card style={{padding:0,overflow:"hidden",marginBottom:16}}>
                {presets.map((task,i)=>{
                  const done=checked[task.id];
                  return(
                    <div key={task.id} style={{display:"flex",alignItems:"center",gap:11,padding:"13px 14px",borderBottom:i<presets.length-1?`1px solid ${T.line}`:"none",transition:"background 0.15s",background:done?"transparent":"transparent"}}>
                      <button onClick={()=>setChk(p=>({...p,[task.id]:!p[task.id]}))} style={{background:"none",border:"none",padding:0,cursor:"pointer",flexShrink:0}}>
                        <div style={{width:22,height:22,borderRadius:6,border:done?"none":`1.5px solid ${T.inkFaint}`,background:done?T.ink:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s"}}>
                          {done&&<span style={{color:T.white,fontSize:11,fontWeight:700}}>✓</span>}
                        </div>
                      </button>
                      <span style={{flex:1,fontSize:13,color:done?T.inkFaint:T.ink,textDecoration:done?"line-through":"none",lineHeight:1.4}}>{task.text}</span>
                    </div>
                  );
                })}
              </Card>
              <button disabled={!allDone} style={{width:"100%",background:allDone?T.ink:T.line,color:T.white,border:"none",borderRadius:13,padding:"15px",fontSize:14,fontWeight:700,cursor:allDone?"pointer":"default",transition:"all 0.3s",fontFamily:"inherit"}}>
                {allDone?`STEP ${cur+1}へ進む →`:`あと ${presets.length-presetDone} 件のタスクが残っています`}
              </button>
            </div>
          </div>
        )}

        {/* LOGS */}
        {tab==="logs"&&!noteOpen&&(
          <div style={{flex:1,overflowY:"auto",padding:"16px 16px 24px",background:T.paper}}>
            <div style={{background:T.white,padding:"14px 16px 12px",borderRadius:14,border:`1px solid ${T.line}`,marginBottom:8}}>
              <div style={{fontSize:18,fontWeight:800,color:T.ink,marginBottom:4}}>✉️ ノート</div>
              <div style={{fontSize:12,color:T.inkLight}}>{unread>0&&<span style={{color:T.red,fontWeight:600}}>{unread}件の未読があります。</span>} リアクションやコメントができます。</div>
            </div>
            {[...NOTES_C].reverse().map(note=>(
              <button key={note.id} onClick={()=>setNoteOpen(note)} style={{width:"100%",background:T.white,border:`1px solid ${note.unread?T.inkFaint:T.line}`,borderRadius:16,padding:"14px",textAlign:"left",cursor:"pointer",marginBottom:8,position:"relative",fontFamily:"inherit"}}>
                {note.unread&&<div style={{position:"absolute",top:12,right:12,width:7,height:7,background:T.red,borderRadius:"50%"}}/>}
                <div style={{display:"flex",gap:5,marginBottom:8}}>
                  <Tag label={note.type==="meeting"?"面談":"内見"} color={T.amber} bg={T.amberBg}/>
                  <Tag label={`STEP ${note.step}`}/>
                  <span style={{fontSize:10,color:T.inkFaint,marginLeft:"auto"}}>{note.date}</span>
                </div>
                <div style={{fontSize:14,fontWeight:700,color:T.ink,marginBottom:5}}>{note.title}</div>
                <div style={{fontSize:11,color:T.inkLight,lineHeight:1.5}}>{note.agentWords.slice(0,55)}…</div>
                <div style={{display:"flex",gap:5,marginTop:8}}>
                  {note.reactions.filter(r=>r.n>0).map(r=>(
                    <span key={r.e} style={{background:r.mine?T.ink:T.paperDim,color:r.mine?T.white:T.ink,borderRadius:20,padding:"2px 8px",fontSize:12}}>{r.e} {r.n}</span>
                  ))}
                  {note.comments.length>0&&<span style={{background:T.paperDim,borderRadius:20,padding:"2px 8px",fontSize:11,color:T.inkLight}}>💬 {note.comments.length}</span>}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* NOTE DETAIL */}
        {tab==="logs"&&noteOpen&&(
          <div style={{flex:1,display:"flex",flexDirection:"column",minHeight:0}}>
            <div style={{background:T.white,borderBottom:`1px solid ${T.line}`,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
              <button onClick={()=>setNoteOpen(null)} style={{background:T.paperDim,border:"none",width:30,height:30,borderRadius:8,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontSize:14,color:T.ink}}>←</span>
              </button>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:700,color:T.ink}}>{noteOpen.title}</div>
                <div style={{fontSize:10,color:T.inkFaint}}>{noteOpen.date}</div>
              </div>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
              <Card style={{marginBottom:12}}>
                <div style={{display:"flex",alignItems:"flex-start",gap:0}}>
                  <div style={{width:4,background:T.ink,borderRadius:2,alignSelf:"stretch",marginRight:12,flexShrink:0}}/>
                  <div>
                    <div style={{fontSize:10,color:T.inkFaint,marginBottom:5}}>エージェントより</div>
                    <div style={{fontSize:13,color:T.ink,lineHeight:1.8}}>{noteOpen.agentWords}</div>
                  </div>
                </div>
              </Card>
              {noteOpen.decided?.length>0&&(
                <div style={{background:T.greenBg,borderRadius:12,padding:"12px 14px",marginBottom:10,border:`1px solid ${T.green}22`}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.green,marginBottom:7}}>✓ 決まったこと</div>
                  {noteOpen.decided.map((d,i)=>(
                    <div key={i} style={{display:"flex",gap:6,padding:"5px 0",borderBottom:i<noteOpen.decided.length-1?`1px solid ${T.green}22`:"none"}}>
                      <span style={{color:T.green,fontSize:12}}>✓</span><span style={{fontSize:13,color:T.ink,lineHeight:1.5}}>{d}</span>
                    </div>
                  ))}
                </div>
              )}
              {noteOpen.homework?.length>0&&(
                <div style={{background:T.amberBg,borderRadius:12,padding:"12px 14px",marginBottom:10,border:`1px solid ${T.amber}33`}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.amber,marginBottom:7}}>! 宿題・確認事項</div>
                  {noteOpen.homework.map((h,i)=>(
                    <div key={i} style={{display:"flex",gap:6,padding:"5px 0",borderBottom:i<noteOpen.homework.length-1?`1px solid ${T.amber}22`:"none"}}>
                      <span style={{color:T.amber,fontSize:12}}>→</span><span style={{fontSize:13,color:T.ink,lineHeight:1.5}}>{h}</span>
                    </div>
                  ))}
                </div>
              )}
              {/* リアクション */}
              <Card style={{marginBottom:12,padding:"12px 14px"}}>
                <div style={{fontSize:10,fontWeight:600,color:T.inkFaint,marginBottom:8}}>リアクション</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                  {(noteOpen.reactions.length>0?noteOpen.reactions:[{e:"👍",n:0,mine:false},{e:"❤️",n:0,mine:false},{e:"💡",n:0,mine:false}]).map(r=>(
                    <button key={r.e} style={{background:r.mine?T.ink:T.white,color:r.mine?T.white:T.ink,border:`1px solid ${r.mine?T.ink:T.line}`,borderRadius:20,padding:"5px 11px",fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",gap:3,fontFamily:"inherit"}}>
                      {r.e}{r.n>0&&<span style={{fontSize:11,fontWeight:700}}>{r.n}</span>}
                    </button>
                  ))}
                  <button onClick={()=>setPicker(!picker)} style={{background:T.paperDim,border:"none",borderRadius:20,padding:"5px 10px",fontSize:14,cursor:"pointer"}}>
                    {picker?"×":"＋"}
                  </button>
                </div>
                {picker&&(
                  <div style={{display:"flex",gap:5,marginTop:8,flexWrap:"wrap"}}>
                    {["👍","❤️","💡","🤔","🙏","😊","🎉","🔥"].map(e=>(
                      <button key={e} onClick={()=>setPicker(false)} style={{background:T.white,border:`1px solid ${T.line}`,borderRadius:8,padding:"5px 7px",fontSize:17,cursor:"pointer",fontFamily:"inherit"}}>{e}</button>
                    ))}
                  </div>
                )}
              </Card>
              {/* コメント */}
              <div style={{marginBottom:70}}>
                <div style={{fontSize:10,fontWeight:600,color:T.inkFaint,marginBottom:10}}>コメント {noteOpen.comments.length>0&&`(${noteOpen.comments.length})`}</div>
                {noteOpen.comments.length===0&&<div style={{textAlign:"center",padding:"16px",color:T.inkFaint,fontSize:12}}>💬 コメントを送ってみましょう</div>}
                {noteOpen.comments.map((c,i)=>(
                  <div key={i} style={{display:"flex",gap:8,marginBottom:10,flexDirection:c.agent?"row":"row-reverse"}}>
                    <div style={{width:27,height:27,borderRadius:8,background:c.agent?T.ink:T.paperDim,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <span style={{fontSize:11}}>{c.agent?"🧑‍💼":"👤"}</span>
                    </div>
                    <div style={{maxWidth:"76%"}}>
                      <div style={{fontSize:9,color:T.inkFaint,marginBottom:2,textAlign:c.agent?"left":"right"}}>{c.agent?"エージェント":"匿名"}</div>
                      <div style={{background:c.agent?T.paperDim:T.ink,color:c.agent?T.ink:T.white,borderRadius:c.agent?"4px 13px 13px 13px":"13px 4px 13px 13px",padding:"9px 12px",fontSize:12,lineHeight:1.65}}>{c.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{background:T.white,borderTop:`1px solid ${T.line}`,padding:"8px 12px 12px",flexShrink:0}}>
              <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
                <div style={{width:27,height:27,background:T.paperDim,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11}}>👤</div>
                <div style={{flex:1,background:T.paperDim,borderRadius:10,border:`1px solid ${T.line}`,padding:"7px 11px"}}>
                  <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="匿名でコメントする…" rows={1}
                    style={{width:"100%",background:"transparent",border:"none",outline:"none",resize:"none",fontSize:12,color:T.ink,fontFamily:"inherit",lineHeight:1.5}}/>
                </div>
                <button onClick={()=>setComment("")} disabled={!comment.trim()} style={{width:30,height:30,background:comment.trim()?T.ink:T.line,border:"none",borderRadius:8,cursor:comment.trim()?"pointer":"default",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{color:T.white,fontSize:12}}>↑</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* QUIZ */}
        {tab==="quiz"&&!quizId&&(
          <div style={{flex:1,overflowY:"auto",background:T.paper}}>
            <div style={{background:T.white,padding:"14px 16px 12px",borderBottom:`1px solid ${T.line}`}}>
              <div style={{fontSize:18,fontWeight:800,color:T.ink,marginBottom:4}}>✨ 診断</div>
              <div style={{fontSize:12,color:T.inkLight}}>4つの診断で家選びの判断軸を整理しましょう。</div>
            </div>
            <div style={{padding:"14px 16px",display:"flex",flexDirection:"column",gap:9}}>
              {QUIZZES_C.map((q)=>(
                <button key={q.id} onClick={()=>{setQuizId(q.id);setQuizQ(0);setQuizAns({});setQuizDone(false);}} style={{background:T.white,border:`1px solid ${T.line}`,borderRadius:14,padding:"14px",textAlign:"left",cursor:"pointer",display:"flex",alignItems:"center",gap:12,fontFamily:"inherit"}}>
                  <div style={{width:42,height:42,background:q.id==="conditions"?T.blueBg:q.id==="budget"?T.greenBg:q.id==="loan"?T.purpleBg:T.amberBg,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:21}}>{q.e}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:700,color:T.ink,marginBottom:2}}>{q.t}</div>
                    <div style={{fontSize:11,color:T.inkLight}}>{q.s}</div>
                  </div>
                  <span style={{fontSize:16,color:T.inkFaint}}>›</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {tab==="quiz"&&quizId&&!quizDone&&QDATA&&QQ&&(
          <div style={{flex:1,display:"flex",flexDirection:"column",padding:"16px",background:T.paper}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
              <button onClick={()=>quizQ===0?setQuizId(null):setQuizQ(quizQ-1)} style={{background:T.paperDim,border:"none",width:28,height:28,borderRadius:7,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:T.ink}}>←</button>
              <span style={{flex:1,fontSize:13,fontWeight:700,color:T.ink}}>{QDATA.e} {QDATA.t}</span>
              <span style={{fontSize:11,color:T.inkFaint}}>{quizQ+1}/{QDATA.qs.length}</span>
            </div>
            <div style={{height:3,background:T.line,borderRadius:2,overflow:"hidden",marginBottom:22}}>
              <div style={{width:`${((quizQ+1)/QDATA.qs.length)*100}%`,height:"100%",background:QDATA.color,borderRadius:2,transition:"width 0.3s"}}/>
            </div>
            <div style={{textAlign:"center",marginBottom:22}}>
              <div style={{fontSize:34,marginBottom:10}}>{QQ.e}</div>
              <div style={{fontSize:18,fontWeight:800,color:T.ink,lineHeight:1.4}}>{QQ.q}</div>
            </div>
            <div style={{flex:1,display:"flex",flexDirection:"column",gap:7}}>
              {QQ.opts.map((opt,i)=>(
                <button key={i} onClick={()=>setQuizAns(p=>({...p,[quizQ]:i}))} style={{background:quizAns[quizQ]===i?T.ink:T.white,border:`1px solid ${quizAns[quizQ]===i?T.ink:T.line}`,borderRadius:12,padding:"13px 15px",textAlign:"left",fontSize:13,fontWeight:quizAns[quizQ]===i?700:400,color:quizAns[quizQ]===i?T.white:T.ink,cursor:"pointer",transition:"all 0.15s",fontFamily:"inherit"}}>{opt}</button>
              ))}
            </div>
            <button disabled={quizAns[quizQ]===undefined} onClick={()=>quizQ<QDATA.qs.length-1?setQuizQ(quizQ+1):setQuizDone(true)} style={{marginTop:14,width:"100%",background:quizAns[quizQ]!==undefined?QDATA.color:T.line,color:T.white,border:"none",borderRadius:12,padding:"14px",fontSize:14,fontWeight:700,cursor:quizAns[quizQ]!==undefined?"pointer":"default",fontFamily:"inherit",transition:"all 0.2s"}}>
              {quizQ<QDATA.qs.length-1?"次へ →":"結果を見る →"}
            </button>
          </div>
        )}
        {tab==="quiz"&&quizId&&quizDone&&QDATA&&(
          <div style={{flex:1,overflowY:"auto",padding:"16px",background:T.paper}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
              <button onClick={()=>setQuizId(null)} style={{background:T.paperDim,border:"none",width:28,height:28,borderRadius:7,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:T.ink}}>←</button>
              <span style={{fontSize:14,fontWeight:700,color:T.ink}}>{QDATA.e} 診断結果</span>
            </div>
            <div style={{background:QDATA.id==="conditions"?T.blueBg:QDATA.id==="budget"?T.greenBg:QDATA.id==="loan"?T.purpleBg:T.amberBg,borderRadius:16,padding:"24px",marginBottom:12,textAlign:"center",border:`1px solid ${QDATA.color}22`}}>
              <div style={{fontSize:34,marginBottom:10}}>{QDATA.e}</div>
              <div style={{fontSize:17,fontWeight:800,color:T.ink}}>
                {QDATA.id==="conditions"&&"エリア重視・コンパクト派"}
                {QDATA.id==="budget"&&"推奨予算：4,500〜5,500万円"}
                {QDATA.id==="loan"&&"変動金利タイプ 🚀"}
                {QDATA.id==="type"&&"マンション向きタイプ 🏢"}
              </div>
            </div>
            <Card style={{marginBottom:10}}>
              {QDATA.qs.map((q,i)=>(
                <div key={i} style={{padding:"9px 0",borderBottom:i<QDATA.qs.length-1?`1px solid ${T.line}`:"none"}}>
                  <div style={{fontSize:10,color:T.inkFaint,marginBottom:2}}>{q.e} {q.q}</div>
                  <div style={{fontSize:13,fontWeight:600,color:T.ink}}>{q.opts[quizAns[i]??0]}</div>
                </div>
              ))}
            </Card>
            <Btn v="outline" full onClick={()=>setQuizId(null)}>診断トップに戻る</Btn>
          </div>
        )}
      </div>
      <BottomNav/>
    </div>
  );
}

// ═══════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════
export default function App(){
  const [current,setCurrent]=useState("lp");

  const go=id=>setCurrent(id);

  const FRAMES={
    lp:     {type:"browser", url:"ielogi.app",                  wide:true},
    signup: {type:"browser", url:"ielogi.app/signup",           wide:false},
    onboard:{type:"browser", url:"ielogi.app/onboarding",       wide:false},
    admin:  {type:"browser", url:"ielogi.app/admin",             wide:true},
    settings:{type:"browser",url:"ielogi.app/admin/settings",   wide:true},
    client: {type:"phone",   url:"ielogi.app/client/abc123",    wide:false},
  };

  const frame=FRAMES[current];
  const isWide=frame.wide;

  const CONTENTS={
    lp:      <LP go={go}/>,
    signup:  <Signup go={go}/>,
    onboard: <Onboarding go={go}/>,
    admin:   <Admin go={go}/>,
    settings:<Settings/>,
    client:  <ClientPage/>,
  };

  return(
    <div style={{minHeight:"100vh",background:"#111110",display:"flex",flexDirection:"column",fontFamily:"'M PLUS Rounded 1c',sans-serif"}}>
      <GS/>
      {/* デモナビ */}
      <DemoNav current={current} setCurrent={setCurrent}/>

      {/* フレーム */}
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px 16px"}}>
        {frame.type==="phone"?(
          <div style={{width:390,height:"min(780px,85vh)",background:T.paper,borderRadius:42,overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 40px 80px rgba(0,0,0,0.6),0 0 0 1px rgba(255,255,255,0.05)"}}>
            {CONTENTS[current]}
          </div>
        ):(
          <div style={{width:isWide?"min(1100px,96vw)":"min(600px,90vw)",height:"min(700px,88vh)",background:T.paper,borderRadius:14,overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 40px 80px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.05)"}}>
            {/* ブラウザバー */}
            <div style={{height:36,background:T.white,borderBottom:`1px solid ${T.line}`,display:"flex",alignItems:"center",padding:"0 12px",gap:7,flexShrink:0}}>
              <div style={{display:"flex",gap:4}}>{["#FF5F57","#FFBD2E","#28CA41"].map(c=><div key={c} style={{width:10,height:10,borderRadius:"50%",background:c}}/>)}</div>
              <div style={{flex:1,background:T.paperDim,borderRadius:6,padding:"4px 10px",fontSize:11,color:T.inkLight,margin:"0 8px"}}>
                🔒 {frame.url}
              </div>
            </div>
            <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}>
              {CONTENTS[current]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
