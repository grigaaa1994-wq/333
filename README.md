<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Поддержка</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{color-scheme:light}
:root{
  --bg:#EDF2F7;--sf:#FFF;--sfs:#F8FAFC;
  --tl:#A8DADC;--bl:#B5C7FF;
  --t1:#2F2F2F;--t2:#6B7280;--t3:#9CA3AF;
  --bd:#E5E7EB;--bds:#D7DEE7;
  --ps:#F4C7C3;--as:#F3E3B2;--ss:#D7D3F0;--os:#F2D2B6;--cs:#CDEBDF;
  --rc:16px;--rb:20px;--rch:12px;
  /* motion tokens */
  --dur-fast:150ms;--dur-base:280ms;--dur-slow:480ms;--dur-breath:5s;
  --ease-soft:cubic-bezier(.4,0,.2,1);--ease-out:cubic-bezier(0,0,.3,1);
}

/* ── REDUCED MOTION ── */
@media(prefers-reduced-motion:reduce){
  :root{--dur-fast:0ms;--dur-base:80ms;--dur-slow:120ms;--dur-breath:14s}
  .circle{animation-duration:var(--dur-breath)!important}
  .sc.in,.ob-item,.sos-ac,.home-tool{animation:none!important;opacity:1!important;transform:none!important}
  #amb-blob1,#amb-blob2{animation:none!important}
}
body.rm{--dur-fast:0ms;--dur-base:80ms;--dur-slow:120ms;--dur-breath:14s}
body.rm .circle{animation-duration:var(--dur-breath)!important}
body.rm .sc.in,.rm .ob-item,.rm .sos-ac,.rm .home-tool{animation:none!important;opacity:1!important;transform:none!important}
body.rm #amb-blob1,body.rm #amb-blob2{animation:none!important}
body.rm .bp:active,body.rm .bs:active,body.rm .ac:active,body.rm .tc2:active{transform:none!important}

html,body{height:100%;width:100%;overflow:hidden;background:var(--bg);font-family:'Nunito',sans-serif}

/* ── AMBIENT BACKGROUND ── */
#amb{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
#amb-blob1{
  position:absolute;width:420px;height:420px;border-radius:50%;
  background:radial-gradient(circle,rgba(168,218,220,.18) 0%,transparent 65%);
  top:-80px;right:-60px;
  animation:ambDrift1 18s ease-in-out infinite alternate;
}
#amb-blob2{
  position:absolute;width:380px;height:380px;border-radius:50%;
  background:radial-gradient(circle,rgba(181,199,255,.13) 0%,transparent 65%);
  bottom:-60px;left:-80px;
  animation:ambDrift2 22s ease-in-out infinite alternate;
}
@keyframes ambDrift1{0%{transform:translate(0,0) scale(1)}100%{transform:translate(24px,18px) scale(1.06)}}
@keyframes ambDrift2{0%{transform:translate(0,0) scale(1)}100%{transform:translate(-18px,-22px) scale(1.04)}}

/* ── SCREENS ── */
.screen{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top)+44px) 24px calc(env(safe-area-inset-bottom)+76px);z-index:1;opacity:0;pointer-events:none;transition:opacity var(--dur-slow) var(--ease-soft);overflow-y:auto}
.screen.active{opacity:1;pointer-events:all}
.nn{padding-bottom:calc(env(safe-area-inset-bottom)+28px)}
.screen::-webkit-scrollbar{display:none}.screen{-ms-overflow-style:none;scrollbar-width:none}

/* screen enter: subtle upward fade */
@keyframes screenIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.screen.active.anim{animation:screenIn var(--dur-slow) var(--ease-out) forwards}

/* ── NAVBAR ── */
#nav{position:fixed;bottom:0;left:0;right:0;padding:0 4px calc(env(safe-area-inset-bottom)+6px);background:rgba(255,255,255,.92);backdrop-filter:blur(16px);border-top:1px solid var(--bd);display:flex;justify-content:space-around;align-items:flex-end;z-index:100;opacity:0;pointer-events:none;transition:opacity var(--dur-base) var(--ease-soft)}
#nav.on{opacity:1;pointer-events:all}
.nb{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 12px 5px;border:none;background:none;cursor:pointer;font-family:'Nunito',sans-serif;font-size:10px;font-weight:700;color:var(--t3);letter-spacing:.02em;transition:color var(--dur-base) var(--ease-soft)}
.nb.active{color:var(--tl)}

/* ── BACK BUTTON ── */
.bk{position:absolute;top:calc(env(safe-area-inset-top)+8px);left:14px;width:38px;height:38px;border:none;background:rgba(255,255,255,.72);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:17px;z-index:10;backdrop-filter:blur(8px);color:var(--t2);transition:background var(--dur-base),transform var(--dur-fast)}
.bk:active{transform:scale(.92)}

/* ── SOS FAB ── */

/* ── TOAST ── */
#toast{position:fixed;bottom:calc(env(safe-area-inset-bottom)+88px);left:50%;transform:translateX(-50%) translateY(16px);background:rgba(47,47,47,.9);color:#fff;padding:9px 20px;border-radius:24px;font-size:13px;font-weight:600;font-family:'Nunito',sans-serif;z-index:200;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;white-space:nowrap}
#toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

/* ── TYPOGRAPHY ── */
.h1{font-size:26px;font-weight:700;color:var(--t1);line-height:1.25;letter-spacing:-.02em;text-align:center}
.h1l{font-size:24px;font-weight:700;color:var(--t1);line-height:1.3;letter-spacing:-.01em}
.sub{font-size:16px;font-weight:300;color:var(--t2);line-height:1.5;text-align:center;max-width:300px}
.subl{font-size:15px;font-weight:300;color:var(--t2);line-height:1.5}
.spt{font-size:14px;font-weight:400;color:#8B95A7;line-height:1.5;text-align:center;max-width:280px}
.ht{font-size:13px;font-weight:300;color:var(--t3);line-height:1.5;text-align:center}
.sttl{font-size:12px;font-weight:700;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;width:100%;margin-bottom:6px}

/* ── BUTTONS — tap feedback ── */
.bp{width:100%;height:52px;border:none;border-radius:var(--rb);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:17px;font-weight:700;cursor:pointer;letter-spacing:.01em;box-shadow:0 6px 18px rgba(168,218,220,.35);transition:opacity var(--dur-base),transform var(--dur-fast) var(--ease-soft)}
.bp:focus{outline:none}.bp:active{opacity:.88;transform:scale(.979)}
.bs{width:100%;height:50px;border-radius:18px;border:1px solid var(--bds);background:rgba(255,255,255,.7);color:#4B5563;font-family:'Nunito',sans-serif;font-size:16px;font-weight:400;cursor:pointer;backdrop-filter:blur(4px);transition:background var(--dur-base),transform var(--dur-fast)}
.bs:focus{outline:none}.bs:active{transform:scale(.979)}
.bg{background:none;border:none;color:var(--t3);font-family:'Nunito',sans-serif;font-size:14px;font-weight:400;cursor:pointer;padding:8px 16px;transition:opacity var(--dur-base)}
.bg:active{opacity:.6}
.bdng{width:100%;height:46px;border-radius:14px;border:1px solid #f4c7c3;background:rgba(244,199,195,.15);color:#9B5350;font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;cursor:pointer;transition:background var(--dur-base),transform var(--dur-fast)}
.bdng:active{background:rgba(244,199,195,.3);transform:scale(.979)}

/* ── BREATHING CIRCLE ── */
.cw{position:relative;display:flex;align-items:center;justify-content:center}
/* ambient glow ring */
.cw::after{content:'';position:absolute;border-radius:50%;opacity:.5;animation:glowPulse 5s ease-in-out infinite}
.cw::before{content:'';position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(168,218,220,.22) 0%,transparent 68%)}
.circle{border-radius:50%;background:radial-gradient(circle at 38% 36%,#d4f0f1,var(--tl) 62%);position:relative}
/* sizes */
.lg .cw{width:200px;height:200px}
.lg .circle{width:170px;height:170px;box-shadow:0 0 40px rgba(168,218,220,.5),0 0 90px rgba(168,218,220,.18)}
.lg .cw::before{inset:-28px}
.lg .cw::after{inset:-40px;background:radial-gradient(circle,rgba(168,218,220,.12) 0%,transparent 68%)}
.md .cw{width:160px;height:160px}
.md .circle{width:136px;height:136px;box-shadow:0 0 30px rgba(168,218,220,.45)}
.md .cw::before{inset:-22px}
.md .cw::after{inset:-30px;background:radial-gradient(circle,rgba(168,218,220,.1) 0%,transparent 68%)}

/* breathing keyframes — very gentle */
@keyframes bf{0%,100%{transform:scale(1);opacity:.88}50%{transform:scale(1.11);opacity:1}}
@keyframes bs2{0%,100%{transform:scale(1);opacity:.86}44%,52%{transform:scale(1.09);opacity:1}}
@keyframes b478{0%,100%{transform:scale(1);opacity:.86}36%,55%{transform:scale(1.11);opacity:1}}
@keyframes b66{0%,100%{transform:scale(1);opacity:.87}50%{transform:scale(1.10);opacity:1}}
@keyframes glowPulse{0%,100%{transform:scale(1);opacity:.4}50%{transform:scale(1.08);opacity:.7}}

.bl{font-size:14px;font-weight:300;color:var(--t2);letter-spacing:.06em;min-height:20px;transition:opacity .4s var(--ease-soft)}

/* ── STATE CARDS — cascade ── */
.sc{width:100%;padding:14px 18px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);display:flex;align-items:center;gap:14px;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.04);opacity:0;transition:background var(--dur-base),transform var(--dur-fast)}
.sc.in{animation:cardIn 380ms var(--ease-out) forwards}
.sc:active{transform:scale(.974);background:#F0F9FA}
.sc.pk{border-color:var(--tl);box-shadow:0 4px 14px rgba(168,218,220,.28)}
@keyframes cardIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.ci{font-size:24px;line-height:1;flex-shrink:0;width:34px;text-align:center}
.cb{display:flex;flex-direction:column;gap:2px}
.ct{font-size:16px;font-weight:600;color:var(--t1);line-height:1.2}
.cd{font-size:13px;font-weight:300;color:var(--t2);line-height:1.4}

/* ── ACTION CARDS ── */
.ac{width:100%;padding:16px 18px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);display:flex;align-items:center;gap:14px;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.04);transition:background var(--dur-base),transform var(--dur-fast),border-color var(--dur-base)}
.ac:active{transform:scale(.974);border-color:rgba(168,218,220,.5)}
.aci{font-size:26px;line-height:1;flex-shrink:0;width:36px;text-align:center}
.acb{display:flex;flex-direction:column;gap:2px}
.act{font-size:16px;font-weight:600;color:var(--t1)}
.acd{font-size:13px;font-weight:300;color:var(--t2);line-height:1.4}

/* SOS action cards cascade */
.sos-ac{opacity:0;animation:cardIn 380ms var(--ease-out) forwards}

/* ── ONBOARDING item cascade ── */
.ob-item{opacity:0;animation:cardIn 420ms var(--ease-out) forwards}

/* ── HOME tools cascade (first load only) ── */
.home-tool{opacity:0;animation:cardIn 380ms var(--ease-out) forwards}

/* ── BREATH TECH CARD ── */
.btc{width:100%;padding:16px 18px;border-radius:var(--rc);background:var(--sf);border:1.5px solid var(--bd);display:flex;align-items:center;justify-content:space-between;cursor:pointer;transition:background var(--dur-base),border-color var(--dur-base),transform var(--dur-fast)}
.btc:active{transform:scale(.974)}
.btc.rec{border-color:var(--tl);background:rgba(168,218,220,.06)}
.btl{display:flex;flex-direction:column;gap:3px}
.btt{font-size:16px;font-weight:600;color:var(--t1)}
.bts{font-size:13px;font-weight:300;color:var(--t2)}
.btr{font-size:11px;font-weight:700;color:var(--tl);background:rgba(168,218,220,.18);padding:3px 10px;border-radius:20px}
.btr.tip{background:rgba(168,218,220,.3);color:#1a8080}

/* ── SMALL STEP ── */
.step-opt{width:100%;padding:14px 18px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);cursor:pointer;font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t1);text-align:left;transition:background var(--dur-base),border-color var(--dur-base),transform var(--dur-fast)}
.step-opt:active{transform:scale(.974);border-color:var(--tl)}

/* ── MINI DOT ── */
.md2{width:30px;height:30px;border-radius:50%;background:rgba(168,218,220,.28);margin-bottom:14px;flex-shrink:0}

/* ── STATS ── */
.sr{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}
.scard{background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:16px 14px;display:flex;flex-direction:column;gap:4px}
.snum{font-size:28px;font-weight:700;color:var(--t1);line-height:1}
.slbl{font-size:12px;font-weight:400;color:var(--t3);line-height:1.3}
.scard.f{grid-column:1/-1}
.scard.hi{border-color:var(--tl);background:rgba(168,218,220,.06)}

/* ── CALENDAR ── */
.cg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;width:100%}
.cdn{font-size:11px;font-weight:600;color:var(--t3);text-align:center;padding:4px 0}
.cc{aspect-ratio:1;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-size:13px;font-weight:400;color:var(--t2);transition:background var(--dur-base)}
.cc:active{background:rgba(168,218,220,.2)}.cc.hd{font-weight:600;color:var(--t1)}.cc.td{background:rgba(168,218,220,.2);color:var(--t1);font-weight:700}.cc.emp{opacity:.3;pointer-events:none}
.cdot{width:5px;height:5px;border-radius:50%;margin-top:1px}

/* ── ENTRY CARD ── */
.ec{width:100%;padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);display:flex;flex-direction:column;gap:8px}
.ech{display:flex;align-items:center;justify-content:space-between}
.ea{display:flex;gap:6px}
.eab{padding:5px 10px;border-radius:10px;border:1px solid var(--bd);background:none;font-family:'Nunito',sans-serif;font-size:12px;font-weight:600;color:var(--t3);cursor:pointer;transition:background var(--dur-base)}
.eab.del{color:#9B5350;border-color:#f4c7c3}

/* ── MOOD / INTENSITY / HELPED ── */
.mt{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:var(--rch);font-size:12px;font-weight:600;cursor:pointer;border:2px solid transparent;transition:border-color var(--dur-base),transform var(--dur-fast)}
.mt.sel{border-color:rgba(0,0,0,.3)}.mt:active{transform:scale(.95)}
.tp{background:var(--ps);color:#9B5350}.ta{background:var(--as);color:#8B7339}.ts{background:var(--ss);color:#5B4D8E}.to{background:var(--os);color:#8B5E30}.tc{background:var(--cs);color:#2E7D5E}
.ib{flex:1;height:44px;border-radius:12px;border:1.5px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t2);cursor:pointer;transition:background var(--dur-base),border-color var(--dur-base),color var(--dur-base),transform var(--dur-fast)}
.ib.sel{background:rgba(168,218,220,.25);border-color:var(--tl);color:var(--t1)}.ib:active{transform:scale(.95)}
.hb{padding:7px 12px;border-radius:var(--rch);border:1.5px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:12px;font-weight:600;color:var(--t2);cursor:pointer;transition:background var(--dur-base),border-color var(--dur-base),transform var(--dur-fast)}
.hb.sel{background:rgba(168,218,220,.2);border-color:var(--tl);color:var(--t1)}.hb:active{transform:scale(.95)}

/* ── GROUNDING ── */
.gs{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:20px;width:100%}
.gn{width:52px;height:52px;border-radius:50%;background:rgba(168,218,220,.25);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--tl)}
.gp{display:flex;gap:8px;align-items:center}
.gd{width:8px;height:8px;border-radius:50%;background:var(--bd);transition:background var(--dur-slow),transform var(--dur-slow) var(--ease-soft)}
.gd.done{background:var(--tl)}.gd.cur{background:var(--tl);transform:scale(1.35)}

/* ── SETTINGS ── */
.sr2{width:100%;padding:15px 18px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);display:flex;align-items:center;gap:12px;cursor:pointer;font-size:15px;font-weight:400;color:var(--t1);transition:background var(--dur-base)}
.sr2 span:nth-child(2){flex:1}.sa{color:var(--t3);font-size:18px}
.tg{position:relative;display:inline-block;width:44px;height:24px;flex-shrink:0}
.tg input{opacity:0;width:0;height:0}
.sl{position:absolute;cursor:pointer;inset:0;background:var(--bd);border-radius:24px;transition:.3s}
.sl::before{content:'';position:absolute;height:18px;width:18px;left:3px;bottom:3px;background:white;border-radius:50%;transition:.3s}
.tg input:checked+.sl{background:var(--tl)}.tg input:checked+.sl::before{transform:translateX(20px)}

/* ── FORM ── */
.fi{width:100%;height:48px;padding:0 14px;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;color:var(--t1);outline:none;transition:border-color var(--dur-base),box-shadow var(--dur-base)}
.fi:focus{border-color:var(--tl);box-shadow:0 0 0 3px rgba(168,218,220,.18)}
textarea.fi{height:auto;min-height:80px;padding:12px 14px;resize:none;line-height:1.5}
.ms{width:100%;padding:12px 14px;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;color:var(--t1);outline:none;cursor:pointer}

/* ── TOOLS (Home grid) ── */
.tc2{background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:12px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;cursor:pointer;font-size:20px;transition:background var(--dur-base),transform var(--dur-fast),box-shadow var(--dur-base)}
.tc2 span{font-size:12px;font-weight:600;color:var(--t1);line-height:1.2}
.tc2:active{transform:scale(.96);box-shadow:0 2px 8px rgba(0,0,0,.06)}

/* ── QUICK STATES ── */
.qs{flex-shrink:0;padding:10px 14px;border-radius:var(--rch);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t2);cursor:pointer;white-space:nowrap;transition:background var(--dur-base),transform var(--dur-fast)}
.qs:active{transform:scale(.94)}

/* ── SOUND CARD ── */
.snd{width:100%;padding:17px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between;cursor:pointer;transition:background var(--dur-base),border-color var(--dur-base),transform var(--dur-fast)}
.snd:active{transform:scale(.979)}.snd.pl{border-color:var(--tl);background:rgba(168,218,220,.07)}
.snd-l{display:flex;align-items:center;gap:12px}
.snd-ico{font-size:26px}
.snd-ttl{font-size:15px;font-weight:600;color:var(--t1)}
.snd-sub{font-size:12px;color:var(--t3)}
.snd-btn{width:42px;height:42px;border-radius:50%;border:none;background:var(--tl);color:#fff;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform var(--dur-fast),background var(--dur-base)}
.snd-btn:active{transform:scale(.88)}

/* ── BREATH PLAYER ── */
.bphase{font-size:22px;font-weight:600;color:var(--t1);letter-spacing:-.01em;min-height:32px;transition:opacity .4s var(--ease-soft)}
.bcount{font-size:52px;font-weight:700;color:var(--t1);line-height:1;letter-spacing:-.03em;min-height:60px;transition:opacity .25s var(--ease-soft)}

/* ── EMPTY STATE ── */
.es{display:flex;flex-direction:column;align-items:center;gap:12px;padding:40px 16px;text-align:center}
.ei{font-size:40px;opacity:.4}

/* ── PERSONALIZATION CARD ── */
.p-card{width:100%;padding:16px 18px;border-radius:var(--rc);background:linear-gradient(135deg,rgba(168,218,220,.15),rgba(181,199,255,.1));border:1px solid rgba(168,218,220,.4);display:flex;flex-direction:column;gap:6px}
.p-card-ttl{font-size:13px;font-weight:700;color:var(--tl);letter-spacing:.04em;text-transform:uppercase}
.p-card-val{font-size:16px;font-weight:600;color:var(--t1)}
.p-card-hint{font-size:13px;font-weight:300;color:var(--t2)}

/* ── QUIET GLOW ── */
@keyframes quietGlow{0%,100%{opacity:.06}50%{opacity:.14}}
#s-quiet::after{
  content:'';position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 50% 38%,rgba(168,218,220,.22) 0%,transparent 55%);
  animation:quietGlow 7s ease-in-out infinite;
  border-radius:inherit;z-index:0;
}
#s-quiet>*{position:relative;z-index:1}

/* ── VOICE RECORDING indicator ── */
@keyframes recPulse{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}
.rec-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#E06060;animation:recPulse 1.8s ease-in-out infinite}

/* ── STAGGER UTILITIES ── */
.d50{animation-delay:50ms!important}
.d100{animation-delay:100ms!important}
.d150{animation-delay:150ms!important}
.d200{animation-delay:200ms!important}
.d250{animation-delay:250ms!important}
.d300{animation-delay:300ms!important}
.d400{animation-delay:400ms!important}
.d500{animation-delay:500ms!important}
.d600{animation-delay:600ms!important}
.d700{animation-delay:700ms!important}

/* ── SAVE BAR ── */
.save-bar{position:sticky;bottom:0;left:0;right:0;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);padding:10px 24px calc(env(safe-area-inset-bottom)+10px);border-top:1px solid var(--bd);z-index:20;display:flex;flex-direction:column;gap:8px}
/* extra bottom pad for screens with save-bar */
.has-save-bar{padding-bottom:calc(env(safe-area-inset-bottom)+110px)!important}
/* ── HIGHLIGHT new entry ── */
@keyframes entryPop{0%{box-shadow:0 0 0 3px rgba(168,218,220,.6)}60%{box-shadow:0 0 0 6px rgba(168,218,220,.3)}100%{box-shadow:none}}
.ec.new{animation:entryPop 1.2s ease forwards}

/* ── UTILS ── */
.w100{width:100%}.fc{display:flex;flex-direction:column}.fcc{display:flex;flex-direction:column;align-items:center}.f1{flex:1}.row{display:flex;align-items:center}.rb{display:flex;align-items:center;justify-content:space-between}
.fo{opacity:0;transition:opacity var(--dur-slow) var(--ease-soft)}.fo.on{opacity:1}
</style>
</head>
<body>
<div id="amb"><div id="amb-blob1"></div><div id="amb-blob2"></div></div>
<div id="toast"></div>

<!-- ══ ONBOARDING 1 — ТЫ НЕ ОДИН ══ -->
<div class="screen nn active" id="s-welcome">
  <button class="bg" onclick="skipToApp()" style="position:absolute;top:calc(env(safe-area-inset-top)+10px);right:12px;color:var(--t3);z-index:10">Пропустить</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:0">
    <div class="lg fcc" style="margin-bottom:18px"><div class="cw"><div class="circle" id="c1"></div></div></div>
    <span class="bl" id="l1" style="margin-bottom:28px">Вдох…</span>
    <div class="fcc fo" id="w-txt" style="gap:8px">
      <h1 class="h1">Ты не один</h1>
      <p class="sub">Это безопасное пространство</p>
      <p class="spt" style="margin-top:4px">Сейчас не нужно спешить</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:24px;gap:8px">
    <p class="ht fo" id="w-hint" style="font-style:italic;margin-bottom:6px">Просто дыши вместе с кругом</p>
    <button class="bp" onclick="goOb(2)">Продолжить</button>
    <button class="bg" onclick="skipToApp()" style="color:var(--t3)">Перейти в приложение</button>
  </div>
</div>

