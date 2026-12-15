import{d as e,f as t,h as n,l as r,p as i,t as a,u as o}from"./navbar-LTHNsdbv.js";import{a as s,o as c,r as l,s as u,t as d}from"./handPoses-oyKLMi2F.js";var f=`1.3.26`;function p(e,t,n){return Math.max(e,Math.min(t,n))}function m(e,t,n){return(1-n)*e+n*t}function h(e,t,n,r){return m(e,t,1-Math.exp(-n*r))}function g(e,t){return(e%t+t)%t}var _=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=p(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=h(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function v(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var y=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=v(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},b=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},x=100/6,S={passive:!1};function C(e,t){return e===1?x:e===2?t:1}var w=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new b;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,S),this.element.addEventListener(`touchstart`,this.onTouchStart,S),this.element.addEventListener(`touchmove`,this.onTouchMove,S),this.element.addEventListener(`touchend`,this.onTouchEnd,S)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,S),this.element.removeEventListener(`touchstart`,this.onTouchStart,S),this.element.removeEventListener(`touchmove`,this.onTouchMove,S),this.element.removeEventListener(`touchend`,this.onTouchEnd,S)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=C(r,this.window.width),a=C(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},T=e=>Math.min(1,1.001-2**(-10*e)),E=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new _;emitter=new b;dimensions;virtualScroll;constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:p=d===`horizontal`?`both`:`vertical`,touchMultiplier:m=1,wheelMultiplier:h=1,autoResize:g=!0,prevent:_,virtualScroll:v,overscroll:b=!0,autoRaf:x=!1,anchors:S=!1,autoToggle:C=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:D=!1,naiveDimensions:O=D,stopInertiaOnNavigate:k=!1,respectReducedMotion:A=!0}={}){window.lenisVersion=f,window.lenis||(window.lenis={}),window.lenis.version=f,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof s==`number`&&typeof c!=`function`?c=T:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:p,orientation:d,touchMultiplier:m,wheelMultiplier:h,autoResize:g,prevent:_,virtualScroll:v,overscroll:b,autoRaf:x,anchors:S,autoToggle:C,allowNestedScroll:E,naiveDimensions:O,stopInertiaOnNavigate:k,respectReducedMotion:A},this.dimensions=new y(e,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new w(n,{touchMultiplier:m,wheelMultiplier:h}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)){this.reset();return}};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0;if(o||s)return;let c=r.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let l=this.options.prevent,u=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(c.find(e=>e instanceof HTMLElement&&(typeof l==`function`&&l?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||u===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||u===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),r.lenisStopPropagation=!0;return}let d=n;this.options.gestureOrientation===`both`?d=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let f=i&&this.options.syncTouch,p=i&&r.type===`touchend`;p&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty(`overflow`);return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty(`overflow`,`clip`);return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,o=void 0,s=void 0)),(this.isStopped||this.isLocked)&&!u)return;let f=e,m=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f),e||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f))):f instanceof HTMLElement&&f?.nodeType&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=m,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=p(0,f,this.limit);if(f===this.targetScroll){c?.(this),l?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=T:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?g(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function D(){if(s)return null;let e=new E;return e.on(`scroll`,u.update),c.ticker.add(t=>e.raf(t*1e3)),c.ticker.lagSmoothing(0),e}function O(){let e=document.querySelectorAll(`.reveal`);if(!e.length)return;if(s){e.forEach(e=>e.classList.add(`is-visible`));return}let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),t.unobserve(e.target))})},{threshold:.15});e.forEach(e=>t.observe(e))}function k(){let e=document.querySelectorAll(`.results__video[data-autoplay-in-view]`);if(!e.length)return;let t=e=>{e.videoWidth&&e.videoHeight&&(e.style.maxWidth=`min(100%, ${e.videoWidth}px)`,e.style.maxHeight=`min(100%, ${e.videoHeight}px)`)};e.forEach(e=>{e.readyState>=1?t(e):e.addEventListener(`loadedmetadata`,()=>t(e),{once:!0})});let n=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()})},{threshold:.1,rootMargin:`200px`});e.forEach(e=>n.observe(e))}var A=[{selector:`.problem`,type:`logo`,rotate:150},{selector:`.usecases`,type:`dots`,distance:34,rotate:-40},{selector:`.results`,type:`logo`,rotate:-150},{selector:`.roadmap`,type:`logo`,rotate:150},{selector:`.team`,type:`dots`,distance:30,rotate:42}];function j(){s||A.forEach(({selector:e,type:t,distance:n,rotate:r})=>{let i=document.querySelector(e);if(!i)return;let a={trigger:i,start:`top bottom`,end:`bottom top`,scrub:1.3};if(t===`logo`){let e=i.querySelector(`.section-bg__logo-group`);c.fromTo(e,{rotate:0,svgOrigin:`540 540`},{rotate:r,ease:`none`,scrollTrigger:a})}else{let e=i.querySelector(`.section-bg__cloud`);c.fromTo(e,{yPercent:-n,rotate:0},{yPercent:n,rotate:r,ease:`none`,scrollTrigger:a})}})}function M(){let e=Array.from(document.querySelectorAll(`.section-bg`));if(!e.length)return;function t(){let t=document.documentElement.clientWidth;e.forEach(e=>{let n=e.parentElement.getBoundingClientRect().left;e.style.width=`${t}px`,e.style.left=`${-n}px`})}t(),window.addEventListener(`resize`,t,{passive:!0}),window.ResizeObserver&&new ResizeObserver(t).observe(document.documentElement)}var N=`/`,P=`
  <path d="M72.418 13.7919C72.418 8.92787 75.49 6.46387 80.354 6.46387V9.98387C77.794 9.98387 76.258 11.2319 76.258 13.7919V22.7519H72.418V13.7919Z" fill="currentColor"/>
  <path d="M66.6309 2.112C66.6309 0.959999 67.5589 0 68.7429 0C69.9269 0 70.8549 0.959999 70.8549 2.112C70.8549 3.328 69.9269 4.256 68.7429 4.256C67.5589 4.256 66.6309 3.328 66.6309 2.112ZM66.8229 22.752V6.752H70.6629V22.752H66.8229Z" fill="currentColor"/>
  <path d="M55.8488 22.752L49.8008 6.75195H53.9288L57.8328 17.6L61.7368 6.75195H65.8648L59.8168 22.752H55.8488Z" fill="currentColor"/>
  <path d="M38.0373 12.5118H46.0692C45.3972 10.9438 43.9573 10.0478 42.0373 10.0478C40.1493 10.0478 38.7093 10.9438 38.0373 12.5118ZM42.0373 19.5198C43.6372 19.5198 44.8853 18.9118 45.6533 17.7918H49.8452C48.7892 21.0238 45.9412 23.0398 42.0692 23.0398C37.1092 23.0398 33.7812 19.7118 33.7812 14.7518C33.7812 9.82383 37.1092 6.52783 42.0692 6.52783C47.0292 6.52783 50.3252 9.82383 50.3252 14.7518C50.3252 15.1998 50.2932 15.6158 50.2612 16.0318H37.7492C38.1652 18.2398 39.7653 19.5198 42.0373 19.5198Z" fill="currentColor"/>
  <path d="M21.4455 0.352051V7.87205C22.3735 7.00805 23.6855 6.46405 25.4775 6.46405C30.2455 6.46405 32.3255 10.4321 32.3255 13.2161V22.7521H28.4855V13.3121C28.4855 11.0401 26.8215 10.0161 24.9655 10.0161C23.1095 10.0161 21.4455 11.0401 21.4455 13.3121V22.7521H17.6055V0.352051H21.4455Z" fill="currentColor"/>
  <path d="M3.84 14.7838C3.84 17.7598 5.6 19.5198 8.256 19.5198C10.208 19.5198 11.648 18.5918 12.32 16.9598H16.32C15.456 20.6718 12.48 23.0398 8.288 23.0398C3.328 23.0398 0 19.7118 0 14.7518C0 9.82383 3.328 6.52783 8.288 6.52783C12.448 6.52783 15.456 8.86383 16.288 12.5118H12.288C11.616 10.9438 10.176 10.0478 8.256 10.0478C5.6 10.0478 3.84 11.8078 3.84 14.7838Z" fill="currentColor"/>
`;function F(n){return`
  <div class="section-bg section-bg--logo section-bg--${n}" aria-hidden="true">
    <svg class="section-bg__svg" viewBox="${i}">
      <g class="section-bg__logo-group">
        <path class="section-bg__logo-shape" d="${r}" />
        <path class="section-bg__logo-shape" d="${o}" />
        <circle class="section-bg__logo-dot" cx="${e.cx}" cy="${e.cy}" r="${e.r}" />
        <circle class="section-bg__logo-dot" cx="${t.cx}" cy="${t.cy}" r="${t.r}" />
      </g>
    </svg>
  </div>`}var I=d.filter(([e,t])=>e<21&&t<21);function L(e){let t=2.4,n=l.map(([e,n])=>[e*t*60+100,n*t*60+20]);return`
  <div class="section-bg section-bg--dots section-bg--${e}" aria-hidden="true">
    <svg class="section-bg__svg" viewBox="0 0 200 200">
      <g class="section-bg__cloud">${I.map(([e,t])=>{let[r,i]=n[e],[a,o]=n[t];return`<line x1="${r.toFixed(1)}" y1="${i.toFixed(1)}" x2="${a.toFixed(1)}" y2="${o.toFixed(1)}" />`}).join(``)}${n.map(([e,t])=>`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="2.4" />`).join(``)}</g>
    </svg>
  </div>`}var R=`
<section class="problem" aria-labelledby="problem-heading">
  ${F(`left`)}
  <div class="reveal">
    <div class="problem__stat">
      <p class="problem__number">${n(`home.problem.stat.number`)}</p>
      <p class="problem__stat-desc">
        ${n(`home.problem.stat.desc`)}
      </p>
    </div>
    <div class="problem__content">
      <h2 id="problem-heading" class="problem__heading">
        ${n(`home.problem.heading`)}
      </h2>
      <div class="problem__body">
        <p class="problem__paragraph">
          ${n(`home.problem.paragraph1`)}
        </p>
        <p class="problem__paragraph">
          ${n(`home.problem.paragraph2`)}
        </p>
      </div>
    </div>
  </div>
</section>
`,z=`
<section class="difference" aria-labelledby="difference-heading">
  <div class="reveal">
    <h2 id="difference-heading" class="difference__heading">${n(`home.difference.heading`)}</h2>
    <div class="difference__grid">
      <div class="difference__item">
        <h3 class="difference__item-title">${n(`home.difference.item.0.title`)}</h3>
        <p class="difference__item-desc">
          ${n(`home.difference.item.0.desc`)}
        </p>
      </div>
      <div class="difference__item">
        <h3 class="difference__item-title">${n(`home.difference.item.1.title`)}</h3>
        <p class="difference__item-desc">
          ${n(`home.difference.item.1.desc`)}
        </p>
      </div>
      <div class="difference__item">
        <h3 class="difference__item-title">${n(`home.difference.item.2.title`)}</h3>
        <p class="difference__item-desc">
          ${n(`home.difference.item.2.desc`)}
        </p>
      </div>
    </div>
  </div>
</section>
`,B=`
<section class="values" aria-labelledby="values-heading">
  <div class="reveal">
    <p id="values-heading" class="values__statement">
      ${n(`home.values.statement`)}
    </p>
    <p class="values__slogan">${n(`home.values.slogan`)}</p>
    <p class="values__principle">
      ${n(`home.values.principle`)}
    </p>
  </div>
</section>
`,V=`
<section class="usecases" aria-labelledby="usecases-heading">
  ${L(`right`)}
  <div class="reveal">
    <h2 id="usecases-heading" class="usecases__heading">${n(`home.usecases.heading`)}</h2>
    <div class="usecases__grid">
      <div class="usecases__item">
        <h3 class="usecases__item-title">${n(`home.usecases.item.0.title`)}</h3>
        <p class="usecases__item-desc">
          ${n(`home.usecases.item.0.desc`)}
        </p>
      </div>
      <div class="usecases__item">
        <h3 class="usecases__item-title">${n(`home.usecases.item.1.title`)}</h3>
        <p class="usecases__item-desc">
          ${n(`home.usecases.item.1.desc`)}
        </p>
      </div>
      <div class="usecases__item">
        <h3 class="usecases__item-title">${n(`home.usecases.item.2.title`)}</h3>
        <p class="usecases__item-desc">
          ${n(`home.usecases.item.2.desc`)}
        </p>
      </div>
      <div class="usecases__item">
        <h3 class="usecases__item-title">${n(`home.usecases.item.3.title`)}</h3>
        <p class="usecases__item-desc">
          ${n(`home.usecases.item.3.desc`)}
        </p>
      </div>
    </div>
  </div>
</section>
`,H=`
<section class="results" aria-labelledby="results-heading">
  ${F(`left`)}
  <div class="reveal">
    <div class="results__intro">
      <h2 id="results-heading" class="results__heading">${n(`home.results.heading`)}</h2>
      <p class="results__lead">
        ${n(`home.results.lead`)}
      </p>
    </div>
    <div class="results__accuracy">
      <p class="results__accuracy-number">${n(`home.results.accuracy.number`)}</p>
      <p class="results__accuracy-desc">
        ${n(`home.results.accuracy.desc`)}
      </p>
      <p class="results__accuracy-caveat">
        ${n(`home.results.accuracy.caveat`)}
      </p>
    </div>
    <div class="results__grid">
      <figure class="results__card">
        <div class="results__video-frame">
          <video
            class="results__video"
            data-autoplay-in-view
            muted
            loop
            playsinline
            preload="metadata"
            poster="${N}media/predict.jpg"
            aria-labelledby="results-title-0"
            aria-describedby="results-desc-0"
          >
            <source src="${N}media/predict.webm" type="video/webm" />
            <source src="${N}media/predict.mp4" type="video/mp4" />
          </video>
        </div>
        <figcaption>
          <h3 class="results__card-title" id="results-title-0">${n(`home.results.card.0.title`)}</h3>
          <p class="results__card-desc" id="results-desc-0">
            ${n(`home.results.card.0.desc`)}
          </p>
        </figcaption>
      </figure>
      <figure class="results__card">
        <div class="results__video-frame">
          <video
            class="results__video"
            data-autoplay-in-view
            muted
            loop
            playsinline
            preload="metadata"
            poster="${N}media/recognise.jpg"
            aria-labelledby="results-title-1"
            aria-describedby="results-desc-1"
          >
            <source src="${N}media/recognise.webm" type="video/webm" />
            <source src="${N}media/recognise.mp4" type="video/mp4" />
          </video>
        </div>
        <figcaption>
          <h3 class="results__card-title" id="results-title-1">${n(`home.results.card.1.title`)}</h3>
          <p class="results__card-desc" id="results-desc-1">
            ${n(`home.results.card.1.desc`)}
          </p>
        </figcaption>
      </figure>
    </div>
  </div>
</section>
`,U=`
<section class="impact" id="impact" aria-label="${n(`home.impact.ariaLabel`)}">
  <div class="line-carousel">
    <p class="line-carousel__line">
      ${n(`home.impact.line1`)}
    </p>
    <p class="line-carousel__line">
      ${n(`home.impact.line2`)}
    </p>
  </div>
</section>
`;`${F(`right`)}${n(`home.roadmap.heading`)}${n(`home.roadmap.item.0.title`)}${n(`home.roadmap.item.0.desc`)}${n(`home.roadmap.item.1.title`)}${n(`home.roadmap.item.1.desc`)}${n(`home.roadmap.item.2.title`)}${n(`home.roadmap.item.2.desc`)}`,`${n(`home.trust.heading`)}${n(`home.trust.lead`)}${n(`home.trust.item.0.title`)}${n(`home.trust.item.0.desc`)}${n(`home.trust.item.0.meta`)}${n(`home.trust.item.1.title`)}${n(`home.trust.item.1.desc`)}${n(`home.trust.item.2.title`)}${n(`home.trust.item.2.desc`)}`,`${L(`left`)}${n(`home.team.heading`)}${n(`home.team.member.0.name`)}${n(`home.team.member.0.role`)}${n(`home.team.member.0.bio`)}${n(`home.team.member.1.name`)}${n(`home.team.member.1.role`)}${n(`home.team.member.1.bio`)}${n(`home.team.member.2.name`)}${n(`home.team.member.2.role`)}${n(`home.team.member.2.bio`)}`;var W=`
<footer class="contact" id="pilot" aria-labelledby="contact-heading">
  <div class="contact__bg" aria-hidden="true"></div>
  <div class="contact__grain" aria-hidden="true"></div>
  <svg class="contact__wordmark" viewBox="0 0 81 24" aria-hidden="true">${P}</svg>
  <div class="reveal">
    <span class="visually-hidden">${n(`common.brand.name`)}</span>
    <div class="contact__content">
      <h2 id="contact-heading" class="contact__heading">${n(`home.contact.heading`)}</h2>
      <ul class="contact__asks">
        <li>${n(`home.contact.ask.0`)}</li>
        <li>${n(`home.contact.ask.1`)}</li>
      </ul>
      <a class="contact__cta" href="mailto:${n(`home.contact.email`)}">${n(`home.contact.email`)}</a>
      <nav class="contact__page-links" aria-label="${n(`common.nav.footerAriaLabel`)}">
        ${a()}
      </nav>
      <div class="contact__meta">
        <p class="contact__meta-copyright">${n(`home.contact.meta.copyright`)}</p>
        <p class="contact__meta-slogan">${n(`home.contact.meta.slogan`)}</p>
      </div>
    </div>
  </div>
</footer>
`;export{H as a,M as c,j as d,D as f,R as i,k as l,W as n,V as o,U as r,B as s,z as t,O as u};