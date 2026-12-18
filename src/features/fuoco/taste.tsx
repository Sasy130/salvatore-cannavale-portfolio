"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame, Leaf, Sparkle, X } from "lucide-react";
import { menuItems } from "./menu-data";
import { fuocoPaths, getMenuPrice } from "./restaurant";
import { Photo } from "./ui";

// Each choice shares the same recipe, pricing and photography as the menu.
const profiles = [
  { id: "margherita", label: "Fresca", icon: Leaf, color: "#364731" },
  { id: "marinara", label: "Aromatica", icon: Sparkle, color: "#88421c" },
  { id: "diavola", label: "Piccante", icon: Flame, color: "#9b291d" },
].flatMap(profile => {
  const item = menuItems.find(entry => entry.id === profile.id);
  return item ? [{ ...profile, item }] : [];
});

export function Taste() {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{x: number; y: number} | null>(null);
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState(false);
  if (!profiles.length) return null;
  const { item } = profiles[index];
  const price = getMenuPrice(item.price);
  const choose = (step: number) => setIndex(current => (current + step + profiles.length) % profiles.length);

  return <>
    <button className="fuoco-seal" type="button" aria-haspopup="dialog" aria-controls="fuoco-taste" aria-label="Scegli per gusto" onClick={() => {
      setVisited(true);
      dialog.current?.showModal();
    }}>
      <svg viewBox="0 0 124 124" aria-hidden="true">
        <defs>
          <path id="fuoco-seal-ring" d="M62 62m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
        </defs>
        <text><textPath href="#fuoco-seal-ring" startOffset="1.5%" textLength="278">SCEGLI PER GUSTO · SCEGLI PER GUSTO · </textPath></text>
      </svg>
      <ArrowUpRight aria-hidden="true" size={40} strokeWidth={1.2} />
    </button>
    <noscript><style>{".fuoco-seal{display:none!important}"}</style></noscript>
    <dialog
      id="fuoco-taste"
      ref={dialog}
      className="fuoco-taste"
      aria-labelledby="fuoco-taste-title"
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const next = (index + (event.key === "ArrowRight" ? 1 : -1) + profiles.length) % profiles.length;
        setIndex(next);
        dialog.current?.querySelectorAll<HTMLButtonElement>(".fuoco-flavors button")[next]?.focus();
      }}
    >
      <div className="fuoco-taste-paper">
        <button type="button" className="fuoco-taste-close" aria-label="Chiudi la selezione" onClick={() => dialog.current?.close()}><X strokeWidth={1.35} aria-hidden="true" /></button>
        <div
          className="fuoco-taste-images"
          onTouchStart={event => {
            const point = event.touches[0];
            start.current = event.touches.length === 1 ? {x:point.clientX,y:point.clientY} : null;
          }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={event => {
            const origin = start.current;
            start.current = null;
            if (!origin || event.touches.length) return;
            const point = event.changedTouches[0];
            const delta = point.clientX-origin.x;
            if (Math.abs(delta)>42 && Math.abs(delta)>1.6*Math.abs(point.clientY-origin.y)) choose(delta < 0 ? 1 : -1);
          }}
        >
          {visited && profiles.map(({ item: pizza }, avatar) => (
            <div className="fuoco-taste-scene" key={pizza.id} aria-hidden={avatar !== index} data-active={avatar === index}>
              {pizza.image ? <Photo file={pizza.image} alt={pizza.alt || pizza.name} sizes="(max-width:760px) 100vw, 46vw"/> : <span>{pizza.name}</span>}
            </div>
          ))}
          <span className="fuoco-taste-count" aria-hidden="true">0{index+1} / 0{profiles.length}</span>
        </div>
        <div className="fuoco-taste-content">
          <p>Le classiche di Fuoco</p>
          <h2 id="fuoco-taste-title">Come <em>la vuoi?</em></h2>
          <div className="fuoco-flavors" role="group" aria-label="Scegli il gusto">
            {profiles.map(({label, icon: Icon, color, id}, option) => (
              <button
                type="button"
                key={id}
                aria-pressed={option === index}
                style={index === option ? {background:color, borderColor:color} : undefined}
                onClick={() => setIndex(option)}
              >
                <Icon aria-hidden="true" size={19} strokeWidth={1.5} />
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true" className="fuoco-taste-result">
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.ingredients.join(" · ")}</p>
              <span>{price.caption} <strong>{price.value}</strong></span>
            </div>
          </div>
          <Link href={fuocoPaths.menu + "?view=quick#" + item.id} className="fuoco-taste-link" onClick={() => dialog.current?.close()}>Scopri nel menu <ArrowUpRight size={19} aria-hidden="true"/></Link>
          <small>Allergeni da verificare con il locale.</small>
        </div>
      </div>
    </dialog>
  </>;
}