<!-- ══ ONBOARDING 2 — ЗДЕСЬ МОЖНО СПРАВИТЬСЯ ══ -->
<div class="screen nn" id="s-ob2">
  <button class="bg" onclick="skipToApp()" style="position:absolute;top:calc(env(safe-area-inset-top)+10px);right:12px;color:var(--t3);z-index:10">Пропустить</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:28px;text-align:center;padding:0 8px">
    <div style="font-size:52px">💙</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Здесь можно<br>справиться</h1>
      <p class="sub">Неважно, что именно происходит</p>
    </div>
    <div class="fc w100" style="max-width:320px;gap:10px;text-align:left">
      <div class="ob-item d100" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">😵</span><p class="subl">Паника и сильная тревога</p></div>
      <div class="ob-item d200" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">😔</span><p class="subl">Грусть и пустота</p></div>
      <div class="ob-item d300" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">😤</span><p class="subl">Перегруз и стресс</p></div>
      <div class="ob-item d400" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">🌀</span><p class="subl">Тяжёлые мысли</p></div>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:24px;gap:8px">
    <button class="bp" onclick="goOb(3)">Продолжить</button>
    <button class="bg" onclick="skipToApp()" style="color:var(--t3)">Перейти в приложение</button>
  </div>
</div>

<!-- ══ ONBOARDING 3 — ЧТО ТЕБЯ ЖДЁТ ══ -->
<div class="screen nn" id="s-ob3">
  <button class="bg" onclick="skipToApp()" style="position:absolute;top:calc(env(safe-area-inset-top)+10px);right:12px;color:var(--t3);z-index:10">Пропустить</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:28px;text-align:center;padding:0 8px">
    <div style="font-size:52px">🫁</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Ты получишь<br>помощь сразу</h1>
      <p class="sub">Несколько простых инструментов</p>
    </div>
    <div class="fc w100" style="max-width:320px;gap:10px;text-align:left">
      <div class="ob-item d100" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">🫁</span><p class="subl">Дыхание — быстро успокоиться</p></div>
      <div class="ob-item d200" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">🌿</span><p class="subl">Простые шаги — вернуться к себе</p></div>
      <div class="ob-item d300" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">🧠</span><p class="subl">Поддержка в любой момент</p></div>
      <div class="ob-item d400" style="display:flex;align-items:center;gap:12px"><span style="font-size:22px">📅</span><p class="subl">Отслеживание состояний</p></div>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:24px;gap:8px">
    <button class="bp" onclick="goOb(4)">Продолжить</button>
    <button class="bg" onclick="skipToApp()" style="color:var(--t3)">Перейти в приложение</button>
  </div>
</div>

<!-- ══ ONBOARDING 4 — ОДИН МАЛЕНЬКИЙ ШАГ ══ -->
<div class="screen nn" id="s-ob4">
  <button class="bg" onclick="skipToApp()" style="position:absolute;top:calc(env(safe-area-inset-top)+10px);right:12px;color:var(--t3);z-index:10">Пропустить</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:28px;text-align:center;padding:0 8px">
    <div style="font-size:52px">🤍</div>
    <div class="fcc" style="gap:12px">
      <h1 class="h1">Тебе не нужно<br>справляться идеально</h1>
      <p class="sub">Достаточно одного маленького шага</p>
      <p class="spt" style="margin-top:4px;font-style:italic">Ты уже здесь — это уже шаг</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:24px;gap:8px">
    <button class="bp" onclick="completeOnboarding()">Начать</button>
    <button class="bg" onclick="skipToApp()" style="color:var(--t3)">Перейти сразу в приложение</button>
  </div>
</div>

<!-- ══ CHECKIN ══ -->
<div class="screen nn" id="s-checkin">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Как ты сейчас?</h1>
    <p class="sub">Можно выбрать примерно</p>
    <p class="spt" style="margin-top:6px">Мы подберём для тебя спокойный шаг</p>
    <p class="ht" style="margin-top:8px;font-style:italic">Можно сначала просто подышать</p>
  </div>
  <div class="fc w100 f1" style="gap:10px" id="ci-cards">
    <div class="sc" data-d="80"  onclick="choose('anxiety')"><span class="ci">😰</span><div class="cb"><span class="ct">Тревога</span><span class="cd">Беспокойство, напряжение, страх</span></div></div>
    <div class="sc pk" data-d="160" onclick="choose('panic')"><span class="ci">😵</span><div class="cb"><span class="ct">Паника</span><span class="cd">Сердце колотится, трудно дышать</span></div></div>
    <div class="sc" data-d="240" onclick="choose('sadness')"><span class="ci">😔</span><div class="cb"><span class="ct">Грусть / пустота</span><span class="cd">Ничего не хочется, тяжело на душе</span></div></div>
    <div class="sc" data-d="320" onclick="choose('overwhelm')"><span class="ci">😤</span><div class="cb"><span class="ct">Перегруз / стресс</span><span class="cd">Слишком много всего, не справляюсь</span></div></div>
    <div class="sc" data-d="400" onclick="choose('calm')"><span class="ci">🌿</span><div class="cb"><span class="ct">Хочу успокоиться</span><span class="cd">Всё нормально, но хочу побыть тише</span></div></div>
  </div>
  <p class="ht fo w100" id="ci-hint" style="text-align:center;margin-top:14px;padding:0 8px">Ты можешь выбрать что угодно — это не обязательно точно</p>
  <div style="display:flex;gap:10px;margin-top:10px;align-items:center;justify-content:center">
    <button class="bg" onclick="choose('calm')" style="color:var(--t3)">Не хочу выбирать →</button>
  </div>
</div>

<!-- ══ PANIC ══ -->
<div class="screen nn" id="s-panic">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:14px;margin-top:38px">
    <h1 class="h1" style="margin-bottom:6px" id="panic-title">Я с тобой</h1>
    <p class="sub" id="panic-sub">Сейчас станет чуть легче</p>
  </div>
  <div class="fcc f1 w100" style="justify-content:center;gap:0">
    <div class="lg fcc"><div class="cw"><div class="circle" id="c3"></div></div></div>
    <span class="bl" id="l3" style="margin-top:18px;margin-bottom:16px">Вдох…</span>
    <!-- presence message — appears at 2s, rotates every 8s -->
    <p id="p3s" style="font-size:14px;font-weight:400;color:#8B95A7;text-align:center;min-height:22px;opacity:0;transition:opacity .6s ease"></p>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px">
    <!-- thought card: appears if 2x "no" or 40+ sec, hidden initially -->
    <div id="panic-thought" style="display:none;background:linear-gradient(135deg,rgba(168,218,220,.12),rgba(181,199,255,.08));border:1px solid rgba(168,218,220,.4);border-radius:var(--rc);padding:14px 18px;opacity:0;transition:opacity .7s ease">
      <p style="font-size:14px;color:var(--t2);line-height:1.6;text-align:center">Это похоже на тревожную мысль.<br>Такие мысли приходят во время паники.<br><span style="color:var(--t3)">Это не опасно — это состояние.</span></p>
    </div>
    <!-- relief check: appears at 25s -->
    <div id="panic-relief" style="display:none;opacity:0;transition:opacity .6s ease;background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:14px 16px;text-align:center">
      <p style="font-size:14px;color:var(--t2);margin-bottom:10px">Стало чуть легче?</p>
      <div style="display:flex;gap:8px">
        <button onclick="panicBranch('yes')" style="flex:1;padding:11px 0;border-radius:var(--rc);border:1px solid var(--tl);background:rgba(168,218,220,.15);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t1);cursor:pointer;transition:transform .15s">Да, немного</button>
        <button onclick="panicBranch('no')"  style="flex:1;padding:11px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t2);cursor:pointer;transition:transform .15s">Пока нет</button>
      </div>
    </div>
    <!-- next step: appears after "Пока нет", only 1 action -->
    <div id="panic-next" style="display:none;opacity:0;transition:opacity .6s ease;text-align:center">
      <p style="font-size:14px;color:var(--t2);margin-bottom:10px">Давай попробуем ещё один шаг</p>
      <button class="bp" onclick="navigate('s-grounding-intro')">Попробовать заземление</button>
    </div>
    <!-- SOS: appears only after 40s -->
    <button class="bs" id="panic-sos" style="display:none;opacity:0;transition:opacity .6s ease" onclick="navigate('s-sos')">Мне всё ещё плохо</button>
  </div>
</div>

<!-- ══ AFTER PANIC (success) ══ -->
<div class="screen nn" id="s-after-panic">
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center">
    <div style="font-size:52px">💙</div>
    <div class="fcc" style="gap:12px">
      <h1 class="h1">Ты справился</h1>
      <p class="sub">Это было непросто</p>
      <p class="spt" style="margin-top:4px">Но ты справился. Это сделал ты.</p>
    </div>
    <p class="ht" style="font-style:italic;max-width:260px">Тревога — это реакция тела. Она не опасна, даже если так кажется.</p>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="showSave('panic')">Зафиксировать этот момент</button>
    <button class="bs" onclick="navigate('s-home')">Просто закончить</button>
  </div>
</div>

<!-- ══ BREATHING SELECT (4 техники) ══ -->
<div class="screen nn" id="s-breathing-select">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:20px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:6px">Выбери технику</h1>
    <p class="subl">В тревожный момент простые техники помогают лучше</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="btc rec" onclick="startBreathing('simple')">
      <div class="btl"><span class="btt">💨 Простое дыхание</span><span class="bts">Вдох 3 · Выдох 5 · При острой панике</span></div>
      <span class="btr tip">Самое мягкое</span>
    </div>
    <div class="btc" onclick="startBreathing('66')">
      <div class="btl"><span class="btt">🌊 6 на 6</span><span class="bts">Вдох 6 · Выдох 6 · Стабилизация</span></div>
      <span class="btr">Успокоение</span>
    </div>
    <div class="btc" onclick="startBreathing('square')">
      <div class="btl"><span class="btt">🟦 Квадратное</span><span class="bts">4 · задержка 4 · 4 · задержка 4</span></div>
      <span class="btr">Для фокуса</span>
    </div>
    <div class="btc" onclick="startBreathing('478')">
      <div class="btl"><span class="btt">😴 4-7-8</span><span class="bts">Вдох 4 · задержка 7 · выдох 8</span></div>
      <span class="btr">Для сна</span>
    </div>
  </div>
</div>

<!-- ══ BREATHING PLAYER ══ -->
<div class="screen nn" id="s-breathing-player">
  <button class="bk" onclick="stopBreathPlayer()">←</button>
  <div class="fcc w100" style="margin-top:38px;margin-bottom:14px">
    <p id="bp-name" style="font-size:15px;font-weight:600;color:var(--tl)">Простое дыхание</p>
  </div>
  <div class="fcc f1 w100" style="justify-content:center;gap:0">
    <div class="lg fcc" style="margin-bottom:20px"><div class="cw"><div class="circle" id="cbp"></div></div></div>
    <p class="bphase" id="bp-phase">Вдох</p>
    <p class="bcount" id="bp-count">3</p>
    <p class="ht" style="margin-top:6px" id="bp-hint">Дыши вместе с кругом</p>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:18px">
    <p class="ht" id="bp-cycles">Циклов: 0</p>
    <!-- feedback after 3+ cycles -->
    <div id="bp-feedback" style="display:none;background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:14px 16px">
      <p class="spt" style="margin-bottom:10px">Стало легче?</p>
      <div style="display:flex;gap:8px">
        <button onclick="bpFeedback('yes')" style="flex:1;padding:10px 0;border-radius:var(--rc);border:1px solid var(--tl);background:rgba(168,218,220,.15);font-family:'Nunito',sans-serif;font-size:14px;font-weight:600;color:var(--t1);cursor:pointer">Да 💙</button>
        <button onclick="bpFeedback('no')"  style="flex:1;padding:10px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:14px;font-weight:600;color:var(--t2);cursor:pointer">Нет</button>
      </div>
    </div>
    <button class="bp" id="bp-done" style="display:none" onclick="showSave(null)">Сохранить практику</button>
    <button class="bs" id="bp-pause-btn" onclick="toggleBpPause()">⏸ Пауза</button>
    <button class="bs" onclick="stopBreathPlayer()">Завершить</button>
    <button class="bg" onclick="navigate('s-breathing-select')" style="color:var(--t3)">Сменить технику</button>
  </div>
</div>

<!-- ══ ANXIETY ══ -->
<div class="screen nn" id="s-anxiety">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Сейчас можно немного<br>замедлиться</h1>
    <p class="sub">Тебе не нужно решать всё сразу</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="ac" onclick="navigate('s-breathing-select')"><span class="aci">🫁</span><div class="acb"><span class="act">Подышать</span><span class="acd">Выбрать технику дыхания</span></div></div>
    <div class="ac" onclick="navigate('s-grounding-intro')"><span class="aci">🌿</span><div class="acb"><span class="act">Вернуться в реальность</span><span class="acd">Упражнение 5-4-3-2-1, чтобы заземлиться</span></div></div>
    <div class="ac" onclick="navigate('s-calm-timer')"><span class="aci">☁️</span><div class="acb"><span class="act">Можно сделать небольшую паузу</span><span class="acd">Остановка без задач и давления</span></div></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:18px;gap:10px">
    <button class="bp" onclick="showSave('anxiety')">Сохранить состояние</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ SADNESS ══ -->
<div class="screen nn" id="s-sadness">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Можно просто побыть<br>с этим состоянием</h1>
    <p class="sub">Тебе не нужно делать что-то большое</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="ac" onclick="navigate('s-quiet')"><span class="aci">🤍</span><div class="acb"><span class="act">Просто побыть здесь</span><span class="acd">Тихий режим — никаких требований</span></div></div>
    <div class="ac" onclick="navigate('s-one-step')"><span class="aci">🪜</span><div class="acb"><span class="act">Маленький шаг</span><span class="acd">Одно совсем небольшое действие</span></div></div>
    <div class="ac" onclick="openCreateEntry(null,'sadness_flow')"><span class="aci">✍️</span><div class="acb"><span class="act">Записать, что чувствуешь</span><span class="acd">Иногда легче, когда это можно назвать</span></div></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:18px;gap:10px">
    <button class="bp" onclick="showSave('sadness')">Отметить состояние</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>
<div class="screen nn" id="s-quiet">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center">
    <div style="font-size:52px">🤍</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Можно просто<br>побыть здесь</h1>
      <p class="sub">Ничего не нужно делать. Никуда не торопиться.</p>
    </div>
    <p class="ht" style="font-style:italic">Это тоже забота о себе</p>
    <!-- Timer choice -->
    <div class="fc w100" style="max-width:380px;gap:10px">
      <p class="spt" style="margin-bottom:4px">Хочешь включить таймер?</p>
      <div style="display:flex;gap:10px">
        <button onclick="startQuietTimer(1)" style="flex:1;padding:12px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t2);cursor:pointer;transition:background .15s,border-color .15s">1 мин</button>
        <button onclick="startQuietTimer(3)" style="flex:1;padding:12px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t2);cursor:pointer;transition:background .15s,border-color .15s">3 мин</button>
        <button onclick="startQuietTimer(0)" style="flex:1.4;padding:12px 0;border-radius:var(--rc);border:1px solid var(--tl);background:rgba(168,218,220,.1);font-family:'Nunito',sans-serif;font-size:15px;font-weight:600;color:var(--t1);cursor:pointer;transition:background .15s">Без таймера</button>
      </div>
      <p class="ht" id="quiet-countdown" style="min-height:18px;margin-top:4px"></p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="navigate('s-sounds')">🎵 Звуки природы</button>
    <button class="bs" onclick="navigate('s-one-step')">🪜 Сделать маленький шаг</button>
    <button class="bs" onclick="showSave('sadness')">Отметить состояние</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ OVERWHELM ══ -->
<div class="screen nn" id="s-overwhelm">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Тебе не нужно<br>решать всё сразу</h1>
    <p class="sub">Можно сделать только один маленький шаг</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="ac" onclick="navigate('s-stop')"><span class="aci">✋</span><div class="acb"><span class="act">Остановиться</span><span class="acd">Полная остановка — ничего не нужно решать</span></div></div>
    <div class="ac" onclick="startBreathing('simple')"><span class="aci">🌬️</span><div class="acb"><span class="act">Подышать</span><span class="acd">Простое дыхание запустится сразу</span></div></div>
    <div class="ac" onclick="navigate('s-one-step')"><span class="aci">🎯</span><div class="acb"><span class="act">Один следующий шаг</span><span class="acd">Выбрать одно посильное действие</span></div></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:18px;gap:10px">
    <button class="bs" onclick="showSave('overwhelm')">Отметить перегруз</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ STOP SCREEN ══ -->
<div class="screen nn" id="s-stop">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center;margin-top:20px">
    <div style="font-size:52px">✋</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Стоп</h1>
      <p class="sub">Просто остановись на несколько секунд</p>
    </div>
    <div class="fc w100" style="max-width:360px;gap:12px;text-align:left">
      <div style="display:flex;align-items:flex-start;gap:12px"><span style="font-size:20px;flex-shrink:0">👁</span><p class="subl">Почувствуй тело — ноги на полу</p></div>
      <div style="display:flex;align-items:flex-start;gap:12px"><span style="font-size:20px;flex-shrink:0">🫁</span><p class="subl">Сделай один медленный вдох</p></div>
      <div style="display:flex;align-items:flex-start;gap:12px"><span style="font-size:20px;flex-shrink:0">🤍</span><p class="subl">Ничего больше не нужно делать</p></div>
    </div>
    <!-- countdown ring -->
    <div style="position:relative;width:80px;height:80px;flex-shrink:0">
      <svg width="80" height="80" style="transform:rotate(-90deg)">
        <circle cx="40" cy="40" r="34" fill="none" stroke="var(--bd)" stroke-width="6"/>
        <circle id="stop-ring" cx="40" cy="40" r="34" fill="none" stroke="var(--tl)" stroke-width="6"
          stroke-dasharray="213.6" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear"/>
      </svg>
      <span id="stop-count" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--t1)">10</span>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" id="stop-done-btn" onclick="doneStop()" disabled style="opacity:.5">Я уже здесь и дышу</button>
    <button class="bs" onclick="navigate('s-sos')">Мне всё ещё тяжело</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ ONE SMALL STEP ══ -->
<div class="screen nn" id="s-one-step">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Можно выбрать<br>одно действие</h1>
    <p class="sub">Самое маленькое. Этого достаточно.</p>
  </div>
  <div class="fc w100 f1" style="gap:8px">
    <button class="step-opt" onclick="doneStep('Выпить воды')">💧 Выпить воды</button>
    <button class="step-opt" onclick="doneStep('Встать')">🚶 Встать</button>
    <button class="step-opt" onclick="doneStep('Сесть удобнее')">🪑 Сесть удобнее</button>
    <button class="step-opt" onclick="doneStep('Закрыть лишнее')">📵 Закрыть лишнее</button>
    <button class="step-opt" onclick="doneStep('Записать одну задачу')">📝 Записать одну задачу</button>
    <button class="step-opt" onclick="navigate('s-breathing-select')">🫁 Сделать вдох</button>
  </div>
</div>

<!-- ══ STEP DONE ══ -->
<div class="screen nn" id="s-step-done">
  <div class="fcc f1 w100" style="justify-content:center;gap:22px;text-align:center">
    <div style="font-size:52px">✅</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Ты сделал шаг</h1>
      <p class="sub" id="step-done-text">Это уже забота о себе</p>
      <p class="spt" style="margin-top:4px">Маленькие шаги считаются так же, как большие</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="showSave('overwhelm')">Отметить состояние</button>
    <button class="bs" onclick="navigate('s-one-step')">Сделать ещё один шаг</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ CALM ══ -->
<div class="screen nn" id="s-calm">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:22px;margin-top:20px">
    <div class="fcc" style="gap:8px"><h1 class="h1">Давай немного<br>замедлимся</h1><p class="sub">Можно просто побыть в спокойном ритме</p></div>
    <p class="spt">Сколько времени ты хочешь уделить себе?</p>
    <div class="fc w100" style="max-width:420px;gap:10px">
      <div class="ac" onclick="startCalm(1)"><span class="aci">🕐</span><div class="acb"><span class="act">1 минута</span><span class="acd">Быстрая пауза</span></div></div>
      <div class="ac" onclick="startCalm(3)"><span class="aci">🕒</span><div class="acb"><span class="act">3 минуты</span><span class="acd">Мягкое замедление</span></div></div>
      <div class="ac" onclick="startCalm(5)"><span class="aci">🕔</span><div class="acb"><span class="act">5 минут</span><span class="acd">Полноценная пауза</span></div></div>
    </div>
  </div>
</div>

<!-- ══ CALM TIMER ══ -->
<div class="screen nn" id="s-calm-timer">
  <button class="bk" onclick="stopCalm()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:0;margin-top:20px">
    <p class="sub" style="margin-bottom:14px">Можно дышать в своём темпе</p>
    <div class="md fcc" style="margin-bottom:18px"><div class="cw"><div class="circle" id="cc"></div></div></div>
    <span class="bl" id="lc" style="margin-bottom:16px">Вдох…</span>
    <div class="fcc" style="gap:4px">
      <span id="ct-disp" style="font-size:36px;font-weight:700;color:var(--t1);letter-spacing:-.02em">3:00</span>
      <span class="ht">Не нужно стараться идеально</span>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:20px">
    <button class="bp" id="ct-done" style="display:none" onclick="showSave('calm')">Сохранить практику</button>
    <button class="bs" onclick="stopCalm()">Завершить раньше</button>
  </div>
</div>

<!-- ══ SOS ══ -->
<div class="screen nn" id="s-sos">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:22px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:8px">Ты не один.<br>Давай по шагам</h1>
    <p class="subl">Можно выбрать что-то одно — то, что кажется сейчас посильным</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="ac sos-ac d100" onclick="startBreathing('simple')"><span class="aci">🫁</span><div class="acb"><span class="act">Дыхание</span><span class="acd">Простое дыхание запустится сразу</span></div></div>
    <div class="ac sos-ac d200" onclick="navigate('s-grounding-intro')"><span class="aci">🌿</span><div class="acb"><span class="act">Заземление 5-4-3-2-1</span><span class="acd">Вернуться в контакт с реальностью</span></div></div>
    <div class="ac sos-ac d300" onclick="navigate('s-self-voice')"><span class="aci">🎤</span><div class="acb"><span class="act">Послушать себя</span><span class="acd">Твоё сообщение для трудного момента</span></div></div>
    <div class="ac sos-ac d400" onclick="navigate('s-contacts')"><span class="aci">🤝</span><div class="acb"><span class="act">Связаться с близким</span><span class="acd">Позвонить или написать сообщение</span></div></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:18px;gap:10px">
    <button class="bs" onclick="navigate('s-contacts')" style="color:#9B5350;border-color:#f4c7c3">Мне очень плохо — покажи контакты помощи</button>
  </div>
</div>

<!-- ══ GROUNDING INTRO ══ -->
<div class="screen nn" id="s-grounding-intro">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:22px;text-align:center;margin-top:20px">
    <div style="font-size:48px">🌿</div>
    <div class="fcc" style="gap:8px"><h1 class="h1">Давай вернёмся<br>в реальность</h1><p class="sub">Не нужно делать идеально. Просто замечай то, что рядом</p></div>
    <p class="spt">5 шагов, каждый занимает несколько секунд</p>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px"><button class="bp" onclick="startGrounding()">Начать</button></div>
</div>

