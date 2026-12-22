import {today, offset, monday, distance, inRange, dateObject, id, newPlan, blankDay, totalReceived, validDate,
  expected, weekResults, stages, toggleTask, toCSV, starterPlan, phases, validPlan, maxMoney} from './model.js';
import {icon} from './icons.js';
import {tracks,library,films,coding,guides,guidedSteps,addLesson,animationTopics,builds,earlierBuilds,portfolio,posting,projects,briefForDay} from './lessons.js';

const $ = selector => document.querySelector(selector);
const header = $('#header'), main = $('#app'), dialog = $('#dialog');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateLabel = (key, opts = {month:'short',day:'numeric'}) =>
  dateObject(key).toLocaleDateString('en-US',{timeZone:'UTC', ...opts});
const longDate = key => dateLabel(key,{weekday:'long', month:'long',day:'numeric'});
const fullDate = key => dateLabel(key,{month:'short',day:'numeric',year:'numeric'});
const amount = n => n.toLocaleString('en-US');
const money = n => 'UGX ' + amount(n);
const button = (action, label, css = 'primary', value = '', title = '') =>
  `<button type="button" class="${css}" data-act="${action}" data-value="${esc(value)}"${title ? ` title="${esc(title)}" aria-label="${esc(title)}"` : ''}>${label}</button>`;
const iconBtn = (action, glyph, label, value = '', css = '') =>
  button(action,icon(glyph,18),'icon-button '+css,value,label);
const heading = (glyph, text, right = '') =>
  `<div class="card-head"><h2>${icon(glyph,23)}${text}</h2>${right}</div>`;
const dateField = (name, label, value, extra = 'required', max = '2199-12-31') =>
  `<label>${label}<input name="${name}" type="date" min="1900-01-01" max="${max}" value="${value}" ${extra}></label>`;
const input = (name,label,value='',placeholder='',size=140,extra='') =>
  `<label>${label}<input type="text" name="${name}" value="${esc(value)}" maxlength="${size}" placeholder="${esc(placeholder)}" ${extra}></label>`;
const numeric = (name,label,value,required = false,extra='') =>
  `<label>${label}<input type="number" name="${name}" step="1" inputmode="numeric" value="${value || ''}" placeholder="0" min="${required ? 1 : 0}" max="${maxMoney}" ${required ? 'required' : ''} ${extra}></label>`;
