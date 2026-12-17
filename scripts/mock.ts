// A mock of the T3 Code window with the same data attributes the theme CSS targets, used for GIFs and previews.
// The page exposes send() (idle to working) and, for the effects demo, draft(), approve(), resolve(), finish() and fail().
import { buildTheme, type BuildOpts, type ThemeDef } from "../src/engine";

export function page(t: ThemeDef, mode: "light" | "dark", opts: BuildOpts = {}) {
  const built = buildTheme(t, opts);
  const c = { ...built.colors, ...(mode !== t.appearance ? (built.variants as any)[mode] : {}) } as Record<string, string>;
  const row = (project: string, title: string, age: string, id: string) =>
    `<li data-thread-item="${id}"><div data-sidebar-row="${id}" class="row"><div class="l1"><span class="mono">${project.slice(0, 2).toUpperCase()}</span><span class="proj">${project}</span><span class="st" data-st>${age}</span></div><div class="ttl">${title}</div></div></li>`;
  return `<!doctype html><html class="${mode === "dark" ? "dark" : ""}"><head><meta charset="utf-8"><style>
:root{--background:${c.canvas}}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font:13px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;background:${c.canvas};color:${c.text};display:flex;overflow:hidden;-webkit-font-smoothing:antialiased}
[data-slot="sidebar"]{width:240px;background:${c.sidebar};padding:44px 8px 8px;border-right:1px solid ${c.sidebarBorder}}
ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.row{position:relative;overflow:hidden;border-radius:8px;padding:7px 10px}
[aria-current="page"]{background:${c.sidebarRowActive}}
.l1{display:flex;align-items:center;gap:6px;color:${c.sidebarMutedForeground};font-size:11.5px}
.mono{font:600 8px/1 system-ui;padding:3px;border-radius:4px;background:${c.accentSurface};color:${c.accentSurfaceForeground}}
.proj{flex:1}.ttl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${c.sidebarForeground};margin-top:2px}
.text-info-foreground{color:${c.accent}}
main[data-workspace-area="conversation"]{flex:1;display:flex;flex-direction:column;min-width:0}
[data-chat-header]{height:40px;display:flex;align-items:center;padding:0 20px;font-weight:600;font-size:12.5px;color:${c.text}}
.messages-timeline-scroll{flex:1;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;padding:0 64px 18px}
[data-user-message-bubble]{align-self:flex-end;max-width:70%;background:${c.messageSurface};color:${c.messageForeground};padding:9px 13px;border-radius:14px}
.chat-markdown{color:${c.text}}.chat-markdown code{background:${c.codeBackground};padding:1px 5px;border-radius:5px;font-size:12px}
[data-timeline-row-kind="working"]{color:${c.textMuted};font-size:12.5px}
[data-chat-composer-form]{padding:0 64px 26px}
[data-slot="composer-host"]{position:relative;border-radius:18px;background:${c.surfaceRaised};height:96px;color:${c.text}}
[data-chat-composer-main-surface]{position:absolute;inset:0;border-radius:inherit;z-index:10;padding:13px 16px}
.text-placeholder{color:${c.placeholder};position:absolute;top:13px;left:16px;pointer-events:none}
.wl{display:flex;gap:8px;align-items:center;color:${c.textMuted};font-size:12.5px}
.wl b{font-weight:500;color:${c.text}}
.ap{margin-left:auto;font-size:11.5px;padding:3px 9px;border-radius:6px;background:${c.accent};color:${c.accentForeground ?? c.canvas}}
.err{color:${c.error}}
[data-slot="composer-host"]::after{content:"";position:absolute;inset:0;border-radius:inherit}
.composer-tiptap{outline:none}
.btn{position:absolute;right:12px;bottom:12px;width:30px;height:30px;border-radius:50%;border:0;display:grid;place-items:center;background:${c.messageAction};color:${c.messageActionForeground}}
.btn.stop{background:${c.error}}
.btn i{width:9px;height:9px;border-radius:2px;background:currentColor;display:block}
.meta{position:absolute;right:52px;bottom:18px;font-size:12px;color:${c.textMuted}}
</style><style>${built.css}</style></head><body>
<aside data-slot="sidebar"><ul>
${row("t3code-themes", "Streak engine and new themes", "now", "a")}
${row("stacks", "Add another bot user", "2h", "b")}
${row("recall", "Redesign the daybook", "10h", "c")}
${row("crafted", "Rebuild thumbnails", "1d", "d")}
</ul></aside>
<main data-workspace-area="conversation">
<header data-chat-header>${t.name}</header>
<div class="messages-timeline-scroll" id="tl">
<div data-timeline-row-kind="message" data-message-role="user" style="display:flex;justify-content:flex-end"><div data-user-message-bubble>Can we reuse the streak for more themes?</div></div>
<div data-timeline-row-kind="message" data-message-role="assistant" class="chat-markdown">Built <code>${t.id}.json</code> from the streak engine. Import it from Settings → Themes.</div>
</div>
<form data-chat-composer-form onsubmit="return false"><div data-slot="composer-host" id="host">
<div data-chat-composer-main-surface="true">
<div class="composer-tiptap" id="ed" contenteditable="true"></div>
<div class="text-placeholder col-start-1" id="ph">Ask anything. @ files, $ skills, / commands</div>
<span class="meta">Opus 5.5</span>
<button class="btn" type="submit" id="btn" aria-label="Send message"><span>↑</span></button>
</div></div></form></main>
<script>
document.querySelector('[data-sidebar-row="a"]').setAttribute('aria-current','page');
const $=(q)=>document.querySelector(q);
const status=(row,cls,text,icon)=>{const st=$('[data-sidebar-row="'+row+'"] [data-st]');st.className='st inline-flex items-center gap-1 '+cls;st.innerHTML=(icon?'<svg class="lucide lucide-'+icon+'" width="0" height="0"></svg>':'')+text;};
const stopBtn=(on)=>{const b=$('#btn');b.setAttribute('aria-label',on?'Stop generation':'Send message');b.className=on?'btn stop':'btn';b.innerHTML=on?'<i></i>':'<span>↑</span>';};
const add=(html)=>$('#tl').insertAdjacentHTML('beforeend',html);
const clearWorking=()=>document.querySelectorAll('[data-timeline-row-kind="working"]').forEach((e)=>e.remove());
window.draft=(text)=>{const ed=$('#ed');ed.focus();$('#ph')?.remove();let i=0;const full=text||'Make the streak pick a new palette each send';const tick=()=>{ed.textContent=full.slice(0,++i);if(i<full.length)setTimeout(tick,45);};tick();};
window.approve=()=>{add('<div class="wl" data-v2-item-type="approval_request" role="group" data-timeline-row-kind="approval"><b>Run command</b> bun run build<span class="ap">Approve</span></div>');status('a','font-medium text-warning-foreground','Approval','shield-question');};
window.resolve=()=>{const r=$('[data-v2-item-type="approval_request"]');r.setAttribute('data-work-entry-id','1');r.querySelector('.ap').remove();status('a','font-medium text-info-foreground','Working 9s');};
window.finish=()=>{clearWorking();stopBtn(false);add('<div data-timeline-row-kind="message" data-message-role="assistant" class="chat-markdown">Done. Each send now picks a palette.</div>');status('a','','now');};
window.fail=()=>{clearWorking();stopBtn(false);add('<div class="wl err" data-v2-item-type="error" data-timeline-row-kind="error">Provider error: connection reset</div>');status('a','','now');status('c','font-medium text-error-foreground','Failed');};
window.send=()=>{
  const ed=$('#ed');const typed=ed.textContent;ed.textContent='';ed.blur();
  if(!$('#ph'))ed.insertAdjacentHTML('afterend','<div class="text-placeholder col-start-1" id="ph">Ask anything. @ files, $ skills, / commands</div>');
  const tl=document.getElementById('tl');
  tl.insertAdjacentHTML('beforeend','<div data-timeline-row-kind="message" data-message-role="user" style="display:flex;justify-content:flex-end"><div data-user-message-bubble>'+(typed||'Make the streak pick a new palette each send')+'</div></div>');
  setTimeout(()=>tl.insertAdjacentHTML('beforeend','<div data-timeline-row-kind="working">Working for 2s</div>'),350);
  const b=document.getElementById('btn');b.setAttribute('aria-label','Stop generation');b.type='button';b.className='btn stop';b.innerHTML='<i></i>';
  const st=document.querySelector('[data-sidebar-row="a"] [data-st]');st.className='st inline-flex items-center gap-1 font-medium text-info-foreground';st.textContent='Working 2s';
  const st2=document.querySelector('[data-sidebar-row="c"] [data-st]');st2.className='st inline-flex items-center gap-1 font-medium text-info-foreground';st2.textContent='Working 6m';
};
</script></body></html>`;
}