<!-- ══ GROUNDING STEP ══ -->
<div class="screen nn" id="s-grounding-step">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:14px;margin-top:48px"><div class="gp" id="g-prog"></div></div>
  <div class="gs" id="g-content"></div>
  <div class="fc w100" style="max-width:420px;margin-top:20px"><button class="bp" id="g-next" onclick="groundingNext()">Дальше</button></div>
</div>

<!-- ══ GROUNDING RESULT ══ -->
<div class="screen nn" id="s-grounding-result">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:22px;text-align:center">
    <div style="font-size:48px">💙</div>
    <div class="fcc" style="gap:8px"><h1 class="h1">Как сейчас?</h1><p class="sub">Ты прошёл все шаги. Это само по себе много.</p></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="showSave(null,'grounding_result')">Стало чуть легче — сохранить</button>
    <button class="bs" onclick="navigate('s-sos')">Всё ещё тяжело</button>
    <button class="bg" onclick="navigate('s-home')">Вернуться на главную</button>
  </div>
</div>

<!-- ══ SAVE PROMPT ══ -->
<div class="screen nn" id="s-save-prompt">
  <div class="fcc f1 w100" style="justify-content:center;gap:20px;text-align:center">
    <div style="font-size:44px">📅</div>
    <div class="fcc" style="gap:8px"><h1 class="h1">Хочешь сохранить<br>это состояние?</h1><p class="sub">Это поможет видеть, как меняются дни и что тебе помогает</p></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="navigate('s-create-entry')">Сохранить</button>
    <button class="bs" onclick="navigate('s-home')">Не сейчас</button>
  </div>
</div>

<!-- ══ CREATE ENTRY ══ -->
<div class="screen nn has-save-bar" id="s-create-entry">
  <!-- header: back + title + secondary save -->
  <button class="bk" onclick="goBack()">←</button>
  <div class="rb w100" style="margin-bottom:16px;margin-top:38px">
    <h1 class="h1l" id="e-title">Сохранить состояние</h1>
    <button class="bg" id="e-save-top" onclick="saveEntry()" style="color:var(--tl);font-weight:700;font-size:15px">Сохранить</button>
  </div>
  <!-- form fields -->
  <div class="fc w100 f1" style="gap:18px">
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Что это было?</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="mt tp" data-type="panic"     onclick="selType(this)">😵 Паника</button>
        <button class="mt ta" data-type="anxiety"   onclick="selType(this)">😰 Тревога</button>
        <button class="mt ts" data-type="sadness"   onclick="selType(this)">😔 Грусть</button>
        <button class="mt to" data-type="overwhelm" onclick="selType(this)">😤 Перегруз</button>
        <button class="mt tc" data-type="calm"      onclick="selType(this)">🌿 Спокойствие</button>
      </div>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Дата и время</p>
      <div style="display:flex;gap:8px">
        <input type="date" id="e-date" class="fi" style="flex:1.6" oninput="updateSaveBtn()">
        <input type="time" id="e-time" class="fi" style="flex:1"   oninput="updateSaveBtn()">
      </div>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Насколько сильно?</p>
      <div style="display:flex;gap:8px">
        <button class="ib" data-val="1" onclick="selInt(this)">1</button>
        <button class="ib" data-val="2" onclick="selInt(this)">2</button>
        <button class="ib" data-val="3" onclick="selInt(this)">3</button>
        <button class="ib" data-val="4" onclick="selInt(this)">4</button>
        <button class="ib" data-val="5" onclick="selInt(this)">5</button>
      </div>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Что немного помогло?</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="hb" data-value="breathing" onclick="togH(this)">🫁 Дыхание</button>
        <button class="hb" data-value="grounding" onclick="togH(this)">🌿 Заземление</button>
        <button class="hb" data-value="walk"      onclick="togH(this)">🚶 Прогулка</button>
        <button class="hb" data-value="music"     onclick="togH(this)">🎵 Музыка</button>
        <button class="hb" data-value="talk"      onclick="togH(this)">💬 Разговор</button>
        <button class="hb" data-value="nothing"   onclick="togH(this)">— Ничего</button>
      </div>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Заметка (необязательно)</p>
      <textarea id="e-note" class="fi" placeholder="Пара слов тоже подойдут…"
        onfocus="scrollToFocused(this)"
        oninput="updateSaveBtn()"></textarea>
    </div>
  </div>
  <!-- sticky save bar -->
  <div class="save-bar">
    <button class="bp" id="e-save-btn" onclick="entrySave()">Сохранить</button>
    <button class="bdng" id="e-del" style="display:none" onclick="deleteEntry()">Удалить запись</button>
  </div>
</div>

<!-- ══ HOME ══ -->
<div class="screen" id="s-home">
  <!-- 1. HEADER -->
  <div class="fcc w100" style="margin-bottom:12px;text-align:center">
    <h1 class="h1" style="margin-bottom:3px">Как ты сейчас?</h1>
    <p class="sub" id="h-ctx" style="font-size:13px">Не обязательно точно</p>
  </div>
  <!-- 2. SOS -->
  <div style="width:100%;padding:12px 16px;border-radius:var(--rc);background:linear-gradient(135deg,rgba(244,199,195,.32),rgba(244,199,195,.12));border:1px solid rgba(244,199,195,.55);display:flex;align-items:center;justify-content:space-between;cursor:pointer;margin-bottom:10px;box-shadow:0 2px 8px rgba(244,199,195,.22)" onclick="navigate('s-sos')">
    <div><p style="font-size:15px;font-weight:700;color:#7D3C35;margin-bottom:1px">Мне срочно нужна помощь</p><p style="font-size:12px;font-weight:300;color:#9B5350">Быстрый экран поддержки</p></div>
    <span style="font-size:24px">🆘</span>
  </div>
  <!-- 3. QUICK CHECK-IN -->
  <div style="display:flex;gap:6px;width:100%;margin-bottom:10px;overflow-x:auto;padding-bottom:2px">
    <button class="qs" onclick="navigate('s-panic')" style="border-color:var(--tl)">😵 Паника</button>
    <button class="qs" onclick="navigate('s-anxiety')">😰 Тревога</button>
    <button class="qs" onclick="navigate('s-sadness')">😔 Грусть</button>
    <button class="qs" onclick="navigate('s-overwhelm')">😤 Стресс</button>
    <button class="qs" onclick="navigate('s-calm')">🌿 Спокойно</button>
  </div>
  <!-- 4. QUICK TOOLS 3×2 -->
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;width:100%;margin-bottom:10px">
    <div class="tc2 home-tool d50"  onclick="navigate('s-breathing-select')">🫁<span>Дыхание</span></div>
    <div class="tc2 home-tool d100" onclick="navigate('s-grounding-intro')">🌿<span>Заземление</span></div>
    <div class="tc2 home-tool d150" onclick="navigate('s-sounds')">🎵<span>Звуки</span></div>
    <div class="tc2 home-tool d200" onclick="navigate('s-self-voice')">🎤<span>Мои аудио</span></div>
    <div class="tc2 home-tool d250" onclick="navigate('s-life-mode')">🌱<span>Покой</span></div>
    <div class="tc2 home-tool d300" onclick="navigate('s-rec-rules')">💙<span>Способы</span></div>
  </div>
  <!-- 5. PRIMARY RECOMMENDATION CARD -->
  <div id="h-primary" class="p-card" style="display:none;margin-bottom:10px;cursor:pointer" onclick="execPrimaryAction()">
    <p class="p-card-ttl" id="h-primary-lbl">Сейчас может помочь</p>
    <p class="p-card-val" id="h-primary-val">—</p>
    <p class="p-card-hint" id="h-primary-hint"></p>
    <button style="margin-top:8px;width:100%;padding:10px 0;border:none;border-radius:var(--rc);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer" id="h-primary-cta">Начать</button>
  </div>
  <!-- 6. STEP OF DAY -->
  <div id="h-step-day" class="p-card" style="display:none;margin-bottom:10px">
    <p class="p-card-ttl">Маленький шаг</p>
    <p class="p-card-val" id="h-step-val" style="font-size:15px;font-weight:400;line-height:1.4">—</p>
    <p class="p-card-hint" id="h-step-support"></p>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button onclick="doStepOfDay()" style="flex:2;padding:9px 0;border:none;border-radius:var(--rc);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer" id="h-step-cta">Сделать</button>
      <button onclick="dismissStep()" style="flex:1;padding:9px 0;border:1px solid var(--bd);border-radius:var(--rc);background:none;font-family:'Nunito',sans-serif;font-size:12px;color:var(--t3);cursor:pointer">Не сейчас</button>
    </div>
  </div>
  <!-- 7. INSIGHT -->
  <div id="h-insight" class="p-card" style="display:none;margin-bottom:10px">
    <p class="p-card-ttl">Что уже помогает</p>
    <p class="p-card-val" id="h-insight-txt" style="font-size:15px;font-weight:400;line-height:1.4">—</p>
  </div>
  <!-- 8. DAILY QUESTION -->
  <div id="h-daily" class="p-card" style="display:none;margin-bottom:10px">
    <p class="p-card-ttl">Один вопрос на сегодня</p>
    <p class="p-card-val" id="h-daily-q" style="font-size:14px;font-weight:400;line-height:1.4">—</p>
    <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap" id="h-daily-btns"></div>
  </div>
  <!-- 9. SOFT FOOTER -->
  <p class="ht" id="h-footer" style="text-align:center;font-style:italic;margin-bottom:4px;margin-top:4px"></p>
</div>

<!-- ══ CALENDAR ══ -->
<div class="screen" id="s-calendar">
  <div class="rb w100" style="margin-bottom:18px">
    <h1 class="h1l">Календарь</h1>
    <button class="bg" style="color:var(--tl);font-weight:700;font-size:15px" onclick="openCreateEntry(null,'manual')">+ Запись</button>
  </div>
  <div class="rb w100" style="margin-bottom:12px">
    <button class="bg" onclick="calPrev()" style="font-size:18px;padding:4px 10px">‹</button>
    <span id="cal-lbl" style="font-size:16px;font-weight:700;color:var(--t1)"></span>
    <button class="bg" onclick="calNext()" style="font-size:18px;padding:4px 10px">›</button>
  </div>
  <div class="cg w100" style="margin-bottom:6px">
    <div class="cdn">Пн</div><div class="cdn">Вт</div><div class="cdn">Ср</div>
    <div class="cdn">Чт</div><div class="cdn">Пт</div><div class="cdn">Сб</div><div class="cdn">Вс</div>
  </div>
  <div class="cg w100" id="cal-cells" style="margin-bottom:14px"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;width:100%;margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:4px"><div style="width:9px;height:9px;border-radius:50%;background:#F4C7C3"></div><span class="ht">Паника</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:9px;height:9px;border-radius:50%;background:#F3E3B2"></div><span class="ht">Тревога</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:9px;height:9px;border-radius:50%;background:#D7D3F0"></div><span class="ht">Грусть</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:9px;height:9px;border-radius:50%;background:#CDEBDF"></div><span class="ht">Спокойствие</span></div>
  </div>
  <div id="cal-empty" class="es" style="display:none"><span class="ei">📅</span><p class="spt">Здесь появятся твои отметки состояний</p><button class="bp" style="max-width:220px;height:44px;font-size:15px;margin-top:8px" onclick="openCreateEntry(null,'manual')">Добавить запись</button></div>
</div>

<!-- ══ DAY DETAILS ══ -->
<div class="screen nn" id="s-day-details">
  <button class="bk" onclick="goBack()">←</button>
  <div class="rb w100" style="margin-bottom:18px;margin-top:38px">
    <div><h1 class="h1l" id="dd-title">День</h1><p class="subl" id="dd-date"></p></div>
    <button class="bg" style="color:var(--tl);font-weight:700;font-size:15px" onclick="openCreateEntry(A.selectedDate,'manual')">+ Запись</button>
  </div>
  <div id="dd-list" class="fc w100 f1" style="gap:10px"></div>
  <div id="dd-empty" class="es" style="display:none;flex:1"><span class="ei">📋</span><p class="spt">На этот день пока нет записей</p><button class="bp" style="max-width:220px;height:44px;font-size:15px;margin-top:8px" onclick="openCreateEntry(A.selectedDate,'manual')">Добавить</button></div>
</div>

<!-- ══ PROGRESS ══ -->
<div class="screen" id="s-progress">
  <div class="fc w100" style="margin-bottom:18px"><h1 class="h1l" style="margin-bottom:4px">Твой путь</h1><p class="subl">Здесь видно динамику и спокойные промежутки</p></div>
  <div id="p-empty" class="es" style="display:none;flex:1"><span class="ei">📊</span><p class="spt">Когда появятся записи, здесь будет видно твой путь</p><p class="ht" style="margin-top:6px">Сохрани первое состояние, чтобы начать</p></div>
  <div id="p-data" class="fc w100" style="display:none;gap:12px">
    <div class="sr">
      <div class="scard hi"><span class="snum" id="p-ps">0</span><span class="slbl">дней без паники</span></div>
      <div class="scard"><span class="snum" id="p-as">0</span><span class="slbl">дней без тревоги</span></div>
    </div>
    <div class="sr">
      <div class="scard"><span class="snum" id="p-w">0</span><span class="slbl">эпизодов за неделю</span></div>
      <div class="scard"><span class="snum" id="p-m">0</span><span class="slbl">эпизодов за месяц</span></div>
    </div>
    <div class="scard f"><span class="slbl">Последний эпизод</span><span id="p-last" style="font-size:16px;font-weight:600;color:var(--t1);margin-top:4px">—</span></div>
    <div class="scard f hi"><span class="slbl">Что помогало чаще всего</span><span id="p-helped" style="font-size:16px;font-weight:600;color:var(--t1);margin-top:4px">—</span></div>
    <div class="scard f"><span class="slbl">Самое частое состояние</span><span id="p-top" style="font-size:16px;font-weight:600;color:var(--t1);margin-top:4px">—</span></div>
  </div>
</div>

<!-- ══ CONTACTS (only phone + SMS) ══ -->
<div class="screen" id="s-contacts">
  <div class="rb w100" style="margin-bottom:18px">
    <h1 class="h1l">Контакты поддержки</h1>
    <button class="bg" style="color:var(--tl);font-weight:700;font-size:15px" onclick="navigate('s-add-contact')">+ Добавить</button>
  </div>
  <p class="subl w100" style="margin-bottom:18px">Можно быстро позвонить или написать</p>
  <div id="co-list" class="fc w100 f1" style="gap:10px"></div>
  <div id="co-empty" class="es f1" style="display:none"><span class="ei">🤝</span><p class="spt">Здесь пока нет контактов</p><p class="ht" style="margin-top:4px">Добавь человека, к которому захочешь обратиться в трудный момент</p><button class="bp" style="max-width:240px;height:46px;font-size:15px;margin-top:10px" onclick="navigate('s-add-contact')">Добавить первый контакт</button></div>
</div>

<!-- ══ ADD CONTACT (phone + SMS only) ══ -->
<div class="screen nn" id="s-add-contact">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:20px;margin-top:38px"><h1 class="h1l" id="co-title">Добавить контакт</h1></div>
  <div class="fc w100 f1" style="gap:16px">
    <div class="fc w100" style="gap:8px"><p class="sttl">Имя</p><input type="text" id="co-name" class="fi" placeholder="Имя"></div>
    <div class="fc w100" style="gap:8px"><p class="sttl">Телефон</p><input type="tel" id="co-phone" class="fi" placeholder="+7 900 000-00-00"></div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Способ связи</p>
      <select id="co-type" class="ms">
        <option value="phone">📞 Позвонить</option>
        <option value="sms">💬 SMS</option>
      </select>
    </div>
    <div class="fc w100" style="gap:8px"><p class="sttl">Шаблон сообщения</p><textarea id="co-msg" class="fi">Мне сейчас тяжело. Пожалуйста, побудь со мной на связи.</textarea></div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="saveContact()">Сохранить контакт</button>
    <button class="bdng" id="co-del" style="display:none" onclick="deleteContact()">Удалить контакт</button>
  </div>
</div>

<!-- ══ SOUNDS ══ -->
<div class="screen" id="s-sounds">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:22px;margin-top:38px"><h1 class="h1l" style="margin-bottom:6px">Звуки природы</h1><p class="subl">Включи то, что помогает успокоиться</p></div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="snd" id="snd-rain" onclick="toggleSound('rain')"><div class="snd-l"><span class="snd-ico">🌧️</span><div><p class="snd-ttl">Дождь</p><p class="snd-sub">Мягкий дождь за окном</p></div></div><button class="snd-btn" id="btn-rain">▶</button></div>
    <div class="snd" id="snd-waves" onclick="toggleSound('waves')"><div class="snd-l"><span class="snd-ico">🌊</span><div><p class="snd-ttl">Волны</p><p class="snd-sub">Тихий прибой у берега</p></div></div><button class="snd-btn" id="btn-waves">▶</button></div>
    <div class="snd" id="snd-forest" onclick="toggleSound('forest')"><div class="snd-l"><span class="snd-ico">🌲</span><div><p class="snd-ttl">Лес</p><p class="snd-sub">Птицы и шелест листьев</p></div></div><button class="snd-btn" id="btn-forest">▶</button></div>
    <div class="snd" id="snd-fire" onclick="toggleSound('fire')"><div class="snd-l"><span class="snd-ico">🔥</span><div><p class="snd-ttl">Огонь</p><p class="snd-sub">Потрескивание костра</p></div></div><button class="snd-btn" id="btn-fire">▶</button></div>
    <div class="snd" id="snd-white" onclick="toggleSound('white')"><div class="snd-l"><span class="snd-ico">⬜</span><div><p class="snd-ttl">Белый шум</p><p class="snd-sub">Нейтральный фоновый звук</p></div></div><button class="snd-btn" id="btn-white">▶</button></div>
  </div>
  <p class="ht" style="margin-top:14px;font-style:italic">Звуки симулируются визуально. В мобильном приложении будет реальный аудио.</p>
</div>

<!-- ══ SETTINGS ══ -->
<div class="screen" id="s-settings">
  <div class="fc w100" style="margin-bottom:20px"><h1 class="h1l">Настройки</h1></div>
  <div class="fc w100" style="gap:8px">
    <div class="sr2" onclick="navigate('s-contacts')" style="cursor:pointer">🤝<span>Экстренные контакты</span><span class="sa">›</span></div>
    <div class="sr2">🔔<span>Напоминания</span><label class="tg"><input type="checkbox" id="st-rem" onchange="saveSt('reminders',this.checked)"><span class="sl"></span></label></div>
    <div class="sr2">📳<span>Вибрация</span><label class="tg"><input type="checkbox" id="st-hap" checked onchange="saveSt('haptics',this.checked)"><span class="sl"></span></label></div>
    <div class="sr2">🌀<span>Уменьшить анимацию</span><label class="tg"><input type="checkbox" id="st-rm" onchange="applyRM(this.checked)"><span class="sl"></span></label></div>
    <div class="sr2">🔊<span>Звуки</span><label class="tg"><input type="checkbox" id="st-snd" onchange="saveSt('sounds',this.checked)"><span class="sl"></span></label></div>
    <div class="sr2" onclick="navigate('s-privacy')" style="cursor:pointer">🔐<span>Политика конфиденциальности</span><span class="sa">›</span></div>
  </div>
  <div style="margin-top:24px;width:100%">
    <p class="ht" style="text-align:left">Приложение не является медицинским инструментом и не заменяет помощь специалиста.</p>
    <p class="ht" style="text-align:left;margin-top:6px">Прототип MVP v5</p>
    <button class="bg" style="color:#9B5350;margin-top:8px;padding:4px 0" onclick="if(confirm('Удалить все данные?')){localStorage.clear();location.reload()}">Сбросить данные</button>
  </div>
</div>

<!-- ══ SELF VOICE ══ -->
<div class="screen nn" id="s-self-voice">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:20px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:6px">Сообщение себе</h1>
    <p class="subl">Запись, которая поможет тебе в трудный момент</p>
  </div>
  <!-- Play existing recording -->
  <div id="sv-play-block" class="fc w100" style="gap:10px;margin-bottom:20px;display:none">
    <p class="sttl">Твоя запись</p>
    <div style="background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:16px 18px;display:flex;align-items:center;justify-content:space-between">
      <div>
        <p style="font-size:15px;font-weight:600;color:var(--t1)" id="sv-rec-title">Запись</p>
        <p style="font-size:12px;color:var(--t3)" id="sv-rec-date"></p>
      </div>
      <button id="sv-play-btn" onclick="playVoice()" style="width:48px;height:48px;border-radius:50%;border:none;background:var(--tl);color:#fff;font-size:20px;cursor:pointer;flex-shrink:0">▶</button>
    </div>
    <button class="bs" onclick="deleteVoice()">Удалить запись</button>
  </div>
  <!-- Record new -->
  <div id="sv-record-block" class="fcc f1 w100" style="justify-content:center;gap:22px;text-align:center">
    <div style="font-size:52px" id="sv-icon">🎤</div>
    <div class="fcc" style="gap:8px">
      <h2 style="font-size:20px;font-weight:700;color:var(--t1)" id="sv-status">Нажми, чтобы записать</h2>
      <p class="sub" id="sv-hint">Скажи себе то, что поможет в трудный момент</p>
    </div>
    <!-- Prompt examples -->
    <div class="fc w100" style="max-width:340px;gap:8px;text-align:left">
      <p class="sttl">Можно сказать:</p>
      <p class="ht" style="text-align:left">— «Ты справлялся раньше, справишься и сейчас»</p>
      <p class="ht" style="text-align:left">— «Это пройдёт. Просто дыши»</p>
      <p class="ht" style="text-align:left">— «Ты в безопасности»</p>
    </div>
    <!-- Timer display -->
    <p id="sv-timer" style="font-size:32px;font-weight:700;color:var(--tl);letter-spacing:-.02em;min-height:40px"></p>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:20px">
    <button class="bp" id="sv-rec-btn" onclick="toggleRecord()">🎤 Начать запись</button>
    <button class="bs" id="sv-save-btn" style="display:none" onclick="saveVoice()">💾 Сохранить</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ RETURN HOME (choose avoidance type) ══ -->
<div class="screen nn" id="s-return-home">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:22px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:8px">Возвращение к жизни</h1>
    <p class="subl">Маленькие шаги без давления. Только если хочешь.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div class="ac" onclick="startReturn('panic')"><span class="aci">🔴</span><div class="acb"><span class="act">Избегание мест</span><span class="acd">Кафе, транспорт, магазины, улица</span></div></div>
    <div class="ac" onclick="startReturn('anxiety')"><span class="aci">🟡</span><div class="acb"><span class="act">Избегание действий</span><span class="acd">Звонки, сообщения, задачи</span></div></div>
    <div class="ac" onclick="startReturn('sadness')"><span class="aci">🔵</span><div class="acb"><span class="act">Нет сил и энергии</span><span class="acd">Утро, базовые вещи, выход из дома</span></div></div>
    <div class="ac" onclick="startReturn('dereal')"><span class="aci">🟣</span><div class="acb"><span class="act">Контакт с реальностью</span><span class="acd">Дереализация, отрыв от тела</span></div></div>
  </div>
  <button class="bg" onclick="navigate('s-home')" style="color:var(--t3);margin-top:14px">На главную</button>
</div>

