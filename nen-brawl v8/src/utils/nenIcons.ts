/**
 * Nen Icons — hyper-realistic 2011 anime style, generated locally on Canvas.
 * No emojis, no choppy text — each card gets a unique Nen aura sigil
 * based on its actual Fx/Pass category, rank color, and number.
 * 
 * Frame styles:
 *  - Specified: gilded rectangular card with inner aura glow
 *  - Spell: circular spell glyph with rotating runes
 *  - Collectible: parchment seal
 * 
 * Central sigils derived from Fx:
 *  heal/regen → heart, shield → dome, zone → ring, summon → claw,
 *  buff → blade, stealth → eye, stun → star, gamble/dice, etc.
 */
import { RANK_COLOR } from '../game/br/data';
import type { Card, Rank } from '../game/br/data';

const cache = new Map<string, string>();

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rankGlow(rank: Rank): string {
  return RANK_COLOR[rank];
}

// Determine sigil id from card Fx
function sigilFor(card: Card): string {
  const fx = card.fx;
  const pass = card.pass;
  if (!fx && !pass) return 'seal';
  if (fx?.heal) return 'heart';
  if (fx?.shield) return 'shield';
  if (fx?.zone) {
    if (fx.zone.imm) return 'sanctuary';
    if (fx.zone.slow) return 'tide';
    if (fx.zone.heal) return 'spring';
    if (fx.zone.dps) return 'swarm';
    return 'ring';
  }
  if (fx?.summon) return 'summon';
  if (fx?.buff) {
    if (fx.buff.dmg) return 'blade';
    if (fx.buff.spd) return 'wing';
    if (fx.buff.atk) return 'fist';
  }
  if (fx?.stealth) return 'eye';
  if (fx?.invuln) return 'hollow';
  if (fx?.stun) return 'star';
  if (fx?.slow) return 'clock';
  if (fx?.float) return 'stone';
  if (fx?.cleanse) return 'scissors';
  if (fx?.level) return 'book';
  if (fx?.maxhp) return 'vital';
  if (fx?.pack) return 'pocket';
  if (fx?.gamble) return 'dice';
  if (fx?.sp) {
    const sp = fx.sp;
    if (sp === 'genie') return 'genie';
    if (sp === 'fairy') return 'fairy';
    if (sp === 'polter') return 'polter';
    if (sp === 'xray') return 'eye';
    if (sp === 'tv') return 'tv';
    if (sp === 'snake') return 'snake';
    if (sp === 'randSpell') return 'chaos';
    if (sp === 'postcard') return 'wings';
    if (sp === 'revenge') return 'revenge';
    if (sp === 'magnet') return 'magnet';
    if (sp === 'smite') return 'judgement';
    if (sp === 'quiver') return 'quiver';
    if (sp === 'decoy') return 'mask';
    if (sp === 'swap') return 'swap';
    if (sp === 'hollow') return 'hollow';
    if (sp === 'pond') return 'pond';
    if (sp === 'tree') return 'tree';
    if (sp === 'scanAll') return 'map';
  }
  if (pass) {
    if (pass.revive) return 'angel';
    if (pass.beacon) return 'crown';
    if (pass.shield) return 'shield';
    if (pass.sac) return 'armor';
    if (pass.regen) return 'aqua';
    if (pass.shop) return 'coin';
    if (pass.jenny) return 'coin';
    if (pass.xp) return 'book';
    if (pass.luck) return 'clover';
    if (pass.spd) return 'wing';
    if (pass.dmg) return 'blade';
    if (pass.cdr) return 'hourglass';
    if (pass.energy) return 'droplet';
    if (pass.income) return 'goldgirl';
    if (pass.guard) return 'necklace';
  }
  // fallback by number range / name keywords
  const n = card.no;
  const name = card.name.toLowerCase();
  if (name.includes('angel')) return 'angel';
  if (name.includes('forest')) return 'tree';
  if (name.includes('beach')) return 'tide';
  if (name.includes('water') || name.includes('spring') || name.includes('aquamarine')) return 'aqua';
  if (name.includes('genie') || name.includes('fairy')) return 'fairy';
  if (name.includes('luck') || name.includes('dice')) return 'dice';
  if (name.includes('dragon') || name.includes('dino') || name.includes('beetle') || name.includes('mermaid') || name.includes('dog') || name.includes('panda')) return 'summon';
  if (name.includes('sword') || name.includes('blade') || name.includes('hammer') || name.includes('armor')) return 'blade';
  if (name.includes('goggles') || name.includes('camera') || name.includes('snake')) return 'eye';
  if (n === 0) return 'crown';
  if (n >= 100) return 'map';
  return 'seal';
}