const option = (value, label, selected) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(label)}</option>`;
const meter = (n,t,label) => `<progress value="${t ? Math.min(n,t) : 0}" max="${t || 1}" aria-label="${label}"></progress>`;
const tabs = {
  today:['sun','Today','Today'], plan:['flag','90-Day Plan','Plan'], money:['wallet','Money','Money'],
  review:['review','Weekly Review','Review'], learn:['play','Learn','Learn']
};
const hosted = document.body.hasAttribute('data-google');
const key = hosted ? '90-days-forward.guest.v1' : 'forward.guest.v1';
let cloud, signingIn = false;
let now = today(), day = now, planWeek = monday(now), reviewWeek = monday(now);
let plan, account, version, shared, offline, saving = 0, saveChain = Promise.resolve(), timer, installPrompt;
let page = route(), guestVersion, refreshing = false, editing = false, onSubmit, showPast = false;
let installed = matchMedia('(display-mode: standalone)').matches || !!navigator.standalone;
const android = /Android/i.test(navigator.userAgent);
const starterOff = () => plan.starter || plan.goals.some(g=>g.title) || localStorage.getItem('forward.skip.'+(account||'guest'));
const planEnd = () => offset(plan.start,89);
const activeWeek = () => monday(inRange(now,plan.start,planEnd()) ? now : plan.start);
function route() {
  const hash = location.hash.slice(1).split('/')[0];
  return Object.hasOwn(tabs, hash) ? hash : 'today';
}
function toast(text, error = false) {
  if (dialog.open && error) {
    let alert = dialog.querySelector('.dialog-error');
    if (!alert) {
      alert = document.createElement('p');
      alert.className = 'dialog-error';
      alert.setAttribute('role','alert');
      (dialog.querySelector('.form-actions') || dialog.querySelector('form')).before(alert);
    }
    alert.textContent = text;
    alert.scrollIntoView({block:'nearest'});
    return;
  }
  const el = $('#toast');
  clearTimeout(timer);
  el.textContent = text;
  el.className = 'visible' + (error ? ' error' : '');
  timer = setTimeout(()=>el.className='',error ? 6200 : 2700);
}
function readGuest() {
  const saved = localStorage.getItem(key);
  if (!saved) {
    const blank = newPlan();
    localStorage.setItem(key,JSON.stringify(blank));
    return blank;
  }
  const value = JSON.parse(saved);
  if (!validPlan(value)) throw new Error('The local plan could not be read. Its data has been preserved.');
  return value;
}
function guest() {
  plan = readGuest();
  guestVersion = JSON.stringify(plan);
  account = version = null;
}
async function request(path, method = 'GET', payload, checkVersion) {
  if (hosted) {
    if (!cloud) throw new Error('Google sign-in is unavailable. Reconnect and reload.');
    if (path === 'logout') return cloud.logout();
    if (method === 'PUT') return cloud.update(payload);
    return cloud.read(checkVersion);
  }
  const headers = {'Content-Type':'application/json'};
  if (checkVersion) headers['If-None-Match'] = '"' + checkVersion + '"';
  const response = await fetch('/api/'+path,{
    method, headers, body:JSON.stringify(payload), cache:'no-store', signal:AbortSignal.timeout(10000)
  });
  if ([304,204].includes(response.status)) return null;
  const json = await response.json();
  if (!response.ok) throw Object.assign(new Error(json.error),{status:response.status, shared:json.shared});
  return json;
}
function useSession(data) {
  ({account, version, plan, shared} = data);
  offline = false;
}
function clearAccount() {
  dialog.close();
  dialog.innerHTML = '';
  editing = false;
  guest();
  resetDates();
  render();
  toast('Session ended. Sign in again to open your account.',true);
}
async function refresh(force=false) {
  const occupied = () => dialog.open || editing || document.hidden ||
    main.contains(document.activeElement) && document.activeElement.matches('input, textarea');
  if (refreshing || saving || signingIn || occupied()) return;
  if (!account && !force) {
    if (localStorage.getItem(key) !== guestVersion) {guest(); render();}
    return;
  }
  const was = version;
  refreshing = true;
  try {
    const data = await request('plan','GET',undefined,version);
    if (version !== was || saving || signingIn || occupied()) return;
    if (data) {
      const oldStart = plan.start;
      useSession(data);
      if (oldStart !== plan.start) planWeek = activeWeek();
      render();
    } else if (offline) {offline=false; renderHeader();}
  } catch (e) {
    if (version !== was) return;
    if (e.status === 401 && account) clearAccount();
    else if (!e.status && account) { offline=true; renderHeader(); }
  } finally {refreshing=false;}
}

// Serialize quick consecutive taps. Only apply a change after storage confirms it.
function save(change, message, redraw = true) {
  const owner = account;
  saving++;
  saveChain = saveChain.then(async () => {
    try {
      if (owner !== account) throw new Error('Your session changed. Retry your edit.');
      const next = structuredClone(plan);
      change(next);
      if (!validPlan(next)) throw new Error('Please check the dates, amounts and text lengths.');
      if (account) {
        const result = await request('plan','PUT',{plan:next,version});
        version = result.version;
        offline = false;
      } else {
        if (localStorage.getItem(key) !== guestVersion) throw Object.assign(new Error('Local plan changed in another tab.'), {status:409});
        const json = JSON.stringify(next);
        localStorage.setItem(key,json);
        guestVersion = json;
      }
      plan = next;
      if (redraw) render();
      else if (hosted) renderHeader();
      if (message) toast(message);
      return true;
    } catch (e) {
      if (e.status === 401) clearAccount();
      else if (e.status === 409) {
        if (account) {
          try {
            const data = await request('plan');
            if (data.account !== owner) { clearAccount(); return false; }
            useSession(data);
          } catch { offline=true; }
        } else guest();
        const pendingReview = editing && page==='review' ? new FormData($('#review-form')) : null;
        render();
        if (pendingReview) for (const [name,val] of pendingReview) $('#review-form').elements[name].value=val;
        toast('Changed on another device. Your edit wasn’t saved. Check the latest details and retry.',true);
      } else {
        if (!e.status && account && (e instanceof TypeError || e.name==='TimeoutError')) {
          offline=true;
          renderHeader();
          toast('Save not confirmed. Reconnect and check your plan before retrying.',true);
        } else toast(e.message || 'Could not save.',true);
      }
      return false;
    } finally { saving--; }
  });
  return saveChain;
}
function resetDates() {
  day = now = today();
  planWeek = activeWeek();
  reviewWeek = monday(now);
  showPast=false;
}
function renderHeader() {
  const status = account ? (offline ? 'Sync paused' : shared ? (hosted?'Synced':'Saved to server') : 'This device only') : 'This device only';
  header.innerHTML = `<div class="wrap bar">
    <a href="#today" class="brand"><img src="./mark.svg" alt="" width="37" height="37">90 Days Forward</a>
    <nav aria-label="Main navigation">${Object.entries(tabs).map(([key,[glyph,label,short]])=>
      `<a href="#${key}" ${key===page?'aria-current="page"':''}>${icon(glyph,19)}<span class="wide">${label}</span><span class="compact">${short}</span></a>`).join('')}</nav>
    <div class="account">${button('settings',icon(account&&shared&&!offline?'cloud':'offline',17)+status,'status')}
      ${button(account?'settings':'login',icon('user',17)+`<span>${account?esc(account):'Sign in'}</span>`,'outline sign','',account?'Account and exports':hosted?'Sign in with Google':'Sign in')}</div>
  </div><div id="install-offer"></div>`;
  renderInstallOffer();
}
function renderInstallOffer() {
  const host=$('#install-offer');
  if (!host) return;
  host.innerHTML=android && !installed && !localStorage.getItem('forward.install-dismissed')
    ? `<div class="wrap install-offer">${button('install',icon('download',17)+'Install 90 Days Forward','link')}
      ${iconBtn('hide-install','close','Dismiss install suggestion')}</div>` : '';
}
function installHelp() {
  modal('Install 90 Days Forward',`
    <p>Open this link in Chrome on your phone. If you’re inside a chat app, use its menu to open in Chrome.</p>
    ${button('copy-link', 'Copy app link','soft')}
    <p>Tap <b>⋮</b> next to the address bar, then <b>Install and create shortcut</b> or <b>Add to Home screen</b>. Choose <b>Install</b> if offered.</p>
    <p>Already installed? Search for <b>90</b> in your app list. Look for the green double arrow.</p>`);
}
function render() {
  renderHeader();
  document.title = page==='today'?'90 Days Forward':'90 Days Forward · '+tabs[page][1];
  main.className = 'wrap';
  main.innerHTML = ({today:todayPage,plan:planPage,money:moneyPage,review:reviewPage,learn:learnPage})[page]() +
    `<footer><span>${icon('clock',15)} Kampala time</span>${button('settings','Settings & exports','link')}</footer>`;
  if (editing && page === 'today') $('#reflection').value = draftReflection;
}
let draftReflection = '';
function hero() {
  const n = distance(plan.start,day)+1;
  const count = Math.max(0,Math.min(90,n));
  const title = n < 1 ? 'Before day 1' : n > 90 ? '90 days complete' : `Day ${n} <span>of 90</span>`;
  const caption = n < 1 ? 'Starts '+fullDate(plan.start) : n > 90 ? 'Ended '+fullDate(planEnd()) :
    'Week '+(distance(monday(plan.start),monday(day))/7+1)+' of '+(distance(monday(plan.start),monday(planEnd()))/7+1);
  return `<section class="hero">
    <div class="date-row">${button('choose-day',longDate(day),'date-text','',fullDate(day)+' · Choose date')}
      ${iconBtn('day','left','Previous day',-1)}${iconBtn('day','right','Next day',1)}
      ${day!==now ? button('now','Today','return') : ''}</div>
    <h1>${title}</h1>
    <div class="timeline">${meter(count,90,'Plan day')}<span>${caption}</span></div>
  </section>`;
}
function taskRow(task, withDate=false) {
  const goal = plan.goals[task.goal];
  let lesson = find(library,task.id)||find(projects,task.id)||find(films,task.id)||find(coding,task.id)||find(guidedSteps,task.id);
  // Older evening tasks kept their day ID. Use the saved wording to reopen the original video.
  if(lesson?.track==='evening'&&!lesson.course&&!lesson.tools&&task.text.endsWith(' · '+coding[lesson.day-1].practice))
    lesson=coding[lesson.day-1];
  const sub = [withDate ? dateLabel(task.date,{weekday:'short',month:'short',day:'numeric'}) : '',
    goal?.title || ''].filter(Boolean).join(' · ');
  return `<div class="task-row ${task.done?'done':''}">
    ${button('toggle',task.done?icon('check',16):'','check',task.id,(task.done?'Reopen ':'Complete ')+task.text)}
    ${button('edit-task',`<span>${esc(task.text)}</span>${sub?`<small>${esc(sub)}</small>`:''}`,'task-label',task.id)}
    ${lesson?`<a class="play-task" aria-label="Open lesson for ${esc(lesson.title)}" href="#learn/${lesson.track}/${lesson.id}">${icon('play',22)}</a>`:''}
    ${iconBtn('edit-task','more','Task options for '+task.text,task.id)}
  </div>`;
}
function todayPage() {
  const details = plan.days[day] || blankDay();
  const tasks = plan.tasks.filter(t=>t.date === day);
  const past = plan.tasks.filter(t=> !t.done && t.date < day).sort((a,b)=>b.date.localeCompare(a.date));
  const due = plan.leads.filter(l => l.follow && l.follow <= day && l.stage !== 'Lost');
  const received = totalReceived(plan);
  return hero()+`<div class="grid today">
    <div class="stack">
      <section class="card priorities">${heading('target','Top 3 priorities')}
        ${details.priorities.map((p,i)=>`<label class="priority">
          <span class="num">${i+1}</span><input maxlength="160" data-priority="${i}" value="${esc(p)}" aria-label="Priority ${i+1}" placeholder="Add ${['first','second','third'][i]} priority…">
          ${icon('edit',17)}</label>`).join('')}
      </section>
      <section class="card tasks">${heading('tasks',`Tasks <span class="badge">${tasks.filter(t=>t.done).length}/${tasks.length}</span>`,
        button('add-task',icon('plus',18)+'Add task','primary small'))}
        ${tasks.length ? tasks.map(t=>taskRow(t)).join('') :
          `<div class="empty"><img src="./empty.svg" alt="" width="103" height="78">
          <strong>No tasks yet</strong>${!starterOff() ? button('starter','Try the starter plan '+icon('arrow',16),'link') : '<p>Add a task to plan your day.</p>'}</div>`}
        ${past.length ? `<div class="earlier">${button('past',`${past.length} unfinished from earlier ${icon('down',17)}`,'link')}
          ${showPast?past.map(t=>taskRow(t,true)).join(''):''}</div>` : ''}
      </section>
      ${due.length ? `<section class="card">${heading('clock','Follow-ups due')}${due.map(l=>button('lead',esc(l.name)+' · '+fullDate(l.follow)+icon('right',18),'list-button',l.id)).join('')}</section>`:''}
      ${studyToday()}
    </div>
    <div class="stack">
      <section class="card income">${heading('wallet','Income progress', iconBtn('money','upRight','Open Money'))}
        <div class="amount"><strong>${money(received)}</strong><span>received</span></div>
        ${meter(received,plan.target,'Income target')}
        <div class="target-line">${plan.target?`<span>of ${money(plan.target)} target</span>${button('target', Math.round(received/plan.target*100)+'% '+icon('edit',14),'link')}`
          : button('target','Set income target '+icon('arrow',16),'link')}</div>
        ${button('payment',icon('plus',18)+'Log payment','soft full')}
      </section>
      <section class="card reflect">${heading('moon','Evening reflection')}
        <form id="reflect-form"><textarea id="reflection" aria-label="Evening reflection" maxlength="1500" placeholder="What went well today? What could be better?">${esc(details.reflection)}</textarea>
          <button class="outline small" type="submit">Save reflection</button>
        </form>
      </section>
    </div>
  </div>`;
}

function lessonTask(item){return find(plan.tasks,item.id);}
function studyDay(date,start=plan.start) {
  return Math.min(90,Math.max(1,distance(start,date)+1));
}
function studyToday(){
  const n=studyDay(day);
  const lessons=library.filter(l=>l.day===n).map(item=>{
    const group=tracks[item.track];
    return `<a class="study-link" href="#learn/${item.track}/${n}">
      ${icon(group.icon,21)}<span><small>${group.label} · ${esc(briefForDay(n,item.track)?.title||item.topic)}</small>${esc(item.title)}</span>
      ${icon(lessonTask(item)?.done?'check':'right',18)}</a>`;
  }).join('');
  return `<section class="card daily-study">${heading('play','Free video lessons',`<span class="badge">Day ${n}</span>`)}
    ${lessons}</section>`;
}
function coursePage(track,link,selected,guide){
  const film=track==='morning';
  const list=guide?guide.items:film?films:coding, size=film?1:5;
  const item=selected||list.find(l=>!lessonTask(l)?.done)||list[0];
  const index=list.indexOf(item), number=Math.floor(index/size);
  const task=lessonTask(item), done=list.filter(l=>lessonTask(l)?.done).length;
  const title=guide?'Make a film step by step':film?'Blender short films':'Original AI lessons';
  const sub=guide?guide.intro:film?'Make a 30–45 second film in 18 stages. Follow Last Light or tell your own story.':
    'The original 18 coding videos and 90 exercises, from Python to a local AI assistant.';
  const href=i=>link(item.course+'/'+(i+1));
  const range=i=>'Days '+(i*5+1)+'–'+(i*5+5);
  const unit=guide?'step':film?'stage':'day';
  const label=i=>(guide?'Step ':film?'Stage ':'Day ')+(i+1);
  const time=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const part=l=>l.start?time(l.start)+' – '+(l.stop?time(l.stop):'end'):'Part '+l.day;
  const tabs=film?[...guides,{course:'film',label:'Last Light'}]:[];
  return pageTitle(title,sub,`<a class="link" href="${link('')}">← ${tracks[track].label} lessons</a>`)+`
    ${film?`<div class="animation-topics film-tabs">${tabs.map(t=>`<a href="${link(t.course)}" ${item.course===t.course?'aria-current="page"':''}>${t.label}</a>`).join('')}</div>`:''}
    <div class="grid learning">
      <section class="card featured">
        <a class="video-banner ${track}" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(item.title)} on YouTube">
          <span>${icon('play',42)}<span>${esc(item.topic)}</span></span>${icon('upRight',20)}
        </a>
        <div class="video-info">
          <small>${guide?'Step '+item.day+' of '+list.length+' · '+part(item):range(number)+' · '+(film?'Stage':'Video')+' '+(number+1)+' of 18'}</small>
          <h2>${esc(item.title)}</h2><p>${esc(item.author)} · YouTube</p>
          ${guide?`<p class="watch-cue">${esc(item.watch)}</p>`:''}
          ${film?'':`<div class="course-days">${list.slice(number*5,number*5+5).map(l=>
            `<a href="${href(l.day-1)}" ${l===item?'aria-current="step"':''}>Day ${l.day}${lessonTask(l)?.done?' ✓':''}</a>`).join('')}</div>`}
          ${guide?'':`<div class="exercise"><b>${film?'Film assignment':'Day '+item.day+' practice'}</b><p>${esc(item.practice)}</p></div>`}
          <div class="video-actions">
            <a class="primary" href="${item.url}" target="_blank" rel="noopener noreferrer">${guide?item.start?'Watch '+time(item.start):'Watch part '+item.day:'Watch video'} ${icon('upRight',18)}</a>
            ${task?button('edit-task',icon('calendar',17)+dateLabel(task.date),'outline',task.id,'Edit lesson task'):
              button('schedule-lesson',icon('plus',18)+'Add to Today','soft',item.id)}
          </div>
          ${guide?`<div class="exercise guide-actions"><b>In your Blender file</b>
            <ol>${item.actions.map(a=>`<li>${esc(a)}</li>`).join('')}</ol>
            <b>Check your work</b><p>${esc(item.practice)}</p>
            ${item.course==='cat'&&index===list.length-1?`<p>Use frames 1–48 for your cat in this export demo.</p><a class="link" target="_blank" rel="noopener noreferrer" href="${guides.find(g=>g.course==='shots').items.at(-1).url}">Sound and MP4 tutorial ${icon('upRight',15)}</a>`:''}
          </div>`:''}
          <div class="video-foot">
            ${button('finish-lesson',icon('check',17)+(task?.done?'Done · Undo':'Mark complete'),'link',item.id)}
            ${index<list.length-1?`<a class="link" href="${href(index+1)}">Next ${unit} ${icon('right',16)}</a>`:''}
          </div>
          <div class="video-foot">
            ${index?`<a class="link" href="${href(index-1)}">${icon('left',16)} ${label(index-1)}</a>`:''}
            <a class="link" href="${link(film?'social':'original-projects')}">${film?'Share your artwork':'Original projects'} ${icon('right',16)}</a>
          </div>
        </div>
      </section>
      <section class="card playlist">
        ${heading(film?'play':'book',guide?'Your steps':film?'Film stages':'Coding videos',`<span class="badge">${done}/${list.length}</span>`)}
        ${meter(done,list.length,film?'Stages completed':'Exercises completed')}
        ${list.filter((l,i)=>i%size===0).map((l,i)=>{
          const block=list.slice(i*size,(i+1)*size), next=block.findIndex(d=>!lessonTask(d)?.done);
          const count=block.filter(d=>lessonTask(d)?.done).length;
          return `<a class="study-link" href="${href(i*size+Math.max(0,next))}" ${number===i?'aria-current="true"':''}>
            <span class="num">${next<0?icon('check',16):i+1}</span><span><small>${guide?part(l):range(i)+' · '+(film?l.topic:count+'/5 done')}</small>${esc(l.title)}</span>${icon('right',18)}</a>`;
        }).join('')}
        ${guide?`<p class="video-note">${esc(guide.note)}</p>`:''}
      </section>
    </div><p class="video-note">This optional course tracks its own progress. ${film?'Use original designs and sound or assets you have permission to share.':'Use fictional data and local models for practice.'}</p>`;
}
function buildPage(track,uid,link,selected,dayNumber){
  const morning=track==='morning';
  const social=uid==='social'||!!selected?.caption;
  const earlier=earlierBuilds.includes(selected);
  const list=social?posting.filter(b=>b.track===track):earlier?earlierBuilds:morning?portfolio:builds;
  const current=briefForDay(dayNumber,track);
  const item=selected||(social?list.find(b=>!lessonTask(b)?.done):current)||list[0];
  const days=social||earlier?[]:library.filter(l=>l.track===track&&briefForDay(l.day,track)===item);
  const returnDay=current===item?dayNumber:item.day;
  const task=lessonTask(item),done=list.filter(b=>lessonTask(b)?.done).length;
  const range=b=>earlier?'Optional':social?'From day '+b.day:'Days '+b.day+'–'+(b.day+14);
  const title=social?'Social media':earlier?'Original coding projects':'Build a project';
  const sub=social?'Prepare a post with your own work. Nothing is posted automatically.':
    earlier?'Your original coding tutorials have separate progress.':
    morning?'Three product ads and three acting scenes for your Blender portfolio.':'Six tools for an animation studio. Build one over 15 evenings.';
  const listTitle=social?item.tools:earlier?'Coding tutorials':morning?'Blender projects':'Evening projects';
  const note=social?'Replace the example wording with your own results. Keep private files, client details and credentials out of screenshots.':
    morning?'Use assets and audio you have permission to share. Label personal ads as concept work and credit any models, rigs or music you used.':
    'Use sample files and fictional client details. The final projects run models locally and may need extra memory and disk space.';
  const optionLinks=social?['morning','evening'].map(t=>`<a href="${link('social',t)}" ${track===t?'aria-current="page"':''}>${t==='morning'?'Artwork':'AI engineering'}</a>`).join(''):
    morning?`<a href="${link('headphones')}" ${item.day<46?'aria-current="true"':''}>Product ads</a><a href="${link('acting')}" ${item.day>=46?'aria-current="true"':''}>Character acting</a>`:'';
  return pageTitle(title,sub,`<a class="link" href="${link(days.length?returnDay:'')}">← ${tracks[track].label} lessons</a>`)+`
    ${optionLinks?`<div class="animation-topics">${optionLinks}</div>`:''}
    <div class="grid learning">
      <section class="card featured">
        <a class="video-banner ${track}" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(item.title)} on YouTube">
          <span>${icon('play',42)}<span>${esc(item.topic)}</span></span>${icon('upRight',20)}
        </a>
        <div class="video-info">
          <small>${range(item)} · ${esc(item.tools)}</small>
          <h2>${esc(item.title)}</h2><p>${esc(item.author)} · YouTube</p>
          <div class="exercise"><b>${social?'Plan the post':morning?'Creative brief':'Build along'}</b><p>${esc(item.goal)}</p>
          ${item.example?`<details class="shot-plan"><summary>Try a sample input</summary><p>${esc(item.example)}</p></details>`:''}
          ${item.shots?`<details class="shot-plan"><summary>Shot plan · 3 beats</summary>${item.shots.map(s=>`<p>${esc(s)}</p>`).join('')}</details>`:''}
          <br><b>${social?'Before sharing':days.length?'Portfolio delivery':'Make it yours'}</b><p>${esc(item.practice)}</p></div>
          <div class="video-actions">
            <a class="primary" href="${item.url}" target="_blank" rel="noopener noreferrer">${days.length?'Project video':'Watch video'} ${icon('upRight',18)}</a>
            ${task?button('edit-task',icon('calendar',17)+dateLabel(task.date),'outline',item.id,'Edit project task'):
              button('schedule-lesson',icon('plus',18)+'Add to Today','soft',item.id)}
          </div>
          <div class="video-foot">
            ${button('finish-lesson',icon('check',17)+(task?.done?'Done · Undo':'Mark complete'),'link',item.id)}
            <a class="link" href="${link(returnDay)}">Day ${returnDay} lesson ${icon('right',16)}</a>
          </div>
          ${days.length?`<details class="shot-plan day-lessons"><summary>Daily videos · ${days.filter(d=>lessonTask(d)?.done).length}/15 complete</summary>
            ${days.map(d=>`<a class="study-link" href="${link(d.day)}" ${d.day===returnDay?'aria-current="date"':''}><span><small>Day ${d.day}</small>${esc(d.title)}</span>${icon(lessonTask(d)?.done?'check':'play',18)}</a>`).join('')}</details>`:''}
          ${social?`<div class="extra-videos"><b>Caption idea</b><p class="caption-text">${esc(item.caption)}</p>
            ${button('copy-caption','Copy caption','link',item.id)}</div>`:''}
          ${earlier?`<a class="study-link" href="${link('original')}">Original AI lessons ${icon('right',18)}</a><a class="study-link" href="${link('build')}">Current portfolio projects ${icon('right',18)}</a>`:''}
          <a class="study-link project-route" href="${link(social?'build':'social')}">${icon(social?'play':'book',19)}<span>${social?'Build a project':morning?'Share your artwork':'Share your AI projects'}</span>${icon('right',18)}</a>
        </div>
      </section>
      <section class="card playlist">
        ${heading(tracks[track].icon,listTitle,`<span class="badge">${done}/${list.length}</span>`)}
        ${meter(done,list.length,social?'Posting lessons completed':'Projects completed')}
        ${list.map((b,i)=>`<a class="study-link" href="${link(b.slug||b.id)}" ${b===item?'aria-current="true"':''}>
          <span class="num">${lessonTask(b)?.done?icon('check',16):i+1}</span>
          <span><small>${range(b)} · ${esc(b.topic)}</small>${esc(b.title)}</span>${icon('right',18)}</a>`).join('')}
        ${!morning&&!social&&!earlier?`<a class="link" href="${link(earlierBuilds[0].id)}">Earlier tutorials ${icon('right',18)}</a>`:''}
      </section>
    </div><p class="video-note">${note}</p>`;
}
function learnPage(){
  const [,requested,routeId,selection]=location.hash.split('/');
  // Calendar series can start later than an existing plan. Never shift saved tasks.
  const from=routeId?.startsWith('from-')?routeId.slice(5):'';
  const calendar=validDate(from)&&from<='2199-10-03';
  const start=calendar?from:plan.start;
  const uid=calendar?selection:routeId;
  const requestedDay=Number(location.hash.split('/')[calendar?4:3]);
  const courseDay=Number.isInteger(requestedDay)&&requestedDay>=1&&requestedDay<=90?requestedDay:studyDay(today(),start);
  const hour=Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Africa/Kampala'}).format(new Date()));
  const track=Object.hasOwn(tracks,requested)?requested:hour<12?'morning':'evening';
  const group=tracks[track], videos=library.filter(l=>l.track===track);
  const faith=track==='faith';
  const item=videos.find(l=>l.id===uid||String(l.day)===uid)||videos[studyDay(today(),start)-1];
  const task=lessonTask(item), phase=Math.floor((item.day-1)/30), first=item.day-item.step;
  const done=videos.filter(l=>lessonTask(l)?.done).length;
  const link=(n,t=track)=>'#learn/'+t+'/'+(calendar?routeId+'/':'')+n;
  const hasProjects=track==='morning'||track==='evening';
  if(hasProjects&&uid){
    if(track==='morning'){
      const guide=guides.find(g=>g.course===uid||find(g.items,uid));
      if(guide)return coursePage(track,link,find(guide.items,uid)||guide.items[requestedDay-1],guide);
    }
    const course=track==='morning'?films:coding;
    const lesson=find(course,uid);
    if(uid===course[0].course||lesson)
      return coursePage(track,link,lesson||course[requestedDay-1]);
    const selected=track==='evening'&&uid==='original-projects'?earlierBuilds[0]:
      projects.find(b=>b.track===track&&(b.id===uid||b.slug===uid));
    if(uid==='build'||uid==='social'||selected)return buildPage(track,uid,link,selected,courseDay);
  }
  const brief=briefForDay(item.day,track);
  const focus=track==='morning' && animationTopics.find(t=>t.projects.includes(item.project));
  const shortcuts=track==='morning'?`<div class="animation-topics">${animationTopics.map(t=>
    `<a href="${link(t.day)}" ${focus===t?'aria-current="true"':''}>${t.name} ${icon('right',15)}</a>`).join('')}</div>`:'';
  const extras=focus?`<div class="extra-videos"><b>More ${focus.name.toLowerCase()}</b>
    ${focus.extras.map(([title,creator,video])=>`<a class="study-link" href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener noreferrer">
      ${icon('play',21)}<span><small>${esc(creator)} · YouTube</small>${esc(title)}</span>${icon('upRight',17)}</a>`).join('')}</div>`:'';
  const picker=`<div class="study-picker">
    ${item.day>1?`<a href="${link(item.day-1)}" aria-label="Previous day">${icon('left',20)}</a>`:''}
    <select id="study-day" aria-label="Challenge day">${videos.map(l=>
      `<option value="${link(l.day)}" ${item===l?'selected':''}>Day ${l.day} of 90 · ${dateLabel(offset(start,l.day-1))}</option>`).join('')}</select>
    ${item.day<90?`<a href="${link(item.day+1)}" aria-label="Next challenge day">${icon('right',20)}</a>`:''}
  </div>`;
  const tabs=Object.entries(tracks).map(([k,g])=>`<a href="${link(item.day,k)}" ${k===track?'aria-current="page"':''}>
    ${icon(g.icon,21)}<span>${g.label}<small>${g.title}</small></span></a>`).join('');
  const subtitle=faith?'One sermon a day on faith, work and wealth.':brief?`90 ${track==='morning'?'Blender':'AI engineering'} videos · 6 portfolio projects`:'Five days per video. A new exercise daily.';
  return pageTitle('Free video lessons',subtitle+(calendar&&start!==plan.start?`<small>Reminder schedule from ${fullDate(start)} · <a class="link" href="#learn/${track}">Use plan dates</a></small>`:''),picker)
    +`<div class="study-tabs" aria-label="Learning sections">${tabs}</div>
    ${hasProjects?`<div class="animation-topics project-links">
      <a href="${link(brief?'build/'+item.day:'build')}">${icon('play',18)} Build a project ${icon('right',16)}</a>
      <a href="${link('social')}">${icon('book',18)} Social media ${icon('right',16)}</a>
      ${track==='morning'?`<a href="${link('film')}">Short films ${icon('right',16)}</a>
        <a href="${link('cat')}">Film step by step ${icon('right',16)}</a>`:
        `<a href="${link('original')}">Original AI lessons ${icon('right',16)}</a>
        <a href="${link('original-projects')}">Original projects ${icon('right',16)}</a>`}
      </div>`:''}
    ${shortcuts}
    <div class="grid learning">
      <section class="card featured">
        <a class="video-banner ${track}" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(item.title)} on YouTube">
          <span>${icon('play',42)}<span>${esc(item.topic)}</span></span>
          ${icon('upRight',20)}
        </a>
        <div class="video-info">
          <small>${brief?`<a class="brief-link" href="${link('build/'+item.day)}">${esc(brief.title)} · ${item.day-brief.day+1}/15 ${icon('right',15)}</a>`:faith?'Daily sermon · Day '+item.day+' of 90':group.label+' · Days '+first+'–'+(first+4)+' · Part '+(item.step+1)+' of 5'}</small>
          <h2>${esc(item.title)}</h2>
          <p>${esc(item.author)} · YouTube</p>
          <div class="exercise"><b>Day ${item.day} ${faith?'reflection':'practice'}</b><p>${esc(item.practice)}</p></div>
          <div class="video-actions">
            <a class="primary" href="${item.url}" target="_blank" rel="noopener noreferrer">Watch ${faith?'sermon':'video'} ${icon('upRight',18)}</a>
            ${task ? button('edit-task',icon('calendar',17)+dateLabel(task.date),'outline',item.id,'Edit lesson task') :
              button('schedule-lesson',icon('plus',18)+'Add to Today','soft',item.id)}
          </div>
          <div class="video-foot">
            ${button('finish-lesson',icon('check',17)+(task?.done?'Done · Undo':'Mark complete'),'link',item.id)}
            ${item.day<90?`<a class="link" href="${link(item.day+1)}">Next day ${icon('right',16)}</a>`:''}
          </div>
          ${extras}
        </div>
      </section>
      <section class="card playlist">
        ${heading(group.icon,group.title,`<span class="badge">${done}/90</span>`)}
        ${meter(done,90,'Daily exercises completed')}
        ${brief?(track==='morning'?portfolio:builds).map((b,i)=>{
          const span=videos.slice(b.day-1,b.day+14);
          const next=span.find(l=>!lessonTask(l)?.done);
          const completed=span.filter(l=>lessonTask(l)?.done).length;
          return `<a class="study-link" href="${link(next?.day||b.day)}" ${brief===b?'aria-current="true"':''}>
            <span class="num">${next?i+1:icon('check',16)}</span>
            <span><small>Days ${b.day}–${b.day+14} · ${completed}/15 done</small>${esc(b.title)}</span>${icon('right',18)}</a>`;
        }).join(''):`<div class="phases">${[0,1,2].map(i=>`<a href="${link(i*30+1)}" ${phase===i?'aria-current="true"':''}>Days ${i*30+1}–${i*30+30}</a>`).join('')}</div>`}
        ${brief?'':faith?`<div class="sermon-days">${videos.slice(phase*30,phase*30+30).map(l=>
          `<a href="${link(l.day)}" aria-label="Sermon day ${l.day}${lessonTask(l)?.done?', completed':''}" ${l===item?'aria-current="date"':''}>${lessonTask(l)?.done?icon('check',17):l.day}</a>`).join('')}</div>
          <p class="video-note">Choose a day to revisit its message. Your progress stays saved when you miss a day.</p>`:
        videos.slice(phase*30,phase*30+30).filter(l=>l.step===0).map(l=>{
          const steps=videos.slice(l.day-1,l.day+4);
          const active=l.project===item.project;
          const next=steps.find(s=>!lessonTask(s)?.done);
          return `<a class="study-link" href="${link(next?.day||l.day)}" ${active?'aria-current="true"':''}>
            <span class="num">${next?l.project:icon('check',16)}</span>
            <span><small>Days ${l.day}–${l.day+4} · ${esc(l.topic)}</small>${esc(l.title)}</span>
            ${icon(active?'play':'right',18)}</a>`;
        }).join('')}
      </section>
    </div>
    <p class="video-note">Watch free on YouTube. ${faith?'These messages share the speakers’ religious views. No donation is required or guarantees income.':track==='earn'||track==='life'?'Earnings depend on the work you secure. Only logged payments count as income.':track==='morning'?'Watch long tutorials in sections. Blender menus and add-ons may vary by version. Use your own models or assets you have permission to use.':'Take longer videos in sections. Some creators use paid tools. You can follow the exercises with local models and sample data.'}</p>`;
}

function pageTitle(title,subtitle,buttons='') {
  return `<div class="page-title"><div><h1>${title}</h1><p>${subtitle}</p></div><div class="actions">${buttons}</div></div>`;
}
function weekBar(start, action, limit = false) {
  const first = start === monday(plan.start);
  const last = start === monday(planEnd());
  const end = offset(start,6);
  return `<div class="week-bar">
    ${limit&&first?'<span></span>':iconBtn(action,'left','Previous week',-1)}
    <strong>${dateLabel(limit&&first?plan.start:start)} – ${fullDate(limit&&last?planEnd():end)}</strong>
    ${limit&&last?'<span></span>':iconBtn(action,'right','Next week',1)}
  </div>`;
}
function planPage() {
  const list = plan.tasks.filter(t=>t.weekly && inRange(t.date,planWeek,offset(planWeek,6)) && inRange(t.date,plan.start,planEnd()))
    .sort((a,b)=>a.date.localeCompare(b.date));
  const index = distance(monday(plan.start),planWeek)/7+1;
  const weekCount = distance(monday(plan.start), monday(planEnd()))/7+1;
  return pageTitle('90-Day Plan',fullDate(plan.start)+' – '+fullDate(planEnd()),
    button('start',icon('calendar',18)+'Set start date','outline')+(!plan.starter?button('starter','Starter plan','primary'):''))
  +`<div class="stack">
    ${!starterOff()?`<section class="invite"><div><h2>Start with a Blender plan</h2><p>From portfolio samples to repeat client work.</p></div>
      <div class="actions">${button('skip','Skip','link')+button('starter','Preview plan '+icon('arrow',17),'soft')}</div></section>`:''}
    <div class="goals">${plan.goals.map((goal,i)=>`<section class="card goal">
      ${heading('target','Goal '+(i+1),iconBtn('goal','edit','Edit goal '+(i+1),i))}
      ${goal.title?`<h3>${esc(goal.title)}</h3>
        <p>${amount(goal.current)} of ${amount(goal.target)} ${esc(goal.unit)}</p>
        ${meter(goal.current,goal.target,'Goal '+(i+1)+' progress')}
        ${goal.steps.map((step,j)=>`<div class="step"><small>Days ${j*30+1}–${(j+1)*30}</small>${esc(step)||'Add a milestone'}</div>`).join('')}`:
        `<p>Choose a measurable outcome and three 30-day milestones.</p>${button('goal',icon('plus',18)+'Set goal','soft',i)}`}
    </section>`).join('')}</div>
    <section class="card">
      ${heading('tasks','Weekly actions',button('action',icon('plus',17)+'Add action','primary small'))}
      <div class="week-line"><span>Week ${index} of ${weekCount}</span>${weekBar(planWeek,'plan-week',true)}</div>
      ${list.length?list.map(t=>taskRow(t,true)).join(''):'<p class="quiet">Add a weekly action and it will appear in Tasks on the day you choose.</p>'}
    </section>
  </div>`;
}
function moneyPage() {
  const received = totalReceived(plan);
  return pageTitle('Money','Income for '+dateLabel(plan.start)+' – '+fullDate(planEnd()),
    button('target',icon('target',18)+(plan.target?'Edit target':'Set target'),'outline')+
    button('payment',icon('plus',18)+'Log payment'))
  +`<div class="stack">
    <section class="card summary">
      <div><span>Received</span><strong>${money(received)}</strong>${meter(received,plan.target,'Income target')}</div>
      <div><span>Expected</span><strong>${money(expected(plan))}</strong><small>Unpaid balance on active quotes</small></div>
      <div><span>90-day target</span><strong>${plan.target?money(plan.target):'Not set'}</strong>
        ${plan.target?`<small>${money(Math.max(plan.target-received,0))} left</small>`:button('target','Set income target '+icon('arrow',15),'link')}</div>
    </section>
    <div class="grid equal">
      <section class="card">
        ${heading('user','Client leads',button('lead',icon('plus',17)+'Add lead','soft small'))}
        ${plan.leads.length ? [...plan.leads].sort((a,b)=>(a.follow||'z').localeCompare(b.follow||'z')).map(l=>
          button('lead',`<span><b>${esc(l.name)}</b><small>${l.stage}${l.follow ? ' · Follow up '+fullDate(l.follow):''}</small></span><span>${l.quote ? money(l.quote):''}${icon('right',16)}</span>`,'list-button',l.id)).join('')
          : '<p class="quiet">Keep client names, follow-up dates and quotes together here.</p>'}
      </section>
      <section class="card">
        ${heading('wallet','Payments',button('export',icon('download',17)+'CSV','outline small','payments','Export payments CSV'))}
        ${plan.payments.length?`<p class="helper">All payments · Only receipts in the 90 days count toward your target.</p>`+
          [...plan.payments].reverse().sort((a,b)=>b.date.localeCompare(a.date)).map(p=>button('payment',
            `<span><b>${esc(p.client)||'Payment'}</b><small>${fullDate(p.date)} ${esc(p.note)}</small></span><span>${money(p.amount)}${icon('right',16)}</span>`,'list-button',p.id)).join(''):
          '<p class="quiet">Log money you’ve received. This tracker never sends or requests money.</p>'}
      </section>
    </div>
  </div>`;
}
function reviewPage() {
  const {completed,earned,reflections} = weekResults(plan,reviewWeek);
  const review = plan.reviews[reviewWeek] || {};
  return pageTitle('Weekly Review','Monday to Sunday · Kampala time',weekBar(reviewWeek,'review-week'))
    +`<div class="grid equal">
      <div class="stack">
        <section class="card income">${heading('wallet','Money received')}<div class="amount"><strong>${money(earned)}</strong></div></section>
        <section class="card">${heading('tasks','Completed tasks <span class="badge">'+completed.length+'</span>')}
          ${completed.length ? completed.map(t=>`<div class="finished">${icon('check',18)}<span>${esc(t.text)}</span><small>${dateLabel(t.done)}</small></div>`).join('') :
            '<p class="quiet">Completed tasks will appear here.</p>'}
        </section>
        ${reflections.length ? `<section class="card">${heading('moon','Evening reflections')}${reflections.map(([d,r])=>
          `<div class="step"><small>${longDate(d)}</small>${esc(r.reflection)}</div>`).join('')}</section>`:''}
      </div>
      <form class="card fields" id="review-form">
        ${heading('book','Weekly notes')}
        <label>What slowed me down?<textarea name="blocker" placeholder="What got in the way this week?" maxlength="1500">${esc(review.blocker)}</textarea></label>
        <label>One thing to change next week<textarea name="change" placeholder="Next week, I’ll…" maxlength="1500">${esc(review.change)}</textarea></label>
        <button type="submit" class="primary">Save review</button>
      </form>
    </div>`;
}

function modal(title, content, submitText, callback, extra = '') {
  onSubmit = callback;
  dialog.innerHTML = `<div class="modal-head"><h2 id="modal-title">${title}</h2>${iconBtn('close','close','Close')}</div>
    <form class="fields">${content}${submitText?`<div class="form-actions">${extra}<button type="submit" class="primary">${submitText}</button></div>`:''}</form>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[autofocus]')?.focus();
}
function find(list, uid) { return list.find(item=>item.id===uid); }
function upsert(list, item, existing) {
  if (!existing) list.push(item);
  else {
    const old = find(list,item.id);
    if (!old) throw new Error('Item no longer exists. Close and refresh.');
    Object.assign(old,item);
  }
}
function dropButton(type,uid) {
  return uid ? button('drop',icon('drop',16)+(type==='tasks'?'Drop task':'Delete'),'danger',type+':'+uid) : '';
}
function taskDialog(uid, weekly=false) {
  const task = find(plan.tasks,uid);
  const first = planWeek < plan.start ? plan.start : planWeek;
  const active = monday(now)===planWeek && inRange(now,plan.start,planEnd());
  const date = weekly ? (active ? now : first) : day;
  modal(task?'Edit task':weekly?'Add weekly action':'Add task',`
    ${input('text','Task',task?.text,'What do you want to do?',240,'required autofocus enterkeyhint="done"')}
    ${dateField('date',task?'Scheduled for · change to move': 'Scheduled for',task?.date || date)}
    ${!task && !weekly ? `<details><summary>Repeat or link to a goal</summary><div class="fields">
    <label>Repeat<select name="repeat">
      <option value="once">Just once</option>
      <option value="daily">Daily for 7 days</option>
      <option value="weekly">Weekly for 4 weeks</option>
    </select></label>` : ''}
    <label>Goal<select name="goal">${option('','No linked goal',task?.goal)}${plan.goals.map((g,i)=>option(i,g.title || 'Goal '+(i+1),task?.goal)).join('')}</select></label>
    <label class="tick"><input type="checkbox" name="weekly" ${task?.weekly||weekly?'checked':''}>Show in weekly actions</label>
    ${!task && !weekly ? '</div></details>' : ''}
    ${task && !task.done ? button('tomorrow','Move to tomorrow '+icon('arrow',16),'link',uid):''}`,
    task?'Save changes':weekly?'Add action':'Add task', async d => {
      const action = !!d.weekly;
      if (weekly && !inRange(d.date,plan.start,planEnd())) throw new Error('Choose a date inside your 90-day plan.');
      const item = {id:uid||id(),text:d.text,date:d.date,goal:d.goal===''?null:Number(d.goal),weekly:action,done:task?.done||''};
      const repeats=d.repeat==='daily'?7:d.repeat==='weekly'?4:1;
      const ok = await save(p=>{
        upsert(p.tasks,item,task);
        for (let i=1;i<repeats;i++) {
          p.tasks.push({...item,id:id(),date:offset(item.date,i*(d.repeat==='daily'?1:7))});
        }
      },repeats>1 ? 'Scheduled '+repeats+' tasks' : task && task.date!==d.date?'Task moved to '+fullDate(d.date):task?'Task saved':'Added for '+fullDate(d.date));
      if (ok && page==='plan' && action && inRange(d.date,plan.start,planEnd())) {planWeek=monday(d.date);render();}
      return ok;
    },dropButton('tasks',uid));
}
function goalDialog(i) {
  const g = plan.goals[i];
  modal('Goal '+(i+1),`${input('title','Goal',g.title,'e.g. Finish two portfolio samples',140,'required autofocus')}
    <div class="pair">${numeric('current','Progress',g.current)}${numeric('target','Target',g.target,true)}</div>
    ${input('unit','Unit',g.unit,'e.g. samples',35,'required')}
    <h3>30-day milestones</h3>
    ${g.steps.map((s,n)=>input('step'+n,`Days ${n*30+1}–${(n+1)*30}`,s,'What will you achieve?',220)).join('')}`,
    'Save goal',d=>save(p=>{p.goals[i]={title:d.title,current:+d.current,target:+d.target,unit:d.unit,
      steps:[d.step0,d.step1,d.step2]};},'Goal updated'));
}
function starterDialog() {
  modal('Blender starter plan',`<p>Three editable goals and 17 scheduled actions. Nothing is marked complete and no money is added.</p>
    ${phases.map((text,i)=>`<div class="phase"><small>Days ${i*30+1}–${(i+1)*30}</small>${text}</div>`).join('')}
    ${plan.goals.some(g=>g.title)?'<label class="tick"><input type="checkbox" required>Replace my three goals and milestones. Keep existing tasks and payments.</label>':''}`,
    'Use starter plan',()=>save(p=>{
      if (p.starter) throw new Error('Starter plan already added.');
      const sample = starterPlan(p.start);
      p.goals=sample.goals; p.tasks.push(...sample.tasks); p.starter=true;
    },'Starter plan added'),button('skip','Skip','link'));
}
function paymentDialog(uid) {
  const payment = find(plan.payments,uid);
  modal(uid?'Edit payment':'Log payment',`
    ${numeric('amount','Amount received (UGX)',payment?.amount,true,'autofocus enterkeyhint="done"')}
    ${plan.leads.length?`<label>Link to quote<select name="leadId">${option('','No linked quote',payment?.leadId)}
      ${plan.leads.map(l=>option(l.id,l.name+' · '+money(l.quote),payment?.leadId)).join('')}</select></label>`:''}
    ${input('client','Client (optional)',payment?.client,'Client name',100)}
    <details ${payment?'open':''}><summary>Date and notes</summary><div class="fields">
      ${dateField('date','Received on',payment?.date||today(),'required',today())}
      ${input('note','Note (optional)',payment?.note,'Project or reference',300)}
    </div></details>
    <p class="helper">Only record money already received. No payment will be processed.</p>`,
    uid?'Save changes':'Save payment',d=>{
      const lead = find(plan.leads,d.leadId);
      const item = {id:uid||id(),client:d.client||lead?.name||'',amount:+d.amount,date:d.date,note:d.note,leadId:d.leadId||''};
      return save(p=>upsert(p.payments,item,payment),inRange(d.date,plan.start,planEnd())?'Payment saved':'Saved outside the 90-day target period');
    },dropButton('payments',uid));
}
function leadDialog(uid) {
  const l = find(plan.leads,uid);
  modal(l?'Edit lead':'Add lead',`
    ${input('name','Client name',l?.name,'Name or business',100,'required autofocus')}
    <label>Stage<select name="stage">${stages.map(s=>option(s,s,l?.stage)).join('')}</select></label>
    ${dateField('follow','Follow-up date (optional)',l?.follow||'','')}
    ${numeric('quote','Quote (UGX)',l?.quote)}
    ${input('notes','Notes (optional)',l?.notes,'Contact or next step',500)}
    <p class="helper">A quote counts as expected until paid or marked lost. Link payments to this lead to reduce the balance.</p>`,
    'Save lead',d=>save(p=>upsert(p.leads,{id:uid||id(),...d,quote:+d.quote},l),'Lead saved'),dropButton('leads',uid));
}