<!-- ══ RETURN SCENARIO (choose situation) ══ -->
<div class="screen nn" id="s-return-scenario">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:20px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:6px" id="rs-title">Чего ты сейчас избегаешь?</h1>
    <p class="subl">Выбери ситуацию или напиши свою</p>
  </div>
  <div class="fc w100 f1" style="gap:8px" id="rs-options"></div>
  <div class="fc w100" style="margin-top:16px;gap:10px;max-width:420px">
    <input type="text" id="rs-custom" class="fi" placeholder="Или напиши своё…" style="height:48px">
    <button class="bp" onclick="pickCustomScenario()">Выбрать свою ситуацию</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ RETURN STEP ══ -->
<div class="screen nn" id="s-return-step">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center;margin-top:20px">
    <!-- progress dots -->
    <div style="display:flex;gap:6px;align-items:center" id="rs-prog"></div>
    <div class="fcc" style="gap:10px">
      <p style="font-size:12px;font-weight:700;color:var(--tl);letter-spacing:.08em;text-transform:uppercase">Маленький шаг</p>
      <h1 class="h1" id="rs-step-text" style="max-width:320px;line-height:1.3">—</h1>
    </div>
    <p class="spt" style="font-style:italic">Если станет тревожно — это нормально.<br>Можно остановиться в любой момент.</p>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:20px">
    <button class="bp" onclick="returnDone()">✅ Попробовал</button>
    <button class="bs" onclick="returnSkip()">⏭ Пропустить</button>
    <button class="bs" onclick="returnHard()" style="border-color:var(--bds)">🔙 Слишком сложно</button>
    <button class="bg" onclick="navigate('s-home')" style="color:var(--t3)">На главную</button>
  </div>
</div>

<!-- ══ RETURN RESULT ══ -->
<div class="screen nn" id="s-return-result">
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center">
    <div style="font-size:52px" id="rr-icon">💙</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1" id="rr-title">Ты сделал шаг</h1>
      <p class="sub" id="rr-sub">Это уже движение вперёд</p>
      <p class="spt" id="rr-note" style="margin-top:4px">Ты справился лучше, чем кажется</p>
    </div>
    <!-- Feedback -->
    <div class="fc w100" style="max-width:340px;gap:8px">
      <p class="spt">Стало чуть легче?</p>
      <div style="display:flex;gap:8px">
        <button onclick="returnFeedback('yes')"  style="flex:1;padding:11px 0;border-radius:var(--rc);border:1px solid var(--tl);background:rgba(168,218,220,.15);font-family:'Nunito',sans-serif;font-size:14px;font-weight:600;color:var(--t1);cursor:pointer">Да 💙</button>
        <button onclick="returnFeedback('bit')"  style="flex:1;padding:11px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:14px;font-weight:600;color:var(--t2);cursor:pointer">Немного</button>
        <button onclick="returnFeedback('no')"   style="flex:1;padding:11px 0;border-radius:var(--rc);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:14px;font-weight:600;color:var(--t2);cursor:pointer">Нет</button>
      </div>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:20px">
    <button class="bp" id="rr-next-btn" style="display:none" onclick="returnNextStep()">Следующий шаг</button>
    <button class="bs" onclick="navigate('s-home')">На главную</button>
  </div>
</div>

<!-- ══ TODAY (сегодня для тебя) ══ -->
<div class="screen nn" id="s-today">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:20px">
    <h1 class="h1l" style="margin-bottom:6px">Сегодня для тебя</h1>
    <p class="subl">Можно сделать что-то небольшое</p>
  </div>
  <div class="fc w100 f1" id="today-list" style="gap:10px"></div>
  <p class="ht" style="margin-top:14px;font-style:italic">Можно выбрать одно — этого достаточно</p>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bs" onclick="navigate('s-home')">На главную</button>
  </div>
</div>

<!-- ══ WHAT HELPS (что тебе помогает) ══ -->
<div class="screen nn" id="s-helps">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:20px">
    <h1 class="h1l" style="margin-bottom:6px">Что тебе помогает</h1>
    <p class="subl">Ты уже справлялся раньше</p>
  </div>
  <div class="sr w100" id="helps-stats" style="margin-bottom:16px"></div>
  <div class="fc w100 f1" id="helps-hints" style="gap:10px"></div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bs" onclick="navigate('s-home')">На главную</button>
  </div>
</div>

<!-- ══ EMERGENCY PLAN (если станет плохо) ══ -->
<div class="screen nn has-save-bar" id="s-emergency">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:20px">
    <h1 class="h1l" style="margin-bottom:6px">Если станет плохо</h1>
    <p class="subl">Можно заранее подготовить опору — в любой момент</p>
  </div>
  <div class="fc w100 f1" style="gap:14px">
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Первый шаг</p>
      <input class="fi" id="ep-step1" placeholder="Например: подышать">
    </div>
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Второй шаг</p>
      <input class="fi" id="ep-step2" placeholder="Например: открыть окно">
    </div>
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Кому написать</p>
      <input class="fi" id="ep-contact" placeholder="Имя или контакт">
    </div>
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Что сказать себе</p>
      <textarea class="fi" id="ep-message" placeholder="Например: это состояние пройдёт"></textarea>
    </div>
    <!-- preview if plan exists -->
    <div id="ep-preview" style="display:none;background:rgba(168,218,220,.1);border:1px solid rgba(168,218,220,.4);border-radius:var(--rc);padding:14px 16px">
      <p class="sttl" style="margin-bottom:8px">Твой план</p>
      <p id="ep-preview-txt" class="subl" style="line-height:1.7"></p>
    </div>
  </div>
  <div class="save-bar">
    <button class="bp" onclick="saveEmergencyPlan()">Сохранить план</button>
    <button class="bg" onclick="fillEmergencyDefaults()" style="color:var(--t3)">Заполнить примером</button>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     RECOVERY — МАЛЕНЬКИЙ ШАГ К ВОССТАНОВЛЕНИЮ
══════════════════════════════════════════════ -->

<!-- ══ RECOVERY HOME ══ -->
<div class="screen" id="s-recovery-home">
  <div class="fc w100" style="margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:4px">Маленький шаг<br>к восстановлению</h1>
    <p class="subl">Не нужно всё сразу. Достаточно одного шага.</p>
  </div>

  <!-- главный шаг дня -->
  <div id="rec-main-card" class="p-card" style="margin-bottom:14px">
    <p class="p-card-ttl">Сегодня</p>
    <p class="p-card-val" id="rec-step-title" style="font-size:16px;font-weight:600;line-height:1.4">—</p>
    <p class="p-card-hint" id="rec-step-desc"></p>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button onclick="recDoStep()" style="flex:2;padding:10px 0;border:none;border-radius:var(--rc);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer" id="rec-do-btn">Попробовать</button>
      <button onclick="recSkipStep()" style="flex:1;padding:10px 0;border:1px solid var(--bd);border-radius:var(--rc);background:none;font-family:'Nunito',sans-serif;font-size:13px;color:var(--t3);cursor:pointer">Заменить</button>
    </div>
    <p id="rec-done-msg" style="display:none;font-size:13px;color:var(--tl);font-weight:600;margin-top:8px;text-align:center">✓ Ты сделал это 💙</p>
  </div>

  <!-- направления -->
  <p class="sttl" style="margin-bottom:10px">Направления</p>
  <div class="fc w100" style="gap:8px;margin-bottom:14px">
    <div class="ac" onclick="navigate('s-rec-panic')">
      <span class="aci">😵</span><div class="acb"><span class="act">Паника</span><span class="acd">Что делать, когда резко накрывает</span></div>
    </div>
    <div class="ac" onclick="navigate('s-rec-anxiety')">
      <span class="aci">😰</span><div class="acb"><span class="act">Тревога</span><span class="acd">Снизить перегруз и выбрать один шаг</span></div>
    </div>
    <div class="ac" onclick="navigate('s-rec-depression')">
      <span class="aci">😔</span><div class="acb"><span class="act">Депрессия</span><span class="acd">Маленькие шаги возврата в жизнь</span></div>
    </div>
    <div class="ac" onclick="navigate('s-rec-sleep')">
      <span class="aci">🌙</span><div class="acb"><span class="act">Сон</span><span class="acd">Мягкие правила для лучшего сна</span></div>
    </div>
    <div class="ac" onclick="navigate('s-rec-derealization')">
      <span class="aci">🌀</span><div class="acb"><span class="act">Дереализация</span><span class="acd">Если всё кажется нереальным</span></div>
    </div>
    <div class="ac" onclick="navigate('s-rec-rules')">
      <span class="aci">💙</span><div class="acb"><span class="act">Мои способы</span><span class="acd">То, что помогает именно тебе</span></div>
    </div>
  </div>

  <!-- прогресс -->
  <div id="rec-progress-block" style="display:none;width:100%">
    <p class="p-card-hint" id="rec-progress-txt" style="text-align:center;font-style:italic"></p>
  </div>

  <p class="ht" style="text-align:center;margin-top:14px;font-style:italic;max-width:280px">Это не терапия и не лечение. При серьёзных симптомах обратись к специалисту.</p>
</div>

<!-- ══ RECOVERY: ПАНИКА ══ -->
<div class="screen nn" id="s-rec-panic">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Если накрывает паника</h1>
    <p class="subl">Это очень тяжело ощущается, но состояние пройдёт.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div style="padding:14px 16px;border-radius:var(--rc);background:rgba(168,218,220,.1);border:1px solid rgba(168,218,220,.3)">
      <p style="font-size:14px;font-weight:600;color:var(--t1);margin-bottom:6px">Что сейчас происходит</p>
      <p class="subl">Тело включило режим опасности. Это ощущается страшно, но само по себе не значит, что происходит катастрофа.</p>
    </div>
    <p class="sttl" style="margin-top:4px">Шаги по порядку</p>
    <div class="ac" onclick="recDirectionStep('panic','breathe')"><span class="aci">🫁</span><div class="acb"><span class="act">Замедлить выдох</span><span class="acd">Долгий выдох помогает телу успокоиться</span></div></div>
    <div class="ac" onclick="recDirectionStep('panic','ground')"><span class="aci">👁</span><div class="acb"><span class="act">Назвать 3 вещи вокруг</span><span class="acd">Вернуть внимание в реальность</span></div></div>
    <div class="ac" onclick="recDirectionStep('panic','stay')"><span class="aci">🤍</span><div class="acb"><span class="act">Не убегать от ощущения</span><span class="acd">Состояние пройдёт быстрее, если не бороться</span></div></div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Почему длинный выдох помогает</p>
      <p class="subl">Во время паники дыхание часто учащается. Медленный выдох активирует парасимпатическую нервную систему — это снижает тревогу физически.</p>
    </div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Паника не длится вечно</p>
      <p class="subl">Пик панической атаки обычно проходит. Цель не «выключить» её мгновенно, а пережить волну чуть безопаснее.</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bp" onclick="navigate('s-breathing-select')">Попробовать дыхание</button>
    <button class="bs" onclick="navigate('s-grounding-intro')">Сделать заземление</button>
    <button class="bs" onclick="navigate('s-sos')">Мне всё ещё плохо</button>
  </div>
</div>

<!-- ══ RECOVERY: ТРЕВОГА ══ -->
<div class="screen nn" id="s-rec-anxiety">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Когда слишком много тревоги</h1>
    <p class="subl">Тебе не нужно решать всё сразу.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <p class="sttl">С чего можно начать</p>
    <div class="ac" onclick="recDirectionStep('anxiety','breathe')"><span class="aci">🫁</span><div class="acb"><span class="act">Один медленный выдох</span><span class="acd">Самое простое — и уже помогает</span></div></div>
    <div class="ac" onclick="recDirectionStep('anxiety','noise')"><span class="aci">📵</span><div class="acb"><span class="act">Убрать один источник шума</span><span class="acd">Меньше стимулов — меньше перегруза</span></div></div>
    <div class="ac" onclick="recDirectionStep('anxiety','task')"><span class="aci">🎯</span><div class="acb"><span class="act">Выбрать только одну задачу</span><span class="acd">Не всё сразу — только одно</span></div></div>
    <div class="ac" onclick="recDirectionStep('anxiety','water')"><span class="aci">💧</span><div class="acb"><span class="act">Выпить воды</span><span class="acd">Помогает телу немного расслабиться</span></div></div>
    <div class="ac" onclick="recDirectionStep('anxiety','pause')"><span class="aci">⏸</span><div class="acb"><span class="act">Сделать паузу 30 секунд</span><span class="acd">Остановиться — это уже шаг</span></div></div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Почему маленький шаг помогает</p>
      <p class="subl">Тревога часто говорит «сначала разберись со всем». Но одно небольшое действие уже снижает напряжение — и мотивация приходит после действия, а не до.</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bp" onclick="navigate('s-breathing-select')">Попробовать дыхание</button>
    <button class="bs" onclick="navigate('s-rec-rules')">Мои способы</button>
  </div>
</div>

<!-- ══ RECOVERY: ДЕПРЕССИЯ ══ -->
<div class="screen nn" id="s-rec-depression">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Когда всё тяжело<br>и пусто</h1>
    <p class="subl">Нужен не рывок. Нужен один маленький шаг.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <p class="sttl">Тело</p>
    <div class="ac" onclick="recDirectionStep('depression','stand')"><span class="aci">🧍</span><div class="acb"><span class="act">Просто встать</span><span class="acd">Этого достаточно</span></div></div>
    <div class="ac" onclick="recDirectionStep('depression','wash')"><span class="aci">💦</span><div class="acb"><span class="act">Умыться</span><span class="acd">Приятное ощущение здесь и сейчас</span></div></div>
    <div class="ac" onclick="recDirectionStep('depression','window')"><span class="aci">🪟</span><div class="acb"><span class="act">Выйти к окну</span><span class="acd">Свет и воздух помогают</span></div></div>
    <p class="sttl" style="margin-top:4px">Мир</p>
    <div class="ac" onclick="recDirectionStep('depression','walk')"><span class="aci">🚶</span><div class="acb"><span class="act">Пройти 5–10 минут</span><span class="acd">Движение меняет состояние</span></div></div>
    <div class="ac" onclick="recDirectionStep('depression','cafe')"><span class="aci">☕</span><div class="acb"><span class="act">Сходить в кафе или магазин</span><span class="acd">Даже короткий выход важен</span></div></div>
    <p class="sttl" style="margin-top:4px">Люди</p>
    <div class="ac" onclick="recDirectionStep('depression','write')"><span class="aci">💬</span><div class="acb"><span class="act">Написать одному человеку</span><span class="acd">Не нужно долго — просто «привет»</span></div></div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Мотивация приходит после действия</p>
      <p class="subl">При депрессии мотивация не появляется сама — она возникает в процессе действия. Поэтому начинать с самого маленького шага — это не слабость, а правильная стратегия.</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bp" onclick="navigate('s-life-step')">Выбрать маленький шаг</button>
    <button class="bs" onclick="navigate('s-contacts')">Написать кому-то</button>
  </div>
</div>

<!-- ══ RECOVERY: СОН ══ -->
<div class="screen nn" id="s-rec-sleep">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Если трудно уснуть</h1>
    <p class="subl">Сон редко возвращается от давления. Лучше работают ритм и мягкие правила.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <p class="sttl">Сегодня вечером</p>
    <div class="ac" onclick="recDirectionStep('sleep','noPhone')"><span class="aci">📵</span><div class="acb"><span class="act">Лечь без телефона за 20 минут</span><span class="acd">Экран мешает засыпанию</span></div></div>
    <div class="ac" onclick="recDirectionStep('sleep','light')"><span class="aci">🕯️</span><div class="acb"><span class="act">Приглушить свет</span><span class="acd">Сигнал телу: скоро сон</span></div></div>
    <div class="ac" onclick="recDirectionStep('sleep','ritual')"><span class="aci">🍵</span><div class="acb"><span class="act">Сделать тихий ритуал</span><span class="acd">Чай, чтение, тихая музыка</span></div></div>
    <div class="ac" onclick="recDirectionStep('sleep','noForce')"><span class="aci">🤍</span><div class="acb"><span class="act">Не пытаться «заставить себя уснуть»</span><span class="acd">Контроль сна мешает сну</span></div></div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Почему режим важнее одной ночи</p>
      <p class="subl">Тело любит предсказуемость. Вставать примерно в одно время — даже после плохой ночи — постепенно восстанавливает ритм сна.</p>
    </div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Если не засыпаешь долго</p>
      <p class="subl">Лучше встать на 10–15 минут и сделать что-то спокойное, а потом вернуться — чем лежать и напрягаться.</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bp" onclick="startBreathing('478')">😴 Дыхание 4-7-8 для сна</button>
    <button class="bs" onclick="navigate('s-sounds')">🎵 Включить звуки</button>
  </div>
</div>

<!-- ══ RECOVERY: ДЕРЕАЛИЗАЦИЯ ══ -->
<div class="screen nn" id="s-rec-derealization">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Если всё кажется<br>нереальным</h1>
    <p class="subl">Это очень неприятно, но ты не обязан бороться с этим резко.</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <div style="padding:14px 16px;border-radius:var(--rc);background:rgba(168,218,220,.1);border:1px solid rgba(168,218,220,.3)">
      <p style="font-size:14px;font-weight:600;color:var(--t1);margin-bottom:6px">Что сейчас происходит</p>
      <p class="subl">Дереализация часто усиливается тревогой. Это не значит, что с тобой что-то не так — это реакция нервной системы.</p>
    </div>
    <p class="sttl">Что можно сделать сейчас</p>
    <div class="ac" onclick="recDirectionStep('derealization','touch')"><span class="aci">✋</span><div class="acb"><span class="act">Потрогать холодный предмет</span><span class="acd">Ощущение в руках возвращает в тело</span></div></div>
    <div class="ac" onclick="recDirectionStep('derealization','feet')"><span class="aci">👣</span><div class="acb"><span class="act">Почувствовать ноги на полу</span><span class="acd">Опора под ногами — ты здесь</span></div></div>
    <div class="ac" onclick="recDirectionStep('derealization','see')"><span class="aci">👁</span><div class="acb"><span class="act">Назвать 5 вещей, которые видишь</span><span class="acd">Внимание наружу, а не внутрь</span></div></div>
    <div class="ac" onclick="recDirectionStep('derealization','breathe')"><span class="aci">🫁</span><div class="acb"><span class="act">Медленный выдох</span><span class="acd">Снижает тревогу под ощущением</span></div></div>
    <div style="padding:14px 16px;border-radius:var(--rc);background:var(--sf);border:1px solid var(--bd)">
      <p style="font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px">Почему это ощущение не опасно</p>
      <p class="subl">Дереализация — это симптом тревоги, а не признак потери рассудка. Страх перед ней усиливает её. Когда тревога снижается, ощущение тоже уходит.</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:16px;gap:10px">
    <button class="bp" onclick="navigate('s-grounding-intro')">Сделать заземление</button>
    <button class="bs" onclick="navigate('s-breathing-select')">Попробовать дыхание</button>
  </div>
</div>

<!-- ══ RECOVERY: МОИ СПОСОБЫ ══ -->
<div class="screen" id="s-rec-rules">
  <div class="rb w100" style="margin-bottom:18px">
    <div><h1 class="h1l" style="margin-bottom:3px">Мои способы</h1><p class="subl">Что помогает именно тебе</p></div>
    <button class="bg" onclick="navigate('s-rec-rule-create')" style="color:var(--tl);font-weight:700;font-size:22px">+</button>
  </div>
  <div id="rules-list" class="fc w100 f1" style="gap:10px"></div>
  <div id="rules-empty" class="es" style="display:none;flex:1">
    <span class="ei">💙</span>
    <p class="spt">Пока здесь пусто</p>
    <p class="ht" style="margin-top:4px;max-width:240px">Можно сохранить свои способы: погулять, подышать, написать кому-то</p>
    <button class="bp" style="max-width:220px;height:44px;font-size:15px;margin-top:12px" onclick="navigate('s-rec-rule-create')">+ Добавить первый способ</button>
  </div>
</div>

<!-- ══ RECOVERY: СОЗДАТЬ ПРАВИЛО ══ -->
<div class="screen nn has-save-bar" id="s-rec-rule-create">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;margin-bottom:18px">
    <h1 class="h1l" style="margin-bottom:6px">Добавить свой способ</h1>
    <p class="subl">Что тебе помогает, когда плохо?</p>
  </div>
  <div class="fc w100 f1" style="gap:14px">
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Что тебе помогает? <span style="color:#E06060">*</span></p>
      <input class="fi" id="rule-title" placeholder="Например: погулять 10 минут">
    </div>
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Когда это помогает? (необязательно)</p>
      <textarea class="fi" id="rule-note" placeholder="Например: когда чувствую перегруз"></textarea>
    </div>
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Тип</p>
      <select class="ms" id="rule-category">
        <option value="quick">⚡ Быстрое (1–2 мин)</option>
        <option value="body">🧍 Тело</option>
        <option value="outdoor">🚶 Выйти из дома</option>
        <option value="calm">🤍 Успокоение</option>
        <option value="social">💬 Люди</option>
        <option value="sleep">🌙 Сон</option>
        <option value="other">— Другое</option>
      </select>
    </div>
    <!-- шаблоны -->
    <div class="fc w100" style="gap:6px">
      <p class="sttl">Или выбери шаблон</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button onclick="fillRuleTemplate('Выйти на 5 минут')" class="hb">🚪 Выйти</button>
        <button onclick="fillRuleTemplate('Включить музыку')" class="hb">🎵 Музыка</button>
        <button onclick="fillRuleTemplate('Сделать 3 дыхания')" class="hb">🫁 Дыхание</button>
        <button onclick="fillRuleTemplate('Написать кому-то')" class="hb">💬 Написать</button>
        <button onclick="fillRuleTemplate('Сходить в кафе')" class="hb">☕ Кафе</button>
        <button onclick="fillRuleTemplate('Принять душ')" class="hb">🚿 Душ</button>
        <button onclick="fillRuleTemplate('Просто лечь и закрыть глаза')" class="hb">🤍 Лечь</button>
      </div>
    </div>
  </div>
  <div class="save-bar">
    <button class="bp" onclick="saveRule()">Сохранить способ</button>
  </div>
</div>

<!-- ══ COMMUNITY ══ -->
<div class="screen" id="s-community">
  <div class="rb w100" style="margin-bottom:16px">
    <h1 class="h1l">Ты не один</h1>
    <button class="bg" style="color:var(--tl);font-weight:700;font-size:15px" onclick="navigate('s-community-post')">+ Поделиться</button>
  </div>
  <!-- Filters -->
  <div style="display:flex;gap:8px;width:100%;margin-bottom:16px;overflow-x:auto;padding-bottom:2px">
    <button class="qs" id="cf-all"    onclick="filterCom('all')"      style="border-color:var(--tl)">Все</button>
    <button class="qs" id="cf-panic"  onclick="filterCom('panic')">😵 Паника</button>
    <button class="qs" id="cf-anxiety" onclick="filterCom('anxiety')">😰 Тревога</button>
    <button class="qs" id="cf-sadness" onclick="filterCom('sadness')">😔 Грусть</button>
  </div>
  <div id="com-feed" class="fc w100 f1" style="gap:12px"></div>
  <div id="com-empty" class="es" style="display:none;flex:1">
    <span class="ei">💙</span>
    <p class="spt">Здесь будут появляться анонимные истории людей, которые справляются</p>
    <p class="ht" style="margin-top:4px">Первым поделись своим опытом</p>
    <button class="bp" style="max-width:220px;height:44px;font-size:15px;margin-top:10px" onclick="navigate('s-community-post')">Поделиться</button>
  </div>