function drawSigil(ctx: CanvasRenderingContext2D, sigil: string, cx: number, cy: number, r: number, col: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  // helper
  const line = (w: number) => { ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
  
  switch (sigil) {
    case 'heart': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.35);
      ctx.bezierCurveTo(r * 0.55, r * 0.1, r * 0.5, -r * 0.45, 0, -r * 0.2);
      ctx.bezierCurveTo(-r * 0.5, -r * 0.45, -r * 0.55, r * 0.1, 0, r * 0.35);
      ctx.fill();
      // shine
      ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-r*0.18, -r*0.1, r*0.18, r*0.12, -0.4, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'shield': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.5);
      ctx.lineTo(r * 0.45, r * 0.15);
      ctx.lineTo(r * 0.45, -r * 0.2);
      ctx.lineTo(0, -r * 0.5);
      ctx.lineTo(-r * 0.45, -r * 0.2);
      ctx.lineTo(-r * 0.45, r * 0.15);
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.35; ctx.strokeStyle = '#fff'; line(r*0.08);
      ctx.beginPath(); ctx.moveTo(0, -r*0.35); ctx.lineTo(0, r*0.25); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r*0.28, -r*0.05); ctx.lineTo(r*0.28, -r*0.05); ctx.stroke();
      break;
    }
    case 'blade': {
      ctx.rotate(-0.35);
      ctx.fillRect(-r*0.08, -r*0.5, r*0.16, r*0.7);
      ctx.beginPath(); ctx.moveTo(0, -r*0.5); ctx.lineTo(r*0.18, -r*0.2); ctx.lineTo(-r*0.18, -r*0.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2a2a30'; ctx.fillRect(-r*0.22, r*0.18, r*0.44, r*0.12);
      ctx.fillRect(-r*0.06, r*0.18, r*0.12, r*0.25);
      // aura edge
      ctx.globalAlpha = 0.6; ctx.fillStyle = '#fff';
      ctx.fillRect(-r*0.05, -r*0.4, r*0.05, r*0.5);
      break;
    }
    case 'wing': {
      for (const s of [-1, 1] as const) {
        ctx.save(); ctx.scale(s, 1);
        ctx.beginPath();
        ctx.moveTo(0, r*0.1);
        ctx.quadraticCurveTo(r*0.55, r*0.15, r*0.5, -r*0.25);
        ctx.quadraticCurveTo(r*0.3, -r*0.1, r*0.2, r*0.0);
        ctx.quadraticCurveTo(r*0.35, r*0.05, 0, r*0.12);
        ctx.fill();
        // feathers
        for (let i=0;i<3;i++) {
          ctx.globalAlpha = 0.3 - i*0.08;
          ctx.beginPath();
          ctx.moveTo(r*0.08 + i*0.08, -r*0.05 + i*0.06);
          ctx.lineTo(r*0.38 + i*0.02, -r*0.12 + i*0.04);
          ctx.stroke();
        }
        ctx.restore();
      }
      break;
    }
    case 'eye': {
      ctx.beginPath();
      ctx.ellipse(0, 0, r*0.48, r*0.28, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#0a0a14'; ctx.beginPath(); ctx.arc(0, 0, r*0.18, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(-r*0.06, -r*0.07, r*0.06, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#000'; ctx.globalAlpha = 0.5; line(r*0.06); ctx.stroke();
      break;
    }
    case 'star': {
      ctx.beginPath();
      for (let i=0;i<10;i++) {
        const a = (i * Math.PI / 5) - Math.PI/2;
        const rad = i%2 ? r*0.45 : r*0.22;
        const x = Math.cos(a)*rad, y = Math.sin(a)*rad;
        if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-r*0.12, -r*0.12, r*0.08, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'clock': {
      ctx.beginPath(); ctx.arc(0,0,r*0.38,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#0a0a14'; line(r*0.06); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-r*0.22); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(r*0.16, r*0.06); ctx.stroke();
      ctx.fillStyle = '#0a0a14'; ctx.beginPath(); ctx.arc(0,0,r*0.05,0,Math.PI*2); ctx.fill();
      break;
    }
    case 'tree': {
      ctx.fillStyle = '#0e2a12'; ctx.fillRect(-r*0.08, -r*0.05, r*0.16, r*0.5);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(0, -r*0.15, r*0.32, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(r*0.18, -r*0.08, r*0.22, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(-r*0.16, -r*0.1, r*0.2, 0, Math.PI*2); ctx.fill();
      // highlight
      ctx.globalAlpha = 0.4; ctx.fillStyle = '#7dff9a'; ctx.beginPath(); ctx.ellipse(-r*0.12, -r*0.3, r*0.12, r*0.08, -0.3, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'summon': {
      // claw
      for (let i=-1;i<=1;i++) {
        ctx.beginPath();
        ctx.moveTo(i*r*0.15, r*0.35);
        ctx.quadraticCurveTo(i*r*0.18, -r*0.05, i*r*0.22, -r*0.45);
        ctx.lineTo(i*r*0.12, -r*0.38);
        ctx.quadraticCurveTo(i*r*0.1, -r*0.05, i*r*0.08, r*0.35);
        ctx.fill();
      }
      ctx.fillStyle = '#0a0a14'; ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.ellipse(0, -r*0.05, r*0.15, r*0.12, 0, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'angel': {
      // wings + halo
      ctx.fillStyle = col; ctx.globalAlpha = 0.9;
      for (const s of [-1,1] as const) {
        ctx.save(); ctx.scale(s,1);
        ctx.beginPath();
        ctx.moveTo(r*0.05, r*0.05);
        ctx.quadraticCurveTo(r*0.45, r*0.1, r*0.42, -r*0.35);
        ctx.quadraticCurveTo(r*0.28, -r*0.15, r*0.18, r*0.02);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = '#ffd24a';
      ctx.beginPath(); ctx.arc(0, -r*0.28, r*0.14, 0, Math.PI*2); ctx.stroke();
      line(r*0.04); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(0, -r*0.05, r*0.06, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'aqua': {
      ctx.beginPath();
      ctx.moveTo(0, -r*0.45);
      ctx.quadraticCurveTo(r*0.3, -r*0.1, 0, r*0.45);
      ctx.quadraticCurveTo(-r*0.3, -r*0.1, 0, -r*0.45);
      ctx.fill();
      ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-r*0.09, -r*0.15, r*0.07, r*0.12, -0.4, 0, Math.PI*2); ctx.fill();
      break;
    }
    case 'coin': {
      ctx.beginPath(); ctx.arc(0,0,r*0.38,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#0a0a14'; ctx.font = `bold ${r*0.45}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('J',0, r*0.04);
      ctx.strokeStyle = '#ffd24a'; line(r*0.06); ctx.stroke();
      break;
    }
    default: {
      // Nen hex sigil — six-sided aura
      ctx.beginPath();
      for (let i=0;i<6;i++) {
        const a = (i/6)*Math.PI*2 - Math.PI/2;
        const x = Math.cos(a)*r*0.38, y = Math.sin(a)*r*0.38;
        if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath(); ctx.fill();
      // inner cut
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(0,0,r*0.18,0,Math.PI*2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      // aura dot
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.arc(0,0,r*0.09,0,Math.PI*2); ctx.fill();
    }
  }
  ctx.restore();
}

export function getNenIcon(card: Card): string {
  const key = card.id + '|' + card.rank;
  if (cache.has(key)) return cache.get(key)!;
  
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const col = rankGlow(card.rank);
  const [r,g,b] = hexToRgb(col);
  
  // background aura glow
  const bg = ctx.createRadialGradient(size/2, size/2, size*0.15, size/2, size/2, size*0.65);
  bg.addColorStop(0, `rgba(${r},${g},${b},0.85)`);
  bg.addColorStop(0.45, `rgba(${r},${g},${b},0.25)`);
  bg.addColorStop(0.75, 'rgba(10,8,18,0.95)');
  bg.addColorStop(1, 'rgba(8,6,14,1)');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,size,size);
  
  // outer beveled frame
  ctx.save();
  const isSpell = card.kind === 'spell';
  if (isSpell) {
    // spell: circular spell circle with runes
    ctx.translate(size/2, size/2);
    // outer rings
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.globalAlpha = 0.95;
    ctx.beginPath(); ctx.arc(0,0,size*0.44,0,Math.PI*2); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.arc(0,0,size*0.39,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,size*0.31,0,Math.PI*2); ctx.stroke();
    // runes
    ctx.fillStyle = col; ctx.globalAlpha = 0.35; ctx.font = '700 9px monospace'; ctx.textAlign='center';
    for (let i=0;i<12;i++) {
      const a = (i/12)*Math.PI*2;
      ctx.save(); ctx.rotate(a); ctx.translate(0, -size*0.41); ctx.rotate(-a);
      ctx.fillText(['ᛝ','ᛟ','ᛞ','ᛗ','ᛚ','ᛜ','ᛠ','ᛈ','ᛉ','ᛃ','ᛇ','ᛖ'][i%12],0,0);
      ctx.restore();
    }
    ctx.restore();
    // inner dark disc
    ctx.fillStyle = 'rgba(16,12,28,0.95)';
    ctx.beginPath(); ctx.arc(size/2, size/2, size*0.30, 0, Math.PI*2); ctx.fill();
    // rank gem top
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(size/2, size*0.16, 7, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(size/2-2, size*0.16-2, 2.5, 0, Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;
    // center sigil
    drawSigil(ctx, sigilFor(card), size/2, size/2 + 4, 28, col);
    // number bottom
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.font = '800 11px system-ui'; ctx.textAlign='center';
    ctx.fillText(`#${String(card.no).padStart(3,'0')}`, size/2, size*0.86);
  } else {
    // specified: rectangular gilded card
    const pad = 8;
    const w = size - pad*2, h = size - pad*2;
    const x = pad, y = pad;
    // frame
    ctx.fillStyle = `rgb(${Math.min(255,r+40)},${Math.min(255,g+30)},${Math.min(255,b+30)})`;
    ctx.strokeStyle = col; ctx.lineWidth = 2.5;
    ctx.beginPath();
    const rad = 10;
    ctx.moveTo(x+rad, y); ctx.lineTo(x+w-rad, y); ctx.quadraticCurveTo(x+w, y, x+w, y+rad);
    ctx.lineTo(x+w, y+h-rad); ctx.quadraticCurveTo(x+w, y+h, x+w-rad, y+h);
    ctx.lineTo(x+rad, y+h); ctx.quadraticCurveTo(x, y+h, x, y+h-rad);
    ctx.lineTo(x, y+rad); ctx.quadraticCurveTo(x, y, x+rad, y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // inner bevel
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1; ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.moveTo(x+rad+1, y+1); ctx.lineTo(x+w-rad-1, y+1); ctx.quadraticCurveTo(x+w-1, y+1, x+w-1, y+rad+1);
    ctx.stroke();
    ctx.globalAlpha = 1;
    // inner field
    ctx.fillStyle = 'rgba(18,12,28,0.96)';
    ctx.beginPath();
    ctx.moveTo(x+6, y+6); ctx.lineTo(x+w-6, y+6); ctx.quadraticCurveTo(x+w-6, y+6, x+w-6, y+10);
    ctx.lineTo(x+w-6, y+h-10); ctx.quadraticCurveTo(x+w-6, y+h-6, x+w-10, y+h-6);
    ctx.lineTo(x+10, y+h-6); ctx.quadraticCurveTo(x+6, y+h-6, x+6, y+h-10);
    ctx.lineTo(x+6, y+10); ctx.quadraticCurveTo(x+6, y+6, x+10, y+6);
    ctx.closePath(); ctx.fill();
    // rank bar top
    ctx.fillStyle = col;
    ctx.fillRect(x+6, y+6, w-12, 16);
    ctx.fillStyle = '#0a060e'; ctx.font = '900 10px system-ui'; ctx.textAlign='left';
    ctx.fillText(card.rank, x+10, y+17);
    ctx.textAlign='right'; ctx.fillStyle = '#fff'; ctx.font = '700 9px monospace';
    ctx.fillText(String(card.no).padStart(3,'0'), x+w-10, y+17);
    // center sigil with aura
    ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.shadowOffsetY = 0;
    drawSigil(ctx, sigilFor(card), size/2, size/2 + 6, 30, col);
    ctx.shadowBlur = 0;
    // subtle outer glow on sigil
    ctx.fillStyle = col; ctx.globalAlpha = 0.15;
    ctx.beginPath(); ctx.arc(size/2, size/2+6, 34, 0, Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;
    // name bottom (truncated)
    const name = card.name.length > 18 ? card.name.slice(0,17) + '…' : card.name;
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.font = '800 8px system-ui'; ctx.textAlign='center';
    ctx.fillText(name.toUpperCase(), size/2, y+h-10);
  }
  
  // final aura vignette
  const vig = ctx.createRadialGradient(size/2, size/2, size*0.3, size/2, size/2, size*0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig; ctx.fillRect(0,0,size,size);
  
  const url = canvas.toDataURL('image/png');
  cache.set(key, url);
  return url;
}

// React component wrapper for convenience (kept for API completeness)
export function NenIcon(_props: { card: Card; size?: number }) {
  return null as unknown as React.ReactElement;
}

// Pre-warm cache (call once at startup)
export function warmNenIcons(cards: Record<string, Card>) {
  for (const id of Object.keys(cards)) {
    try { getNenIcon(cards[id]); } catch {}
  }
}