function settingsDialog() {
  modal('Settings & exports',`
    <div class="phase"><b>${account?'Signed in as '+esc(account):'This device only'}</b>
      <p>${hosted?(account?'Use this Google account on your other devices to open the same plan.':'Sign in with Google to sync this plan across devices.'):account?(shared?'Use this same server address and account on each device.':'This server is local. Connect it to a private HTTPS address to sync with your phone.'):
        'Your entries stay in this browser. Create an account to save them to the server.'}</p>
    </div>
    ${account?button('logout','Sign out','outline'):button('login',icon('user',17)+(hosted?'Sign in with Google':'Sign in or create account'))}
    ${button('reminders',icon('clock',17)+'Phone reminders','soft')}
    <h3>Export all dates</h3>
    ${button('export',icon('download',17)+'Tasks CSV','outline','tasks')}
    ${button('export',icon('download',17)+'Payments CSV','outline','payments')}
    ${button('backup',icon('download',17)+'Download full plan','outline')}
    ${hosted?button('import','Restore a plan backup','outline'):''}
    ${installed?'<p class="helper">Running as an installed app</p>':button('install',icon('download',17)+'Install 90 Days Forward','soft')}
    <p class="helper">Kampala time · Weeks start on Monday.</p>`);
}
function authDialog(register = false) {
  if (hosted) {
    const localEdits = JSON.stringify(plan) !== JSON.stringify(newPlan(plan.start)) || plan.start!==today();
    modal('Sign in with Google',`
      <p>Choose the same Google account on your phone and computer to keep your plan in sync.</p>
      ${localEdits?'<label class="tick"><input type="checkbox" name="transfer" checked>Move this device’s plan to Google if this is a new account</label><small>An existing online plan always opens separately.</small>':''}
      <p class="helper">Google handles sign-in. Your planner is saved privately in Firebase.</p>
      <p class="form-error" role="alert"></p>`,
      'Continue with Google', async d=>{
        if (!cloud) throw new Error('Unable to open Google sign-in. Please reconnect and reload.');
        if (editing) throw new Error('Save your notes before signing in.');
        signingIn=true;
        try {
          const data=await cloud.login(d.transfer ? plan : undefined);
          if (data.imported && localStorage.getItem(key)===guestVersion) localStorage.removeItem(key);
          useSession(data);
          resetDates();
          render();
          toast(data.imported?'Plan moved to your account':'Signed in with Google');
          return true;
        } finally {signingIn=false;}
      });
    return;
  }
  const hasEntries = guestVersion !== JSON.stringify(newPlan(now));
  modal(register?'Create account':'Sign in',`
    <p>${shared?'Use the same account on your phone and computer.':'Use the same server on both devices. A private HTTPS address is needed for phone access.'}</p>
    <label>Username<input type="text" name="name" minlength="3" maxlength="40" autocomplete="username" pattern="[A-Za-z0-9_.\\-]{3,40}" required autofocus></label>
    <label>Password<input type="password" name="password" minlength="12" maxlength="256" autocomplete="${register?'new':'current'}-password" required></label>
    ${register?`<small>Use letters, numbers, dots, underscores or dashes in your username. Choose a password with at least 12 characters. There’s no email reset.</small>
      ${hasEntries?'<label class="tick"><input type="checkbox" name="transfer" checked>Move this browser’s local plan into my new account</label>':''}`:
      hasEntries?'<small>Your device-only plan stays separate and returns when you sign out.</small>':''}
    <p class="form-error" role="alert"></p>
    ${button(register?'login':'register',register?'Already registered? Sign in':'Create an account','link')}`,
    register?'Create account':'Sign in',async d=>{
      await saveChain;
      try {
        const data = await request(register?'register':'login','POST',{
          name:d.name, password:d.password, plan:register && d.transfer ? plan : undefined
        });
        if (register && d.transfer && localStorage.getItem(key) === guestVersion) localStorage.removeItem(key);
        useSession(data);
        editing=false;
        resetDates();
        render();
        toast('Signed in as '+account);
        return true;
      } catch (e) {
        const error = e.status?e.message:'Cannot reach the account server. Your entries are still on this device.';
        if ($('.form-error')) $('.form-error').textContent=error;
        return false;
      }
    });
}
function exportFile(type) {
  const url = URL.createObjectURL(new Blob([toCSV(plan,type)],{type:'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href=url;
  link.download=`90-days-${type}-${now}.csv`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function chooseDay(date) {
  if (date<'1900-01-01'||date>'2199-12-31') return;
  if (editing && page==='today' && !confirm('Leave your unsaved reflection?')) return;
  day=date; showPast=false; editing=false; render();
}
function navigate() {
  const next=route();
  if (editing && !confirm('Leave your unsaved notes?')) {
    history.replaceState(null,'','#'+page);
    return;
  }
  editing=false;
  dialog.close();
  page=next;
  if (page==='today') day=now;
  if (page==='plan') planWeek=activeWeek();
  if (page==='review') reviewWeek=monday(now);
  render();
  window.scrollTo(0,0);
}
async function handle(act,v) {
  if(act==='copy-caption'){
    try {await navigator.clipboard.writeText(find(posting,v).caption);toast('Caption copied');}
    catch {toast('Select the caption text and copy it manually.');}
  }
  if (act==='schedule-lesson'||act==='finish-lesson') {
    const item=find(library,v)||find(projects,v)||find(films,v)||find(coding,v)||find(guidedSteps,v);
    const finish=act==='finish-lesson';
    const reopen=lessonTask(item)?.done;
    if(item.course){
      const parts=location.hash.split('/');
      const i=parts[2]?.startsWith('from-')?3:2;
      const n=item.course==='film'?films.indexOf(item)+1:item.day;
      history.replaceState(null,'',[...parts.slice(0,i),item.course,n].join('/'));
    }
    else if(item.shots||item.example){
      const parts=location.hash.split('/');
      const i=parts[2]?.startsWith('from-')?3:2;
      parts[i]=item.slug||item.id;
      history.replaceState(null,'',parts.join('/'));
    }
    else if(find(projects,v)) history.replaceState(null,'',location.hash.replace(/[^/]+$/,item.id));
    else if(!location.hash.split('/')[2]?.startsWith('from-')) history.replaceState(null,'','#learn/'+item.track+'/'+item.id);
    await save(p=>{
      addLesson(p,item,today());
      if(finish) toggleTask(find(p.tasks,v));
    },finish?(reopen?'Lesson reopened':'Lesson completed'):'Lesson added to Today');
  }
  if (act==='close') dialog.close();
  if (act==='day') chooseDay(offset(day,+v));
  if (act==='now') chooseDay(now);
  if (act==='choose-day') modal('Choose day',dateField('date','Date',day),'Open day',d=>{chooseDay(d.date);return true;});
  if (act==='past') {showPast=!showPast;render();}
  if (act==='money') location.hash='money';
  if (act==='settings') settingsDialog();
  if (act==='reminders') modal('Phone reminders',`
    <p>Daily alerts come from Google Calendar. To check your schedule, search for <b>90 Days Forward</b> in Calendar on your phone.</p>
    <p>Tap an event and follow its link to open the day’s lesson. To change the time, edit the series in Calendar.</p>
    <p class="helper">On Android, allow Calendar notifications and turn on sync for the account with these events. Changing your plan’s start date does not move calendar events.</p>
    <a class="link" href="https://calendar.google.com/calendar/u/0/r/search?q=90%20Days%20Forward" target="_blank" rel="noopener noreferrer">Find events in Google Calendar ↗</a>
    <a class="link" href="https://support.google.com/calendar/answer/37242?co=GENIE.Platform%3DAndroid&amp;hl=en" target="_blank" rel="noopener noreferrer">Android notification help ↗</a>`);
  if (act==='login' || act==='register') authDialog(act==='register');
  if (act==='logout') {
    await saveChain;
    try {
      await request('logout','POST',{});
      dialog.close(); dialog.innerHTML=''; editing=false;
      guest(); resetDates(); render(); toast('Signed out');
    } catch {toast('Unable to sign out. Reconnect and try again.',true);}
  }
  if (act==='hide-install') {
    localStorage.setItem('forward.install-dismissed','yes');
    renderInstallOffer();
  }
  if (act==='copy-link') {
    const url=new URL('./',location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      dialog.querySelector('[data-act=copy-link]').textContent='Link copied';
    } catch {
      dialog.querySelector('[data-act=copy-link]').textContent=url;
    }
  }
  if (act==='install') {
    if (!installPrompt) return installHelp();
    dialog.close();
    const prompt=installPrompt;
    installPrompt=null;
    try {await prompt.prompt();} catch {installHelp();}
  }
  if (act==='target') modal('Income target',numeric('target','90-day target (UGX)',plan.target,false,'autofocus')+
    '<p class="helper">Leave blank to remove the target. Payments stay in your history.</p>','Save target',
    d=>save(p=>p.target=+d.target,'Income target saved'));
  if (act==='payment') paymentDialog(v);
  if (act==='lead') leadDialog(v);
  if (act==='export') exportFile(v);
  if (act==='import' && hosted) {
    modal('Restore a backup',`<p>Select a full plan JSON file downloaded from 90 Days Forward. This replaces the plan ${account?'for '+esc(account):'on this device'}.</p>
      <label>Backup file<input type="file" accept=".json,application/json" name="file" required></label>
      <label class="tick"><input type="checkbox" required>Replace the current plan with this backup</label>`,
      'Restore plan',async ()=>{
        const file=dialog.querySelector('[name=file]').files[0];
        if(!file || file.size>2000000) throw new Error('Select a backup under 2 MB.');
        let restored;
        try {restored=JSON.parse(await file.text());} catch {}
        if (!validPlan(restored)) throw new Error('This file is not a valid plan backup.');
        const ok=await save(p=>Object.assign(p,restored),'Plan restored',false);
        if(ok){editing=false;resetDates();render();}
        return ok;
      });
  }
  if (act==='backup') {
    await saveChain;
    const url = URL.createObjectURL(new Blob([JSON.stringify(plan)],{type:'application/json'}));
    const link = document.createElement('a');
    link.href=url;
    link.download='90-days-forward-'+now+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  if (act==='goal') goalDialog(+v);
  if (act==='starter') starterDialog();
  if (act==='skip') {
    localStorage.setItem('forward.skip.'+(account||'guest'),'yes');
    dialog.close();render();
  }
  if (act==='start') modal('Plan start date',dateField('start','Day 1',plan.start,'required','2199-10-03')+
    '<p>Your plan runs for 90 days. Completed tasks, payments and dated notes keep their original dates.</p>'+
    (plan.tasks.some(t=>t.weekly&&!t.done)?'<label class="tick"><input type="checkbox" name="shift" checked>Shift unfinished weekly actions with the plan</label>':''),
    'Save date', async d=>{
      const ok = await save(p=>{
        const change = distance(p.start,d.start);
        if (d.shift) p.tasks.filter(t=>t.weekly&&!t.done).forEach(t=>t.date=offset(t.date,change));
        p.start=d.start;
      },'Start date saved',false);
      if(ok){planWeek=activeWeek();render();}
      return ok;
    });
  if (act==='plan-week') {planWeek=offset(planWeek,+v*7);render();}
  if (act==='review-week') {
    if (editing&&!confirm('Leave your unsaved review?')) return;
    editing=false;
    reviewWeek=offset(reviewWeek,+v*7);render();
  }
  if (['add-task','action','edit-task'].includes(act)) taskDialog(v,act==='action');
  if (act==='toggle') {
    const completed = !find(plan.tasks,v)?.done;
    await save(p=>toggleTask(find(p.tasks,v)),completed?'Task completed':'Task reopened');
  }
  if (act==='tomorrow') {
    const date=offset(today(),1);
    if (await save(p=>find(p.tasks,v).date=date,'Moved to '+fullDate(date))) dialog.close();
  }
  if (act==='drop') {
    const [type,uid]=v.split(':');
    const names = {tasks:'Drop task',leads:'Delete lead',payments:'Delete payment'};
    modal(names[type]+'?',`<p>This will remove the ${type.slice(0,-1)} from your plan.${type==='leads'?' Any payments stay in your history.':''}</p>`,
      names[type],()=>save(p=>{
        p[type]=p[type].filter(x=>x.id!==uid);
        if(type==='leads') p.payments.filter(x=>x.leadId===uid).forEach(x=>x.leadId='');
      },'Removed'),button('close','Cancel','outline'));
  }
}
document.addEventListener('click',e=>{
  if(e.target===dialog && !(e.clientX>=dialog.getBoundingClientRect().left && e.clientX<=dialog.getBoundingClientRect().right &&
    e.clientY>=dialog.getBoundingClientRect().top && e.clientY<=dialog.getBoundingClientRect().bottom)) dialog.close();
  const btn=e.target.closest('[data-act]');
  if (btn) handle(btn.dataset.act,btn.dataset.value).catch(err=>toast(err.message,true));
  if(e.target.closest('a[href="#today"]') && page==='today' && location.hash==='#today') chooseDay(now);
});
dialog.addEventListener('submit',async e=>{
  e.preventDefault();
  if (!onSubmit || dialog.dataset.sending) return;
  const data = Object.fromEntries(new FormData(e.target));
  for (const [key,value] of Object.entries(data)) if(key!=='password' && typeof value==='string') data[key]=value.trim();
  for (const element of e.target.querySelectorAll('[required][type=text]')) {
    if (!element.value.trim()) {element.focus();toast('Please enter a value.',true);return;}
  }
  const submit=onSubmit;
  dialog.dataset.sending='yes';
  e.submitter?.setAttribute('disabled','');
  try { if(await submit(data) && submit===onSubmit) dialog.close(); }
  catch(err) {toast(err.message,true);}
  finally {delete dialog.dataset.sending; e.submitter?.removeAttribute('disabled');}
});
dialog.addEventListener('change',e=>{
  if(e.target.name==='leadId') dialog.querySelector('[name=client]').value = find(plan.leads,e.target.value)?.name || '';
});
dialog.addEventListener('close',()=>{if(!dialog.open){dialog.innerHTML='';onSubmit=null;}});
main.addEventListener('keydown',e=>{
  if (e.key==='Enter' && e.target.matches('[data-priority]')) {
    const next=$('[data-priority="'+(+e.target.dataset.priority+1)+'"]');
    if (next) next.focus(); else e.target.blur();
  }
});
main.addEventListener('change',async e=>{
  if(e.target.id==='study-day') {location.hash=e.target.value;return;}
  if(!e.target.matches('[data-priority]')) return;
  const i=+e.target.dataset.priority, text=e.target.value.trim(), date=day;
  const ok=await save(p=>(p.days[date]??=blankDay()).priorities[i]=text,'Priority saved',false);
  if(!ok) e.target.value=plan.days[date]?.priorities[i]||'';
});
main.addEventListener('input',e=>{
  if (e.target.id==='reflection') {draftReflection=e.target.value;editing=true;}
  if (e.target.closest('#review-form')) editing=true;
});
main.addEventListener('submit',async e=>{
  e.preventDefault();
  const date=day, week=reviewWeek;
  let ok;
  if(e.target.id==='reflect-form') {
    const text=$('#reflection').value.trim();
    ok=await save(p=>(p.days[date]??=blankDay()).reflection=text,'Reflection saved',false);
  } else {
    const notes=Object.fromEntries(new FormData(e.target));
    ok=await save(p=>p.reviews[week]=notes,'Review saved',false);
  }
  if(ok) editing=false;
});

addEventListener('hashchange',navigate);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
addEventListener('appinstalled',()=>{installed=true;installPrompt=null;renderInstallOffer();});
addEventListener('beforeunload',e=>{
  if (editing || saving) {e.preventDefault();e.returnValue='';}
});
function tick() {
  if (!dialog.open && !editing && !saving && !document.activeElement.matches('input,textarea') && now!==today()) {
    const old=now;
    now=today();
    if (day===old) day=now;
    if (reviewWeek===monday(old)) reviewWeek=monday(now);
    if (planWeek===monday(old)) planWeek=activeWeek();
    render();
  }
  refresh();
}
async function init() {
  try {
    if (hosted) {
      cloud=await import('./google.js');
      await cloud.start(()=>refresh(true),()=>{
        if(account) clearAccount();
      });
    }
    useSession(await request('plan'));
  } catch (e) {
    shared=e.shared;
    guest();
    if(e.status!==401) toast(hosted?'Sync unavailable. Using device-only storage.':'Account server unavailable. Using device-only storage.',true);
  }
  resetDates();
  render();
  addEventListener('focus',tick);
  addEventListener('online',()=>refresh(true));
  addEventListener('storage',()=>refresh());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  setInterval(tick,3000);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
init().catch(e=>{ main.textContent='Could not open the planner. '+e.message; });