</div>

<!-- ══ COMMUNITY POST CREATE ══ -->
<div class="screen nn" id="s-community-post">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-bottom:20px;margin-top:38px">
    <h1 class="h1l" style="margin-bottom:6px">Поделиться опытом</h1>
    <p class="subl">Анонимно. Это может помочь кому-то ещё не чувствовать себя одиноким.</p>
  </div>
  <div class="fc w100 f1" style="gap:16px">
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Что было?</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="mt tp" data-type="panic"    onclick="selComType(this)">😵 Паника</button>
        <button class="mt ta" data-type="anxiety"  onclick="selComType(this)">😰 Тревога</button>
        <button class="mt ts" data-type="sadness"  onclick="selComType(this)">😔 Грусть</button>
        <button class="mt to" data-type="overwhelm" onclick="selComType(this)">😤 Перегруз</button>
      </div>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Несколько слов о том, что было</p>
      <textarea id="com-text" class="fi" placeholder="Сегодня было тяжело…" style="min-height:90px"></textarea>
    </div>
    <div class="fc w100" style="gap:8px">
      <p class="sttl">Что помогло?</p>
      <input type="text" id="com-helped" class="fi" placeholder="Дыхание, разговор, просто подождать…">
    </div>
    <!-- Privacy selector -->
    <div style="background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:14px 16px">
      <p style="font-size:13px;font-weight:700;color:var(--t2);margin-bottom:8px">Видимость</p>
      <label style="display:flex;align-items:center;gap:10px;cursor:pointer;margin-bottom:8px">
        <input type="radio" name="com-priv" value="private" checked style="accent-color:var(--tl)">
        <span style="font-size:14px;color:var(--t1)">🔒 Только для меня</span>
      </label>
      <label style="display:flex;align-items:center;gap:10px;cursor:pointer">
        <input type="radio" name="com-priv" value="public" style="accent-color:var(--tl)">
        <span style="font-size:14px;color:var(--t1)">👀 Поделиться анонимно</span>
      </label>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;gap:10px;margin-top:20px">
    <button class="bp" onclick="publishPost()">Сохранить</button>
    <button class="bg" onclick="goBack()" style="color:var(--t3)">Отмена</button>
  </div>
</div>

<!-- ══ LIFE MODE ══ -->
<div class="screen" id="s-life-mode">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Режим покоя</h1>
    <p class="sub">Не кризис, не цель — просто забота о себе</p>
  </div>
  <div class="fc w100 f1" style="gap:10px">
    <!-- Module 1: breathing without goal -->
    <div class="ac" onclick="startBreathing('66')">
      <span class="aci">🫁</span>
      <div class="acb">
        <span class="act">Подышать без цели</span>
        <span class="acd">6 на 6 — просто чтобы почувствовать себя</span>
      </div>
    </div>
    <!-- Module 2: sounds / nothing mode -->
    <div class="ac" onclick="navigate('s-quiet')">
      <span class="aci">🤍</span>
      <div class="acb">
        <span class="act">Просто побыть в тишине</span>
        <span class="acd">Никуда не торопиться, ничего не делать</span>
      </div>
    </div>
    <!-- Module 3: small life step -->
    <div class="ac" onclick="navigate('s-life-step')">
      <span class="aci">🪜</span>
      <div class="acb">
        <span class="act">Маленький шаг к жизни</span>
        <span class="acd">Одно совсем небольшое действие — выбери сам</span>
      </div>
    </div>
    <!-- Module 4: connect -->
    <div class="ac" onclick="navigate('s-contacts')">
      <span class="aci">🤝</span>
      <div class="acb">
        <span class="act">Написать кому-то</span>
        <span class="acd">Можно просто «привет» — этого уже достаточно</span>
      </div>
    </div>
    <!-- Module 5: repeat what helped -->
    <div class="ac" id="lm-repeat" style="display:none" onclick="repeatLast()">
      <span class="aci">↺</span>
      <div class="acb">
        <span class="act" id="lm-repeat-txt">Повторить то, что помогало</span>
        <span class="acd">Это уже работало для тебя</span>
      </div>
    </div>
  </div>
  <!-- micro insight (if data exists) -->
  <div id="lm-insight" style="display:none;width:100%;margin-top:12px;padding:12px 16px;border-radius:var(--rc);background:rgba(168,218,220,.1);border:1px solid rgba(168,218,220,.3)">
    <p class="ht" id="lm-insight-txt" style="text-align:left;font-style:italic;color:var(--t2)"></p>
  </div>
</div>

<!-- ══ LIFE STEP (маленький шаг к жизни) ══ -->
<div class="screen nn" id="s-life-step">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fcc w100" style="margin-bottom:22px;margin-top:38px;text-align:center">
    <h1 class="h1" style="margin-bottom:8px">Можно выбрать<br>один маленький шаг</h1>
    <p class="sub">Не обязательно делать полностью. Можно попробовать.</p>
  </div>
  <div class="fc w100 f1" style="gap:8px">
    <button class="step-opt" onclick="lifeStepDone('Выйти на 2 минуты')">🚪 Выйти на 2 минуты</button>
    <button class="step-opt" onclick="lifeStepDone('Открыть окно')">🪟 Открыть окно</button>
    <button class="step-opt" onclick="lifeStepDone('Сделать чай или воду')">☕ Сделать чай или воду</button>
    <button class="step-opt" onclick="lifeStepDone('Просто встать')">🚶 Просто встать</button>
    <button class="step-opt" onclick="lifeStepDone('Написать кому-то')">💬 Написать кому-то</button>
    <button class="step-opt" onclick="lifeStepDone('Умыться')">💧 Умыться</button>
    <button class="step-opt" onclick="lifeStepDone('Выйти на балкон / к окну')">🌤️ Выйти к окну или на балкон</button>
  </div>
  <button class="bg" onclick="goBack()" style="color:var(--t3);margin-top:10px">Пока не хочу</button>
</div>

<!-- ══ LIFE STEP DONE ══ -->
<div class="screen nn" id="s-life-step-done">
  <div class="fcc f1 w100" style="justify-content:center;gap:24px;text-align:center">
    <div style="font-size:52px">🌱</div>
    <div class="fcc" style="gap:10px">
      <h1 class="h1">Ты сделал это</h1>
      <p class="sub" id="ls-done-text">Это важно</p>
      <p class="spt" style="margin-top:4px;font-style:italic">Маленькие шаги — это и есть возвращение к жизни</p>
    </div>
  </div>
  <div class="fc w100" style="max-width:420px;margin-top:20px;gap:10px">
    <button class="bp" onclick="navigate('s-home')">На главную</button>
    <button class="bs" onclick="navigate('s-life-step')">Ещё один шаг</button>
  </div>
</div>

<!-- ══ PRIVACY POLICY ══ -->
<div class="screen nn" id="s-privacy">
  <button class="bk" onclick="goBack()">←</button>
  <div class="fc w100" style="margin-top:38px;gap:20px;padding-bottom:32px">
    <h1 class="h1l">Политика конфиденциальности</h1>
    <p class="ht" style="text-align:left">Дата вступления в силу: 2025</p>

    <div style="font-size:14px;color:var(--t2);line-height:1.7;display:flex;flex-direction:column;gap:16px">

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Что мы сохраняем</p>
        <p>Приложение сохраняет локально на устройстве: выбранные состояния (тревога, паника, спокойствие), записи и заметки, использованные функции (дыхание, шаги, заземление). Данные не покидают ваше устройство.</p>
      </div>

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Что мы не собираем</p>
        <p>Мы не собираем имя, email, номер телефона, точное местоположение или контакты устройства.</p>
      </div>

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Как используются данные</p>
        <p>Только для работы приложения внутри устройства: персонализация, история состояний, улучшение рекомендаций.</p>
      </div>

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Передача данных</p>
        <p>Данные не передаются третьим лицам и не загружаются на внешние серверы.</p>
      </div>

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Удаление данных</p>
        <p>Все данные можно удалить в Настройках → «Сбросить данные», или удалив приложение с устройства.</p>
      </div>

      <div style="padding:14px 16px;border-radius:var(--rc);background:rgba(244,199,195,.15);border:1px solid rgba(244,199,195,.4)">
        <p style="font-weight:700;color:#7D3C35;margin-bottom:4px">Важное уведомление</p>
        <p style="color:#9B5350">Приложение предназначено для поддержки и самопомощи. Оно не является медицинским инструментом и не заменяет помощь врача или психотерапевта. При серьёзных симптомах обратитесь к специалисту.</p>
      </div>

      <div>
        <p style="font-weight:700;color:var(--t1);margin-bottom:4px">Контакты</p>
        <p>По вопросам конфиденциальности: <span style="color:var(--tl)"><a href="/cdn-cgi/l/email-protection" class="__cf_email__" data-cfemail="e5969095958a9791a59c8a9097818a88848c8bcb868a88">[email&#160;protected]</a></span></p>
      </div>

    </div>

    <!-- accept button — shown only if not yet accepted -->
    <div id="privacy-accept-block" style="display:none;margin-top:8px">
      <button class="bp" onclick="acceptPrivacy()">Понятно, продолжить</button>
      <p class="ht" style="margin-top:8px">Используя приложение, вы соглашаетесь с этой политикой</p>
    </div>

  </div>
</div>

<!-- NAVBAR + FAB -->
<nav id="nav">
  <button class="nb" id="nb-home" onclick="navTo('home')">
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"/><path d="M9 22V12h6v10"/></svg>Главная
  </button>
  <button class="nb" id="nb-calendar" onclick="navTo('calendar')">
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>Календарь
  </button>
  <button class="nb" id="nb-recovery" onclick="navTo('recovery')">
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>Шаг
  </button>
  <button class="nb" id="nb-progress" onclick="navTo('progress')">
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>Прогресс
  </button>
  <button class="nb" id="nb-settings" onclick="navTo('settings')">
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>Настройки
  </button>
</nav>

<script>
/* ══ DATA LAYER ══ */
const DB={
  get e(){return JSON.parse(localStorage.getItem('v4e')||'[]')},
  set e(v){localStorage.setItem('v4e',JSON.stringify(v))},
  get c(){return JSON.parse(localStorage.getItem('v4c')||'[]')},
  set c(v){localStorage.setItem('v4c',JSON.stringify(v))},
  get s(){return JSON.parse(localStorage.getItem('v4s')||'{}')},
  set s(v){localStorage.setItem('v4s',JSON.stringify(v))},
  get ob(){return localStorage.getItem('v4ob')==='1'},
  set ob(v){localStorage.setItem('v4ob',v?'1':'0')},
};

/* ══ STATE ══ */
const A={
  cur:'s-welcome', hist:[], inApp:false,
  pendingType:null, pendingFrom:null,
  selType:null, selInt:null, helpedBy:[],
  editEntryId:null, editContactId:null, selectedDate:null,
  entrySource:null, entryReturnDate:null, highlightEntryId:null,
  calM:new Date().getMonth(), calY:new Date().getFullYear(),
  gStep:0, calmDur:3, calmInt:null,
  breathT:{}, bpTech:null, bpTimer:null, bpPhaseT:null, bpPhase:0, bpCycles:0,
  sndPlaying:null, quietInt:null, retType:null,
  lastAction:null, // {type:'breathing'|'grounding', tech?:'66'}
};

/* ══ BREATH ENGINE ══ */
function startBreath(ms,lId,cId,anim){
  stopBreath(lId);
  const l=document.getElementById(lId),c=document.getElementById(cId);
  if(!l||!c)return;
  l.style.transition='opacity .32s ease';
  c.style.animation=`${anim} ${ms/1000}s ease-in-out infinite`;
  const tick=()=>{l.style.opacity='1';l.textContent='Вдох…';setTimeout(()=>{l.style.opacity='0';setTimeout(()=>{l.textContent='Выдох…';l.style.opacity='1'},330)},ms/2-330)};
  tick();A.breathT[lId]=setInterval(tick,ms);
}
function stopBreath(id){clearInterval(A.breathT[id]);delete A.breathT[id];}

/* ══ BREATHING TECHS ══ */
const TECHS={
  simple:{name:'Простое дыхание',   phases:[{t:'Вдох',d:3},{t:'Выдох',d:5}],           anim:'bf', ms:8000},
  66:    {name:'6 на 6',             phases:[{t:'Вдох',d:6},{t:'Выдох',d:6}],           anim:'b66',ms:12000},
  square:{name:'Квадратное дыхание', phases:[{t:'Вдох',d:4},{t:'Задержка',d:4},{t:'Выдох',d:4},{t:'Задержка',d:4}],anim:'bf',ms:16000},
  478:   {name:'Дыхание 4-7-8',      phases:[{t:'Вдох',d:4},{t:'Задержка',d:7},{t:'Выдох',d:8}],anim:'b478',ms:19000},
};
function startBreathing(key){
  A.bpTech=TECHS[key]||TECHS.simple;A.bpCycles=0;A.bpPhase=0;
  A.lastAction={type:'breathing',tech:key};
  // persist last used technique
  DB.s={...DB.s, lastBreathingTech:key, breathCount:{...((DB.s.breathCount)||{}), [key]:((DB.s.breathCount||{})[key]||0)+1}};
  navigate('s-breathing-player');
}
function initBreathPlayer(){
  const t=A.bpTech;
  document.getElementById('bp-name').textContent=t.name;
  document.getElementById('bp-done').style.display='none';
  document.getElementById('bp-feedback').style.display='none';
  document.getElementById('bp-pause-btn').textContent='⏸ Пауза';
  bpPaused=false;
  document.getElementById('bp-cycles').textContent='Циклов: 0';
  const c=document.getElementById('cbp');
  if(c)c.style.animation=`${t.anim} ${t.ms/1000}s ease-in-out infinite`;
  runPhase();
}
function runPhase(){
  clearTimeout(A.bpPhaseT);
  const p=A.bpTech.phases[A.bpPhase%A.bpTech.phases.length];
  const pe=document.getElementById('bp-phase'),ce=document.getElementById('bp-count');
  if(pe)pe.textContent=p.t;
  let s=p.d;if(ce)ce.textContent=s;
  A.bpTimer=setInterval(()=>{s--;if(ce)ce.textContent=s>0?s:'';if(s<=0){
    clearInterval(A.bpTimer);A.bpPhase++;
    if(A.bpPhase%A.bpTech.phases.length===0){
      A.bpCycles++;
      const el=document.getElementById('bp-cycles');
      if(el)el.textContent=`Циклов: ${A.bpCycles}`;
      if(A.bpCycles>=3){
        document.getElementById('bp-done').style.display='block';
        document.getElementById('bp-feedback').style.display='block';
        // update hint to success message
        const hint=document.getElementById('bp-hint');
        if(hint){hint.style.opacity='0';setTimeout(()=>{hint.textContent='Ты справляешься 💙';hint.style.opacity='1';},400);}
      }
    }
    A.bpPhaseT=setTimeout(runPhase,400);
  }},1000);
}
function stopBreathPlayer(){clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);goBack();}

/* ══ NAVIGATION ══ */
function navigate(target,push=true){
  if(!document.getElementById(target)||A.cur===target)return;
  if(push)A.hist.push(A.cur);
  const cur=document.getElementById(A.cur),dst=document.getElementById(target);
  if(A.cur==='s-welcome')stopBreath('l1');
  if(A.cur==='s-panic'){stopBreath('l3');stopPanicPresence();}
  if(A.cur==='s-calm-timer'){stopBreath('lc');stopCalmTimer();}
  if(A.cur==='s-breathing-player'){clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);bpPaused=false;const c=document.getElementById('cbp');if(c)c.style.animationPlayState='running';}
  if(A.cur==='s-stop'){clearInterval(stopInt);}
  if(A.cur==='s-quiet')stopQuietTimer();
  cur.style.transition='opacity .38s ease';cur.style.opacity='0';
  setTimeout(()=>{
    cur.classList.remove('active');
    A.cur=target;
    dst.classList.add('active');
    dst.style.opacity='';
    // trigger entry animation
    dst.classList.remove('anim');void dst.offsetWidth;dst.classList.add('anim');
    onEnter(target);
  },400);
}
function goBack(){
  const p=A.hist.pop();
  if(p){navigate(p,false);return;}
  if(!A.inApp) navigate('s-welcome',false);
  else navigate('s-home',false);
}

const MAIN=['s-home','s-calendar','s-recovery-home','s-progress','s-settings','s-sounds','s-contacts','s-life-mode','s-rec-rules'];
function onEnter(id){
  const isM=MAIN.includes(id);
  const nav=document.getElementById('nav');
  if((isM||A.inApp)&&nav) nav.classList.add('on');
  if(id==='s-welcome'){setTimeout(()=>{document.getElementById('w-txt')?.classList.add('on');document.getElementById('w-hint')?.classList.add('on');},400);startBreath(4500,'l1','c1','bf');}
  if(id==='s-checkin')initCheckin();
  if(id==='s-panic'){startBreath(6000,'l3','c3','bs2');initPanicPresence();}
  if(id==='s-breathing-player')initBreathPlayer();
  if(id==='s-calm-timer')initCalmTimer();
  if(id==='s-home'){A.inApp=true;setNB('home');refreshHome();}
  if(id==='s-recovery-home'){setNB('recovery');renderRecoveryHome();}
  if(id==='s-rec-rules')renderRulesScreen();
  if(id==='s-rec-rule-create'){const t=document.getElementById('rule-title');const n=document.getElementById('rule-note');if(t)t.value='';if(n)n.value='';}
  if(id==='s-today')renderToday();
  if(id==='s-helps')renderHelps();
  if(id==='s-emergency')renderEmergencyPlan();
  if(id==='s-life-mode')initLifeModeScreen();
  if(id==='s-calendar'){setNB('calendar');renderCal();}
  if(id==='s-progress'){setNB('progress');renderProgress();}
  if(id==='s-settings'){setNB('settings');loadSettings();}
  if(id==='s-contacts')renderContacts();
  if(id==='s-sounds')setNB('settings');
  if(id==='s-create-entry')initCreateEntry();
  if(id==='s-add-contact')initContactForm();
  if(id==='s-grounding-step')renderGStep();
  if(id==='s-day-details')renderDD();
  if(id==='s-quiet')initQuiet();
  if(id==='s-stop'){clearInterval(stopInt);initStopTimer();}
  if(id==='s-self-voice')initSelfVoice();
  if(id==='s-return-scenario')initReturnScenario();
  if(id==='s-return-step')initReturnStep();
}

/* ══ ONBOARDING ══ */
function goOb(step){
  // navigate between onboarding screens without pushing history
  const screens={2:'s-ob2',3:'s-ob3',4:'s-ob4'};
  const target=screens[step];
  if(!target)return;
  const cur=document.getElementById(A.cur);
  cur.style.transition='opacity .35s ease';cur.style.opacity='0';
  setTimeout(()=>{cur.classList.remove('active');A.cur=target;document.getElementById(target).classList.add('active');document.getElementById(target).style.opacity='';},360);
}
function completeOnboarding(){DB.ob=true;navigate('s-checkin');}
function skipToApp(){DB.ob=true;navigate('s-home');}

/* ══ CHECKIN ══ */
function initCheckin(){
  document.querySelectorAll('#ci-cards .sc').forEach(c=>{c.classList.remove('in');void c.offsetWidth;c.style.animationDelay=(c.dataset.d||0)+'ms';c.classList.add('in');});
  setTimeout(()=>document.getElementById('ci-hint')?.classList.add('on'),700);
}
function choose(s){
  A.pendingType=s;A.selType=s;A.pendingFrom=s+'_flow';
  navigate({panic:'s-panic',anxiety:'s-anxiety',sadness:'s-sadness',overwhelm:'s-overwhelm',calm:'s-calm'}[s]);
}

/* ══ CALM TIMER ══ */
let cSecs=180;
function startCalm(m){A.calmDur=m;navigate('s-calm-timer');}
function initCalmTimer(){
  cSecs=A.calmDur*60;updCT();
  startBreath(4500,'lc','cc','bf');
  document.getElementById('ct-done').style.display='none';
  A.calmInt=setInterval(()=>{cSecs--;updCT();if(cSecs<=0){clearInterval(A.calmInt);document.getElementById('ct-done').style.display='block';}},1000);
}
function updCT(){const el=document.getElementById('ct-disp');if(el)el.textContent=`${Math.floor(cSecs/60)}:${String(cSecs%60).padStart(2,'0')}`;}
function stopCalmTimer(){clearInterval(A.calmInt);}
function stopCalm(){stopCalmTimer();stopBreath('lc');navigate('s-home');}

/* ══ QUIET MODE ══ */
function initQuiet(){
  stopQuietTimer();
  document.getElementById('quiet-countdown').textContent='';
}
function startQuietTimer(mins){
  stopQuietTimer();
  if(mins===0){document.getElementById('quiet-countdown').textContent='Таймер выключен — просто побудь здесь';return;}
  let s=mins*60;
  document.getElementById('quiet-countdown').textContent=fmtTime(s);
  A.quietInt=setInterval(()=>{s--;document.getElementById('quiet-countdown').textContent=fmtTime(s);if(s<=0){stopQuietTimer();toast('Время вышло. Как ты?');}},1000);
}
function stopQuietTimer(){clearInterval(A.quietInt);A.quietInt=null;}
function fmtTime(s){return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;}

/* ══ ONE SMALL STEP ══ */
function doneStep(action){
  document.getElementById('step-done-text').textContent=`«${action}» — ты сделал шаг`;
  navigate('s-step-done');
}
/* ══════════════════════════════
   PANIC PRESENCE SYSTEM
══════════════════════════════ */
/* ══════════════════════════════
   PANIC PRESENCE SYSTEM (TIMED)
══════════════════════════════ */
const PRESENCE_MSGS=[
  'Давай просто вдох',    // 0s
  'Я рядом',              // 8s
  'Ты не один',           // 16s
  'Можно не спешить',     // 24s
  'Ничего больше не нужно', // 32s
  'Ты в безопасности',    // 40s
  'Это состояние пройдёт',// 48s
  'Я здесь',              // 56s
];
let panicPresInt=null,panicTimers=[],panicNoCount=0;

function initPanicPresence(){
  // clear everything
  panicTimers.forEach(clearTimeout);panicTimers=[];
  clearInterval(panicPresInt);panicNoCount=0;
  // reset all timed elements
  ['panic-relief','panic-next','panic-sos','panic-thought'].forEach(id=>{
    const el=document.getElementById(id);
    if(el){el.style.display='none';el.style.opacity='0';}
  });
  const el=document.getElementById('p3s');
  if(el){el.style.opacity='0';el.textContent=PRESENCE_MSGS[0];}

  // — 0–2s: only circle, nothing else
  // — 2s: first presence message fades in
  panicTimers.push(setTimeout(()=>{if(el)el.style.opacity='1';},2000));

  // — rotate presence every 8s
  let msgIdx=0;
  panicPresInt=setInterval(()=>{
    if(!el||!document.getElementById('s-panic').classList.contains('active'))return;
    el.style.opacity='0';
    setTimeout(()=>{
      msgIdx=(msgIdx+1)%PRESENCE_MSGS.length;
      el.textContent=PRESENCE_MSGS[msgIdx];
      el.style.opacity='1';
    },500);
  },8000);

  // — 25s: relief check appears (fade in)
  panicTimers.push(setTimeout(()=>{
    if(!document.getElementById('s-panic').classList.contains('active'))return;
    showPanicEl('panic-relief');
  },25000));

  // — 40s: SOS button appears
  panicTimers.push(setTimeout(()=>{
    if(!document.getElementById('s-panic').classList.contains('active'))return;
    showPanicEl('panic-sos');
  },40000));
}

