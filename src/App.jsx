import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ════════════════════════════════════════════════
   GLOBAL STYLES
════════════════════════════════════════════════ */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600&display=swap');
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    :root {
      --bg:#020913; --bg2:#050F1C; --card:#0A1929; --card2:#0D2040;
      --cyan:#00D4FF; --teal:#00FFB3; --blue:#2563EB; --purple:#8B5CF6;
      --text:#E2F0FF; --muted:rgba(180,210,255,0.5);
      --border:rgba(0,212,255,0.12); --border2:rgba(0,212,255,0.28);
    }
    html { scroll-behavior:smooth; overflow-x:hidden; }
    body { background:var(--bg); color:var(--text); font-family:'Outfit',sans-serif; overflow-x:hidden; }
    ::-webkit-scrollbar { width:3px; }
    ::-webkit-scrollbar-track { background:var(--bg); }
    ::-webkit-scrollbar-thumb { background:linear-gradient(var(--cyan),var(--teal)); border-radius:2px; }
    ::selection { background:rgba(0,212,255,0.25); }
    .mono { font-family:'JetBrains Mono',monospace; }

    @keyframes fadeUp    { from{opacity:0;transform:translateY(50px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideLeft { from{opacity:0;transform:translateX(50px)} to{opacity:1;transform:translateX(0)} }
    @keyframes floatY    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes pulseGlow { 0%,100%{box-shadow:0 0 6px currentColor} 50%{box-shadow:0 0 20px currentColor,0 0 40px currentColor} }
    @keyframes rotateSlow{ to{transform:rotate(360deg)} }
    @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes dataFlow  { 0%{stroke-dashoffset:200;opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{stroke-dashoffset:0;opacity:0} }
    @keyframes nodePulse { 0%,100%{r:5;opacity:.7} 50%{r:8;opacity:1} }
    @keyframes scanPulse { 0%,100%{opacity:.04} 50%{opacity:.08} }

    .animate-float { animation:floatY 5s ease-in-out infinite; }
    .cursor { display:inline-block;width:2px;height:1em;background:var(--cyan);margin-left:3px;animation:blink 1s infinite;vertical-align:text-bottom; }

    .reveal,.reveal-l,.reveal-r {
      opacity:0;transition:opacity .7s ease,transform .7s ease;
    }
    .reveal { transform:translateY(40px); }
    .reveal-l { transform:translateX(-40px); }
    .reveal-r { transform:translateX(40px); }
    .reveal.vis,.reveal-l.vis,.reveal-r.vis { opacity:1;transform:none; }

    .grad { background:linear-gradient(135deg,#00D4FF 0%,#00FFB3 45%,#2563EB 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }

    .btn-p {
      display:inline-flex;align-items:center;gap:8px;
      padding:13px 30px;background:linear-gradient(135deg,#00D4FF,#00FFB3);
      color:#020913;font-weight:700;font-size:.85rem;letter-spacing:.03em;
      border:none;border-radius:6px;cursor:pointer;text-decoration:none;
      transition:all .3s ease;position:relative;overflow:hidden;
    }
    .btn-p:hover { box-shadow:0 0 30px rgba(0,212,255,.5),0 0 60px rgba(0,255,179,.2);transform:translateY(-2px); }

    .btn-o {
      display:inline-flex;align-items:center;gap:8px;
      padding:12px 30px;background:transparent;color:var(--cyan);
      font-weight:600;font-size:.85rem;border:1px solid rgba(0,212,255,.4);border-radius:6px;
      cursor:pointer;text-decoration:none;transition:all .3s ease;
    }
    .btn-o:hover { background:rgba(0,212,255,.08);border-color:var(--cyan);transform:translateY(-2px); }

    .btn-g {
      display:inline-flex;align-items:center;gap:6px;
      padding:8px 18px;background:rgba(0,212,255,.06);color:var(--cyan);
      font-size:.78rem;border:1px solid rgba(0,212,255,.2);border-radius:4px;
      cursor:pointer;text-decoration:none;transition:all .2s;
    }
    .btn-g:hover { background:rgba(0,212,255,.12);border-color:rgba(0,212,255,.4); }

    .card {
      background:var(--card);border:1px solid var(--border);border-radius:14px;
      transition:transform .3s,box-shadow .3s,border-color .3s;
    }
    .card:hover { transform:translateY(-5px);box-shadow:0 20px 50px rgba(0,0,0,.4),0 0 30px rgba(0,212,255,.07);border-color:var(--border2); }

    .nav-a {
      position:relative;color:var(--muted);text-decoration:none;
      font-size:.8rem;font-weight:500;letter-spacing:.04em;
      transition:color .2s;font-family:'JetBrains Mono',monospace;
    }
    .nav-a::after { content:'';position:absolute;bottom:-3px;left:0;width:0;height:1px;background:var(--cyan);transition:width .3s; }
    .nav-a:hover,.nav-a.on { color:var(--cyan); }
    .nav-a:hover::after,.nav-a.on::after { width:100%; }

    .s-label {
      font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:500;
      color:var(--teal);letter-spacing:.25em;text-transform:uppercase;
      display:flex;align-items:center;gap:12px;
    }
    .s-label::before { content:'';display:block;width:30px;height:1px;background:var(--teal); }

    .stag {
      display:inline-flex;align-items:center;
      padding:4px 12px;border-radius:20px;
      background:rgba(0,212,255,.05);border:1px solid rgba(0,212,255,.15);
      font-family:'JetBrains Mono',monospace;font-size:.7rem;color:var(--cyan);
      transition:all .2s;
    }
    .stag:hover { background:rgba(0,212,255,.1);border-color:rgba(0,212,255,.4);box-shadow:0 0 10px rgba(0,212,255,.12); }

    .ptrack { height:3px;background:rgba(0,212,255,.1);border-radius:2px;overflow:hidden; }
    .pfill {
      height:100%;border-radius:2px;
      background:linear-gradient(90deg,var(--cyan),var(--teal));
      box-shadow:0 0 8px rgba(0,212,255,.5);
      transition:width 1.4s cubic-bezier(.34,1.56,.64,1);
    }

    .grid-bg {
      position:absolute;inset:0;pointer-events:none;
      background-image:linear-gradient(rgba(0,212,255,.025) 1px,transparent 1px),
                       linear-gradient(90deg,rgba(0,212,255,.025) 1px,transparent 1px);
      background-size:60px 60px;
    }
    .noise {
      position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.018;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size:180px;
    }
    .orb { position:absolute;border-radius:50%;pointer-events:none;filter:blur(80px);opacity:.1; }

    .form-inp {
      width:100%;padding:13px 16px;
      background:rgba(0,212,255,.04);border:1px solid rgba(0,212,255,.15);
      border-radius:8px;color:var(--text);font-family:'Outfit',sans-serif;font-size:.9rem;
      transition:border-color .2s,box-shadow .2s;outline:none;
    }
    .form-inp:focus { border-color:rgba(0,212,255,.5);box-shadow:0 0 0 3px rgba(0,212,255,.08); }
    .form-inp::placeholder { color:rgba(180,210,255,.3); }

    .tdot { width:10px;height:10px;border-radius:50%;background:var(--cyan);box-shadow:0 0 12px var(--cyan);flex-shrink:0; }
    .tline { width:1px;flex:1;background:linear-gradient(var(--border2),transparent);margin-top:8px; }

    .badge {
      display:inline-flex;align-items:center;gap:5px;
      padding:3px 10px;border-radius:20px;
      background:linear-gradient(135deg,rgba(0,212,255,.15),rgba(0,255,179,.1));
      border:1px solid rgba(0,212,255,.3);
      font-family:'JetBrains Mono',monospace;font-size:.62rem;font-weight:600;
      color:var(--cyan);letter-spacing:.1em;
    }
  `}</style>
);

/* ════════ THREE.JS BACKGROUND ════════ */
function ThreeScene() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const W = window.innerWidth, H = window.innerHeight;
    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    ref.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(65, W/H, .1, 500);
    cam.position.z = 28;

    const N = 160;
    const pos = new Float32Array(N*3);
    const vel = [];
    for (let i=0;i<N;i++) {
      pos[i*3]   = (Math.random()-.5)*90;
      pos[i*3+1] = (Math.random()-.5)*70;
      pos[i*3+2] = (Math.random()-.5)*50;
      vel.push({ x:(Math.random()-.5)*.008, y:(Math.random()-.5)*.008, z:(Math.random()-.5)*.003 });
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos,3));
    const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size:.22, color:0x00D4FF, transparent:true, opacity:.75, sizeAttenuation:true }));
    scene.add(pts);

    const lPos = new Float32Array(N*N*6);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(lPos,3));
    scene.add(new THREE.LineSegments(lGeo, new THREE.LineBasicMaterial({ color:0x00D4FF, transparent:true, opacity:.06 })));

    const mkTorus = (r,tube,col,rx,ry) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(r,tube,8,100),
        new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity:.05 }));
      t.rotation.x=rx; t.rotation.y=ry; scene.add(t); return t;
    };
    const tori = [
      mkTorus(22,.05,0x00D4FF, Math.PI/2.5, 0),
      mkTorus(15,.04,0x00FFB3, Math.PI/4, Math.PI/6),
      mkTorus(9,.03,0x2563EB, -Math.PI/3, Math.PI/5),
    ];
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(4,1),
      new THREE.MeshBasicMaterial({ color:0x00D4FF, wireframe:true, transparent:true, opacity:.04 }));
    ico.position.set(14,5,-8); scene.add(ico);

    let frame=0, mx=0, my=0;
    const updateLines = () => {
      let idx=0;
      for (let i=0;i<N;i++) for (let j=i+1;j<N;j++) {
        const dx=pos[i*3]-pos[j*3], dy=pos[i*3+1]-pos[j*3+1], dz=pos[i*3+2]-pos[j*3+2];
        if (Math.sqrt(dx*dx+dy*dy+dz*dz)<15) {
          lPos[idx++]=pos[i*3]; lPos[idx++]=pos[i*3+1]; lPos[idx++]=pos[i*3+2];
          lPos[idx++]=pos[j*3]; lPos[idx++]=pos[j*3+1]; lPos[idx++]=pos[j*3+2];
        }
      }
      lGeo.attributes.position.needsUpdate=true; lGeo.setDrawRange(0,idx/3);
    };
    const tick = () => {
      requestAnimationFrame(tick); frame++;
      for (let i=0;i<N;i++) {
        pos[i*3]+=vel[i].x; pos[i*3+1]+=vel[i].y; pos[i*3+2]+=vel[i].z;
        if (Math.abs(pos[i*3])>45) vel[i].x*=-1;
        if (Math.abs(pos[i*3+1])>35) vel[i].y*=-1;
        if (Math.abs(pos[i*3+2])>25) vel[i].z*=-1;
      }
      pGeo.attributes.position.needsUpdate=true;
      if (frame%20===0) updateLines();
      tori[0].rotation.z+=.0006; tori[1].rotation.z-=.0004; tori[1].rotation.x+=.0002; tori[2].rotation.y+=.0005;
      ico.rotation.y+=.003; ico.rotation.x+=.001;
      cam.position.x+=(mx*3-cam.position.x)*.02;
      cam.position.y+=(-my*2-cam.position.y)*.02;
      cam.lookAt(scene.position);
      renderer.render(scene,cam);
    };
    tick();
    const onResize=()=>{ const w=innerWidth,h=innerHeight; cam.aspect=w/h; cam.updateProjectionMatrix(); renderer.setSize(w,h); };
    const onMouse=e=>{ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; };
    window.addEventListener("resize",onResize); window.addEventListener("mousemove",onMouse);
    return ()=>{ window.removeEventListener("resize",onResize); window.removeEventListener("mousemove",onMouse); ref.current?.removeChild(renderer.domElement); renderer.dispose(); };
  },[]);
  return <div ref={ref} style={{ position:"fixed",inset:0,zIndex:0,pointerEvents:"none" }} />;
}

/* ════════ PIPELINE SVG ════════ */
function PipelineViz() {
  const nodes = [
    {x:45,l:"API",c:"#00D4FF"},{x:165,l:"Airflow",c:"#00FFB3"},{x:285,l:"Kafka",c:"#F59E0B"},
    {x:405,l:"Spark",c:"#EF4444"},{x:525,l:"Cassandra",c:"#8B5CF6"},{x:645,l:"Grafana",c:"#06B6D4"},
  ];
  return (
    <div style={{ overflowX:"auto" }}>
      <svg width="700" height="120" viewBox="0 0 700 120" style={{ minWidth:580 }}>
        {nodes.map((n,i)=>(
          <g key={n.l}>
            {i<nodes.length-1&&(
              <>
                <line x1={n.x+24} y1={70} x2={nodes[i+1].x-24} y2={70} stroke="rgba(0,212,255,.12)" strokeWidth="1"/>
                <line x1={n.x+24} y1={70} x2={nodes[i+1].x-24} y2={70}
                  stroke={n.c} strokeWidth="1.5" strokeDasharray="80"
                  style={{ animation:`dataFlow ${1.2+i*.2}s ease-in-out ${i*.28}s infinite` }}/>
                <polygon points={`${nodes[i+1].x-28},66 ${nodes[i+1].x-20},70 ${nodes[i+1].x-28},74`} fill="rgba(0,212,255,.35)"/>
              </>
            )}
            <circle cx={n.x} cy={70} r="23" fill={`${n.c}18`} stroke={n.c} strokeWidth="1.5"/>
            <circle cx={n.x} cy={70} r="23" fill="none" stroke={n.c} strokeWidth=".5" strokeDasharray="4 2"
              style={{ animation:`rotateSlow ${8+i}s linear infinite`,transformOrigin:`${n.x}px 70px` }}/>
            <circle cx={n.x} cy={70} r="4" fill={n.c}
              style={{ animation:`nodePulse 2s ${i*.3}s ease-in-out infinite` }}/>
            <text x={n.x} y={104} textAnchor="middle" fill={n.c} fontSize="9.5" fontFamily="JetBrains Mono,monospace" fontWeight="500">{n.l}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ════════ NAVBAR ════════ */
const LINKS = ["home","about","skills","projects","experience","contact"];
function Navbar({ active }) {
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{ const fn=()=>setScrolled(scrollY>60); window.addEventListener("scroll",fn); return()=>window.removeEventListener("scroll",fn); },[]);
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:200,
      padding:"0 40px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between",
      background:scrolled?"rgba(2,9,19,.93)":"transparent",
      backdropFilter:scrolled?"blur(20px)":"none",
      borderBottom:scrolled?"1px solid var(--border)":"1px solid transparent",
      transition:"all .4s ease"
    }}>
      <div style={{ display:"flex",alignItems:"center",gap:10 }}>
        <div style={{ width:32,height:32,border:"1px solid var(--cyan)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,rgba(0,212,255,.12),transparent)" }}>
          <span className="mono" style={{ color:"var(--cyan)",fontSize:".82rem",fontWeight:700 }}>HZ</span>
        </div>
        <div>
          <div style={{ fontSize:".82rem",fontWeight:700,lineHeight:1 }}>Hamza Zekri</div>
          <div className="mono" style={{ fontSize:".58rem",color:"var(--teal)",lineHeight:1.3 }}>Data Engineer</div>
        </div>
      </div>
      <div style={{ display:"flex",gap:26,alignItems:"center" }}>
        {LINKS.map((l,i)=>(
          <a key={l} href={`#${l}`} className={`nav-a${active===l?" on":""}`}>
            <span style={{ color:"var(--teal)",fontSize:".62rem",marginRight:3 }}>0{i+1}.</span>{l}
          </a>
        ))}
      </div>
      <a href="#contact" className="btn-g">Hire Me →</a>
    </nav>
  );
}

/* ════════ TYPEWRITER HOOK ════════ */
function useTW(words, speed=65, pause=2200) {
  const [txt,setTxt]=useState(""); const [wi,setWi]=useState(0); const [ci,setCi]=useState(0); const [del,setDel]=useState(false);
  useEffect(()=>{
    const w=words[wi]; let t;
    if (!del&&ci<w.length) t=setTimeout(()=>setCi(c=>c+1),speed);
    else if (!del&&ci===w.length) t=setTimeout(()=>setDel(true),pause);
    else if (del&&ci>0) t=setTimeout(()=>setCi(c=>c-1),speed/2);
    else { setDel(false); setWi(i=>(i+1)%words.length); }
    setTxt(w.slice(0,ci)); return()=>clearTimeout(t);
  },[ci,del,wi,words,speed,pause]);
  return txt;
}

/* ════════ HERO ════════ */
function Hero() {
  const role = useTW(["Big Data Engineer","Real-Time Pipeline Architect","Distributed Systems Builder","Cloud & DevOps Enthusiast"]);
  return (
    <section id="home" style={{ minHeight:"100vh",position:"relative",zIndex:2,display:"flex",alignItems:"center",padding:"80px 40px 40px",overflow:"hidden" }}>
      <div className="grid-bg"/>
      <div className="orb" style={{ width:500,height:500,background:"var(--cyan)",top:"-120px",left:"-80px" }}/>
      <div className="orb" style={{ width:400,height:400,background:"var(--purple)",bottom:"0",right:"-60px" }}/>

      <div style={{ maxWidth:1100,margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>
        {/* LEFT */}
        <div>
          <div className="s-label" style={{ marginBottom:20,opacity:0,animation:"fadeUp .6s .1s ease forwards" }}>
            Available for opportunities
          </div>
          <h1 style={{ fontWeight:900,lineHeight:1,marginBottom:14,fontSize:"clamp(3rem,5.5vw,5.5rem)" }}>
            <span style={{ display:"block",opacity:0,animation:"fadeUp .7s .2s ease forwards",color:"rgba(226,240,255,.45)",fontSize:".55em",fontWeight:300,marginBottom:4 }}>Hi, I'm</span>
            <span className="grad" style={{ display:"block",opacity:0,animation:"fadeUp .7s .35s ease forwards" }}>Hamza</span>
            <span style={{ display:"block",opacity:0,animation:"fadeUp .7s .5s ease forwards" }}>Zekri</span>
          </h1>
          <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:22,opacity:0,animation:"fadeUp .7s .65s ease forwards" }}>
            <div style={{ width:3,height:28,background:"linear-gradient(var(--cyan),var(--teal))",borderRadius:2 }}/>
            <span className="mono" style={{ fontSize:"clamp(.82rem,1.4vw,.98rem)",color:"var(--cyan)" }}>{role}</span>
            <span className="cursor"/>
          </div>
          <p style={{ color:"var(--muted)",lineHeight:1.85,fontSize:".93rem",maxWidth:480,marginBottom:36,opacity:0,animation:"fadeUp .7s .8s ease forwards" }}>
            Master's student in <strong style={{color:"var(--text)"}}>Big Data & Cloud Computing</strong> at Faculté des Sciences Ain Chock, Casablanca. I design scalable real-time data pipelines, distributed systems, and cloud-native architectures that work at production scale.
          </p>
          <div style={{ display:"flex",gap:14,flexWrap:"wrap",opacity:0,animation:"fadeUp .7s .95s ease forwards" }}>
            <a href="#projects" className="btn-p">View Projects →</a>
            <a href="#contact" className="btn-o">Contact Me</a>
            <a href="mailto:hamzazekri18@gmail.com" className="btn-g">↓ Resume</a>
          </div>
          <div style={{ display:"flex",gap:36,marginTop:48,opacity:0,animation:"fadeUp .7s 1.1s ease forwards" }}>
            {[["3+","Projects"],["6+","Frameworks"],["2","Years Exp"]].map(([n,l])=>(
              <div key={l}>
                <div className="grad" style={{ fontSize:"2.2rem",fontWeight:900,lineHeight:1 }}>{n}</div>
                <div className="mono" style={{ fontSize:".62rem",color:"var(--muted)",letterSpacing:".12em",marginTop:3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ opacity:0,animation:"slideLeft .9s .5s ease forwards" }}>
          <div className="card animate-float" style={{ padding:30,marginBottom:18 }}>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:22 }}>
              <div style={{ display:"flex",gap:6 }}>{["#FF5F57","#FEBC2E","#28C840"].map(c=><div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c }}/>)}</div>
              <span className="mono" style={{ fontSize:".65rem",color:"var(--muted)" }}>realtime_pipeline.py</span>
            </div>
            <div className="mono" style={{ fontSize:".72rem",lineHeight:2.1,color:"var(--muted)" }}>
              <div><span style={{color:"#8B5CF6"}}>from</span> <span style={{color:"var(--teal)"}}>pipeline</span> <span style={{color:"#8B5CF6"}}>import</span> DataStream</div>
              <div style={{marginTop:4}}><span style={{color:"#8B5CF6"}}>async def</span> <span style={{color:"var(--cyan)"}}>run_pipeline</span><span style={{color:"var(--text)"}}>():</span></div>
              <div style={{paddingLeft:22}}><span style={{color:"var(--teal)"}}>stream</span> = DataStream(<span style={{color:"#F59E0B"}}>"kafka://broker:9092"</span>)</div>
              <div style={{paddingLeft:22}}><span style={{color:"var(--teal)"}}>spark</span> = stream.<span style={{color:"var(--cyan)"}}>structured_streaming</span>()</div>
              <div style={{paddingLeft:22}}><span style={{color:"var(--teal)"}}>result</span> = spark.<span style={{color:"var(--cyan)"}}>process</span>().<span style={{color:"var(--cyan)"}}>to_cassandra</span>()</div>
              <div style={{paddingLeft:22,color:"#10B981"}}>{"# → Prometheus monitoring active ✓"}</div>
              <div style={{paddingLeft:22}}><span style={{color:"#8B5CF6"}}>return</span> result.<span style={{color:"var(--cyan)"}}>stream</span>()</div>
            </div>
            <div style={{ marginTop:20,paddingTop:18,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",gap:8 }}>
              <div style={{ width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 10px #10B981",animation:"pulseGlow 2s infinite",color:"#10B981" }}/>
              <span className="mono" style={{ fontSize:".66rem",color:"#10B981" }}>Pipeline running — 2,847 events/sec</span>
            </div>
          </div>
          <div className="card" style={{ padding:"22px 20px" }}>
            <div className="mono" style={{ fontSize:".62rem",color:"var(--teal)",marginBottom:14,letterSpacing:".15em" }}>SYSTEM ARCHITECTURE</div>
            <PipelineViz/>
          </div>
        </div>
      </div>

      <div style={{ position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:6,opacity:.4 }}>
        <span className="mono" style={{ fontSize:".58rem",letterSpacing:".2em",color:"var(--cyan)" }}>SCROLL</span>
        <div style={{ width:1,height:36,background:"linear-gradient(var(--cyan),transparent)",animation:"floatY 2s infinite" }}/>
      </div>
    </section>
  );
}

/* ════════ ABOUT ════════ */
function About() {
  const cards = [
    {icon:"⚡",title:"Data Engineering",desc:"Scalable ETL pipelines and data infrastructure"},
    {icon:"🌐",title:"Distributed Systems",desc:"Kafka, Spark, fault-tolerant architectures"},
    {icon:"☁️",title:"Cloud & DevOps",desc:"Kubernetes, Docker, cloud-native deployments"},
    {icon:"📡",title:"Real-Time Processing",desc:"Streaming with low-latency guarantees"},
    {icon:"🤖",title:"ML Pipelines",desc:"Preprocessing to model training at scale"},
    {icon:"📊",title:"Observability",desc:"Prometheus, Grafana, metrics & alerting"},
  ];
  return (
    <section id="about" style={{ padding:"130px 40px",position:"relative",zIndex:2 }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div className="reveal" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"start" }}>
          <div>
            <div className="s-label" style={{ marginBottom:14 }}>01. about me</div>
            <h2 style={{ fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:24,lineHeight:1.1 }}>
              Who I <span className="grad">Am</span>
            </h2>
            <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
              {[
                "I'm a passionate Master's student in <b>Big Data & Cloud Computing</b> at Faculté des Sciences Ain Chock, Casablanca. I specialize in designing and building data systems that scale.",
                "My focus is <b>real-time data engineering</b> — from event streaming with Kafka, distributed processing with Spark, workflow orchestration with Airflow, to Kubernetes deployments in production-like environments.",
                "Every system I build is <b>observable, resilient, and production-ready</b>, with proper monitoring, data modeling, and performance at its core."
              ].map((t,i)=>(
                <p key={i} style={{ color:"var(--muted)",lineHeight:1.85,fontSize:".9rem" }}
                  dangerouslySetInnerHTML={{__html:t.replace(/<b>/g,'<b style="color:var(--text)">').replace(/<\/b>/g,'</b>')}}/>
              ))}
            </div>
            <div style={{ marginTop:24,display:"flex",flexWrap:"wrap",gap:8 }}>
              {["📍 Casablanca, Morocco","🎓 Master's 2024–2026","📧 hamzazekri18@gmail.com","🌍 Open to Remote"].map(s=>(
                <span key={s} className="stag">{s}</span>
              ))}
            </div>
            <div style={{ marginTop:24,display:"flex",gap:12 }}>
              <a href="https://linkedin.com/in/hamza-zekri-20088a238/" target="_blank" rel="noreferrer" className="btn-o" style={{ padding:"9px 20px",fontSize:".78rem" }}>LinkedIn</a>
              <a href="https://github.com/hzekrii" target="_blank" rel="noreferrer" className="btn-o" style={{ padding:"9px 20px",fontSize:".78rem" }}>GitHub</a>
            </div>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
            {cards.map(({icon,title,desc})=>(
              <div key={title} className="card" style={{ padding:20 }}>
                <div style={{ fontSize:"1.4rem",marginBottom:10 }}>{icon}</div>
                <div style={{ fontWeight:700,fontSize:".86rem",marginBottom:6 }}>{title}</div>
                <div style={{ color:"var(--muted)",fontSize:".77rem",lineHeight:1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════ SKILLS ════════ */
const SG = [
  { icon:"⚡",label:"Big Data & Engineering",color:"#00D4FF",
    items:[{n:"Apache Kafka",v:90},{n:"Apache Spark/PySpark",v:88},{n:"Apache Airflow",v:85},{n:"Hadoop",v:75},{n:"ETL Pipelines",v:90},{n:"Data Modeling",v:82}] },
  { icon:"☁️",label:"DevOps & Cloud",color:"#00FFB3",
    items:[{n:"Docker",v:92},{n:"Kubernetes",v:80},{n:"Linux",v:85},{n:"Git & CI",v:88},{n:"Nginx",v:75},{n:"REST APIs",v:88}] },
  { icon:"📈",label:"Monitoring & Observability",color:"#F59E0B",
    items:[{n:"Prometheus",v:85},{n:"Grafana",v:85},{n:"Kafka Exporter",v:80},{n:"Node Exporter",v:75},{n:"JMX",v:70}] },
  { icon:"🗄️",label:"Databases",color:"#8B5CF6",
    items:[{n:"Apache Cassandra",v:85},{n:"PostgreSQL",v:88},{n:"MySQL",v:85},{n:"MongoDB",v:78},{n:"GCS",v:70}] },
  { icon:"🤖",label:"Data Science & ML",color:"#EF4444",
    items:[{n:"Python / Pandas",v:92},{n:"NumPy",v:88},{n:"Scikit-learn",v:80},{n:"Matplotlib/Seaborn",v:82},{n:"Data Preprocessing",v:88}] },
  { icon:"🌐",label:"Web Development",color:"#06B6D4",
    items:[{n:"Django",v:78},{n:"Laravel / PHP",v:82},{n:"Angular / Vue.js",v:75},{n:"GraphQL",v:70},{n:"JavaScript",v:80}] },
];

function Skills() {
  const [vis,setVis]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{ const o=new IntersectionObserver(([e])=>{ if(e.isIntersecting)setVis(true); },{threshold:.15}); if(ref.current)o.observe(ref.current); return()=>o.disconnect(); },[]);
  return (
    <section id="skills" ref={ref} style={{ padding:"130px 40px",position:"relative",zIndex:2,background:"linear-gradient(180deg,transparent,rgba(0,212,255,.015),transparent)" }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div className="reveal" style={{ textAlign:"center",marginBottom:70 }}>
          <div className="s-label" style={{ justifyContent:"center",marginBottom:14 }}>02. capabilities</div>
          <h2 style={{ fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:14 }}>Tech <span className="grad">Stack</span></h2>
          <p style={{ color:"var(--muted)",maxWidth:500,margin:"0 auto",lineHeight:1.7,fontSize:".9rem" }}>Tools I use to design, build, and monitor data systems at scale.</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(308px,1fr))",gap:22 }}>
          {SG.map(({icon,label,color,items})=>(
            <div key={label} className="card reveal" style={{ padding:26 }}>
              <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:22 }}>
                <div style={{ width:40,height:40,borderRadius:8,border:`1px solid ${color}30`,background:`${color}10`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem" }}>{icon}</div>
                <div>
                  <div style={{ fontWeight:700,fontSize:".86rem" }}>{label}</div>
                  <div className="mono" style={{ fontSize:".6rem",color:"var(--muted)",marginTop:1 }}>{items.length} technologies</div>
                </div>
              </div>
              {items.map(({n,v})=>(
                <div key={n} style={{ marginBottom:12 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                    <span style={{ fontSize:".78rem" }}>{n}</span>
                    <span className="mono" style={{ fontSize:".65rem",color:"var(--muted)" }}>{v}%</span>
                  </div>
                  <div className="ptrack"><div className="pfill" style={{ width:vis?`${v}%`:"0%" }}/></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════ PROJECTS ════════ */
const PROJS = [
  {
    id:"01",feat:true,emoji:"🚀",color:"#00D4FF",
    title:"Real-Time Data Streaming Pipeline",
    period:"Jan – Feb 2026",type:"Personal Project",
    short:"End-to-end distributed Data Engineering pipeline for real-time ingestion, transformation, and analysis at scale. Fully containerized with Docker.",
    long:"Designed a complete streaming architecture that ingests user data from an external REST API via Apache Airflow DAGs, streams events through Apache Kafka, processes them with Spark Structured Streaming in micro-batches, and persists results in Apache Cassandra. Full monitoring with Prometheus and Grafana, all containerized with Docker Compose.",
    arch:"API → Airflow DAG → Kafka Topic → Spark Streaming → Cassandra → Prometheus → Grafana",
    stack:["Apache Kafka","Spark Structured Streaming","Apache Airflow","Apache Cassandra","Prometheus","Grafana","Docker Compose","ZooKeeper","Schema Registry"],
    highlights:["Real-time event ingestion & streaming with Kafka","Distributed micro-batch processing with Spark","Automated workflow orchestration via Airflow DAGs","Highly available NoSQL storage with Cassandra","Full observability — Prometheus scraping + Grafana dashboards","Containerized multi-service deployment with Docker Compose"],
    metrics:["2,847 events/s","99.9% uptime","6 services","Real-time"],
    github:"https://github.com/Hzekrii/realtime_data_streaming"
  },
  {
    id:"02",feat:false,emoji:"☸️",color:"#00FFB3",
    title:"Web App Orchestration with Kubernetes",
    period:"May – Jun 2025",type:"Academic Project",
    short:"Deployed and orchestrated a containerized web application with full K8s infrastructure, autoscaling, and load balancing.",
    long:"Built a production-like Kubernetes environment using Minikube, deploying a multi-container web app with namespace isolation, resource limits, and health checks. Configured HPA policies and tested autoscaling under load. Nginx handles reverse proxy and traffic distribution.",
    arch:"Docker → Kubernetes Cluster → Pods + HPA → Nginx Ingress → Service Mesh",
    stack:["Kubernetes","Docker","Minikube","Nginx","Linux","kubectl"],
    highlights:["Scalable & fault-tolerant K8s cluster architecture","Local cloud simulation with Minikube","Horizontal Pod Autoscaling configuration & testing","Nginx reverse proxy for dynamic traffic routing","Namespace isolation and resource quota management"],
    metrics:["Auto-scaling","HA setup","3+ pods","Load balanced"],
    github:"https://github.com/Hzekrii/docker-kubernetes-load-balancer"
  },
  {
    id:"03",feat:false,emoji:"🌦️",color:"#8B5CF6",
    title:"Weather Data Pipeline",
    period:"Dec 2024 – Jan 2025",type:"Academic Project",
    short:"Automated ETL pipeline for collecting, transforming, and storing meteorological data with statistical analysis and dual data warehouse storage.",
    long:"Automated pipeline that calls a weather API on schedule via Airflow, retrieves JSON payloads, cleans and transforms data using Pandas and NumPy, applies statistical analysis and feature engineering, then loads results into PostgreSQL and Google Cloud Storage.",
    arch:"Weather API → Airflow DAG → Python ETL → PostgreSQL + GCS → Seaborn Visualization",
    stack:["Python","Apache Airflow","Pandas","NumPy","Scikit-learn","PostgreSQL","GCS","Docker","Seaborn"],
    highlights:["Scheduled real-time API data ingestion","Automated ETL with Airflow DAGs","Data cleaning & statistical analysis with Pandas","ML-ready feature engineering with Scikit-learn","Dual storage backend: PostgreSQL + GCS","Visual analytics and reporting with Seaborn"],
    metrics:["Daily refresh","Auto ETL","2 backends","ML ready"],
    github:"https://github.com/Hzekrii/Weather-Data-Pipeline"
  },
];

function ProjCard({ p, delay }) {
  const [exp,setExp]=useState(false);
  return (
    <div className="card reveal" style={{ borderColor:p.feat?`${p.color}30`:"var(--border)",position:"relative",overflow:"hidden" }}>
      {p.feat&&<div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${p.color},transparent)` }}/>}
      <div style={{ position:"absolute",top:-60,right:-60,width:200,height:200,borderRadius:"50%",background:p.color,opacity:.03,filter:"blur(40px)",pointerEvents:"none" }}/>
      <div style={{ padding:"30px 30px 26px" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18,gap:12 }}>
          <div style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
            <div style={{ width:46,height:46,borderRadius:10,flexShrink:0,background:`${p.color}12`,border:`1px solid ${p.color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem" }}>{p.emoji}</div>
            <div>
              <div style={{ display:"flex",gap:8,marginBottom:5,flexWrap:"wrap",alignItems:"center" }}>
                <span className="mono" style={{ color:p.color,fontSize:".62rem",letterSpacing:".15em" }}>{p.id} / {p.type}</span>
                {p.feat&&<span className="badge">⭐ FEATURED</span>}
              </div>
              <h3 style={{ fontWeight:800,fontSize:"1.03rem",lineHeight:1.25 }}>{p.title}</h3>
            </div>
          </div>
          <span className="mono" style={{ fontSize:".66rem",color:"var(--muted)",whiteSpace:"nowrap",flexShrink:0 }}>{p.period}</span>
        </div>

        <div style={{ display:"flex",gap:7,marginBottom:16,flexWrap:"wrap" }}>
          {p.metrics.map(m=>(
            <span key={m} style={{ padding:"3px 9px",borderRadius:4,background:`${p.color}0D`,border:`1px solid ${p.color}20`,fontFamily:"JetBrains Mono,monospace",fontSize:".62rem",color:p.color }}>{m}</span>
          ))}
        </div>

        <p style={{ color:"var(--muted)",fontSize:".87rem",lineHeight:1.75,marginBottom:16 }}>{exp?p.long:p.short}</p>

        <div style={{ background:"rgba(0,0,0,.35)",borderRadius:8,padding:"10px 14px",marginBottom:18,border:"1px solid rgba(0,212,255,.07)" }}>
          <span className="mono" style={{ fontSize:".58rem",color:p.color,display:"block",marginBottom:4,letterSpacing:".15em" }}>ARCHITECTURE</span>
          <span className="mono" style={{ fontSize:".68rem",color:"rgba(200,230,255,.6)",lineHeight:1.6,display:"block",wordBreak:"break-word" }}>{p.arch}</span>
        </div>

        <div style={{ display:"flex",flexWrap:"wrap",gap:7,marginBottom:exp?18:22 }}>
          {p.stack.map(s=><span key={s} className="stag" style={{ borderColor:`${p.color}20`,color:p.color }}>{s}</span>)}
        </div>

        {exp&&(
          <ul style={{ listStyle:"none",marginBottom:22 }}>
            {p.highlights.map(h=>(
              <li key={h} style={{ display:"flex",gap:10,marginBottom:7,alignItems:"flex-start" }}>
                <span style={{ color:p.color,marginTop:4,fontSize:".68rem" }}>▹</span>
                <span style={{ fontSize:".82rem",color:"var(--muted)",lineHeight:1.65 }}>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div style={{ display:"flex",gap:10 }}>
          <a href={p.github} target="_blank" rel="noreferrer" className="btn-p" style={{ padding:"9px 20px",fontSize:".74rem" }}>GitHub →</a>
          <button className="btn-o" style={{ padding:"8px 20px",fontSize:".74rem" }} onClick={()=>setExp(!exp)}>
            {exp?"Show Less":"View Details"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding:"130px 40px",position:"relative",zIndex:2,background:"linear-gradient(180deg,transparent,rgba(37,99,235,.025),transparent)" }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div className="reveal" style={{ marginBottom:70 }}>
          <div className="s-label" style={{ marginBottom:14 }}>03. work</div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:20 }}>
            <h2 style={{ fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800 }}>Featured <span className="grad">Projects</span></h2>
            <p style={{ color:"var(--muted)",maxWidth:380,lineHeight:1.7,fontSize:".88rem" }}>
              Systems designed to ingest, process, and visualize data at scale — from real-time streaming to cloud orchestration.
            </p>
          </div>
        </div>
        <div style={{ display:"grid",gap:26 }}>
          {PROJS.map((p,i)=><ProjCard key={p.id} p={p} delay={i*.1}/>)}
        </div>
      </div>
    </section>
  );
}

/* ════════ EXPERIENCE ════════ */
const EDU = [
  { year:"2024 – 2026",title:"Master — Big Data & Cloud Computing",place:"Faculté des Sciences Ain Chock, Casablanca",icon:"🎓",tags:["Kafka","Spark","Kubernetes","Hadoop","Airflow"] },
  { year:"2023 – 2024",title:"Licence — Génie Logicielle",place:"Faculté des Sciences, Agadir",icon:"📘",tags:["Software Eng.","Web Dev","Databases"] },
  { year:"2021 – 2023",title:"DUT — Génie Informatique",place:"École Supérieure de Technologie, Safi",icon:"🖥️",tags:["Algorithms","OOP","Java","Networks"] },
  { year:"2020 – 2021",title:"Baccalauréat Sciences Physiques",place:"Lycée Al Arak",icon:"🏫",tags:["Physics","Maths","Chemistry"] },
];
const EXP = [
  { year:"Jan – Jul 2023",title:"Projet de Fin d'Études",company:"SOSIPO",color:"#00D4FF",
    desc:"Built a full administrative and accounting platform with Laravel, Bootstrap & JavaScript. Implemented automated billing, expense management, and reporting.",
    tags:["Laravel","Bootstrap","JavaScript","MySQL","PHP"] },
  { year:"Mar – Jun 2023",title:"Stage de Fin d'Études",company:"DEVOSOFT",color:"#00FFB3",
    desc:"Designed a drag-and-drop interface for an LMS platform using JavaScript and Laravel. Improved admin UX and simplified course content management workflows.",
    tags:["JavaScript","Laravel","jQuery","PHP","UX"] },
];

function Experience() {
  return (
    <section id="experience" style={{ padding:"130px 40px",position:"relative",zIndex:2 }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div className="reveal" style={{ textAlign:"center",marginBottom:70 }}>
          <div className="s-label" style={{ justifyContent:"center",marginBottom:14 }}>04. background</div>
          <h2 style={{ fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800 }}>Experience & <span className="grad">Education</span></h2>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60 }}>
          <div className="reveal-l">
            <h3 style={{ fontWeight:700,fontSize:"1.05rem",marginBottom:30,display:"flex",alignItems:"center",gap:10 }}>
              <span style={{ color:"var(--teal)" }}>🎓</span> Education
            </h3>
            {EDU.map((e,i)=>(
              <div key={e.year} style={{ display:"flex",gap:18,paddingBottom:28 }}>
                <div style={{ display:"flex",flexDirection:"column",alignItems:"center" }}>
                  <div className="tdot"/>
                  {i<EDU.length-1&&<div className="tline"/>}
                </div>
                <div>
                  <span className="mono" style={{ fontSize:".65rem",color:"var(--teal)",letterSpacing:".1em" }}>{e.year}</span>
                  <h4 style={{ fontWeight:700,fontSize:".9rem",margin:"4px 0 3px" }}>{e.title}</h4>
                  <p style={{ fontSize:".78rem",color:"var(--muted)",marginBottom:9 }}>{e.place}</p>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                    {e.tags.map(t=><span key={t} className="stag" style={{ fontSize:".6rem",padding:"2px 9px" }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal-r">
            <h3 style={{ fontWeight:700,fontSize:"1.05rem",marginBottom:30,display:"flex",alignItems:"center",gap:10 }}>
              <span style={{ color:"var(--cyan)" }}>💼</span> Work Experience
            </h3>
            {EXP.map((e,i)=>(
              <div key={e.year} style={{ display:"flex",gap:18,paddingBottom:32 }}>
                <div style={{ display:"flex",flexDirection:"column",alignItems:"center" }}>
                  <div className="tdot" style={{ background:e.color,boxShadow:`0 0 12px ${e.color}` }}/>
                  {i<EXP.length-1&&<div className="tline"/>}
                </div>
                <div>
                  <span className="mono" style={{ fontSize:".65rem",color:e.color,letterSpacing:".1em" }}>{e.year}</span>
                  <h4 style={{ fontWeight:700,fontSize:".9rem",margin:"4px 0 2px" }}>{e.title}</h4>
                  <span style={{ fontSize:".8rem",color:e.color,fontWeight:600 }}>{e.company}</span>
                  <p style={{ fontSize:".8rem",color:"var(--muted)",margin:"9px 0 11px",lineHeight:1.7 }}>{e.desc}</p>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                    {e.tags.map(t=><span key={t} className="stag" style={{ fontSize:".6rem",padding:"2px 9px",borderColor:`${e.color}20`,color:e.color }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
            <div className="card" style={{ padding:22,borderColor:"rgba(0,255,179,.2)",background:"rgba(0,255,179,.025)",marginTop:8 }}>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
                <div style={{ width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 8px #10B981",color:"#10B981",animation:"pulseGlow 2s infinite" }}/>
                <span className="mono" style={{ fontSize:".68rem",color:"#10B981",fontWeight:600 }}>CURRENTLY</span>
              </div>
              <p style={{ fontSize:".83rem",color:"var(--text)",lineHeight:1.65 }}>
                Master 2 — Big Data & Cloud Computing<br/>
                <span style={{ color:"var(--muted)",fontSize:".78rem" }}>Building real-time data systems and distributed architectures.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════ CONTACT ════════ */
function Contact() {
  const [form,setForm]=useState({name:"",email:"",subject:"",msg:""});
  const [sent,setSent]=useState(false);
  const submit=()=>{
    if(!form.name||!form.email||!form.msg) return;
    window.open(`mailto:hamzazekri18@gmail.com?subject=${encodeURIComponent(form.subject||`Portfolio contact from ${form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.msg}`)}`);
    setSent(true); setTimeout(()=>setSent(false),4000);
  };
  const info = [
    {icon:"📧",label:"Email",val:"hamzazekri18@gmail.com",href:"mailto:hamzazekri18@gmail.com",color:"#00D4FF"},
    {icon:"📍",label:"Location",val:"Casablanca, Morocco 🇲🇦",href:null,color:"#00FFB3"},
    {icon:"💼",label:"LinkedIn",val:"hamza-zekri-20088a238",href:"https://linkedin.com/in/hamza-zekri-20088a238/",color:"#2563EB"},
    {icon:"🐙",label:"GitHub",val:"github.com/hzekrii",href:"https://github.com/hzekrii",color:"#8B5CF6"},
  ];
  return (
    <section id="contact" style={{ padding:"130px 40px 80px",position:"relative",zIndex:2 }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div className="reveal" style={{ textAlign:"center",marginBottom:70 }}>
          <div className="s-label" style={{ justifyContent:"center",marginBottom:14 }}>05. contact</div>
          <h2 style={{ fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:14 }}>Let's <span className="grad">Connect</span></h2>
          <p style={{ color:"var(--muted)",maxWidth:500,margin:"0 auto",lineHeight:1.7,fontSize:".9rem" }}>
            Open to internship opportunities, project collaborations, and conversations about Data Engineering and Big Data.
          </p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1.4fr",gap:50,alignItems:"start" }}>
          <div className="reveal-l">
            <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:24 }}>
              {info.map(({icon,label,val,href,color})=>(
                <div key={label} className="card" style={{ padding:"16px 18px",cursor:href?"pointer":"default",display:"flex",alignItems:"center",gap:14 }}
                  onClick={()=>href&&window.open(href,"_blank")}>
                  <div style={{ width:36,height:36,borderRadius:8,flexShrink:0,background:`${color}12`,border:`1px solid ${color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem" }}>{icon}</div>
                  <div>
                    <div className="mono" style={{ fontSize:".6rem",color:color,letterSpacing:".12em" }}>{label}</div>
                    <div style={{ fontSize:".82rem",marginTop:2 }}>{val}</div>
                  </div>
                  {href&&<div style={{ marginLeft:"auto",color:color,opacity:.5,fontSize:".78rem" }}>→</div>}
                </div>
              ))}
            </div>
            <div className="card" style={{ padding:22,textAlign:"center",background:"linear-gradient(135deg,rgba(0,212,255,.06),rgba(0,255,179,.03))",borderColor:"rgba(0,212,255,.2)" }}>
              <div style={{ fontSize:"1.8rem",marginBottom:8 }}>🚀</div>
              <div style={{ fontWeight:700,marginBottom:6 }}>Available for hire</div>
              <div style={{ fontSize:".78rem",color:"var(--muted)",lineHeight:1.6 }}>Looking for internship or full-time roles in Data Engineering, Big Data, or Cloud.</div>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginTop:14 }}>
                <div style={{ width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 8px #10B981",color:"#10B981",animation:"pulseGlow 2s infinite" }}/>
                <span className="mono" style={{ fontSize:".66rem",color:"#10B981" }}>Open to opportunities</span>
              </div>
            </div>
          </div>

          <div className="reveal-r">
            <div className="card" style={{ padding:34 }}>
              <h3 style={{ fontWeight:700,fontSize:"1rem",marginBottom:22 }}>Send a Message</h3>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12 }}>
                {[["NAME","Your name","name","text"],["EMAIL","your@email.com","email","email"]].map(([l,ph,k,t])=>(
                  <div key={k}>
                    <label className="mono" style={{ fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em" }}>{l}</label>
                    <input className="form-inp" type={t} placeholder={ph} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:12 }}>
                <label className="mono" style={{ fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em" }}>SUBJECT</label>
                <input className="form-inp" placeholder="What's this about?" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/>
              </div>
              <div style={{ marginBottom:22 }}>
                <label className="mono" style={{ fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em" }}>MESSAGE</label>
                <textarea className="form-inp" rows={5} placeholder="Tell me about your project or opportunity..." style={{ resize:"vertical" }} value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})}/>
              </div>
              <button className="btn-p" style={{ width:"100%",justifyContent:"center" }} onClick={submit}>
                {sent?"✓ Message Sent!":"Send Message →"}
              </button>
              <p style={{ fontSize:".72rem",color:"var(--muted)",textAlign:"center",marginTop:12 }}>
                Or reach me at{" "}
                <a href="mailto:hamzazekri18@gmail.com" style={{ color:"var(--cyan)",textDecoration:"none" }}>hamzazekri18@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════ FOOTER ════════ */
function Footer() {
  return (
    <footer style={{ borderTop:"1px solid var(--border)",padding:"28px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",zIndex:2,flexWrap:"wrap",gap:14 }}>
      <div>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <div style={{ width:6,height:6,borderRadius:"50%",background:"var(--cyan)",boxShadow:"0 0 8px var(--cyan)" }}/>
          <span className="mono" style={{ fontSize:".7rem",color:"var(--cyan)",fontWeight:600 }}>HZ.dev</span>
        </div>
        <span className="mono" style={{ fontSize:".65rem",color:"rgba(180,210,255,.3)" }}>© 2026 Hamza Zekri — Data Engineer & Big Data Enthusiast</span>
      </div>
      <div style={{ display:"flex",gap:16 }}>
        {[["GitHub","https://github.com/hzekrii"],["LinkedIn","https://linkedin.com/in/hamza-zekri-20088a238/"],["Email","mailto:hamzazekri18@gmail.com"]].map(([l,h])=>(
          <a key={l} href={h} target="_blank" rel="noreferrer"
            style={{ color:"var(--muted)",textDecoration:"none",fontSize:".78rem",transition:"color .2s" }}
            onMouseEnter={e=>e.target.style.color="var(--cyan)"}
            onMouseLeave={e=>e.target.style.color="var(--muted)"}>
            {l}
          </a>
        ))}
      </div>
      <div style={{ display:"flex",alignItems:"center",gap:7 }}>
        <div style={{ width:6,height:6,borderRadius:"50%",background:"#10B981",color:"#10B981",animation:"pulseGlow 2s infinite" }}/>
        <span className="mono" style={{ fontSize:".66rem",color:"#10B981" }}>Available for hire</span>
      </div>
    </footer>
  );
}

/* ════════ SCROLL SPY ════════ */
function useScrollSpy() {
  const [active,setActive]=useState("home");
  useEffect(()=>{
    const secs=document.querySelectorAll("section[id]");
    const spy=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting)setActive(e.target.id); }),{threshold:.35});
    const rev=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting)e.target.classList.add("vis"); }),{threshold:.1});
    secs.forEach(s=>spy.observe(s));
    document.querySelectorAll(".reveal,.reveal-l,.reveal-r").forEach(el=>rev.observe(el));
    return()=>{ spy.disconnect(); rev.disconnect(); };
  },[]);
  return active;
}

/* ════════ APP ════════ */
export default function App() {
  const active = useScrollSpy();
  return (
    <>
      <GlobalStyles/>
      <ThreeScene/>
      <div className="noise"/>
      <Navbar active={active}/>
      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}
