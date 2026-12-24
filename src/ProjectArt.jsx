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

// Draw each project in the browser; no screenshot or handoff illustration is shipped.
export default function ProjectArt({index}) {
  if (index === 0) return <div className="art" aria-hidden="true"><GlimpseScene/></div>;
  return <div className="art" aria-hidden="true"><div className={'drawing scene'+index}>
    {index===1 && <div className="pipeline">{['Document','Index','Answer'].map(s=><b key={s}>{s}</b>)}</div>}
    {index===2 && <div className="board">♞</div>}
    {index===3 && <div className="market"><b>Agri Direct</b><p>Fresh from the source.</p><div>Rice　 ·　 Tomato　 ·　 Maize</div></div>}
    <small>{['01 / CONTEXTUAL ASSISTANT','02 / DOCUMENT RETRIEVAL','03 / LOCAL CHESS ENGINE','04 / FARMER TO BUYER'][index]}</small>
  </div></div>;
}