function showPanicEl(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.style.display='block';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.opacity='1';}));
}
function hidePanicEl(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.style.opacity='0';
  setTimeout(()=>{el.style.display='none';},700);
}

function stopPanicPresence(){
  panicTimers.forEach(clearTimeout);panicTimers=[];
  clearInterval(panicPresInt);
}

function panicBranch(val){
  hidePanicEl('panic-relief');
  if(val==='yes'){
    stopPanicPresence();
    // show success message on circle area
    const el=document.getElementById('p3s');
    if(el){el.style.opacity='0';setTimeout(()=>{el.textContent='Ты справился 💙';el.style.opacity='1';},400);}
    // after 2.5s go to success screen
    setTimeout(()=>navigate('s-after-panic'),2500);
  } else {
    panicNoCount++;
    if(panicNoCount===1){
      // first "no" → show one next step, hide relief
      showPanicEl('panic-next');
      // show thought card after another 15s if still on screen
      panicTimers.push(setTimeout(()=>{
        if(document.getElementById('s-panic').classList.contains('active'))showPanicEl('panic-thought');
      },15000));
    } else {
      // second "no" → immediately show thought card + SOS
      showPanicEl('panic-thought');
      showPanicEl('panic-sos');
    }
  }
}

function doneStop(){navigate('s-one-step');}

/* Stop screen timer */
let stopInt=null;
function initStopTimer(){
  clearInterval(stopInt);
  let s=10;
  const ring=document.getElementById('stop-ring');
  const cnt=document.getElementById('stop-count');
  const btn=document.getElementById('stop-done-btn');
  if(!ring)return;
  const circ=2*Math.PI*34; // 213.6
  ring.style.strokeDashoffset='0';
  if(cnt)cnt.textContent=s;
  if(btn){btn.disabled=true;btn.style.opacity='.5';}
  stopInt=setInterval(()=>{
    s--;
    if(cnt)cnt.textContent=s;
    if(ring)ring.style.strokeDashoffset=`${circ*(10-s)/10}`;
    if(s<=0){
      clearInterval(stopInt);
      if(btn){btn.disabled=false;btn.style.opacity='1';}
    }
  },1000);
}

/* Breathing player pause */
let bpPaused=false;
function toggleBpPause(){
  bpPaused=!bpPaused;
  const btn=document.getElementById('bp-pause-btn');
  const cir=document.getElementById('cbp');
  if(bpPaused){
    clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);
    if(cir)cir.style.animationPlayState='paused';
    if(btn)btn.textContent='▶ Продолжить';
  } else {
    if(cir)cir.style.animationPlayState='running';
    if(btn)btn.textContent='⏸ Пауза';
    runPhase();
  }
}

/* Breathing feedback */
function bpFeedback(val){
  if(val==='yes'){toast('Рады, что помогло 💙');showSave(null);}
  else {
    toast('Можно попробовать заземление или контакты');
    document.getElementById('bp-feedback').style.display='none';
  }
}

/* ══ GROUNDING ══ */
const GSTEPS=[
  {n:5,ico:'👀',t:'Назови 5 вещей, которые ты видишь',h:'Просто смотри вокруг и замечай'},
  {n:4,ico:'✋',t:'Назови 4 вещи, которые ты можешь потрогать',h:'Пол, стул, одежда, поверхность рядом'},
  {n:3,ico:'👂',t:'Назови 3 звука, которые ты слышишь',h:'Тихие звуки тоже считаются'},
  {n:2,ico:'👃',t:'Назови 2 запаха, которые замечаешь',h:'Можно представить приятный запах'},
  {n:1,ico:'💙',t:'Назови 1 ощущение, на которое можешь опереться',h:'Дыхание, тепло, поверхность под ногами'},
];
function startGrounding(){A.gStep=0;A.lastAction={type:'grounding'};navigate('s-grounding-step');}
function renderGStep(){
  const s=GSTEPS[A.gStep];
  document.getElementById('g-prog').innerHTML=GSTEPS.map((_,i)=>`<div class="gd ${i<A.gStep?'done':i===A.gStep?'cur':''}"></div>`).join('');
  document.getElementById('g-content').innerHTML=`<div class="gn">${s.n}</div><div style="font-size:40px">${s.ico}</div><h2 style="font-size:22px;font-weight:700;color:var(--t1);line-height:1.3;max-width:300px">${s.t}</h2><p class="spt">${s.h}</p>`;
  document.getElementById('g-next').textContent=A.gStep<4?'Дальше':'Завершить';
}
function groundingNext(){if(A.gStep<4){A.gStep++;renderGStep();}else navigate('s-grounding-result');}

/* ══ SAVE FLOW ══ */
// type=null means don't pre-set (grounding result case)
// from=string is createdFrom value
function showSave(type, from){
  if(type) A.pendingType=type;
  if(from) A.pendingFrom=from;
  navigate('s-save-prompt');
}
function openCreateEntry(dk, from){
  A.editEntryId=null;
  if(from) A.pendingFrom=from;
  A.selectedDate=dk||todayKey();
  // track source for context-aware save
  A.entrySource=from||'manual';
  A.entryReturnDate=dk||todayKey();
  navigate('s-create-entry');
}
function openEditEntry(id){
  A.editEntryId=id;
  const e=DB.e.find(x=>x.id===id);if(!e)return;
  A.selType=e.type;A.selInt=e.intensity;A.helpedBy=[...(e.helpedBy||[])];A.selectedDate=e.dateKey;
  // edit always returns to day details
  A.entrySource='day_details';
  A.entryReturnDate=e.dateKey;
  navigate('s-create-entry');
}
function initCreateEntry(){
  const isE=!!A.editEntryId;
  document.getElementById('e-title').textContent=isE?'Редактировать запись':'Сохранить состояние';
  // header secondary button label
  const topBtn=document.getElementById('e-save-top');
  const mainBtn=document.getElementById('e-save-btn');
  const label=isE?'Сохранить изменения':(A.entrySource==='calendar'||A.entrySource==='day_details'?'Сохранить запись':'Сохранить');
  if(topBtn) topBtn.textContent=label;
  if(mainBtn) mainBtn.textContent=label;
  document.getElementById('e-del').style.display=isE?'block':'none';
  if(!isE){A.selType=A.pendingType;A.selInt=null;A.helpedBy=[];}
  document.querySelectorAll('#s-create-entry [data-type]').forEach(b=>b.classList.toggle('sel',b.dataset.type===A.selType));
  const dt=isE?new Date(DB.e.find(x=>x.id===A.editEntryId)?.startedAt||Date.now()):new Date();
  document.getElementById('e-date').value=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
  document.getElementById('e-time').value=`${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')}`;
  document.querySelectorAll('.ib').forEach(b=>b.classList.toggle('sel',parseInt(b.dataset.val)===A.selInt));
  document.querySelectorAll('.hb').forEach(b=>b.classList.toggle('sel',A.helpedBy.includes(b.dataset.value)));
  const e=isE?DB.e.find(x=>x.id===A.editEntryId):null;
  document.getElementById('e-note').value=e?.note||'';
  updateSaveBtn();
}

function updateSaveBtn(){
  const dv=document.getElementById('e-date')?.value;
  const tv=document.getElementById('e-time')?.value;
  const note=document.getElementById('e-note')?.value||'';
  const hasInput=!!(dv&&tv)||(A.selType&&A.selType!=='')||note.length>0;
  const btn=document.getElementById('e-save-btn');
  if(btn){btn.disabled=!hasInput;btn.style.opacity=hasInput?'1':'.5';}
}

function scrollToFocused(el){
  setTimeout(()=>{el.scrollIntoView({behavior:'smooth',block:'center'});},320);
}

// wrapper with loading state
function entrySave(){
  const btn=document.getElementById('e-save-btn');
  const topBtn=document.getElementById('e-save-top');
  if(btn){btn.textContent='Сохраняю…';btn.disabled=true;}
  if(topBtn){topBtn.style.opacity='.4';topBtn.style.pointerEvents='none';}
  setTimeout(()=>{
    saveEntry();
    // restore if still on screen (e.g. validation fail)
    if(document.getElementById('s-create-entry').classList.contains('active')){
      if(btn){btn.textContent='Сохранить';btn.disabled=false;}
      if(topBtn){topBtn.style.opacity='1';topBtn.style.pointerEvents='';}
    }
  },300);
}

