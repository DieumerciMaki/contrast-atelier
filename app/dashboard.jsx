"use client";

import { useState } from "react";
import { records } from "./records.mjs";

const isHex = value => /^#[0-9a-f]{6}$/i.test(value);
function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255);
  const linear = channels.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
}
function ratio(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
}
const rules = [
  ["AA normal text", 4.5], ["AA large text", 3],
  ["AAA normal text", 7], ["AAA large text", 4.5],
];

export default function Dashboard() {
  const [foreground,setForeground] = useState("#292040");
  const [background,setBackground] = useState("#f5e4ff");
  const [target,setTarget] = useState("foreground");
  const [term,setTerm] = useState("");
  const [notice,setNotice] = useState("");
  const valid = isHex(foreground) && isHex(background);
  const score = valid ? ratio(foreground,background) : 0;
  const accessibleText = isHex(background)
    ? (ratio("#000000",background) >= ratio("#ffffff",background) ? "#000000" : "#ffffff")
    : "";
  const snippet = "color: " + foreground + ";\nbackground-color: " + background + ";";
  function apply(color,value) {
    if(color === "foreground") setForeground(value);
    else setBackground(value);
    setNotice("");
  }
  const matches = records.filter(([name,hex]) => (name + " " + hex).includes(term.trim().toLowerCase()));

  return <div className="workbench">
    <section className="panel" aria-labelledby="pair">
      <h2 id="pair">Test a color pair</h2>
      <div className="toolbar" style={{marginTop:16}}>
        {[["foreground",foreground],["background",background]].map(([key,value]) =>
          <label key={key}>{key === "foreground" ? "Text color" : "Background color"}
            <span className="row">
              <input aria-label={key + " color picker"} type="color" value={isHex(value)?value:"#000000"} onChange={e=>apply(key,e.target.value)} />
              <input aria-label={key + " hex value"} className="mono" value={value} maxLength={7} onChange={e=>apply(key,e.target.value)} />
            </span>
          </label>)}
        <button onClick={()=>{setForeground(background);setBackground(foreground);setNotice("");}}>Swap colors</button>
      </div>
      <div className="preview" style={valid?{color:foreground,backgroundColor:background}:undefined}>
        <strong>{valid ? score.toFixed(2) + ":1" : "Enter two six-digit hex colors"}</strong>
        <p>Good morning. This is how your text will look.</p>
      </div>
      <div className="row" style={{marginTop:16}}>{rules.map(([name,threshold])=>
        <p className="rule" key={name}>{name} <strong>{valid ? (score>=threshold ? "Pass" : "Fail") : "—"}</strong></p>)}</div>
      <p className="result">Large text is at least 18 pt regular or 14 pt bold. Results apply to these opaque colors.</p>
      <div className="row"><button className="primary" disabled={!valid} onClick={async()=>{
        try{await navigator.clipboard.writeText(snippet);setNotice("CSS copied.");}
        catch{setNotice(snippet);}
      }}>Copy CSS</button>
      {accessibleText && <button onClick={()=>apply("foreground",accessibleText)}
        disabled={foreground.toLowerCase() === accessibleText}>Use {accessibleText === "#000000" ? "black" : "white"} text</button>}
      <span role="status" className="mono">{notice}</span></div>
      <p className="result"><a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG contrast guidance ↗</a></p>
    </section>
    <section className="panel" aria-labelledby="palette">
      <h2 id="palette">CSS named colors</h2>
      <div className="toolbar" style={{marginTop:16}}>
        <label className="grow">Find a color<input type="search" value={term} onChange={e=>setTerm(e.target.value)}/></label>
        <label>Apply swatch to<select value={target} onChange={e=>setTarget(e.target.value)}><option value="foreground">Text</option><option value="background">Background</option></select></label>
      </div>
      <p className="result">{matches.length} matches</p>
      <div className="grid">{matches.map(([name,hex])=><button key={name} className="card swatch" onClick={()=>apply(target,hex)}>
        <span aria-hidden="true" style={{backgroundColor:hex}}/><span><strong>{name}</strong><small className="mono">{hex}</small></span>
      </button>)}</div>
    </section>
  </div>;
}
