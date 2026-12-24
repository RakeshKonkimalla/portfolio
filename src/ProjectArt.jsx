import React from 'react';

function GlimpseScene() {
  return <svg viewBox="0 0 560 330" focusable="false" fontFamily="monospace" fontSize="12">
    <defs><pattern id="glimpse-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" fill="none" stroke="white" opacity=".12"/>
    </pattern></defs>
    <rect width="560" height="330" fill="#263b73"/>
    <rect width="560" height="330" fill="url(#glimpse-grid)"/>
    <circle cx="280" cy="170" r="125" fill="#a6abff" opacity=".15"/>
    <g className="float">
      <rect x="185" y="28" width="171" height="277" rx="26" fill="#10172d" stroke="#c9d3ff" strokeWidth="2"/>
      <rect x="197" y="44" width="147" height="244" rx="17" fill="#e4e6ff"/>
      <rect x="212" y="66" width="115" height="12" rx="5" fill="#bbc3e1"/>
      <rect x="212" y="90" width="90" height="9" rx="4" fill="#bbc3e1"/>
      <rect x="212" y="116" width="112" height="53" rx="8" fill="#c4c8ff"/>
      <rect x="205" y="182" width="132" height="85" rx="12" fill="#1b2c5c"/>
      <text x="221" y="204" fill="white">GLIMPSE / VOICE</text>
      {Array.from({length: 10}, (_, i) => <rect key={i} className="wave" style={{'--delay': `${i * .09}s`}}
        x={222 + i * 10} y="220" width="5" height="24" rx="2" fill="#b7fce5"/>)}
      <circle cx="351" cy="164" r="22" fill="#d5fcb3" stroke="#10172d" strokeWidth="3"/>
      <path d="M345 164h12m-6-6v12" stroke="#192845" strokeWidth="2"/>
    </g>
    <text x="24" y="304" fill="#d6ddff">01 / CONTEXTUAL ASSISTANCE</text>
  </svg>;
}

function RetrievalScene() {
  const stages = [['DOCUMENT','▤','#e8e1fb'], ['FAISS','⊞','#f7e5a5'], ['ANSWER','✳','#e7f8d3']];
  return <svg viewBox="0 0 560 330" focusable="false" fontFamily="monospace" fontSize="12">
    <rect width="560" height="330" fill="#b9b2e8"/>
    <g fill="none" stroke="#6c619d" opacity=".5">{[38,78,118,158,198].map(r=><circle key={r} cx="280" cy="165" r={r}/>)}</g>
    <path className="dash" d="M130 165H430" stroke="#453a75" strokeWidth="2" strokeDasharray="5 7"/>
    {stages.map(([name, icon, fill], i) => <g key={name} transform={`translate(${38 + 182*i} 0)`}>
      <g className="float" style={{'--delay':`${.4*i}s`}} fill="#30234e" textAnchor="middle">
        <rect y="112" width="120" height="105" rx="12" fill={fill} stroke="#403567" strokeWidth="1.5"/>
        <text x="60" y="151" fontSize="27">{icon}</text><text x="60" y="186">{name}</text>
      </g>
    </g>)}
    <text x="24" y="304" fill="#403567">02 / RETRIEVAL AUGMENTED GENERATION</text>
  </svg>;
}

function ChessScene() {
  const pieces = [[15,26,'♜'], [139,26,'♚'], [232,26,'♜'], [108,181,'♘'], [139,243,'♔','#fff'], [77,243,'♗','#fff']];
  return <svg viewBox="0 0 560 330" focusable="false" fontFamily="monospace" fontSize="12">
    <rect width="560" height="330" fill="#213d37"/>
    <g transform="translate(65 30)">
      {Array.from({length:64},(_,i)=>{const col=i%8,row=Math.floor(i/8);return <rect key={i} x={31*col} y={31*row} width="31" height="31" fill={(row+col)%2?'#72917c':'#d4dcb7'}/>})}
      <g fontSize="30" fontFamily="DejaVu Sans, sans-serif" textAnchor="middle">{pieces.map(([x,y,piece,color])=><text key={`${x}-${y}`} x={x} y={y} fill={color||'#1c3029'}>{piece}</text>)}</g>
      <path className="move" d="M108 171L170 109m-17 3 17-3-3 17" fill="none" stroke="#f9db6e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g fill="#e4efd7"><text x="343" y="98">LOCAL ENGINE</text><text x="343" y="133" fontSize="28" fontWeight="bold">WASM</text><text x="343" y="163">STOCKFISH 18</text>
      <rect x="343" y="182" width="135" height="6" rx="3" fill="#547866"/><rect className="barfill" x="343" y="182" width="102" height="6" rx="3" fill="#f9db6e"/>
      <text x="343" y="218">32/32 CHECKS</text><text x="24" y="304">03 / PERMITTED CHESS ANALYSIS</text>
    </g>
  </svg>;
}

function MarketScene() {
  const produce=[['RICE','#e8dfb0','#aa913c'],['TOMATO','#f4c8ac','#c75f45'],['MAIZE','#f3dfaa','#d7a53d']];
  return <svg viewBox="0 0 560 330" focusable="false" fontFamily="monospace" fontSize="12">
    <rect width="560" height="330" fill="#e8a96a"/>
    <g opacity=".25" fill="none" stroke="#a15635">{Array.from({length:15},(_,i)=><path key={i} d={`M0 ${i*30}Q280 ${i*30-90} 560 ${i*30}`}/>)}</g>
    <g className="float"><rect x="77" y="39" width="406" height="245" rx="13" fill="#fff5df" stroke="#9d6037" strokeWidth="2"/>
      <rect x="77" y="39" width="406" height="37" rx="13" fill="#375b3b"/><text x="94" y="63" fontSize="14" fill="#fff">AGRI DIRECT / MARKET</text>
      <text x="96" y="104" fontSize="18" fontFamily="sans-serif" fontWeight="bold" fill="#28482e">Fresh from the source.</text>
      {produce.map(([name,back,ink],i)=><g key={name} transform={`translate(${96+123*i} 0)`}>
        <rect y="120" width="110" height="126" rx="8" fill="#fff"/><rect x="7" y="127" width="96" height="72" rx="6" fill={back}/>
        {[30,54,78].map((x,j)=><ellipse key={x} cx={x} cy="162" rx="12" ry="20" fill={ink} transform={`rotate(${15*(j-1)} ${x} 162)`}/>)}
        <text x="9" y="219" fill="#28482e">{name}</text><rect x="9" y="230" width="69" height="4" rx="2" fill="#b8cda6"/>
      </g>)}
    </g><text x="24" y="309" fill="#67391f">04 / FARMER TO BUYER</text>
  </svg>;
}

const scenes = [GlimpseScene, RetrievalScene, ChessScene, MarketScene];
export default function ProjectArt({index}) {
  const Scene = scenes[index];
  return <div className="art" aria-hidden="true"><Scene/></div>;
}