// selType via dataset
function selType(el){A.selType=el.dataset.type;document.querySelectorAll('#s-create-entry [data-type]').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');}
// selInt via dataset
function selInt(el){A.selInt=parseInt(el.dataset.val);document.querySelectorAll('.ib').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');}
// helped via dataset
function togH(el){
  const v=el.dataset.value;el.classList.toggle('sel');
  A.helpedBy=el.classList.contains('sel')?[...A.helpedBy,v]:A.helpedBy.filter(x=>x!==v);
}

function saveEntry(){
  const dv=document.getElementById('e-date').value,tv=document.getElementById('e-time').value;
  // soft validation: date+time required
  if(!dv||!tv){toast('Укажи дату и время');return;}
  const startedAt=new Date(`${dv}T${tv}`).toISOString();
  const dk=dv;
  const arr=[...DB.e];
  const isE=!!A.editEntryId;
  if(isE){
    const i=arr.findIndex(x=>x.id===A.editEntryId);
    if(i>=0)arr[i]={...arr[i],type:A.selType||'calm',dateKey:dk,startedAt,intensity:A.selInt,helpedBy:[...A.helpedBy],note:document.getElementById('e-note').value,updatedAt:new Date().toISOString()};
  } else {
    const newId=Date.now().toString();
    arr.push({id:newId,type:A.selType||'calm',dateKey:dk,startedAt,intensity:A.selInt,helpedBy:[...A.helpedBy],note:document.getElementById('e-note').value,createdFrom:A.pendingFrom||'manual',wasCrisis:A.selType==='panic',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
    A.highlightEntryId=newId; // will highlight this card in renderDD
  }
  DB.e=arr;

  const src=A.entrySource||'manual';
  const retDate=A.entryReturnDate||dk;

  // reset state
  A.editEntryId=null;
  A.entrySource=null;
  A.entryReturnDate=null;
  A.pendingFrom=null;

  // context-aware navigation
  if(src==='day_details'||isE){
    // return to day details with fresh render
    A.selectedDate=retDate;
    toast('Изменения сохранены');
    navigate('s-day-details');
  } else if(src==='calendar'||src==='manual'){
    // return to calendar, then open the day
    A.selectedDate=retDate;
    toast('Запись сохранена 📅');
    navigate('s-day-details');
  } else {
    // crisis flow — go home with warm message
    toast('Ты сделал шаг 💙');
    navigate('s-home');
  }
}

function deleteEntry(){
  if(!A.editEntryId)return;
  const retDate=A.entryReturnDate||A.selectedDate;
  DB.e=DB.e.filter(e=>e.id!==A.editEntryId);
  A.editEntryId=null;A.entrySource=null;A.entryReturnDate=null;
  toast('Запись удалена');
  // return to day details, not goBack() which may go somewhere unexpected
  if(retDate){
    A.selectedDate=retDate;
    navigate('s-day-details');
  } else {
    navigate('s-calendar');
  }
}

/* ══ CONTACTS ══ */
function initContactForm(){
  const isE=!!A.editContactId;
  document.getElementById('co-title').textContent=isE?'Редактировать контакт':'Добавить контакт';
  document.getElementById('co-del').style.display=isE?'block':'none';
  const c=isE?DB.c.find(x=>x.id===A.editContactId):null;
  document.getElementById('co-name').value=c?.name||'';
  document.getElementById('co-phone').value=c?.phone||'';
  document.getElementById('co-type').value=c?.messenger||'phone';
  document.getElementById('co-msg').value=c?.message||'Мне сейчас тяжело. Пожалуйста, побудь со мной на связи.';
}
function saveContact(){
  const name=document.getElementById('co-name').value.trim(),phone=document.getElementById('co-phone').value.trim();
  if(!name||!phone){toast('Заполни имя и телефон');return;}
  const c={id:A.editContactId||Date.now().toString(),name,phone,messenger:document.getElementById('co-type').value,message:document.getElementById('co-msg').value};
  const arr=[...DB.c];
  if(A.editContactId){const i=arr.findIndex(x=>x.id===A.editContactId);if(i>=0)arr[i]=c;}else arr.push(c);
  DB.c=arr;A.editContactId=null;toast('Контакт сохранён');navigate('s-contacts');
}
function deleteContact(){DB.c=DB.c.filter(c=>c.id!==A.editContactId);A.editContactId=null;toast('Контакт удалён');navigate('s-contacts');}
function editContact(id){A.editContactId=id;navigate('s-add-contact');}
function renderContacts(){
  const list=document.getElementById('co-list'),empty=document.getElementById('co-empty');
  if(!DB.c.length){list.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  list.innerHTML=DB.c.map(c=>`
    <div class="ec">
      <div class="ech">
        <div><p style="font-size:16px;font-weight:600;color:var(--t1)">${c.name}</p><p style="font-size:13px;color:var(--t2)">${c.phone}</p></div>
        <div class="ea"><button class="eab" onclick="editContact('${c.id}')">✏️</button></div>
      </div>
      <div style="display:flex;gap:8px">
        <button onclick="window.location.href='tel:${c.phone.replace(/[^+\d]/g,'')}'" style="flex:1;padding:10px;border-radius:12px;background:rgba(168,218,220,.18);border:1px solid var(--tl);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t1);cursor:pointer">📞 Позвонить</button>
        <button onclick="window.location.href='sms:${c.phone.replace(/[^+\d]/g,'')}?body=${encodeURIComponent(c.message||'')}'" style="flex:1;padding:10px;border-radius:12px;background:var(--sfs);border:1px solid var(--bd);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t1);cursor:pointer">💬 Написать</button>
      </div>
    </div>`).join('');
}

/* ══ SOUNDS ══ */
function toggleSound(id){
  const was=A.sndPlaying===id;
  ['rain','waves','forest','fire','white'].forEach(s=>{document.getElementById('snd-'+s)?.classList.remove('pl');document.getElementById('btn-'+s).textContent='▶';});
  if(!was){
    A.sndPlaying=id;
    document.getElementById('snd-'+id)?.classList.add('pl');
    document.getElementById('btn-'+id).textContent='⏸';
    DB.s={...DB.s, lastSoundUsed:id};
  } else A.sndPlaying=null;
}

/* ══ DATE HELPERS ══ */
function todayKey(){const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function dKey(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}

/* ══ STREAK (fixed) ══ */
function panicStreak(){let c=0;const d=new Date();for(let i=0;i<365;i++){if(DB.e.some(e=>e.dateKey===dKey(d)&&e.type==='panic'))break;c++;d.setDate(d.getDate()-1);}return c;}
function anxStreak(){let c=0;const d=new Date();for(let i=0;i<365;i++){if(DB.e.some(e=>e.dateKey===dKey(d)&&(e.type==='panic'||(e.type==='anxiety'&&(e.intensity==null||e.intensity>=4)))))break;c++;d.setDate(d.getDate()-1);}return c;}

/* ══ STATS ══ */
function statsN(days){const s=new Date();s.setDate(s.getDate()-days);return DB.e.filter(e=>new Date(e.startedAt)>=s).length;}
function lastEntry(){return DB.e.slice().sort((a,b)=>new Date(b.startedAt)-new Date(a.startedAt))[0]||null;}
function lastTxt(e){if(!e)return'—';const d=Math.floor((Date.now()-new Date(e.startedAt))/86400000);return d===0?'сегодня':d===1?'вчера':`${d} дн. назад`;}
function topH(){
  const f={};DB.e.forEach(e=>(e.helpedBy||[]).forEach(h=>f[h]=(f[h]||0)+1));
  const t=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  return t?{breathing:'🫁 Дыхание',grounding:'🌿 Заземление',walk:'🚶 Прогулка',music:'🎵 Музыка',talk:'💬 Разговор',nothing:'—'}[t[0]]||t[0]:null;
}
function topType(){
  const f={};DB.e.forEach(e=>f[e.type]=(f[e.type]||0)+1);
  const t=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  return t?{panic:'😵 Паника',anxiety:'😰 Тревога',sadness:'😔 Грусть',overwhelm:'😤 Перегруз',calm:'🌿 Спокойствие'}[t[0]]||t[0]:null;
}

/* ══ PERSONALIZATION ══ */
const REPEAT_MAP={breathing:'s-breathing-select',grounding:'s-grounding-intro'};
function repeatLast(){
  if(!A.lastAction) return;
  if(A.lastAction.type==='breathing' && A.lastAction.tech){
    startBreathing(A.lastAction.tech); // launch specific technique directly
  } else if(A.lastAction.type==='grounding'){
    startGrounding();
  } else {
    navigate(REPEAT_MAP[A.lastAction.type]||'s-breathing-select');
  }
}

/* ══════════════════════════════
   RECOMMENDATION ENGINE
══════════════════════════════ */

// Step library
const STEPS=[
  {id:'drink_water',   type:'body',     diff:1, text:'Можно просто выпить воды',               support:'Даже маленькие действия важны',             done:'Ты сделал это 💙'},
  {id:'open_window',   type:'body',     diff:1, text:'Можно открыть окно на минуту',            support:'Свежий воздух помогает телу',               done:'Ты уже делаешь шаги'},
  {id:'just_stand',    type:'body',     diff:1, text:'Можно просто встать',                     support:'Этого достаточно',                          done:'Это достаточно'},
  {id:'make_tea',      type:'body',     diff:1, text:'Можно сделать чай или воду',              support:'Маленькая забота о себе',                   done:'Ты позаботился о себе'},
  {id:'sit_quiet',     type:'calm',     diff:1, text:'Можно посидеть в тишине одну минуту',    support:'Просто немного побыть',                     done:'Это уже помощь себе'},
  {id:'breathe_3',     type:'calm',     diff:1, text:'Можно сделать 3 спокойных вдоха',        support:'Не нужно долго',                            done:'Ты справляешься'},
  {id:'go_balcony',    type:'body',     diff:1, text:'Можно выйти к окну или на балкон',       support:'Даже на чуть-чуть',                         done:'Ты сделал это'},
  {id:'write_someone', type:'social',   diff:2, text:'Можно написать одному человеку',         support:'Не нужно долго, можно просто «привет»',     done:'Ты не один'},
  {id:'go_outside',    type:'body',     diff:2, text:'Можно выйти на улицу на 2 минуты',       support:'Даже на чуть-чуть',                         done:'Это важный шаг'},
  {id:'do_familiar',   type:'body',     diff:2, text:'Можно сделать что-то привычное',         support:'Даже простое',                              done:'Ты возвращаешься к жизни'},
  {id:'stand_at_door', type:'exposure', diff:2, text:'Можно просто постоять у двери',          support:'Не нужно идти дальше',                      done:'Это важный шаг'},
  {id:'small_pleasant',type:'calm',     diff:2, text:'Можно сделать что-то приятное (совсем маленькое)', support:'Даже мелочи важны',              done:'Ты дал себе поддержку'},
  {id:'do_more',       type:'exposure', diff:3, text:'Можно попробовать сделать чуть больше',  support:'Но только если готов',                      done:'Ты двигаешься вперёд'},
];

// Recommendation cards per user type
const REC_CARDS={
  crisis_first:  {lbl:'Сейчас может помочь', val:'Спокойное дыхание',   hint:'В прошлый раз это помогало', cta:'Начать',  action:()=>startBreathing('simple')},
  quiet_seeker:  {lbl:'Сейчас может помочь', val:'Немного тишины',       hint:'Можно просто немного побыть здесь', cta:'Открыть', action:()=>navigate('s-quiet')},
  overwhelmed:   {lbl:'Сейчас может помочь', val:'Один маленький шаг',   hint:'Выбери что-то совсем небольшое', cta:'Сделать', action:()=>navigate('s-life-step')},
  low_energy:    {lbl:'Можно просто',         val:'Побыть в тишине',      hint:'Без давления и без задач', cta:'Открыть', action:()=>navigate('s-quiet')},
  recovery:      {lbl:'Можно сделать',        val:'Один маленький шаг',   hint:'Это мягкий способ начать день', cta:'Сделать', action:()=>navigate('s-life-step')},
};

// Soft footer texts rotation
const FOOTERS=[
  'Сегодня достаточно одного маленького шага',
  'Можно не спешить',
  'Ты уже здесь — этого достаточно',
  'Маленькие шаги — это и есть движение',
];

/* User profile stored in settings */
function getUP(){return DB.s.up||{lastStates:[],preferredActions:[],avoidedActions:[],successHistory:[],currentDiff:1,lastActiveAt:null};}
function saveUP(up){DB.s={...DB.s,up};}

function detectUserType(up){
  const recent=(up.lastStates||[]).slice(-7);
  const panic=recent.filter(s=>s==='panic'||s==='anxiety').length;
  const overwhelm=recent.filter(s=>s==='overwhelm').length;
  const sadness=recent.filter(s=>s==='sadness').length;
  const quiet=(up.preferredActions||[]).includes('quiet');
  if(panic>=3) return 'crisis_first';
  if(quiet&&panic<2) return 'quiet_seeker';
  if(overwhelm>=2) return 'overwhelmed';
  if(sadness>=2||up.lowEnergy) return 'low_energy';
  return 'recovery';
}

function getStepForToday(up){
  const utype=detectUserType(up);
  const diff=up.currentDiff||1;
  const recent=(up.successHistory||[]).slice(-3).map(h=>h.id);
  // filter by difficulty and user type
  let pool=STEPS.filter(s=>s.diff<=diff);
  if(utype==='crisis_first'||utype==='low_energy') pool=pool.filter(s=>s.type!=='exposure'&&s.type!=='social');
  if(utype==='quiet_seeker') pool=pool.filter(s=>s.type==='calm'||s.type==='body');
  // anti-repeat
  const filtered=pool.filter(s=>!recent.includes(s.id));
  const candidates=filtered.length?filtered:pool;
  // prefer what worked
  const bestType=(up.preferredActions||[])[0];
  if(bestType){const pref=candidates.find(s=>s.type===bestType);if(pref)return pref;}
  // rotate by day index
  const di=Math.floor(Date.now()/86400000);
  return candidates[di%candidates.length]||STEPS[0];
}

function adjustDiff(up){
  const recent=(up.successHistory||[]).slice(-5);
  if(!recent.length)return;
  const rate=recent.filter(x=>x.success).length/recent.length;
  if(rate>=0.8&&up.currentDiff<3) up.currentDiff++;
  else if(rate<=0.4&&up.currentDiff>1) up.currentDiff--;
}

function handleReturnAfterPause(up){
  if(!up.lastActiveAt)return;
  const days=Math.floor((Date.now()-up.lastActiveAt)/(864e5));
  if(days>=3) up.currentDiff=1;
}

// Current step for step-of-day action
let A_step=null;

function execPrimaryAction(){
  const up=getUP();
  const utype=detectUserType(up);
  const rec=REC_CARDS[utype]||REC_CARDS.recovery;
  if(rec.action) rec.action();
}

function doStepOfDay(){
  if(!A_step)return;
  const up=getUP();
  up.successHistory=[...( up.successHistory||[]),{id:A_step.id,type:A_step.type,success:true,ts:Date.now()}];
  if(!up.preferredActions.includes(A_step.type)) up.preferredActions.push(A_step.type);
  adjustDiff(up);
  up.lastActiveAt=Date.now();
  saveUP(up);
  // show done message
  const cta=document.getElementById('h-step-cta');
  const val=document.getElementById('h-step-val');
  if(val){val.style.opacity='0';setTimeout(()=>{val.textContent=A_step.done;val.style.opacity='1';val.style.transition='opacity .4s ease';},300);}
  if(cta){cta.textContent='✓ Сделал';cta.disabled=true;cta.style.opacity='.6';}
  toast(A_step.done);
}

function dismissStep(){
  if(!A_step)return;
  const up=getUP();
  up.successHistory=[...(up.successHistory||[]),{id:A_step.id,type:A_step.type,success:false,ts:Date.now()}];
  adjustDiff(up);
  saveUP(up);
  document.getElementById('h-step-day').style.display='none';
}

/* ══ HOME ══ */
function refreshHome(){
  const up=getUP();
  handleReturnAfterPause(up);
  up.lastActiveAt=Date.now();

  // track state log for today
  const lastState=DB.e.slice().sort((a,b)=>new Date(b.startedAt)-new Date(a.startedAt))[0];
  if(lastState&&!(up.lastStates||[]).includes(lastState.type)){
    up.lastStates=[...(up.lastStates||[]),lastState.type].slice(-14);
  }
  saveUP(up);

  const streak=panicStreak();
  const visits=parseInt(localStorage.getItem('v5visits')||'0');
  localStorage.setItem('v5visits',visits+1);

  // GREETING
  const ctx=document.getElementById('h-ctx');
  const days=up.lastActiveAt?Math.floor((Date.now()-up.lastActiveAt)/864e5):0;
  if(days>=3)           ctx.textContent='Рад, что ты здесь';
  else if(!DB.e.length) ctx.textContent='Не обязательно точно';
  else if(streak>=7)    ctx.textContent=`${streak} дней без паники — ты справляешься 💙`;
  else if(streak>=3)    ctx.textContent=`${streak} дня без паники. Ты делаешь это.`;
  else if(visits>=2)    ctx.textContent='Рад тебя видеть снова';
  else                  ctx.textContent='Не обязательно точно';

  const utype=detectUserType(up);

  // PRIMARY RECOMMENDATION CARD
  const rec=REC_CARDS[utype]||REC_CARDS.recovery;
  const pc=document.getElementById('h-primary');
  // Only show if not brand new (no data at all)
  if(DB.e.length||A.lastAction||up.lastStates?.length){
    pc.style.display='flex';
    // Override with lastAction if fresh
    if(A.lastAction){
      const TNMS={simple:'💨 Простое дыхание','66':'🌊 6 на 6',square:'🟦 Квадратное','478':'😴 4-7-8'};
      const name=A.lastAction.type==='breathing'?(TNMS[A.lastAction.tech]||'🫁 Дыхание'):'🌿 Заземление';
      document.getElementById('h-primary-lbl').textContent='В прошлый раз помогло';
      document.getElementById('h-primary-val').textContent=name;
      document.getElementById('h-primary-hint').textContent='Можно повторить прямо сейчас';
      document.getElementById('h-primary-cta').textContent='↺ Повторить';
    } else {
      document.getElementById('h-primary-lbl').textContent=rec.lbl;
      document.getElementById('h-primary-val').textContent=rec.val;
      document.getElementById('h-primary-hint').textContent=rec.hint;
      document.getElementById('h-primary-cta').textContent=rec.cta;
    }
  } else {
    pc.style.display='none';
  }

  // STEP OF DAY
  const step=getStepForToday(up);
  A_step=step;
  const sd=document.getElementById('h-step-day');
  sd.style.display='flex';
  document.getElementById('h-step-val').textContent=step.text;
  document.getElementById('h-step-support').textContent=step.support;
  const cta=document.getElementById('h-step-cta');
  if(cta){cta.textContent='Сделать';cta.disabled=false;cta.style.opacity='1';}

  // INSIGHT
  const insight=generateInsight();
  const iEl=document.getElementById('h-insight');
  if(insight&&DB.e.length>=4){
    iEl.style.display='flex';
    document.getElementById('h-insight-txt').textContent=insight;
  } else iEl.style.display='none';

  // DAILY QUESTION
  initDailyQ();

  // SOFT FOOTER
  const fi=document.getElementById('h-footer');
  const fdi=Math.floor(Date.now()/86400000)%FOOTERS.length;
  if(fi)fi.textContent=FOOTERS[fdi];

  // update today/emergency previews
  const steps=getTodaySteps();
  const prev=document.getElementById('h-today-preview');
  if(prev)prev.textContent=steps[0]?.title||'Один маленький шаг';
  renderEmergencyPlan();
}

/* ══ CALENDAR ══ */
const MRU=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const DC={panic:'#F4C7C3',anxiety:'#F3E3B2',sadness:'#D7D3F0',overwhelm:'#F2D2B6',calm:'#CDEBDF'};
function renderCal(){
  const y=A.calY,m=A.calM;
  document.getElementById('cal-lbl').textContent=`${MRU[m]} ${y}`;
  const dim=new Date(y,m+1,0).getDate();let sd=new Date(y,m,1).getDay();sd=sd===0?6:sd-1;
  const cells=document.getElementById('cal-cells');cells.innerHTML='';
  for(let i=0;i<sd;i++){const c=document.createElement('div');c.className='cc emp';cells.appendChild(c);}
  const tk=todayKey();let ha=false;
  for(let d=1;d<=dim;d++){
    const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const de=DB.e.filter(e=>e.dateKey===k);if(de.length)ha=true;
    const cell=document.createElement('div');
    cell.className='cc'+(de.length?' hd':'')+(k===tk?' td':'');
    cell.innerHTML=`<span>${d}</span>`;
    if(de.length){const dw=document.createElement('div');dw.style.cssText='display:flex;gap:2px;margin-top:1px';[...new Set(de.map(e=>e.type))].slice(0,3).forEach(t=>{const dot=document.createElement('div');dot.className='cdot';dot.style.background=DC[t]||'#ccc';dw.appendChild(dot);});cell.appendChild(dw);}
    cell.onclick=()=>openDD(k);
    cells.appendChild(cell);
  }
  document.getElementById('cal-empty').style.display=(!ha&&!DB.e.length)?'flex':'none';
}
function calPrev(){A.calM--;if(A.calM<0){A.calM=11;A.calY--;}renderCal();}
function calNext(){A.calM++;if(A.calM>11){A.calM=0;A.calY++;}renderCal();}

/* ══ DAY DETAILS ══ */
function openDD(dk){A.selectedDate=dk;navigate('s-day-details');}
function renderDD(){
  const k=A.selectedDate,[y,m,d]=k.split('-');
  document.getElementById('dd-date').textContent=k;
  document.getElementById('dd-title').textContent=`${parseInt(d)} ${MRU[parseInt(m)-1]}`;
  const de=DB.e.filter(e=>e.dateKey===k).sort((a,b)=>new Date(a.startedAt)-new Date(b.startedAt));
  const list=document.getElementById('dd-list'),empty=document.getElementById('dd-empty');
  if(!de.length){list.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  const TL={panic:'😵 Паника',anxiety:'😰 Тревога',sadness:'😔 Грусть',overwhelm:'😤 Перегруз',calm:'🌿 Спокойствие'};
  const HL={breathing:'Дыхание',grounding:'Заземление',walk:'Прогулка',music:'Музыка',talk:'Разговор',nothing:'Ничего'};
  // newest entry gets highlighted
  const newestId=de[de.length-1]?.id;
  const isNew=A.highlightEntryId;
  list.innerHTML=de.map(e=>{
    const time=new Date(e.startedAt).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
    const helped=(e.helpedBy||[]).map(h=>HL[h]||h).join(', ')||'—';
    const isHighlight=isNew&&e.id===A.highlightEntryId;
    return`<div class="ec${isHighlight?' new':''}">
      <div class="ech">
        <div style="display:flex;align-items:center;gap:8px"><span style="font-size:16px;font-weight:600;color:var(--t1)">${TL[e.type]||e.type}</span>${e.intensity?`<span style="font-size:12px;background:var(--sfs);padding:2px 8px;border-radius:8px;color:var(--t2)">сила ${e.intensity}/5</span>`:''}</div>
        <div class="ea"><button class="eab" onclick="openEditEntry('${e.id}')">✏️</button><button class="eab del" onclick="qdel('${e.id}')">🗑</button></div>
      </div>
      <p style="font-size:12px;color:var(--t3)">${time}</p>
      ${e.helpedBy?.length?`<p style="font-size:13px;color:var(--t2)">Помогло: ${helped}</p>`:''}
      ${e.note?`<p style="font-size:13px;color:var(--t2);font-style:italic">"${e.note}"</p>`:''}
    </div>`;
  }).join('');
  // clear highlight after render
  A.highlightEntryId=null;
}
function qdel(id){DB.e=DB.e.filter(e=>e.id!==id);toast('Запись удалена');renderDD();}

/* ══ PROGRESS ══ */
function renderProgress(){
  const empty=document.getElementById('p-empty'),data=document.getElementById('p-data');
  if(!DB.e.length){empty.style.display='flex';data.style.display='none';return;}
  empty.style.display='none';data.style.display='flex';
  document.getElementById('p-ps').textContent=panicStreak();
  document.getElementById('p-as').textContent=anxStreak();
  document.getElementById('p-w').textContent=statsN(7);
  document.getElementById('p-m').textContent=statsN(30);
  document.getElementById('p-last').textContent=lastTxt(lastEntry());
  document.getElementById('p-helped').textContent=topH()||'—';
  document.getElementById('p-top').textContent=topType()||'—';
}

/* ══ SETTINGS ══ */
function loadSettings(){const s=DB.s;document.getElementById('st-rem').checked=!!s.reminders;document.getElementById('st-hap').checked=s.haptics!==false;document.getElementById('st-rm').checked=!!s.motion;document.getElementById('st-snd').checked=!!s.sounds;}
function saveSt(k,v){DB.s={...DB.s,[k]:v};if(k==='motion')applyRM(v);}
function applyRM(on){
  document.body.classList.toggle('rm',on);
  DB.s={...DB.s,motion:on};
  // pause/resume ambient blobs
  ['amb-blob1','amb-blob2'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.style.animationPlayState=on?'paused':'running';
  });
}

/* ══ NAVBAR ══ */
const NM={home:'s-home',calendar:'s-calendar',recovery:'s-recovery-home',progress:'s-progress',settings:'s-settings'};
function navTo(k){setNB(k);navigate(NM[k]);}
function setNB(k){document.querySelectorAll('.nb').forEach(b=>b.classList.remove('active'));document.getElementById('nb-'+k)?.classList.add('active');}

/* ══ TOAST ══ */
let tT;
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2400);}

/* ══════════════════════════════
   SELF VOICE (P0)
══════════════════════════════ */
const SV={
  get rec(){return JSON.parse(localStorage.getItem('v5voice')||'null')},
  set rec(v){localStorage.setItem('v5voice',JSON.stringify(v))},
};
let svRecording=false, svTimer=null, svSecs=0, svStream=null, svChunks=[], svMR=null, svBlob=null, svAudio=null;

function initSelfVoice(){
  const r=SV.rec;
  const pb=document.getElementById('sv-play-block');
  const rb=document.getElementById('sv-record-block');
  if(r){
    pb.style.display='flex';
    document.getElementById('sv-rec-title').textContent='Твоё сообщение';
    document.getElementById('sv-rec-date').textContent=r.date||'';
    // show record block below with label "Записать новое"
    document.getElementById('sv-rec-btn').textContent='🎤 Записать новое';
  } else {
    pb.style.display='none';
    document.getElementById('sv-rec-btn').textContent='🎤 Начать запись';
  }
  document.getElementById('sv-save-btn').style.display='none';
  document.getElementById('sv-timer').textContent='';
  document.getElementById('sv-status').textContent=r?'Запиши новое сообщение':'Нажми, чтобы записать';
}

async function toggleRecord(){
  if(svRecording){
    // stop
    svMR?.stop();
    clearInterval(svTimer);
    svRecording=false;
    document.getElementById('sv-rec-btn').textContent='🎤 Начать запись';
    document.getElementById('sv-status').textContent='Готово! Прослушай или сохрани';
    document.getElementById('sv-save-btn').style.display='block';
    document.getElementById('sv-icon').textContent='✅';
  } else {
    // start — try Web API, fallback to simulated
    try {
      svStream=await navigator.mediaDevices.getUserMedia({audio:true});
      svChunks=[];svSecs=0;
      svMR=new MediaRecorder(svStream);
      svMR.ondataavailable=e=>svChunks.push(e.data);
      svMR.onstop=()=>{
        svBlob=new Blob(svChunks,{type:'audio/webm'});
        svStream.getTracks().forEach(t=>t.stop());
      };
      svMR.start();
      svRecording=true;
      document.getElementById('sv-icon').innerHTML='<span class="rec-dot"></span>';
      document.getElementById('sv-status').textContent='Говори…';
      document.getElementById('sv-rec-btn').textContent='⏹ Остановить';
      svTimer=setInterval(()=>{svSecs++;document.getElementById('sv-timer').textContent=`${Math.floor(svSecs/60)}:${String(svSecs%60).padStart(2,'0')}`;},1000);
    } catch(e){
      // No mic permission — simulate recording
      svSecs=0;svBlob=null;svRecording=true;
      document.getElementById('sv-icon').innerHTML='<span class="rec-dot"></span>';
      document.getElementById('sv-status').textContent='Запись… (симуляция)';
      document.getElementById('sv-rec-btn').textContent='⏹ Остановить';
      svTimer=setInterval(()=>{svSecs++;document.getElementById('sv-timer').textContent=`${Math.floor(svSecs/60)}:${String(svSecs%60).padStart(2,'0')}`;},1000);
    }
  }
}

function saveVoice(){
  const date=new Date().toLocaleDateString('ru',{day:'numeric',month:'long'});
  // store blob as base64 if available, else store placeholder
  if(svBlob){
    const reader=new FileReader();
    reader.onload=()=>{SV.rec={date,dur:svSecs,data:reader.result};toast('Сообщение сохранено 🎤');initSelfVoice();};
    reader.readAsDataURL(svBlob);
  } else {
    SV.rec={date,dur:svSecs,data:null};
    toast('Сообщение сохранено (симуляция)');
    initSelfVoice();
  }
}

function playVoice(){
  const r=SV.rec;
  if(!r?.data){toast('Запись недоступна в браузере');return;}
  if(svAudio){svAudio.pause();svAudio=null;document.getElementById('sv-play-btn').textContent='▶';return;}
  svAudio=new Audio(r.data);
  svAudio.play();
  document.getElementById('sv-play-btn').textContent='⏸';
  svAudio.onended=()=>{svAudio=null;document.getElementById('sv-play-btn').textContent='▶';};
}

function deleteVoice(){
  if(!confirm('Удалить запись?'))return;
  SV.rec=null;svAudio=null;toast('Запись удалена');initSelfVoice();
}

/* ══════════════════════════════
   RETURN TO LIFE (adaptive)
══════════════════════════════ */
const SCENARIOS={
  panic:{
    title:'Чего ты сейчас избегаешь?',
    opts:['Кафе / еда вне дома','Транспорт','Магазин','Выход из дома'],
    steps:{
      'Кафе / еда вне дома':['Можно просто подумать о том, чтобы сходить в кафе','Можно подойти к кафе и постоять рядом','Можно заглянуть внутрь на несколько секунд','Можно зайти и сразу выйти','Можно зайти и постоять немного внутри','Можно сесть на минуту','Можно заказать воду'],
      'Транспорт':['Можно просто представить поездку','Можно подойти к остановке','Можно постоять рядом с транспортом','Можно зайти и сразу выйти','Можно проехать одну остановку'],
      'Магазин':['Можно просто подойти к магазину','Можно зайти на 30 секунд','Можно пройти один ряд','Можно купить одну вещь','Можно остаться дольше'],
      'Выход из дома':['Можно просто открыть дверь','Можно выйти на лестничную площадку','Можно выйти на улицу на 1 минуту','Можно пройтись вокруг дома'],
    }
  },
  anxiety:{
    title:'Чего ты сейчас избегаешь?',
    opts:['Общение / сообщения','Рабочие задачи','Звонок'],
    steps:{
      'Общение / сообщения':['Можно открыть чат и просто посмотреть','Можно написать одно слово','Можно ответить коротко','Можно отправить голосовое'],
      'Рабочие задачи':['Можно просто открыть задачу','Можно посмотреть на неё 1 минуту','Можно сделать очень маленькую часть','Можно остановиться после этого'],
      'Звонок':['Можно просто найти номер','Можно написать вместо звонка','Можно позвонить и сказать одну фразу','Можно договориться о времени звонка'],
    }
  },
  sadness:{
    title:'Что сейчас особенно сложно?',
    opts:['Начать утро','Базовые действия','Выйти из дома'],
    steps:{
      'Начать утро':['Можно просто открыть глаза','Можно сесть на кровати','Можно поставить ноги на пол','Можно встать на минуту'],
      'Базовые действия':['Можно умыться','Можно налить себе воды','Можно съесть что-то небольшое','Можно одеться удобно'],
      'Выйти из дома':['Можно открыть окно','Можно выйти на балкон','Можно выйти на улицу на 2 минуты','Можно пройтись немного'],
    }
  },
  dereal:{
    title:'Что сейчас сложнее?',
    opts:['Контакт с телом','Контакт с окружением'],
    steps:{
      'Контакт с телом':['Можно посмотреть на свои руки','Можно потрогать предмет рядом','Можно почувствовать ноги на полу','Можно сделать один медленный вдох'],
      'Контакт с окружением':['Можно назвать 3 вещи вокруг','Можно найти 5 цветов вокруг','Можно прислушаться к звукам','Можно потрогать что-то мягкое'],
    }
  }
};

// Adaptive system state
const RET={
  get st(){return JSON.parse(localStorage.getItem('v5ret')||'{"level":2,"done":0,"hard":0,"skip":0,"scenario":null,"stepIdx":0,"steps":[]}')},
  set st(v){localStorage.setItem('v5ret',JSON.stringify(v))},
};

let comSelType=null;
function startReturn(type){A.retType=type;navigate('s-return-scenario');}

function initReturnScenario(){
  const sc=SCENARIOS[A.retType];
  if(!sc)return;
  document.getElementById('rs-title').textContent=sc.title;
  const opts=document.getElementById('rs-options');
  opts.innerHTML=sc.opts.map(o=>`<button class="step-opt" onclick="pickScenario('${o.replace(/'/g,"\\'")}')">  ${o}</button>`).join('');
}

function pickScenario(name){
  const st=RET.st;
  const sc=SCENARIOS[A.retType];
  const steps=sc?.steps[name]||[name];
  // adaptive: start at level-based index
  const lvl=Math.max(0,Math.min(2,st.level-1));
  const startIdx=Math.floor(steps.length*lvl/3);
  st.scenario=name;st.steps=steps;st.stepIdx=startIdx;
  RET.st=st;
  navigate('s-return-step');
}

function pickCustomScenario(){
  const v=document.getElementById('rs-custom').value.trim();
  if(!v){toast('Напиши ситуацию');return;}
  const steps=['Можно просто подумать об этом','Можно сделать один очень маленький шаг','Можно попробовать чуть больше'];
  const st=RET.st;st.scenario=v;st.steps=steps;st.stepIdx=0;RET.st=st;
  navigate('s-return-step');
}

function initReturnStep(){
  const st=RET.st;
  const steps=st.steps||[];
  const idx=Math.min(st.stepIdx,steps.length-1);
  document.getElementById('rs-step-text').textContent=steps[idx]||'Можно просто попробовать';
  // progress dots
  const prog=document.getElementById('rs-prog');
  prog.innerHTML=steps.map((_,i)=>`<div style="width:${i===idx?10:7}px;height:${i===idx?10:7}px;border-radius:50%;background:${i<=idx?'var(--tl)':'var(--bd)'}"></div>`).join('');
}

function returnDone(){
  const st=RET.st;st.done++;
  if(st.done%3===0&&st.level<3)st.level++;
  RET.st=st;
  document.getElementById('rr-icon').textContent='💙';
  document.getElementById('rr-title').textContent='Ты сделал шаг';
  document.getElementById('rr-sub').textContent='Это уже движение вперёд';
  document.getElementById('rr-note').textContent='Ты справился лучше, чем кажется';
  const nb=document.getElementById('rr-next-btn');
  nb.style.display=st.stepIdx+1<st.steps.length?'block':'none';
  navigate('s-return-result');
}

function returnSkip(){
  const st=RET.st;st.skip++;
  if(st.stepIdx+1<st.steps.length){st.stepIdx++;RET.st=st;initReturnStep();}
  else{navigate('s-home');}
}

function returnHard(){
  const st=RET.st;st.hard++;
  if(st.hard%3===0&&st.level>1)st.level--;
  // go to easier step
  if(st.stepIdx>0){st.stepIdx--;RET.st=st;initReturnStep();}
  else{
    document.getElementById('rr-icon').textContent='🤍';
    document.getElementById('rr-title').textContent='Ничего страшного';
    document.getElementById('rr-sub').textContent='Можно попробовать позже';
    document.getElementById('rr-note').textContent='Сам факт того, что ты здесь — это уже шаг';
    document.getElementById('rr-next-btn').style.display='none';
    RET.st=st;navigate('s-return-result');
  }
}

function returnNextStep(){
  const st=RET.st;
  if(st.stepIdx+1<st.steps.length){st.stepIdx++;RET.st=st;navigate('s-return-step');}
  else navigate('s-home');
}

function returnFeedback(val){
  // collect data silently; adjust step complexity
  const st=RET.st;
  if(val==='no'){if(st.stepIdx>0)st.stepIdx--;if(st.level>1)st.level--;}
  if(val==='yes'){if(st.done%2===0&&st.level<3)st.level++;}
  RET.st=st;
  toast(val==='yes'?'Рады, что помогло 💙':val==='bit'?'Это уже кое-что 🤍':'Запомним, подберём другое');
}

/* ══════════════════════════════
   COMMUNITY (P1)
══════════════════════════════ */
const COM={
  get posts(){return JSON.parse(localStorage.getItem('v5posts')||'[]')},
  set posts(v){localStorage.setItem('v5posts',JSON.stringify(v))},
};
const TYPE_EMOJI={panic:'😵',anxiety:'😰',sadness:'😔',overwhelm:'😤'};
const TYPE_NAME={panic:'Паника',anxiety:'Тревога',sadness:'Грусть',overwhelm:'Перегруз'};
let comFilter='all';

function filterCom(f){
  comFilter=f;
  ['all','panic','anxiety','sadness'].forEach(k=>{
    const b=document.getElementById('cf-'+k);
    if(b)b.style.borderColor=k===f?'var(--tl)':'var(--bd)';
  });
  renderCommunity();
}

function renderCommunity(){
  const feed=document.getElementById('com-feed');
  const empty=document.getElementById('com-empty');
  const posts=COM.posts.filter(p=>p.privacy==='public'&&(comFilter==='all'||p.type===comFilter));
  if(!posts.length){feed.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  feed.innerHTML=posts.slice().reverse().map(p=>`
    <div style="background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:16px 18px;display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;align-items:center;gap:8px">
        <span style="font-size:20px">${TYPE_EMOJI[p.type]||'💙'}</span>
        <span style="font-size:14px;font-weight:600;color:var(--t2)">${TYPE_NAME[p.type]||p.type}</span>
        <span style="font-size:12px;color:var(--t3);margin-left:auto">${p.date}</span>
      </div>
      ${p.text?`<p style="font-size:14px;color:var(--t1);line-height:1.5">${p.text}</p>`:''}
      ${p.helped?`<p style="font-size:13px;color:var(--tl);font-weight:600">💙 Помогло: ${p.helped}</p>`:''}
      <button onclick="reactPost('${p.id}')" style="align-self:flex-start;padding:6px 14px;border-radius:20px;border:1px solid var(--bd);background:${p.myReact?'rgba(168,218,220,.2)':'var(--sf)'};font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:${p.myReact?'var(--tl)':'var(--t3)'};cursor:pointer">
        💙 Мне откликнулось ${p.reactions>0?p.reactions:''}
      </button>
    </div>`).join('');
}

function reactPost(id){
  const posts=COM.posts;
  const p=posts.find(x=>x.id===id);
  if(!p)return;
  p.myReact=!p.myReact;
  p.reactions=(p.reactions||0)+(p.myReact?1:-1);
  COM.posts=posts;renderCommunity();
}

function selComType(el){
  comSelType=el.dataset.type;
  document.querySelectorAll('#s-community-post [data-type]').forEach(b=>b.classList.remove('sel'));
  el.classList.add('sel');
}

function publishPost(){
  const text=document.getElementById('com-text').value.trim();
  const helped=document.getElementById('com-helped').value.trim();
  const privacy=document.querySelector('input[name="com-priv"]:checked')?.value||'private';
  if(!comSelType){toast('Выбери тип состояния');return;}
  const post={
    id:Date.now().toString(),
    type:comSelType,text,helped,privacy,
    date:new Date().toLocaleDateString('ru',{day:'numeric',month:'long'}),
    reactions:0,myReact:false,
  };
  COM.posts=[...COM.posts,post];
  comSelType=null;
  toast(privacy==='public'?'Опубликовано анонимно 💙':'Сохранено для себя');
  navigate('s-community');
}

/* ══════════════════════════════
   STEP OF DAY (home card)
══════════════════════════════ */
/* ══════════════════════════════
   LIFE MODE
══════════════════════════════ */

// Daily questions (one per day, rotating)
const DAILY_QS=[
  {q:'Что сегодня было самым тяжёлым?',     opts:['Усталость','Тревога','Одиночество','Тело']},
  {q:'Что немного помогло сегодня?',          opts:['Воздух','Движение','Разговор','Тишина']},
  {q:'Как сейчас твоё тело?',                opts:['Напряжённо','Устало','Норм','Легко']},
  {q:'Что хочется сделать для себя сейчас?', opts:['Отдохнуть','Подышать','Выйти','Ничего']},
  {q:'Был ли сегодня момент спокойствия?',   opts:['Да','Кажется, нет','Не заметил']},
];

function initDailyQ(){
  const todayK=todayKey();
  const lastQ=localStorage.getItem('v5dq-date');
  const dailyEl=document.getElementById('h-daily');
  if(!dailyEl)return;
  if(lastQ!==todayK){
    const qi=Math.floor(Date.now()/86400000)%DAILY_QS.length;
    const q=DAILY_QS[qi];
    document.getElementById('h-daily-q').textContent=q.q;
    document.getElementById('h-daily-btns').innerHTML=q.opts.map(o=>`<button onclick="answerDaily('${o}')" style="padding:7px 14px;border-radius:var(--rch);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t2);cursor:pointer;transition:background .15s,border-color .15s">${o}</button>`).join('');
    dailyEl.style.display='flex';
  } else dailyEl.style.display='none';
}

function answerDaily(ans){
  localStorage.setItem('v5dq-date',todayKey());
  localStorage.setItem('v5dq-ans',ans);
  const dailyEl=document.getElementById('h-daily');
  if(dailyEl){
    dailyEl.style.opacity='0';
    dailyEl.style.transition='opacity .4s ease';
    setTimeout(()=>{
      dailyEl.innerHTML=`<p class="p-card-ttl">Спасибо</p><p class="p-card-val" style="font-size:15px;font-weight:400">Ты ответил: ${ans}</p><p class="p-card-hint">Это уже забота о себе</p>`;
      dailyEl.style.opacity='1';
    },400);
  }
}

function generateInsight(){
  const e=DB.e;
  if(e.length<4)return null;
  // find most common state
  const f={};e.forEach(x=>f[x.type]=(f[x.type]||0)+1);
  const top=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  const TL={panic:'паника',anxiety:'тревога',sadness:'грусть',overwhelm:'стресс',calm:'спокойствие'};
  const helped=topH();
  if(helped&&top)return `Ты чаще сталкиваешься с ${TL[top[0]]||top[0]}. ${helped} — это то, что помогает тебе.`;
  if(top)return `Чаще всего ты отмечаешь ${TL[top[0]]||top[0]}. Ты уже знаешь, как с этим работать.`;
  return null;
}

function lifeStepDone(action){
  const el=document.getElementById('ls-done-text');
  if(el)el.textContent=`«${action}» — это уже важно`;
  navigate('s-life-step-done');
}

function initLifeModeScreen(){
  // repeat card
  const lmr=document.getElementById('lm-repeat');
  const lmrt=document.getElementById('lm-repeat-txt');
  const TECH_N={simple:'💨 Простое дыхание','66':'🌊 6 на 6',square:'🟦 Квадратное','478':'😴 4-7-8'};
  if(A.lastAction&&lmr&&lmrt){
    lmr.style.display='flex';
    lmrt.textContent=A.lastAction.type==='breathing'
      ?`Снова: ${TECH_N[A.lastAction.tech]||'Дыхание'}`
      :'Снова: Заземление';
  } else if(lmr) lmr.style.display='none';
  // insight
  const insight=generateInsight();
  const iEl=document.getElementById('lm-insight');
  const iTxt=document.getElementById('lm-insight-txt');
  if(insight&&iEl&&iTxt){iEl.style.display='block';iTxt.textContent=insight;}
  else if(iEl) iEl.style.display='none';
}

function refreshStepOfDay(){
  const st=RET.st;
  const steps=st.steps||[];
  const card=document.getElementById('h-step-day');
  if(steps.length&&st.stepIdx<steps.length){
    card.style.display='flex';
    document.getElementById('h-step-val').textContent=steps[st.stepIdx];
  } else {
    card.style.display='none';
  }
}

/* ══════════════════════════════
   TODAY / HELPS / EMERGENCY
══════════════════════════════ */

const TODAY_POOL=[
  {id:'drink_water', ico:'💧', title:'Выпить воды',                   hint:'Это поможет телу немного расслабиться',     type:'body'},
  {id:'open_window', ico:'🌿', title:'Открыть окно',                  hint:'Свежий воздух может сделать чуть легче',    type:'body'},
  {id:'walk_2min',   ico:'🚶', title:'Выйти на 2 минуты',             hint:'Даже маленькое движение уже важно',         type:'step'},
  {id:'text_someone',ico:'📱', title:'Написать кому-то',              hint:'Не обязательно долго',                      type:'social'},
  {id:'sit_quiet',   ico:'🤍', title:'Посидеть в тишине минуту',      hint:'Можно просто немного побыть',               type:'quiet'},
  {id:'make_tea',    ico:'☕', title:'Сделать чай или воду',           hint:'Маленькая забота о себе',                   type:'body'},
  {id:'just_stand',  ico:'🧍', title:'Просто встать',                 hint:'Этого достаточно',                          type:'body'},
  {id:'wash_face',   ico:'💦', title:'Умыться',                       hint:'Приятное ощущение здесь и сейчас',          type:'body'},
];

function getSuccessStats(){return JSON.parse(localStorage.getItem('v5ss')||'{}');}
function saveSuccessStats(s){localStorage.setItem('v5ss',JSON.stringify(s));}
function markSuccess(type){const s=getSuccessStats();s[type]=(s[type]||0)+1;saveSuccessStats(s);}

function getTodaySteps(){
  const today=todayKey();
  const savedDate=localStorage.getItem('v5tsd');
  const savedData=localStorage.getItem('v5ts');
  if(savedDate===today&&savedData) return JSON.parse(savedData);
  const shuffled=[...TODAY_POOL].sort(()=>Math.random()-.5).slice(0,3);
  localStorage.setItem('v5tsd',today);
  localStorage.setItem('v5ts',JSON.stringify(shuffled));
  return shuffled;
}

function renderToday(){
  const wrap=document.getElementById('today-list');
  if(!wrap)return;
  const steps=getTodaySteps();
  const done=JSON.parse(localStorage.getItem('v5td-done')||'[]');
  wrap.innerHTML=steps.map(s=>{
    const isDone=done.includes(s.id);
    return`<div class="ac" style="${isDone?'opacity:.5;pointer-events:none':''}" onclick="completeTodayStep('${s.id}','${s.type}','${s.title.replace(/'/g,"\\'")}')">
      <span class="aci">${isDone?'✅':s.ico}</span>
      <div class="acb">
        <span class="act">${s.title}${isDone?' — сделано':''}</span>
        <span class="acd">${s.hint}</span>
      </div>
    </div>`;
  }).join('');
  // update home preview
  const prev=document.getElementById('h-today-preview');
  if(prev) prev.textContent=steps[0]?.title||'Один маленький шаг';
}

function completeTodayStep(id,type,title){
  markSuccess(type);
  const done=JSON.parse(localStorage.getItem('v5td-done')||'[]');
  if(!done.includes(id)){done.push(id);localStorage.setItem('v5td-done',JSON.stringify(done));}
  // reset done list each new day
  if(localStorage.getItem('v5tsd')!==todayKey()) localStorage.removeItem('v5td-done');
  toast(`${title} — ты сделал это 💙`);
  renderToday();
}

function renderHelps(){
  const statsWrap=document.getElementById('helps-stats');
  const hintsWrap=document.getElementById('helps-hints');
  if(!statsWrap||!hintsWrap)return;
  const stats=getSuccessStats();
  // also pull from entries helpedBy
  const eStats={};
  DB.e.forEach(e=>(e.helpedBy||[]).forEach(h=>{eStats[h]=(eStats[h]||0)+1;}));
  const items=[
    {key:'breathing', ekey:'breathing', label:'Дыхание помогло',           ico:'🫁'},
    {key:'quiet',     ekey:'grounding', label:'Заземление помогло',         ico:'🌿'},
    {key:'step',      ekey:'walk',      label:'Маленький шаг помог',        ico:'🪜'},
    {key:'body',      ekey:'music',     label:'Музыка помогала',            ico:'🎵'},
    {key:'social',    ekey:'talk',      label:'Разговор помогал',           ico:'💬'},
  ];
  const combined=items.map(i=>({...i,count:(stats[i.key]||0)+(eStats[i.ekey]||0)})).filter(i=>i.count>0);

  if(combined.length){
    statsWrap.innerHTML=combined.map(i=>`<div class="scard hi"><span class="snum">${i.count}</span><span class="slbl">${i.label}</span></div>`).join('');
    const best=combined.sort((a,b)=>b.count-a.count)[0];
    hintsWrap.innerHTML=`<div class="p-card"><p class="p-card-val">${best.ico} Тебе уже помогало: ${best.label.replace(' помогло','').replace(' помогал','').replace(' помогала','')}</p><p class="p-card-hint">Можно повторить прямо сейчас</p></div>`;
    // update home preview
    const hp=document.getElementById('h-helps-sub');
    if(hp) hp.textContent=`${best.ico} Чаще всего помогает: ${best.label.split(' ')[0].toLowerCase()} →`;
  } else {
    statsWrap.innerHTML='';
    hintsWrap.innerHTML=`<div class="es"><span class="ei">🌿</span><p class="spt">Здесь появятся вещи, которые помогают именно тебе</p></div>`;
  }
}

function getEmergencyPlan(){return JSON.parse(localStorage.getItem('v5ep')||'{}');}

function renderEmergencyPlan(){
  const p=getEmergencyPlan();
  const f=v=>document.getElementById(v);
  if(f('ep-step1'))  f('ep-step1').value=p.step1||'';
  if(f('ep-step2'))  f('ep-step2').value=p.step2||'';
  if(f('ep-contact'))f('ep-contact').value=p.contact||'';
  if(f('ep-message'))f('ep-message').value=p.message||'';
  // preview
  const prev=document.getElementById('ep-preview');
  const ptxt=document.getElementById('ep-preview-txt');
  if(p.step1&&prev&&ptxt){
    prev.style.display='block';
    ptxt.innerHTML=[
      p.step1?`1. ${p.step1}`:'',
      p.step2?`2. ${p.step2}`:'',
      p.contact?`Написать: ${p.contact}`:'',
      p.message?`«${p.message}»`:'',
    ].filter(Boolean).join('<br>');
  }
  // update home card
  const ep=document.getElementById('h-ep-preview');
  const es=document.getElementById('h-ep-sub');
  if(p.step1&&ep){ep.textContent=p.step1;if(es)es.textContent='Первый шаг: '+p.step1+' →';}
}

function saveEmergencyPlan(){
  const plan={
    step1:   document.getElementById('ep-step1')?.value.trim()||'',
    step2:   document.getElementById('ep-step2')?.value.trim()||'',
    contact: document.getElementById('ep-contact')?.value.trim()||'',
    message: document.getElementById('ep-message')?.value.trim()||'',
  };
  localStorage.setItem('v5ep',JSON.stringify(plan));
  toast('План сохранён 💙');
  navigate('s-home');
}

function fillEmergencyDefaults(){
  document.getElementById('ep-step1').value='Подышать';
  document.getElementById('ep-step2').value='Открыть окно';
  document.getElementById('ep-contact').value='Написать близкому человеку';
  document.getElementById('ep-message').value='Это состояние пройдёт. Я не один.';
}

/* ══════════════════════════════
   RECOVERY SYSTEM
══════════════════════════════ */

const REC_STEPS=[
  {id:'r1', cat:'anxiety',     title:'Сделать 3 медленных выдоха',          desc:'Это может немного разгрузить тело'},
  {id:'r2', cat:'body',        title:'Выпить воды',                          desc:'Маленькая забота о теле'},
  {id:'r3', cat:'body',        title:'Открыть окно на минуту',               desc:'Свежий воздух помогает'},
  {id:'r4', cat:'depression',  title:'Встать и пройтись 2 минуты',           desc:'Движение меняет состояние'},
  {id:'r5', cat:'sleep',       title:'Лечь без телефона за 20 минут',        desc:'Сигнал телу: скоро сон'},
  {id:'r6', cat:'anxiety',     title:'Записать одну тревожную мысль',        desc:'Вынести мысль из головы — это помогает'},
  {id:'r7', cat:'body',        title:'Умыться холодной водой',               desc:'Возвращает в тело'},
  {id:'r8', cat:'depression',  title:'Написать одному человеку «привет»',    desc:'Контакт с миром важен'},
  {id:'r9', cat:'anxiety',     title:'Убрать один источник шума на 5 минут', desc:'Меньше стимулов — меньше напряжения'},
  {id:'r10',cat:'body',        title:'Выйти к окну и посмотреть вокруг',    desc:'Смотреть наружу — это заземление'},
];

function getRProgress(){return JSON.parse(localStorage.getItem('v5rp')||'{"completedSteps":0,"panic":0,"anxiety":0,"depression":0,"sleep":0,"derealization":0}')}
function saveRProgress(p){localStorage.setItem('v5rp',JSON.stringify(p));}
function getUserRules(){
  try{return JSON.parse(localStorage.getItem('v5rules')||'[]');}
  catch(e){return [];}
}
function saveUserRules(r){localStorage.setItem('v5rules',JSON.stringify(r));}

function getRecTodayStep(){
  const today=todayKey();
  const savedDate=localStorage.getItem('v5rtd');
  const savedStep=localStorage.getItem('v5rts');
  if(savedDate===today&&savedStep){
    try{return JSON.parse(savedStep);}catch(e){}
  }
  // pick: prefer quick user rules, else library
  const rules=getUserRules().filter(r=>r.category==='quick');
  let step;
  if(rules.length){
    const r=rules[Math.floor(Math.random()*rules.length)];
    step={id:'rule_'+r.id,title:r.title,desc:r.note||'Твой личный способ',cat:'user',completed:false};
  } else {
    const skipped=JSON.parse(localStorage.getItem('v5rskip')||'[]');
    const pool=REC_STEPS.filter(s=>!skipped.includes(s.id));
    const src=pool.length?pool:REC_STEPS;
    const di=Math.floor(Date.now()/86400000);
    step={...src[di%src.length],completed:false};
  }
  localStorage.setItem('v5rtd',today);
  localStorage.setItem('v5rts',JSON.stringify(step));
  return step;
}

function renderRecoveryHome(){
  const step=getRecTodayStep();
  const titleEl=document.getElementById('rec-step-title');
  const descEl=document.getElementById('rec-step-desc');
  const doneBtn=document.getElementById('rec-do-btn');
  const doneMsg=document.getElementById('rec-done-msg');
  if(titleEl)titleEl.textContent=step.title;
  if(descEl)descEl.textContent=step.desc;
  if(step.completed){
    if(doneBtn){doneBtn.textContent='✓ Сделано';doneBtn.disabled=true;doneBtn.style.opacity='.6';}
    if(doneMsg)doneMsg.style.display='block';
  } else {
    if(doneBtn){doneBtn.textContent='Попробовать';doneBtn.disabled=false;doneBtn.style.opacity='1';}
    if(doneMsg)doneMsg.style.display='none';
  }
  // progress line
  const p=getRProgress();
  const pb=document.getElementById('rec-progress-block');
  const pt=document.getElementById('rec-progress-txt');
  if(p.completedSteps>0&&pb&&pt){
    pb.style.display='block';
    pt.textContent=`Ты уже сделал ${p.completedSteps} ${p.completedSteps===1?'шаг':p.completedSteps<5?'шага':'шагов'} 💙`;
  }
  // show user rules top pick in card if exists
  renderRulesScreen();
}

function recDoStep(){
  const step=getRecTodayStep();
  step.completed=true;
  localStorage.setItem('v5rts',JSON.stringify(step));
  // update progress
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  if(step.cat&&step.cat!=='user') p[step.cat]=(p[step.cat]||0)+1;
  saveRProgress(p);
  markSuccess('step');
  const doneBtn=document.getElementById('rec-do-btn');
  const doneMsg=document.getElementById('rec-done-msg');
  if(doneBtn){doneBtn.textContent='✓ Сделано';doneBtn.disabled=true;doneBtn.style.opacity='.6';}
  if(doneMsg)doneMsg.style.display='block';
  toast('Это уже шаг 💙');
}

function recSkipStep(){
  const step=getRecTodayStep();
  const skipped=JSON.parse(localStorage.getItem('v5rskip')||'[]');
  if(!skipped.includes(step.id)) skipped.push(step.id);
  if(skipped.length>6) skipped.shift();
  localStorage.setItem('v5rskip',JSON.stringify(skipped));
  localStorage.removeItem('v5rtd');
  renderRecoveryHome();
  toast('Можно вернуться позже');
}

function recDirectionStep(cat, action){
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  p[cat]=(p[cat]||0)+1;
  saveRProgress(p);
  markSuccess('step');
  toast('Ты сделал шаг 💙');
}

// Rules CRUD
function renderRulesScreen(){
  const rules=getUserRules().sort((a,b)=>(b.timesUsed||0)-(a.timesUsed||0));
  const list=document.getElementById('rules-list');
  const empty=document.getElementById('rules-empty');
  if(!list)return;
  if(!rules.length){
    list.innerHTML='';
    if(empty)empty.style.display='flex';
    return;
  }
  if(empty)empty.style.display='none';
  const CAT_LABELS={quick:'⚡ Быстрое',body:'🧍 Тело',outdoor:'🚶 Выйти',calm:'🤍 Успокоение',social:'💬 Люди',sleep:'🌙 Сон',other:'— Другое'};
  list.innerHTML=rules.map(r=>`
    <div class="ec">
      <div class="ech">
        <div style="display:flex;flex-direction:column;gap:2px">
          <span style="font-size:16px;font-weight:600;color:var(--t1)">${r.title}</span>
          ${r.note?`<span style="font-size:13px;color:var(--t2)">${r.note}</span>`:''}
          <span style="font-size:11px;color:var(--t3)">${CAT_LABELS[r.category]||r.category}${r.timesUsed>0?' · использовано '+r.timesUsed+' раз':''}</span>
        </div>
        <div class="ea">
          <button class="eab del" onclick="deleteRule('${r.id}')">🗑</button>
        </div>
      </div>
      <button onclick="useRule('${r.id}')" style="width:100%;padding:10px 0;border:none;border-radius:var(--rc);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer;margin-top:4px">Сделать</button>
    </div>`).join('');
}

function useRule(id){
  const rules=getUserRules();
  const r=rules.find(x=>x.id===id);
  if(!r)return;
  r.timesUsed=(r.timesUsed||0)+1;
  saveUserRules(rules);
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  saveRProgress(p);
  markSuccess('step');
  renderRulesScreen();
  toast(`${r.title} — хороший шаг 💙`);
}

function deleteRule(id){
  saveUserRules(getUserRules().filter(r=>r.id!==id));
  renderRulesScreen();
  toast('Способ удалён');
}

function fillRuleTemplate(text){
  const el=document.getElementById('rule-title');
  if(el){el.value=text;el.focus();}
}

function saveRule(){
  const title=document.getElementById('rule-title')?.value.trim();
  if(!title){toast('Напиши хотя бы один свой способ');return;}
  const note=document.getElementById('rule-note')?.value.trim()||'';
  const cat=document.getElementById('rule-category')?.value||'other';
  const rules=getUserRules();
  rules.push({id:Date.now().toString(),title,note,category:cat,timesUsed:0,createdAt:new Date().toISOString()});
  saveUserRules(rules);
  toast('Способ сохранён 💙');
  navigate('s-rec-rules');
}

/* ══ PRIVACY ══ */
function acceptPrivacy(){
  localStorage.setItem('privacyAccepted','true');
  document.getElementById('privacy-accept-block').style.display='none';
  // after accepting, go to onboarding or home
  if(!DB.ob) navigate('s-welcome');
  else navigate('s-home');
}

/* ══ BOOT ══ */
(function(){
  if(DB.s.motion)document.body.classList.add('rm');
  if(DB.s.lastBreathingTech){A.lastAction={type:'breathing',tech:DB.s.lastBreathingTech};}

  if(DB.ob){
    // returning user → home
    document.getElementById('s-welcome').classList.remove('active');
    A.cur='s-home';A.inApp=true;
    document.getElementById('s-home').classList.add('active');
    document.getElementById('nav').classList.add('on');
    setNB('home');refreshHome();
  } else {
    // new user → welcome with breathing
    A.cur='s-welcome';
    setTimeout(()=>{
      document.getElementById('w-txt')?.classList.add('on');
      document.getElementById('w-hint')?.classList.add('on');
    },400);
    startBreath(4500,'l1','c1','bf');
  }
})();
</script>
</body>
</html>
