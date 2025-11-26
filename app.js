const ui=document.getElementById('ui');
const out=document.getElementById('out');
ui.innerHTML='<label>Amplitude <input id="a" type="range" min="4" max="40" value="18"/></label><label>Speed <input id="s" type="range" min="1" max="12" value="6"/></label>';
const wave=document.createElement('div');
wave.style.cssText='width:100%;height:140px;border-radius:10px;border:1px solid #35648f;background:linear-gradient(180deg,#0f2945,#0a1a2f);position:relative;overflow:hidden';
const blob=document.createElement('div');
blob.style.cssText='position:absolute;inset:auto -10% -35%;height:130%;background:radial-gradient(circle at 50% 45%,#69d6ff,#225b88 65%,#12324f);border-radius:45%;';
wave.appendChild(blob);document.querySelector('.app').insertBefore(wave,document.querySelector('.out-wrap'));
let t=0;function frame(){const a=+document.getElementById('a').value;const s=+document.getElementById('s').value;t+=s/20;blob.style.transform=`translateY(${Math.sin(t)*a}px) rotate(${t*8}deg)`;out.textContent=`Amplitude: ${a}\nSpeed: ${s}`;requestAnimationFrame(frame)}frame();
