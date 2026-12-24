import{$ as Jh,$n as xr,$t as cb,A as Ar,An as ne,B as F,Bn as rn,Cn as kn$1,Ct as Qt,D as $r,Dn as mI,Dt as Ru,E as $S,En as ly,Et as Rs,F as Bn$1,Fn as pI,Ft as VH,G as Fe,Gt as ZI,H as FI,Hn as st,Ht as Xj,In as pd,J as GS,Jn as we$1,K as Fw,L as Ct,Mn as oa,Mt as Tu,O as A,Ot as Se,P as Bf,Pn as p,Pt as V$,Q as J_,Qn as xg,Qt as cI,R as De$1,Rn as q,Rt as We,S as o,Sn as ke,St as Qr,Tn as le,Tt as Rr,U as F_,Ut as Yj,Vn as sI,Vt as Xh,W as Fb,Wn as tg,X as Hn$1,Xn as wt$1,Xt as bC,Y as Ge,Yn as wr,Yt as ay,Zn as xa,Zt as be,_ as T,_n as jS,an as dm,ar as l,at as Mn,b as we$2,bn as jr,cn as eg,ct as Mu,d as Ut,dn as fg,dt as Oe,en as cn,er as yr,et as K$,f as De$2,fn as g,g as Se$1,gt as PH,h as Pe,ht as P8,i as R,in as dg,ir as k,it as Kt,j as B,jn as ng,kn as my,kt as St,l as de,ln as eu,m as Oe$1,mn as hd,mt as P,nn as dI,nr as zh,nt as Kh,o as _,on as eI,p as Gt,pn as ge,q as G,qn as vC,qt as Zh,r as Q,rn as dd,rr as zn$1,rt as Kj,s as ae,sn as ee,st as Ms,tn as cy,tr as zS,u as k$1,un as fI,v as ht,vn as jf,wn as ld,wt as Re,xn as kU,xt as Qh,y as ut,z as Eb,zn as qh}from"./main-RT3M5H2F.js";import{a as lt,i as gn,n as bn,r as fe,t as Rt}from"./chunk-CQ4-FzP-.js";import{a as Qt$1,c as Xt,d as nn,f as qn$1,i as Qn$1,l as cn$1,m as xe,n as Ce,o as Se$2,p as ta,r as Gn$1,s as U,t as $n,u as ln}from"./chunk-DiXwmFae.js";import{i as z,t as T$1}from"./chunk-3CXNwHKb.js";var Z=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var Mt=(()=>{class n extends _{_elementRef=p(ne);_focusTrapFactory=p(kU);_config;_interactivityChecker=p(GS);_ngZone=p(P);_focusMonitor=p(dd);_renderer=p(kn$1);_changeDetectorRef=p(xg);_injector=p(q);_platform=p(Fe);_document=p(A);_portalOutlet;_focusTrapped=new B;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=p(Z,{optional:!0})||new Z,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let t=this._ariaLabelledByQueue.indexOf(e);t>-1&&(this._ariaLabelledByQueue.splice(t,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),t}attachTemplatePortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),t}attachDomPortal=e=>{this._portalOutlet.hasAttached();let t=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),t};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,t){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let i=()=>{a(),m(),e.removeAttribute(`tabindex`)},a=this._renderer.listen(e,`blur`,i),m=this._renderer.listen(e,`mousedown`,i)})),e.focus(t)}_focusByCssSelector(e,t){let i=this._elementRef.nativeElement.querySelector(e);i&&this._forceFocus(i,t)}_trapFocus(e){this._isDestroyed||eu(()=>{let t=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||t.focus(e);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,e);break;default:this._focusByCssSelector(this._config.autoFocus,e)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,t=null;if(typeof e==`string`?t=this._document.querySelector(e):typeof e==`boolean`?t=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(t=e),this._config.restoreFocus&&t&&typeof t.focus==`function`){let i=zS(),a=this._elementRef.nativeElement;(!i||i===this._document.body||i===a||a.contains(i))&&(this._focusMonitor?(this._focusMonitor.focusVia(t,this._closeInteractionType),this._closeInteractionType=null):t.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,t=zS();return e===t||e.contains(t)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=zS()))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){function e(t,i){}return ge({type:n,selectors:[[`cdk-dialog-container`]],viewQuery:function(i,a){if(i&1&&eg(ae,7),i&2){let m;dI(m=fI())&&(a._portalOutlet=m.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(i,a){i&2&&Kt(`id`,a._config.id||null)(`role`,a._config.role)(`aria-modal`,a._config.ariaModal)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null)},features:[Bn$1],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&zh(0,e,0,0,`ng-template`,0)},dependencies:[ae],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var ie=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new B;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(r,e){this.overlayRef=r,this.config=e,this.disableClose=e.disableClose,this.backdropClick=r.backdropClick(),this.keydownEvents=r.keydownEvents(),this.outsidePointerEvents=r.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(t=>{t.keyCode===27&&!this.disableClose&&!Eb(t)&&(t.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=r.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(r,e){if(this._canClose(r)){let t=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),t.next(r),t.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(r=``,e=``){return this.overlayRef.updateSize({width:r,height:e}),this}addPanelClass(r){return this.overlayRef.addPanelClass(r),this}removePanelClass(r){return this.overlayRef.removePanelClass(r),this}_canClose(r){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(r,e,this.componentInstance))}};var yi=new g(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let n=p(q);return()=>Xt(n)}});var vi=new g(`DialogData`);var Si=new g(`DefaultDialogConfig`);function Ci(n){let r=we$1(n),e=new le;return{valueSignal:r,get value(){return r()},change:e,ngOnDestroy(){e.complete()}}}var Nt=(()=>{class n{_injector=p(q);_defaultOptions=p(Si,{optional:!0});_parentDialog=p(n,{optional:!0,skipSelf:!0});_overlayContainer=p(Qt$1);_idGenerator=p(hd);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new B;_afterOpenedAtThisLevel=new B;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=p(yi);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=ay(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(xa(void 0)));open(e,t){let i=this._defaultOptions||new Z;t=k(k({},i),t),t.id=t.id||this._idGenerator.getId(`cdk-dialog-`),t.id&&this.getDialogById(t.id);let a=this._getOverlayConfig(t),m=Se$2(this._injector,a),f=new ie(m,t),C=this._attachContainer(m,f,t);if(f.containerInstance=C,!this.openDialogs.length){let L=this._overlayContainer.getContainerElement();C._focusTrapped?C._focusTrapped.pipe(cn(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(L)}):this._hideNonDialogContentFromAssistiveTechnology(L)}return this._attachDialogContent(e,f,C,t),this.openDialogs.push(f),f.closed.subscribe(()=>this._removeOpenDialog(f,!0)),this.afterOpened.next(f),f}closeAll(){wt(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){wt(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),wt(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let t=new U({positionStrategy:e.positionStrategy||Ce().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(t.backdropClass=e.backdropClass),t}_attachContainer(e,t,i){let a=i.injector||i.viewContainerRef?.injector,m=[{provide:Z,useValue:i},{provide:ie,useValue:t},{provide:xe,useValue:e}],f;i.container?typeof i.container==`function`?f=i.container:(f=i.container.type,m.push(...i.container.providers(i))):f=Mt;let C=new R(f,i.viewContainerRef,q.create({parent:a||this._injector,providers:m}));return e.attach(C).instance}_attachDialogContent(e,t,i,a){if(e instanceof wr){let m=this._createInjector(a,t,i,void 0),f={$implicit:a.data,dialogRef:t};a.templateContext&&(f=k(k({},f),typeof a.templateContext==`function`?a.templateContext():a.templateContext)),i.attachTemplatePortal(new k$1(e,null,f,m))}else{let m=this._createInjector(a,t,i,this._injector),f=i.attachComponentPortal(new R(e,a.viewContainerRef,m,null,a.bindings));t.componentRef=f,t.componentInstance=f.instance}}_createInjector(e,t,i,a){let m=e.injector||e.viewContainerRef?.injector,f=[{provide:vi,useValue:e.data},{provide:ie,useValue:t}];return e.providers&&(typeof e.providers==`function`?f.push(...e.providers(t,e,i)):f.push(...e.providers)),e.direction&&(!m||!m.get(cb,null,{optional:!0}))&&f.push({provide:cb,useValue:Ci(e.direction)}),q.create({parent:m||a,providers:f})}_removeOpenDialog(e,t){let i=this.openDialogs.indexOf(e);i>-1&&(this.openDialogs.splice(i,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,m)=>{a?m.setAttribute(`aria-hidden`,a):m.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),t&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){let t=e;if(!t.parentElement){let i=ld(e)?.host;i&&(t=i)}if(t.parentElement){let i=t.parentElement.children;for(let a=i.length-1;a>-1;a--){let m=i[a];m!==t&&m.nodeName!==`SCRIPT`&&m.nodeName!==`STYLE`&&!m.hasAttribute(`aria-live`)&&!m.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(m,m.getAttribute(`aria-hidden`)),m.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(t){return new(t||n)};static ɵprov=F({token:n,factory:n.ɵfac})}return n})();function wt(n,r){let e=n.length;for(;e--;)r(n[e])}var Tn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Re({type:n});static ɵinj=De$1({providers:[Nt],imports:[nn,de,de]})}return n})();var et=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var Xe=`mdc-dialog--open`;var kn=`mdc-dialog--opening`;var In=`mdc-dialog--closing`;var wi=150;var Mi=75;var Ni=(()=>{class n extends Mt{_animationStateChanged=new le;_animationsEnabled=!jr();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Rn(this._config.enterAnimationDuration)??wi:0;_exitAnimationDuration=this._animationsEnabled?Rn(this._config.exitAnimationDuration)??Mi:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(An,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(kn,Xe)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Xe),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){if(this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),!this._animationsEnabled){this._hostElement.classList.remove(Xe),Promise.resolve().then(()=>this._finishDialogClose());return}this._hostElement.style.setProperty(An,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>{let e=this._hostElement.classList;e.remove(Xe),e.add(In)}),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(kn,In)}_waitForAnimationToComplete(e,t){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(t,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let t=super.attachComponentPortal(e);return t.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),t}static ɵfac=(()=>{let e;return function(i){return(e||(e=dm(n)))(i||n)}})();static ɵcmp=(function(){function e(t,i){}return ge({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(i,a){i&2&&(Qh(`id`,a._config.id),Kt(`aria-modal`,a._config.ariaModal)(`role`,a._config.role)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null),We(`_mat-animation-noopable`,!a._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,a._actionSectionCount>0))},features:[Bn$1],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&(Ms(0,`div`,0)(1,`div`,1),zh(2,e,0,0,`ng-template`,2),Tu()())},dependencies:[ae],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var An=`--mat-dialog-transition-duration`;function Rn(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?pd(n.substring(0,n.length-2)):n.endsWith(`s`)?pd(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var Je=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(Je||{});var re=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new $r(1);_beforeClosed=new $r(1);_result;_closeFallbackTimeout;_state=Je.OPEN;_closeInteractionType;constructor(r,e,t){this._ref=r,this._config=e,this._containerInstance=t,this.disableClose=e.disableClose,this.id=r.id,r.addPanelClass(`mat-mdc-dialog-panel`),t._animationStateChanged.pipe(Se(i=>i.state===`opened`),cn(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),t._animationStateChanged.pipe(Se(i=>i.state===`closed`),cn(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),r.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),cy(this.backdropClick(),this.keydownEvents().pipe(Se(i=>i.keyCode===27&&!this.disableClose&&!Eb(i)))).subscribe(i=>{this.disableClose||(i.preventDefault(),On(this,i.type===`keydown`?`keyboard`:`mouse`))})}close(r){let e=this._config.closePredicate;e&&!e(r,this._config,this.componentInstance)||(this._result=r,this._containerInstance._animationStateChanged.pipe(Se(t=>t.state===`closing`),cn(1)).subscribe(t=>{this._beforeClosed.next(r),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),t.totalTime+100)}),this._state=Je.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(r){let e=this._ref.config.positionStrategy;return r&&(r.left||r.right)?r.left?e.left(r.left):e.right(r.right):e.centerHorizontally(),r&&(r.top||r.bottom)?r.top?e.top(r.top):e.bottom(r.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(r=``,e=``){return this._ref.updateSize(r,e),this}addPanelClass(r){return this._ref.addPanelClass(r),this}removePanelClass(r){return this._ref.removePanelClass(r),this}getState(){return this._state}_finishDialogClose(){this._state=Je.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function On(n,r,e){return n._closeInteractionType=r,n.close(e)}var Et=new g(`MatMdcDialogData`);var Ei=new g(`mat-mdc-dialog-default-options`);var Di=new g(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p(q);return()=>Xt(n)}});var we=(()=>{class n{_defaultOptions=p(Ei,{optional:!0});_scrollStrategy=p(Di);_parentDialog=p(n,{optional:!0,skipSelf:!0});_idGenerator=p(hd);_injector=p(q);_dialog=p(Nt);_animationsDisabled=jr();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new B;_afterOpenedAtThisLevel=new B;dialogConfigClass=et;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=ay(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(xa(void 0)));constructor(){this._dialogRefConstructor=re,this._dialogContainerType=Ni,this._dialogDataToken=Et}open(e,t){let i;t=k(k({},this._defaultOptions||new et),t),t.id=t.id||this._idGenerator.getId(`mat-mdc-dialog-`),t.scrollStrategy=t.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(e,l(k({},t),{positionStrategy:Ce(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||t.enterAnimationDuration?.toLocaleString()===`0`||t.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:t},{provide:Z,useValue:t}]},templateContext:()=>({dialogRef:i}),providers:(m,f,C)=>(i=new this._dialogRefConstructor(m,t,C),i.updatePosition(t?.position),[{provide:this._dialogContainerType,useValue:C},{provide:this._dialogDataToken,useValue:f.data},{provide:this._dialogRefConstructor,useValue:i},{provide:ie,useValue:null}])}));return i.componentRef=a.componentRef,i.componentInstance=a.componentInstance,this.openDialogs.push(i),this.afterOpened.next(i),i.afterClosed().subscribe(()=>{let m=this.openDialogs.indexOf(i);m>-1&&(this.openDialogs.splice(m,1),this.openDialogs.length||this._getAfterAllClosed().next())}),i}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let t=e.length;for(;t--;)e[t].close()}static ɵfac=function(t){return new(t||n)};static ɵprov=F({token:n,factory:n.ɵfac})}return n})();var Pn=(()=>{class n{dialogRef=p(re,{optional:!0});_elementRef=p(ne);_dialog=p(we);ariaLabel;type=`button`;dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=Hn(this._elementRef,this._dialog.openDialogs))}ngOnChanges(e){let t=e._matDialogClose;t&&(this.dialogResult=t.currentValue)}_onButtonClick(e){this._elementRef.nativeElement.getAttribute(`aria-disabled`)!==`true`&&On(this.dialogRef,e.screenX===0&&e.screenY===0?`keyboard`:`mouse`,this.dialogResult)}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[``,`mat-dialog-close`,``],[``,`matDialogClose`,``]],hostVars:2,hostBindings:function(t,i){t&1&&Xh(`click`,function(m){return i._onButtonClick(m)}),t&2&&Kt(`aria-label`,i.ariaLabel||null)(`type`,i.type)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],type:`type`,dialogResult:[0,`mat-dialog-close`,`dialogResult`],_matDialogClose:[0,`matDialogClose`,`_matDialogClose`]},exportAs:[`matDialogClose`],features:[Rs]})}return n})();var Ln=(()=>{class n{_dialogRef=p(re,{optional:!0});_elementRef=p(ne);_dialog=p(we);ngOnInit(){this._dialogRef||(this._dialogRef=Hn(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n})}return n})();var zn=(()=>{class n extends Ln{id=p(hd).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let e;return function(i){return(e||(e=dm(n)))(i||n)}})();static ɵdir=be({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(t,i){t&2&&Qh(`id`,i.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[Bn$1]})}return n})();var Vn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[F_([Q])]})}return n})();var Bn=(()=>{class n extends Ln{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let e;return function(i){return(e||(e=dm(n)))(i||n)}})();static ɵdir=be({type:n,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(t,i){t&2&&We(`mat-mdc-dialog-actions-align-start`,i.align===`start`)(`mat-mdc-dialog-actions-align-center`,i.align===`center`)(`mat-mdc-dialog-actions-align-end`,i.align===`end`)},inputs:{align:`align`},features:[Bn$1]})}return n})();function Hn(n,r){let e=n.nativeElement.parentElement;for(;e&&!e.classList.contains(`mat-mdc-dialog-container`);)e=e.parentElement;return e?r.find(t=>t.id===e.id):null}var jn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Re({type:n});static ɵinj=De$1({providers:[we],imports:[Tn,nn,oa]})}return n})();var qn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(t,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})();var Ti={passive:!0};var Kn=(()=>{class n{_platform=p(Fe);_ngZone=p(P);_renderer=p(Ge).createRenderer(null,null);_styleLoader=p(zn$1);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return rn;this._styleLoader.load(qn);let t=st(e),i=this._monitoredElements.get(t);if(i)return i.subject;let a=new B,m=`cdk-text-field-autofilled`,f=L=>{L.animationName===`cdk-text-field-autofill-start`&&!t.classList.contains(m)?(t.classList.add(m),this._ngZone.run(()=>a.next({target:L.target,isAutofilled:!0}))):L.animationName===`cdk-text-field-autofill-end`&&t.classList.contains(m)&&(t.classList.remove(m),this._ngZone.run(()=>a.next({target:L.target,isAutofilled:!1})))},C=this._ngZone.runOutsideAngular(()=>(t.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(t,`animationstart`,f,Ti)));return this._monitoredElements.set(t,{subject:a,unlisten:C}),a}stopMonitoring(e){let t=st(e),i=this._monitoredElements.get(t);i&&(i.unlisten(),i.subject.complete(),t.classList.remove(`cdk-text-field-autofill-monitored`),t.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static ɵfac=function(t){return new(t||n)};static ɵprov=F({token:n,factory:n.ɵfac})}return n})();var Gn=(()=>{class n{_elementRef=p(ne);_platform=p(Fe);_ngZone=p(P);_renderer=p(kn$1);_resizeEvents=new B;_previousValue;_initialHeight;_destroyed=new B;_listenerCleanups;_minRows;_maxRows;_enabled=!0;_previousMinRows=-1;_textareaElement;get minRows(){return this._minRows}set minRows(e){this._minRows=pd(e),this._setMinHeight()}get maxRows(){return this._maxRows}set maxRows(e){this._maxRows=pd(e),this._setMaxHeight()}get enabled(){return this._enabled}set enabled(e){this._enabled!==e&&((this._enabled=e)?this.resizeToFitContent(!0):this.reset())}get placeholder(){return this._textareaElement.placeholder}set placeholder(e){this._cachedPlaceholderHeight=void 0,e?this._textareaElement.setAttribute(`placeholder`,e):this._textareaElement.removeAttribute(`placeholder`),this._cacheTextareaPlaceholderHeight()}_cachedLineHeight;_cachedPlaceholderHeight;_document=p(A);_hasFocus=!1;_isViewInited=!1;constructor(){p(zn$1).load(qn),this._textareaElement=this._elementRef.nativeElement}_setMinHeight(){let e=this.minRows&&this._cachedLineHeight?`${this.minRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.minHeight=e)}_setMaxHeight(){let e=this.maxRows&&this._cachedLineHeight?`${this.maxRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.maxHeight=e)}ngAfterViewInit(){this._platform.isBrowser&&(this._initialHeight=this._textareaElement.style.height,this.resizeToFitContent(),this._ngZone.runOutsideAngular(()=>{this._listenerCleanups=[this._renderer.listen(`window`,`resize`,()=>this._resizeEvents.next()),this._renderer.listen(this._textareaElement,`focus`,this._handleFocusEvent),this._renderer.listen(this._textareaElement,`blur`,this._handleFocusEvent)],this._resizeEvents.pipe(ly(16)).subscribe(()=>{this._cachedLineHeight=this._cachedPlaceholderHeight=void 0,this.resizeToFitContent(!0)})}),this._isViewInited=!0,this.resizeToFitContent(!0))}ngOnDestroy(){this._listenerCleanups?.forEach(e=>e()),this._resizeEvents.complete(),this._destroyed.next(),this._destroyed.complete()}_cacheTextareaLineHeight(){if(this._cachedLineHeight||!this._textareaElement.parentNode)return;let e=this._textareaElement.cloneNode(!1),t=e.style;e.rows=1,t.position=`absolute`,t.visibility=`hidden`,t.border=`none`,t.padding=`0`,t.height=``,t.minHeight=``,t.maxHeight=``,t.top=t.bottom=t.left=t.right=`auto`,t.overflow=`hidden`,this._textareaElement.parentNode.appendChild(e),this._cachedLineHeight=e.clientHeight,e.remove(),this._setMinHeight(),this._setMaxHeight()}_measureScrollHeight(){let e=this._textareaElement,t=e.style.marginBottom||``,i=this._platform.FIREFOX,a=this._hasFocus,m=i?`cdk-textarea-autosize-measuring-firefox`:`cdk-textarea-autosize-measuring`;a&&(e.style.marginBottom=`${e.clientHeight}px`),e.classList.add(m);let f=e.scrollHeight-4;return e.classList.remove(m),a&&(e.style.marginBottom=t),f}_cacheTextareaPlaceholderHeight(){if(!this._isViewInited||this._cachedPlaceholderHeight!=null)return;if(!this.placeholder){this._cachedPlaceholderHeight=0;return}let e=this._textareaElement.value;this._textareaElement.value=this._textareaElement.placeholder,this._cachedPlaceholderHeight=this._measureScrollHeight(),this._textareaElement.value=e}_handleFocusEvent=e=>{this._hasFocus=e.type===`focus`};ngDoCheck(){this._platform.isBrowser&&this.resizeToFitContent()}resizeToFitContent(e=!1){if(!this._enabled||(this._cacheTextareaLineHeight(),this._cacheTextareaPlaceholderHeight(),!this._cachedLineHeight))return;let t=this._elementRef.nativeElement,i=t.value;if(!e&&this._minRows===this._previousMinRows&&i===this._previousValue)return;let a=this._measureScrollHeight(),m=Math.max(a,this._cachedPlaceholderHeight||0);t.style.height=`${m}px`,this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame<`u`?requestAnimationFrame(()=>this._scrollToCaretPosition(t)):setTimeout(()=>this._scrollToCaretPosition(t))}),this._previousValue=i,this._previousMinRows=this._minRows}reset(){this._initialHeight!==void 0&&(this._textareaElement.style.height=this._initialHeight)}_noopInputHandler(){}_scrollToCaretPosition(e){let{selectionStart:t,selectionEnd:i}=e;!this._destroyed.isStopped&&this._hasFocus&&e.setSelectionRange(t,i)}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`textarea`,`cdkTextareaAutosize`,``]],hostAttrs:[`rows`,`1`,1,`cdk-textarea-autosize`],hostBindings:function(t,i){t&1&&Xh(`input`,function(){return i._noopInputHandler()})},inputs:{minRows:[0,`cdkAutosizeMinRows`,`minRows`],maxRows:[0,`cdkAutosizeMaxRows`,`maxRows`],enabled:[2,`cdkTextareaAutosize`,`enabled`,ke],placeholder:`placeholder`},exportAs:[`cdkTextareaAutosize`]})}return n})();var tt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Re({type:n});static ɵinj=De$1({})}return n})();var Wn=Symbol(`FIELD_TREE`);function Me(n){return typeof n==`function`&&n[Wn]===!0}var Yn=new g(``);var Ne=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`mat-label`]]})}return n})();var Ii=new g(`MatError`);var Ee=(()=>{class n{align=`start`;id=p(hd).getId(`mat-mdc-hint-`);static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(t,i){t&2&&(Qh(`id`,i.id),Kt(`align`,null),We(`mat-mdc-form-field-hint-end`,i.align===`end`))},inputs:{align:`align`,id:`id`}})}return n})();var Ai=new g(`MatPrefix`);var Ri=new g(`MatSuffix`);var ni=new g(`FloatingLabelParent`);var Qn=(()=>{class n{_elementRef=p(ne);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=p(Gt);_ngZone=p(P);_parent=p(ni);_resizeSubscription=new ee;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Oi(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(t,i){t&2&&We(`mdc-floating-label--float-above`,i.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return n})();function Oi(n){let r=n;if(r.offsetParent!==null)return r.scrollWidth;let e=r.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var Zn=`mdc-line-ripple--active`;var nt=`mdc-line-ripple--deactivating`;var Xn=(()=>{class n{_elementRef=p(ne);_cleanupTransitionEnd;constructor(){let e=p(P),t=p(kn$1);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(nt),e.add(Zn)}deactivate(){this._elementRef.nativeElement.classList.add(nt)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,i=t.contains(nt);e.propertyName===`opacity`&&i&&t.remove(Zn,nt)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return n})();var Jn=(()=>{class n{_elementRef=p(ne);_ngZone=p(P);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(`.mdc-floating-label`);t?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(t.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width=``:t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`notch`];return ge({type:n,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(a,m){if(a&1&&eg(e,5),a&2){let f;dI(f=fI())&&(m._notch=f.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(a,m){a&2&&We(`mdc-notched-outline--notched`,m.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(a,m){a&1&&(Qt(),Ct(0,`div`,1),wt$1(1,`div`,2,0),Oe(3),St(),Ct(4,`div`,3))},encapsulation:2})})()}return n})();var Dt=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n})}return n})();var Ft=new g(`MatFormField`);var Pi=new g(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var ei=`fill`;var Li=`auto`;var ti=`fixed`;var zi=`translateY(-50%)`;var it=(()=>{class n{_elementRef=p(ne);_changeDetectorRef=p(xg);_platform=p(Fe);_idGenerator=p(hd);_ngZone=p(P);_defaults=p(Pi,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Mn(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Yj(`iconPrefixContainer`);_textPrefixContainerSignal=Yj(`textPrefixContainer`);_iconSuffixContainerSignal=Yj(`iconSuffixContainer`);_textSuffixContainerSignal=Yj(`textSuffixContainer`);_prefixSuffixContainers=Hn$1(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Kj(Ne);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=K$(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Li}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||ei;this._appearanceSignal.set(t)}_appearanceSignal=we$1(ei);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||ti}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||ti}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new B;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=jr();constructor(){let e=this._defaults,t=p(cb);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),yr(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=Me(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!Me(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Hn$1(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let t=this._control,i=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(i+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(i+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges?.pipe(xa([void 0,void 0]),G(()=>[this._unwrapMaybeSignal(t.errorState),t.userAriaDescribedBy]),my(),Se(([[a,m],[f,C]])=>a!==f||m!==C)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&!Me(t.ngField)&&(this._valueChanges=t.ngControl.valueChanges.pipe(Qr(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),cy(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){Xj({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Hn$1(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let t=this._control?.ngField||this._control?.ngControl;if(!t)return!1;if(Me(t)){let i=t();return e===`valid`?i.valid():e===`dirty`?i.dirty():e===`touched`?i.touched():e===`pending`?i.pending():e===`untouched`?!i.touched():e===`pristine`?!i.dirty():e===`invalid`?!i.valid():!1}else{let i=t;return e===`valid`?i.valid:e===`dirty`?i.dirty:e===`touched`?i.touched:e===`pending`?i.pending:e===`untouched`?i.untouched:e===`pristine`?i.pristine:e===`invalid`?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let a=this._hintChildren?this._hintChildren.find(f=>f.align===`start`):null,m=this._hintChildren?this._hintChildren.find(f=>f.align===`end`):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),m&&e.push(m.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let t=this._control.describedByIds,i;if(t){let a=this._describedByIds||e;i=e.concat(t.filter(m=>m&&!a.includes(m)))}else i=e;this._control.setDescribedByIds(i),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,m=e?.getBoundingClientRect().width??0,f=t?.getBoundingClientRect().width??0,C=i?.getBoundingClientRect().width??0,L=a?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${zi} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${m+f}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,m+f+C+L]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,i]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],t=[`textPrefixContainer`],i=[`iconSuffixContainer`],a=[`textSuffixContainer`],m=[`textField`],f=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],C=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function L(p,g){p&1&&Zh(0,`span`,21)}function ot(p,g){if(p&1&&(Ms(0,`label`,20),Oe(1,1),Ar(2,L,1,0,`span`,21),Tu()),p&2){let l=cI(2);qh(`floating`,l._shouldLabelFloat())(`monitorResize`,l._hasOutline())(`id`,l._labelId),Kt(`for`,l._control.disableAutomaticLabeling?null:l._control.id),xr(2),Rr(!l.hideRequiredMarker&&l._unwrapMaybeSignal(l._control.required)?2:-1)}}function lt(p,g){if(p&1&&Ar(0,ot,3,5,`label`,20),p&2){let l=cI();Rr(l._hasFloatingLabel()?0:-1)}}function Tt(p,g){p&1&&Zh(0,`div`,7)}function dt(p,g){}function st(p,g){if(p&1&&zh(0,dt,0,0,`ng-template`,13),p&2){cI(2);let l=mI(1);qh(`ngTemplateOutlet`,l)}}function ct(p,g){if(p&1&&(Ms(0,`div`,9),Ar(1,st,1,1,null,13),Tu()),p&2){let l=cI();qh(`matFormFieldNotchedOutlineOpen`,l._shouldLabelFloat()),xr(),Rr(l._forceDisplayInfixLabel()?-1:1)}}function si(p,g){p&1&&(Ms(0,`div`,10,2),Oe(2,2),Tu())}function ci(p,g){p&1&&(Ms(0,`div`,11,3),Oe(2,3),Tu())}function mi(p,g){}function fi(p,g){if(p&1&&zh(0,mi,0,0,`ng-template`,13),p&2){cI();let l=mI(1);qh(`ngTemplateOutlet`,l)}}function ui(p,g){p&1&&(Ms(0,`div`,14,4),Oe(2,4),Tu())}function pi(p,g){p&1&&(Ms(0,`div`,15,5),Oe(2,5),Tu())}function hi(p,g){p&1&&Zh(0,`div`,16)}function gi(p,g){p&1&&(Ms(0,`div`,18),Oe(1,6),Tu())}function bi(p,g){if(p&1&&(Ms(0,`mat-hint`,22),FI(1),Tu()),p&2){let l=cI(2);qh(`id`,l._hintLabelId),xr(),dg(l.hintLabel)}}function _i(p,g){if(p&1&&(Ms(0,`div`,19),Ar(1,bi,2,2,`mat-hint`,22),Oe(2,7),Zh(3,`div`,23),Oe(4,8),Tu()),p&2){let l=cI();xr(),Rr(l.hintLabel?1:-1)}}return ge({type:n,selectors:[[`mat-form-field`]],contentQueries:function(g,l,b){if(g&1&&(tg(b,l._labelChild,Ne,5),Jh(b,Dt,5)(b,Ai,5)(b,Ri,5)(b,Ii,5)(b,Ee,5)),g&2){pI();let k;dI(k=fI())&&(l._formFieldControl=k.first),dI(k=fI())&&(l._prefixChildren=k),dI(k=fI())&&(l._suffixChildren=k),dI(k=fI())&&(l._errorChildren=k),dI(k=fI())&&(l._hintChildren=k)}},viewQuery:function(g,l){if(g&1&&(ng(l._iconPrefixContainerSignal,e,5)(l._textPrefixContainerSignal,t,5)(l._iconSuffixContainerSignal,i,5)(l._textSuffixContainerSignal,a,5),eg(m,5)(e,5)(t,5)(i,5)(a,5)(Qn,5)(Jn,5)(Xn,5)),g&2){pI(4);let b;dI(b=fI())&&(l._textField=b.first),dI(b=fI())&&(l._iconPrefixContainer=b.first),dI(b=fI())&&(l._textPrefixContainer=b.first),dI(b=fI())&&(l._iconSuffixContainer=b.first),dI(b=fI())&&(l._textSuffixContainer=b.first),dI(b=fI())&&(l._floatingLabel=b.first),dI(b=fI())&&(l._notchedOutline=b.first),dI(b=fI())&&(l._lineRipple=b.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(g,l){g&2&&We(`mat-mdc-form-field-label-always-float`,l._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,l._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,l._hasIconSuffix)(`mat-form-field-invalid`,l._unwrapMaybeSignal(l._control.errorState))(`mat-form-field-disabled`,l._unwrapMaybeSignal(l._control.disabled))(`mat-form-field-autofilled`,l._unwrapMaybeSignal(l._control.autofilled))(`mat-form-field-appearance-fill`,l.appearance==`fill`)(`mat-form-field-appearance-outline`,l.appearance==`outline`)(`mat-form-field-hide-placeholder`,l._hasFloatingLabel()&&!l._shouldLabelFloat())(`mat-primary`,l.color!==`accent`&&l.color!==`warn`)(`mat-accent`,l.color===`accent`)(`mat-warn`,l.color===`warn`)(`ng-untouched`,l._shouldForward(`untouched`))(`ng-touched`,l._shouldForward(`touched`))(`ng-pristine`,l._shouldForward(`pristine`))(`ng-dirty`,l._shouldForward(`dirty`))(`ng-valid`,l._shouldForward(`valid`))(`ng-invalid`,l._shouldForward(`invalid`))(`ng-pending`,l._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[Ru([{provide:Ft,useExisting:n},{provide:ni,useExisting:n}])],ngContentSelectors:C,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(g,l){if(g&1&&(Qt(f),zh(0,lt,1,1,`ng-template`,null,0,ZI),Ms(2,`div`,6,1),Xh(`click`,function(k){return l._control.onContainerClick(k)}),Ar(4,Tt,1,0,`div`,7),Ms(5,`div`,8),Ar(6,ct,2,2,`div`,9),Ar(7,si,3,0,`div`,10),Ar(8,ci,3,0,`div`,11),Ms(9,`div`,12),Ar(10,fi,1,1,null,13),Oe(11),Tu(),Ar(12,ui,3,0,`div`,14),Ar(13,pi,3,0,`div`,15),Tu(),Ar(14,hi,1,0,`div`,16),Tu(),Ms(15,`div`,17),Ar(16,gi,2,0,`div`,18)(17,_i,5,1,`div`,19),Tu()),g&2){let b,k=l._unwrapMaybeSignal(l._control.disabled);xr(2),We(`mdc-text-field--filled`,!l._hasOutline())(`mdc-text-field--outlined`,l._hasOutline())(`mdc-text-field--no-label`,!l._hasFloatingLabel())(`mdc-text-field--disabled`,k)(`mdc-text-field--invalid`,l._unwrapMaybeSignal(l._control.errorState)),xr(2),Rr(!l._hasOutline()&&!k?4:-1),xr(2),Rr(l._hasOutline()?6:-1),xr(),Rr(l._hasIconPrefix?7:-1),xr(),Rr(l._hasTextPrefix?8:-1),xr(2),Rr(!l._hasOutline()||l._forceDisplayInfixLabel()?10:-1),xr(2),Rr(l._hasTextSuffix?12:-1),xr(),Rr(l._hasIconSuffix?13:-1),xr(),Rr(l._hasOutline()?-1:14),xr(),We(`mat-mdc-form-field-subscript-dynamic-size`,l.subscriptSizing===`dynamic`);let xi=l._getSubscriptMessageType();xr(),Rr((b=xi)===`error`?16:b===`hint`?17:-1)}},dependencies:[Qn,Jn,Fw,Xn,Ee],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var De=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Re({type:n});static ɵinj=De$1({imports:[it,oa]})}return n})();var ii=new g(`MAT_INPUT_VALUE_ACCESSOR`);var ri=(()=>{class n{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}isSignalErrorState(e){if(!e)return!1;let t=e().invalid(),i=e().touched();return t&&i}static ɵfac=function(t){return new(t||n)};static ɵprov=F({token:n,factory:n.ɵfac})}return n})();var rt=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(r,e,t,i,a){this._defaultMatcher=r,this._parentFormGroup=t,this._parentForm=i,this._stateChanges=a,e?Mn(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let r=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==r&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(r){if(this.formField&&r?.isSignalErrorState)return r.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,t=this.ngControl?this.ngControl.control:null;return r?.isErrorState(t,e)??!1}};var Bi=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var Hi=new g(`MAT_INPUT_CONFIG`);var ai=(()=>{class n{_elementRef=p(ne);_platform=p(Fe);ngControl=p(lt,{optional:!0,self:!0});_autofillMonitor=p(Kn);_ngZone=p(P);_formField=p(Ft,{optional:!0});_renderer=p(kn$1);_uid=p(hd).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=p(Hi,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new B;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=K$(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(fe.required)??!1}set required(e){this._required=K$(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&V$().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=K$(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>V$().has(e));constructor(){let e=p(gn,{optional:!0}),t=p(bn,{optional:!0}),i=p(ri),a=p(ii,{optional:!0,self:!0}),m=p(Yn,{optional:!0,self:!0}),f=this._elementRef.nativeElement,C=f.nodeName.toLowerCase();a?Mn(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=f,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(f,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new rt(i,m||this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=C===`select`,this._isTextarea=C===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=f.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&yr(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type===`number`?(t.type=`text`,t.setSelectionRange(0,0),t.type=`number`):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute(`placeholder`,e):t.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Bi.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(t){return new(t||n)};static ɵdir=be({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(t,i){t&1&&Xh(`focus`,function(){return i._focusChanged(!0)})(`blur`,function(){return i._focusChanged(!1)})(`input`,function(){return i._onInput()}),t&2&&(Qh(`id`,i.id)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),Kt(`name`,i.name||null)(`readonly`,i._getReadonlyAttribute())(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null)(`aria-invalid`,i.empty&&i.required?null:i.errorState)(`aria-required`,i.required)(`id`,i.id),We(`mat-input-server`,i._isServer)(`mat-mdc-form-field-textarea-control`,i._isInFormField&&i._isTextarea)(`mat-mdc-form-field-input-control`,i._isInFormField)(`mat-mdc-input-disabled-interactive`,i.disabledInteractive)(`mdc-text-field__input`,i._isInFormField)(`mat-mdc-native-select-inline`,i._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ke]},exportAs:[`matInput`],features:[Ru([{provide:Dt,useExisting:n}]),Rs]})}return n})();var oi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Re({type:n});static ɵinj=De$1({imports:[De,De,tt,oa]})}return n})();function Ui(n,r){if(n&1){let e=sI();Ms(0,`section`,10)(1,`h3`,22),FI(2),Tu(),Ms(3,`p`,23),FI(4),Tu(),Ms(5,`button`,24),Xh(`click`,function(){jf(e);let i=cI();return Bf(i.useSummary())}),FI(6),Tu()()}if(n&2){let e=cI();xr(2),dg(e.copy().summaryTitle),xr(2),dg(e.summary()),xr(2),dg(e.copy().useSummary)}}var at=class n{data=p(Et);dialogRef=p(re);caseFile=p(o);drafts=p(T);snackBar=p(ta);i18n=p(Fb);copy=this.i18n.copy;bodyLimit=Oe$1;noteLimit=Pe;passport=this.caseFile.passport();scenario=this.caseFile.scenario();lang=this.i18n.locale();section=we$2(this.passport,this.scenario,this.lang).sections.find(r=>r.id===this.data.sectionId);saved=this.drafts.get(this.passport,this.scenario,this.lang).get(this.section.id);body=we$1(this.saved?.body??this.section.text);note=we$1(this.saved?.note??``);summary=we$1(``);status=we$1(``);edited=Hn$1(()=>this.body()!==this.section.text);onBody(r){this.body.set(r.target.value),this.summary.set(``)}onNote(r){this.note.set(r.target.value)}summarize(){let r=ht(this.body(),this.lang);this.summary.set(r),this.status.set(r?this.copy().summaryStatus:this.copy().summaryEmpty)}useSummary(){this.body.set(this.summary()),this.summary.set(``),this.persist(this.copy().savedStatus)}regenerate(){this.body.set(this.section.text),this.summary.set(``),this.persist(this.copy().regeneratedStatus)}save(){let r=this.persist(this.copy().savedStatus);this.snackBar.open(r,void 0,{duration:3e3,direction:this.i18n.dir()}),this.dialogRef.close(!0)}persist(r){let e=this.body()===this.section.text?null:this.body(),i=this.drafts.save(this.passport,this.scenario,this.lang,this.section.id,{body:e,note:this.note()})?r:this.copy().sessionOnly;return this.status.set(i),i}static ɵfac=function(e){return new(e||n)};static ɵcmp=ge({type:n,selectors:[[`app-section-editor`]],decls:39,vars:20,consts:[[1,`editor__bar`],[`mat-dialog-title`,``,`id`,`report-editor-title`],[`mat-icon-button`,``,`type`,`button`,`mat-dialog-close`,``],[`svgIcon`,`close`],[1,`editor`],[`id`,`report-editing-info`,1,`editor__info`],[`appearance`,`outline`,1,`editor__field`],[`matInput`,``,`id`,`report-body`,`cdkTextareaAutosize`,``,`cdkAutosizeMinRows`,`6`,`cdkAutosizeMaxRows`,`18`,3,`input`,`maxLength`,`value`],[`align`,`end`],[`matInput`,``,`id`,`report-note`,`cdkTextareaAutosize`,``,`cdkAutosizeMinRows`,`3`,`cdkAutosizeMaxRows`,`8`,3,`input`,`maxLength`,`value`],[`id`,`report-summary`,`aria-labelledby`,`summary-title`,1,`editor__summary`],[`id`,`report-status`,`role`,`status`,1,`editor__status`],[1,`editor__actions`],[1,`editor__tools`],[`mat-button`,``,`type`,`button`,`id`,`report-summarize`,3,`click`],[`svgIcon`,`summarize`],[`mat-button`,``,`type`,`button`,`id`,`report-regenerate`,3,`click`],[`svgIcon`,`restart_alt`],[1,`editor__commit`],[`mat-stroked-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`button`,`id`,`report-save`,3,`click`],[`svgIcon`,`save`],[`id`,`summary-title`],[`id`,`report-summary-text`],[`mat-stroked-button`,``,`type`,`button`,`id`,`report-use-summary`,3,`click`]],template:function(e,t){e&1&&(Ms(0,`div`,0)(1,`h2`,1),FI(2),Ms(3,`span`),FI(4),Tu()(),Ms(5,`button`,2),Zh(6,`mat-icon`,3),Tu()(),Ms(7,`mat-dialog-content`,4)(8,`p`,5),FI(9),Tu(),Ms(10,`mat-form-field`,6)(11,`mat-label`),FI(12),Tu(),Ms(13,`textarea`,7),Xh(`input`,function(a){return t.onBody(a)}),Tu(),Ms(14,`mat-hint`,8),FI(15),Tu()(),Ms(16,`mat-form-field`,6)(17,`mat-label`),FI(18),Tu(),Ms(19,`textarea`,9),Xh(`input`,function(a){return t.onNote(a)}),Tu(),Ms(20,`mat-hint`,8),FI(21),Tu()(),Ar(22,Ui,7,3,`section`,10),Ms(23,`p`,11),FI(24),Tu()(),Ms(25,`mat-dialog-actions`,12)(26,`div`,13)(27,`button`,14),Xh(`click`,function(){return t.summarize()}),Zh(28,`mat-icon`,15),FI(29),Tu(),Ms(30,`button`,16),Xh(`click`,function(){return t.regenerate()}),Zh(31,`mat-icon`,17),FI(32),Tu()(),Ms(33,`div`,18)(34,`button`,19),FI(35),Tu(),Ms(36,`button`,20),Xh(`click`,function(){return t.save()}),Zh(37,`mat-icon`,21),FI(38),Tu()()()),e&2&&(xr(2),dg(t.copy().editTitle),xr(2),dg(t.section.title),xr(),Kt(`aria-label`,t.copy().close),xr(4),dg(t.copy().editInfo),xr(3),dg(t.copy().sectionText),xr(),qh(`maxLength`,t.bodyLimit)(`value`,t.body()),xr(2),fg(``,t.i18n.number(t.body().length),` / `,t.i18n.number(t.bodyLimit)),xr(3),dg(t.copy().annotation),xr(),qh(`maxLength`,t.noteLimit)(`value`,t.note()),xr(2),fg(``,t.i18n.number(t.note().length),` / `,t.i18n.number(t.noteLimit)),xr(),Rr(t.summary()?22:-1),xr(2),dg(t.status()),xr(5),Mu(``,t.copy().summarize,` `),xr(3),Mu(``,t.copy().regenerate,` `),xr(3),dg(t.copy().cancel),xr(3),Mu(``,t.copy().save,` `))},dependencies:[P8,bC,vC,jn,Pn,zn,Bn,Vn,De,it,Ne,Ee,VH,jS,oi,ai,Gn,tt],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%;max-height:inherit}.editor__bar[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding-inline-end:8px;padding-block-start:4px}.editor__bar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;font-size:1.125rem;font-weight:650}.editor__bar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%rx-text-2);font-size:.875rem;font-weight:500;line-height:1.4}.editor__bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-block-start:12px}.editor[_ngcontent-%COMP%]{flex:1 1 auto}.editor__info[_ngcontent-%COMP%]{margin-block-end:16px;color:var(--%NS%rx-text-2);font-size:.875rem}.editor__field[_ngcontent-%COMP%]{width:100%}.editor__field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{font-size:max(1rem,16px);line-height:1.6}.editor__summary[_ngcontent-%COMP%]{display:grid;gap:8px;justify-items:start;margin-block:4px 12px;padding:12px;border:1px solid var(--%NS%rx-border);border-inline-start:3px solid var(--%NS%rx-accent);border-radius:var(--%NS%rx-radius-sm);background:var(--%NS%rx-bg)}.editor__summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:.875rem;font-weight:650}.editor__status[_ngcontent-%COMP%]{min-height:1.4em;color:var(--%NS%rx-success);font-size:.875rem}.editor__actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding-block-end:max(16px,env(safe-area-inset-bottom))!important}.editor__actions[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%]{margin-inline-end:6px}.editor__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:44px}.editor__tools[_ngcontent-%COMP%], .editor__commit[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px}.editor__commit[_ngcontent-%COMP%]{margin-inline-start:auto}@media(max-width:599px){.editor__tools[_ngcontent-%COMP%], .editor__commit[_ngcontent-%COMP%]{width:100%}.editor__commit[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 0}}`]})};var li=(n,r)=>r.id;function Wi(n,r){if(n&1){let e=sI();Ms(0,`div`,18)(1,`button`,19),Xh(`click`,function(){jf(e);let i=cI();return Bf(i.exportPdf([i.i18n.locale()]))}),Zh(2,`mat-icon`,20),FI(3),Tu(),Ms(4,`button`,21),Xh(`click`,function(){jf(e);let i=cI();return Bf(i.exportPdf([`en`,`ar`]))}),Zh(5,`mat-icon`,22),FI(6),Tu()(),Ms(7,`p`,23),FI(8),Tu()}if(n&2){let e=cI();xr(3),Mu(``,e.copy().exportPdf,` `),xr(3),Mu(``,e.copy().bilingualPdf,` `),xr(2),dg(e.copy().pdfHint)}}function $i(n,r){if(n&1&&(Ms(0,`mat-card`,24)(1,`div`,25)(2,`h3`),FI(3),Tu(),Ms(4,`span`,26),Zh(5,`mat-icon`,27),FI(6),Tu()(),Ms(7,`dl`,28)(8,`div`)(9,`dt`),FI(10),Tu(),Ms(11,`dd`),FI(12),Tu()(),Ms(13,`div`)(14,`dt`),FI(15),Tu(),Ms(16,`dd`),FI(17),Tu()(),Ms(18,`div`)(19,`dt`),FI(20),Tu(),Ms(21,`dd`),FI(22),Tu()(),Ms(23,`div`)(24,`dt`),FI(25),Tu(),Ms(26,`dd`)(27,`bdi`,29),FI(28),Tu()()(),Ms(29,`div`)(30,`dt`),FI(31),Tu(),Ms(32,`dd`)(33,`code`,29),FI(34),Tu()()()(),Ms(35,`p`,30),FI(36),Tu(),Ms(37,`a`,31),Zh(38,`mat-icon`,32),FI(39),Tu()()),n&2){let e=cI();xr(3),dg(e.copy().reportStatus),xr(3),dg(e.copy().tagPending),xr(4),dg(e.copy().sectionsLabel),xr(2),dg(e.i18n.number(e.model().sections.length)),xr(3),dg(e.copy().editedSections),xr(2),dg(e.i18n.number(e.editedCount())),xr(3),dg(e.copy().review),xr(2),dg(e.copy().reviewValue),xr(3),dg(e.copy().passportId),xr(3),dg(e.passportLabel()),xr(3),dg(e.copy().digest),xr(2),Kt(`title`,e.digest()),xr(),dg(e.shortDigest()),xr(2),dg(e.copy().statusNote),xr(3),Mu(``,e.copy().viewPassport,` `)}}function Yi(n,r){n&1&&Kh(0)}function Qi(n,r){if(n&1&&zh(0,Yi,1,0,`ng-container`,33),n&2){cI();let e=mI(1);qh(`ngTemplateOutlet`,e)}}function Zi(n,r){if(n&1&&Zh(0,`app-scenario-toggle`,7),n&2){let e=cI();qh(`label`,e.copy().scenarioTitle)}}function Xi(n,r){if(n&1&&(Ms(0,`span`,36),FI(1),Tu()),n&2){let e=cI(2);xr(),dg(e.copy().edited)}}function Ji(n,r){if(n&1){let e=sI();Ms(0,`li`)(1,`button`,34),Xh(`click`,function(){let i=jf(e).$implicit,a=cI();return Bf(a.scrollTo(i.id))}),Ms(2,`span`,35),FI(3),Tu(),FI(4),Ar(5,Xi,2,1,`span`,36),Tu()()}if(n&2){let e=r.$implicit,t=r.$index,i=cI();xr(3),dg(i.i18n.number(t+1)),xr(),Mu(``,e.title,` `),xr(),Rr(i.sectionDrafts().get(e.id)?.body!=null?5:-1)}}function er(n,r){if(n&1&&(Ms(0,`span`,36),FI(1),Tu()),n&2){let e=cI(2);xr(),dg(e.copy().edited)}}function tr(n,r){if(n&1){let e=sI();Ms(0,`li`)(1,`button`,34),Xh(`click`,function(){let i=jf(e).$implicit,a=cI();return Bf(a.scrollTo(i.id))}),Ms(2,`span`,35),FI(3),Tu(),FI(4),Ar(5,er,2,1,`span`,36),Tu()()}if(n&2){let e=r.$implicit,t=r.$index,i=cI();xr(3),dg(i.i18n.number(t+1)),xr(),Mu(``,e.title,` `),xr(),Rr(i.sectionDrafts().get(e.id)?.body!=null?5:-1)}}function nr(n,r){n&1&&Kh(0)}function ir(n,r){n&1&&Kh(0)}function rr(n,r){if(n&1&&(Ms(0,`aside`,16)(1,`mat-card`,37)(2,`h3`),FI(3),Tu(),zh(4,nr,1,0,`ng-container`,33),Tu(),Ms(5,`mat-card`,38)(6,`h3`,39),FI(7),Tu(),Zh(8,`app-scenario-toggle`,40),Tu(),zh(9,ir,1,0,`ng-container`,33),Tu()),n&2){let e=cI(),t=mI(1),i=mI(3);Kt(`aria-label`,e.copy().reportStatus),xr(3),dg(e.copy().exportTitle),xr(),qh(`ngTemplateOutlet`,t),xr(3),dg(e.copy().scenarioTitle),xr(),qh(`label`,e.copy().scenarioTitle),xr(),qh(`ngTemplateOutlet`,i)}}function ar(n,r){n&1&&Kh(0)}function or(n,r){if(n&1&&(Ms(0,`div`,17),zh(1,ar,1,0,`ng-container`,33),Tu()),n&2){cI();let e=mI(3);xr(),qh(`ngTemplateOutlet`,e)}}var di=class n{i18n=p(Fb);caseFile=p(o);drafts=p(T);printer=p(Se$1);dialog=p(we);breakpoints=p($S);document=p(A);copy=this.i18n.copy;model=Hn$1(()=>we$2(this.caseFile.passport(),this.caseFile.scenario(),this.i18n.locale()));sectionDrafts=Hn$1(()=>(this.drafts.version(),new Map(this.drafts.get(this.caseFile.passport(),this.caseFile.scenario(),this.i18n.locale()))));wide=ut(this.breakpoints.observe(`(min-width: 1440px)`).pipe(G(r=>r.matches)),{initialValue:this.breakpoints.isMatched(`(min-width: 1440px)`)});editedCount=Hn$1(()=>[...this.sectionDrafts().values()].filter(r=>r.body!=null).length);digest=Hn$1(()=>this.caseFile.passport()?.evidence_sha256??``);shortDigest=Hn$1(()=>{let r=this.digest();return r.length>20?`${r.slice(0,10)}\u2026${r.slice(-8)}`:r});passportLabel=Hn$1(()=>`${this.caseFile.passport()?.id??``} \xB7 ${this.i18n.revision(this.caseFile.revision())}`);constructor(){this.printer.setFallback(()=>[this.i18n.locale()])}ngOnDestroy(){this.printer.setFallback(null)}exportPdf(r){this.printer.print(r)}scrollTo(r){let e=this.document.getElementById(`section-${r}`);if(!e)return;let t=this.document.defaultView?.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollIntoView({behavior:t?`auto`:`smooth`,block:`start`}),e.querySelector(`h3`)?.focus({preventScroll:!0})}editSection(r){let e=this.breakpoints.isMatched(`(max-width: 599.98px)`);this.dialog.open(at,k({data:{sectionId:r},direction:this.i18n.dir(),autoFocus:`#report-body`,restoreFocus:!0},e?{width:`100vw`,maxWidth:`100vw`,height:`100%`,maxHeight:`100%`,panelClass:`rx-dialog-fullscreen`}:{width:`720px`,maxWidth:`calc(100vw - 48px)`,maxHeight:`calc(100dvh - 48px)`}))}static ɵfac=function(e){return new(e||n)};static ɵcmp=ge({type:n,selectors:[[`app-report`]],decls:36,vars:14,consts:[[`actions`,``],[`status`,``],[`id`,`report`,`aria-labelledby`,`report-title`,1,`report`],[1,`report__toolbar`],[1,`report__heading`],[`id`,`report-title`,`tabindex`,`-1`],[`id`,`report-context`],[1,`report__scenario`,3,`label`],[1,`report__layout`],[1,`toc`],[1,`toc__compact`],[`svgIcon`,`toc`],[1,`toc__list`],[1,`toc__wide`],[`id`,`report-preview`,1,`report__document`],[3,`edit`,`model`,`drafts`,`lang`,`editable`],[1,`report__rail`],[1,`report__status-narrow`],[1,`report__actions`],[`mat-flat-button`,``,`type`,`button`,`id`,`report-pdf`,3,`click`],[`svgIcon`,`picture_as_pdf`],[`mat-stroked-button`,``,`type`,`button`,`id`,`report-pdf-bilingual`,3,`click`],[`svgIcon`,`translate`],[1,`report__hint`],[`appearance`,`outlined`,`id`,`report-status-card`,1,`rx-card`,`status`],[1,`rx-card-head`],[1,`rx-tag`,`rx-tag--warning`],[`svgIcon`,`pending`],[1,`rx-kv`],[`dir`,`ltr`],[1,`rx-card-note`],[`mat-stroked-button`,``,`routerLink`,`/passport`,1,`status__link`],[`svgIcon`,`verified_user`],[4,`ngTemplateOutlet`],[`type`,`button`,3,`click`],[1,`toc__num`],[1,`toc__edited`],[`appearance`,`outlined`,1,`rx-card`,`rail__export`],[`appearance`,`outlined`,1,`rx-card`],[1,`rail__title`],[3,`label`]],template:function(e,t){e&1&&(zh(0,Wi,9,3,`ng-template`,null,0,ZI)(2,$i,40,15,`ng-template`,null,1,ZI),Ms(4,`section`,2)(5,`header`,3)(6,`div`,4)(7,`h2`,5),FI(8),Tu(),Ms(9,`p`,6),FI(10),Tu()(),Ar(11,Qi,1,1,`ng-container`),Tu(),Ar(12,Zi,1,1,`app-scenario-toggle`,7),Ms(13,`div`,8)(14,`nav`,9)(15,`mat-accordion`,10)(16,`mat-expansion-panel`)(17,`mat-expansion-panel-header`)(18,`mat-panel-title`),Zh(19,`mat-icon`,11),FI(20),Tu(),Ms(21,`mat-panel-description`),FI(22),Tu()(),Ms(23,`ol`,12),J_(24,Ji,6,3,`li`,null,li),Tu()()(),Ms(26,`div`,13)(27,`h3`),FI(28),Tu(),Ms(29,`ol`,12),J_(30,tr,6,3,`li`,null,li),Tu()()(),Ms(32,`article`,14)(33,`app-report-paper`,15),Xh(`edit`,function(a){return t.editSection(a)}),Tu()(),Ar(34,rr,10,6,`aside`,16),Tu(),Ar(35,or,2,1,`div`,17),Tu()),e&2&&(xr(8),dg(t.copy().reportName),xr(2),dg(t.model().context),xr(),Rr(t.wide()?-1:11),xr(),Rr(t.wide()?-1:12),xr(2),Kt(`aria-label`,t.copy().contents),xr(6),dg(t.copy().contents),xr(2),dg(t.i18n.number(t.model().sections.length)),xr(2),eI(t.model().sections),xr(4),dg(t.copy().contents),xr(2),eI(t.model().sections),xr(3),qh(`model`,t.model())(`drafts`,t.sectionDrafts())(`lang`,t.i18n.locale())(`editable`,!0),xr(),Rr(t.wide()?34:-1),xr(),Rr(t.wide()?-1:35))},dependencies:[P8,PH,bC,z,T$1,$n,Qn$1,ln,cn$1,Gn$1,qn$1,VH,jS,Fw,Ut,De$2,Rt],styles:[`[_nghost-%COMP%]{display:block}.report__toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px 16px;margin-block-end:16px}.report__heading[_ngcontent-%COMP%]{min-width:0}.report__heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%rx-ink);font-size:clamp(1.25rem,1.05rem + 1vw,1.625rem);font-weight:700;line-height:1.25}.report__heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]:focus{outline:none}.report__heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-block-start:2px;color:var(--%NS%rx-text-2);font-size:.9375rem}.report__actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px}.report__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:44px}.report__actions[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%]{margin-inline-end:6px}@media(max-width:599px){.report__actions[_ngcontent-%COMP%]{width:100%}.report__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 0}}.report__hint[_ngcontent-%COMP%]{flex-basis:100%;color:var(--%NS%rx-text-2);font-size:.8125rem}.report__scenario[_ngcontent-%COMP%]{margin-block-end:16px}.report__layout[_ngcontent-%COMP%]{display:grid;gap:16px}@media(min-width:1024px){.report__layout[_ngcontent-%COMP%]{grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}}@media(min-width:1440px){.report__layout[_ngcontent-%COMP%]{grid-template-columns:280px minmax(0,1fr) 360px}.report__rail[_ngcontent-%COMP%]{position:sticky;inset-block-start:calc(var(--%NS%rx-appbar-h) + 64px);display:grid;gap:16px;min-width:0;max-height:calc(100dvh - var(--%NS%rx-appbar-h) - 88px);overflow-y:auto;scrollbar-width:thin}.report__rail[_ngcontent-%COMP%]   .report__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 100%}.report__rail[_ngcontent-%COMP%]   .report__hint[_ngcontent-%COMP%]{margin-block-start:8px}.report__rail[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-block-end:12px;font-size:1rem;font-weight:650}}.report__status-narrow[_ngcontent-%COMP%]{margin-block-start:16px}.status[_ngcontent-%COMP%]   .rx-card-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:650}.status[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{font-family:var(--%NS%rx-mono);font-size:.8125rem}.status__link[_ngcontent-%COMP%]{width:100%;min-height:44px;margin-block-start:12px}.toc__wide[_ngcontent-%COMP%]{display:none}@media(min-width:1024px){.toc[_ngcontent-%COMP%]{position:sticky;inset-block-start:calc(var(--%NS%rx-appbar-h) + 64px);max-height:calc(100dvh - var(--%NS%rx-appbar-h) - 88px);overflow-y:auto;scrollbar-width:thin}.toc__compact[_ngcontent-%COMP%]{display:none}.toc__list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:36px;padding-block:6px}.toc__wide[_ngcontent-%COMP%]{display:block;padding-block:16px;padding-inline:16px 8px;border:1px solid var(--%NS%rx-border);border-radius:var(--%NS%rx-radius);background:var(--%NS%rx-surface)}.toc__wide[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-block-end:8px;padding-inline:8px;font-size:.875rem;font-weight:650}}.toc__compact[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%]{margin-inline-end:8px}.toc__list[_ngcontent-%COMP%]{margin:0;padding:0;list-style:none}.toc__list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:10px;width:100%;min-height:44px;padding:8px;border:0;border-radius:var(--%NS%rx-radius-sm);background:none;color:var(--%NS%rx-text);font:inherit;font-size:.875rem;line-height:1.4;text-align:start;cursor:pointer}.toc__list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:var(--%NS%rx-bg)}.toc__num[_ngcontent-%COMP%]{flex:none;min-width:1.5em;color:var(--%NS%rx-text-2);font-variant-numeric:tabular-nums}.toc__edited[_ngcontent-%COMP%]{margin-inline-start:auto;padding:0 6px;border-radius:4px;background:var(--%NS%rx-warning-bg);color:var(--%NS%rx-warning);font-size:.6875rem;font-weight:600}.report__document[_ngcontent-%COMP%]{min-width:0}`]})};export{di as ReportPage};