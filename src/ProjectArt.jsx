import React from 'react';

// Draw each project in the browser; no screenshot or handoff illustration is shipped.
export default function ProjectArt({index}) {
  return <div className="art" aria-hidden="true"><div className={'drawing scene'+index}>
    {index===0 && <><div className="halo"/><div className="phone"><div className="screen"><i/><i/><b/><div className="audio">GLIMPSE / VOICE<div className="waveform">{Array.from({length:17},(_,i)=><span key={i} style={{height:12+6*Math.sin(i)}}/>)}</div></div></div><span className="agentDot">••</span></div></>}
    {index===1 && <div className="pipeline">{['Document','Index','Answer'].map(s=><b key={s}>{s}</b>)}</div>}
    {index===2 && <div className="board">♞</div>}
    {index===3 && <div className="market"><b>Agri Direct</b><p>Fresh from the source.</p><div>Rice　 ·　 Tomato　 ·　 Maize</div></div>}
    <small>{['01 / CONTEXTUAL ASSISTANT','02 / DOCUMENT RETRIEVAL','03 / LOCAL CHESS ENGINE','04 / FARMER TO BUYER'][index]}</small>
  </div></div>;
}
