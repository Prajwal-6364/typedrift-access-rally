(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function Dd(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Ir={exports:{}},pa={},An={},ni={},ma={},ga={},_a={},hc;function js(){return hc||(hc=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.regexpCode=n.getEsmExportName=n.getProperty=n.safeStringify=n.stringify=n.strConcat=n.addCodeArg=n.str=n._=n.nil=n._Code=n.Name=n.IDENTIFIER=n._CodeOrName=void 0;class e{}n._CodeOrName=e,n.IDENTIFIER=/^[a-z$_][a-z$_0-9]*$/i;class t extends e{constructor(g){if(super(),!n.IDENTIFIER.test(g))throw new Error("CodeGen: name must be a valid identifier");this.str=g}toString(){return this.str}emptyStr(){return!1}get names(){return{[this.str]:1}}}n.Name=t;class i extends e{constructor(g){super(),this._items=typeof g=="string"?[g]:g}toString(){return this.str}emptyStr(){if(this._items.length>1)return!1;const g=this._items[0];return g===""||g==='""'}get str(){var g;return(g=this._str)!==null&&g!==void 0?g:this._str=this._items.reduce((x,S)=>`${x}${S}`,"")}get names(){var g;return(g=this._names)!==null&&g!==void 0?g:this._names=this._items.reduce((x,S)=>(S instanceof t&&(x[S.str]=(x[S.str]||0)+1),x),{})}}n._Code=i,n.nil=new i("");function r(u,...g){const x=[u[0]];let S=0;for(;S<g.length;)o(x,g[S]),x.push(u[++S]);return new i(x)}n._=r;const s=new i("+");function a(u,...g){const x=[p(u[0])];let S=0;for(;S<g.length;)x.push(s),o(x,g[S]),x.push(s,p(u[++S]));return c(x),new i(x)}n.str=a;function o(u,g){g instanceof i?u.push(...g._items):g instanceof t?u.push(g):u.push(h(g))}n.addCodeArg=o;function c(u){let g=1;for(;g<u.length-1;){if(u[g]===s){const x=l(u[g-1],u[g+1]);if(x!==void 0){u.splice(g-1,3,x);continue}u[g++]="+"}g++}}function l(u,g){if(g==='""')return u;if(u==='""')return g;if(typeof u=="string")return g instanceof t||u[u.length-1]!=='"'?void 0:typeof g!="string"?`${u.slice(0,-1)}${g}"`:g[0]==='"'?u.slice(0,-1)+g.slice(1):void 0;if(typeof g=="string"&&g[0]==='"'&&!(u instanceof t))return`"${u}${g.slice(1)}`}function d(u,g){return g.emptyStr()?u:u.emptyStr()?g:a`${u}${g}`}n.strConcat=d;function h(u){return typeof u=="number"||typeof u=="boolean"||u===null?u:p(Array.isArray(u)?u.join(","):u)}function m(u){return new i(p(u))}n.stringify=m;function p(u){return JSON.stringify(u).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}n.safeStringify=p;function y(u){return typeof u=="string"&&n.IDENTIFIER.test(u)?new i(`.${u}`):r`[${u}]`}n.getProperty=y;function v(u){if(typeof u=="string"&&n.IDENTIFIER.test(u))return new i(`${u}`);throw new Error(`CodeGen: invalid export name: ${u}, use explicit $id name mapping`)}n.getEsmExportName=v;function f(u){return new i(u.toString())}n.regexpCode=f})(_a)),_a}var va={},pc;function mc(){return pc||(pc=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.ValueScope=n.ValueScopeName=n.Scope=n.varKinds=n.UsedValueState=void 0;const e=js();class t extends Error{constructor(l){super(`CodeGen: "code" for ${l} not defined`),this.value=l.value}}var i;(function(c){c[c.Started=0]="Started",c[c.Completed=1]="Completed"})(i||(n.UsedValueState=i={})),n.varKinds={const:new e.Name("const"),let:new e.Name("let"),var:new e.Name("var")};class r{constructor({prefixes:l,parent:d}={}){this._names={},this._prefixes=l,this._parent=d}toName(l){return l instanceof e.Name?l:this.name(l)}name(l){return new e.Name(this._newName(l))}_newName(l){const d=this._names[l]||this._nameGroup(l);return`${l}${d.index++}`}_nameGroup(l){var d,h;if(!((h=(d=this._parent)===null||d===void 0?void 0:d._prefixes)===null||h===void 0)&&h.has(l)||this._prefixes&&!this._prefixes.has(l))throw new Error(`CodeGen: prefix "${l}" is not allowed in this scope`);return this._names[l]={prefix:l,index:0}}}n.Scope=r;class s extends e.Name{constructor(l,d){super(d),this.prefix=l}setValue(l,{property:d,itemIndex:h}){this.value=l,this.scopePath=(0,e._)`.${new e.Name(d)}[${h}]`}}n.ValueScopeName=s;const a=(0,e._)`\n`;class o extends r{constructor(l){super(l),this._values={},this._scope=l.scope,this.opts={...l,_n:l.lines?a:e.nil}}get(){return this._scope}name(l){return new s(l,this._newName(l))}value(l,d){var h;if(d.ref===void 0)throw new Error("CodeGen: ref must be passed in value");const m=this.toName(l),{prefix:p}=m,y=(h=d.key)!==null&&h!==void 0?h:d.ref;let v=this._values[p];if(v){const g=v.get(y);if(g)return g}else v=this._values[p]=new Map;v.set(y,m);const f=this._scope[p]||(this._scope[p]=[]),u=f.length;return f[u]=d.ref,m.setValue(d,{property:p,itemIndex:u}),m}getValue(l,d){const h=this._values[l];if(h)return h.get(d)}scopeRefs(l,d=this._values){return this._reduceValues(d,h=>{if(h.scopePath===void 0)throw new Error(`CodeGen: name "${h}" has no value`);return(0,e._)`${l}${h.scopePath}`})}scopeCode(l=this._values,d,h){return this._reduceValues(l,m=>{if(m.value===void 0)throw new Error(`CodeGen: name "${m}" has no value`);return m.value.code},d,h)}_reduceValues(l,d,h={},m){let p=e.nil;for(const y in l){const v=l[y];if(!v)continue;const f=h[y]=h[y]||new Map;v.forEach(u=>{if(f.has(u))return;f.set(u,i.Started);let g=d(u);if(g){const x=this.opts.es5?n.varKinds.var:n.varKinds.const;p=(0,e._)`${p}${x} ${u} = ${g};${this.opts._n}`}else if(g=m?.(u))p=(0,e._)`${p}${g}${this.opts._n}`;else throw new t(u);f.set(u,i.Completed)})}return p}}n.ValueScope=o})(va)),va}var gc;function tt(){return gc||(gc=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.or=n.and=n.not=n.CodeGen=n.operators=n.varKinds=n.ValueScopeName=n.ValueScope=n.Scope=n.Name=n.regexpCode=n.stringify=n.getProperty=n.nil=n.strConcat=n.str=n._=void 0;const e=js(),t=mc();var i=js();Object.defineProperty(n,"_",{enumerable:!0,get:function(){return i._}}),Object.defineProperty(n,"str",{enumerable:!0,get:function(){return i.str}}),Object.defineProperty(n,"strConcat",{enumerable:!0,get:function(){return i.strConcat}}),Object.defineProperty(n,"nil",{enumerable:!0,get:function(){return i.nil}}),Object.defineProperty(n,"getProperty",{enumerable:!0,get:function(){return i.getProperty}}),Object.defineProperty(n,"stringify",{enumerable:!0,get:function(){return i.stringify}}),Object.defineProperty(n,"regexpCode",{enumerable:!0,get:function(){return i.regexpCode}}),Object.defineProperty(n,"Name",{enumerable:!0,get:function(){return i.Name}});var r=mc();Object.defineProperty(n,"Scope",{enumerable:!0,get:function(){return r.Scope}}),Object.defineProperty(n,"ValueScope",{enumerable:!0,get:function(){return r.ValueScope}}),Object.defineProperty(n,"ValueScopeName",{enumerable:!0,get:function(){return r.ValueScopeName}}),Object.defineProperty(n,"varKinds",{enumerable:!0,get:function(){return r.varKinds}}),n.operators={GT:new e._Code(">"),GTE:new e._Code(">="),LT:new e._Code("<"),LTE:new e._Code("<="),EQ:new e._Code("==="),NEQ:new e._Code("!=="),NOT:new e._Code("!"),OR:new e._Code("||"),AND:new e._Code("&&"),ADD:new e._Code("+")};class s{optimizeNodes(){return this}optimizeNames(b,E){return this}}class a extends s{constructor(b,E,C){super(),this.varKind=b,this.name=E,this.rhs=C}render({es5:b,_n:E}){const C=b?t.varKinds.var:this.varKind,F=this.rhs===void 0?"":` = ${this.rhs}`;return`${C} ${this.name}${F};`+E}optimizeNames(b,E){if(b[this.name.str])return this.rhs&&(this.rhs=X(this.rhs,b,E)),this}get names(){return this.rhs instanceof e._CodeOrName?this.rhs.names:{}}}class o extends s{constructor(b,E,C){super(),this.lhs=b,this.rhs=E,this.sideEffects=C}render({_n:b}){return`${this.lhs} = ${this.rhs};`+b}optimizeNames(b,E){if(!(this.lhs instanceof e.Name&&!b[this.lhs.str]&&!this.sideEffects))return this.rhs=X(this.rhs,b,E),this}get names(){const b=this.lhs instanceof e.Name?{}:{...this.lhs.names};return H(b,this.rhs)}}class c extends o{constructor(b,E,C,F){super(b,C,F),this.op=E}render({_n:b}){return`${this.lhs} ${this.op}= ${this.rhs};`+b}}class l extends s{constructor(b){super(),this.label=b,this.names={}}render({_n:b}){return`${this.label}:`+b}}class d extends s{constructor(b){super(),this.label=b,this.names={}}render({_n:b}){return`break${this.label?` ${this.label}`:""};`+b}}class h extends s{constructor(b){super(),this.error=b}render({_n:b}){return`throw ${this.error};`+b}get names(){return this.error.names}}class m extends s{constructor(b){super(),this.code=b}render({_n:b}){return`${this.code};`+b}optimizeNodes(){return`${this.code}`?this:void 0}optimizeNames(b,E){return this.code=X(this.code,b,E),this}get names(){return this.code instanceof e._CodeOrName?this.code.names:{}}}class p extends s{constructor(b=[]){super(),this.nodes=b}render(b){return this.nodes.reduce((E,C)=>E+C.render(b),"")}optimizeNodes(){const{nodes:b}=this;let E=b.length;for(;E--;){const C=b[E].optimizeNodes();Array.isArray(C)?b.splice(E,1,...C):C?b[E]=C:b.splice(E,1)}return b.length>0?this:void 0}optimizeNames(b,E){const{nodes:C}=this;let F=C.length;for(;F--;){const k=C[F];k.optimizeNames(b,E)||(j(b,k.names),C.splice(F,1))}return C.length>0?this:void 0}get names(){return this.nodes.reduce((b,E)=>V(b,E.names),{})}}class y extends p{render(b){return"{"+b._n+super.render(b)+"}"+b._n}}class v extends p{}class f extends y{}f.kind="else";class u extends y{constructor(b,E){super(E),this.condition=b}render(b){let E=`if(${this.condition})`+super.render(b);return this.else&&(E+="else "+this.else.render(b)),E}optimizeNodes(){super.optimizeNodes();const b=this.condition;if(b===!0)return this.nodes;let E=this.else;if(E){const C=E.optimizeNodes();E=this.else=Array.isArray(C)?new f(C):C}if(E)return b===!1?E instanceof u?E:E.nodes:this.nodes.length?this:new u(K(b),E instanceof u?[E]:E.nodes);if(!(b===!1||!this.nodes.length))return this}optimizeNames(b,E){var C;if(this.else=(C=this.else)===null||C===void 0?void 0:C.optimizeNames(b,E),!!(super.optimizeNames(b,E)||this.else))return this.condition=X(this.condition,b,E),this}get names(){const b=super.names;return H(b,this.condition),this.else&&V(b,this.else.names),b}}u.kind="if";class g extends y{}g.kind="for";class x extends g{constructor(b){super(),this.iteration=b}render(b){return`for(${this.iteration})`+super.render(b)}optimizeNames(b,E){if(super.optimizeNames(b,E))return this.iteration=X(this.iteration,b,E),this}get names(){return V(super.names,this.iteration.names)}}class S extends g{constructor(b,E,C,F){super(),this.varKind=b,this.name=E,this.from=C,this.to=F}render(b){const E=b.es5?t.varKinds.var:this.varKind,{name:C,from:F,to:k}=this;return`for(${E} ${C}=${F}; ${C}<${k}; ${C}++)`+super.render(b)}get names(){const b=H(super.names,this.from);return H(b,this.to)}}class _ extends g{constructor(b,E,C,F){super(),this.loop=b,this.varKind=E,this.name=C,this.iterable=F}render(b){return`for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})`+super.render(b)}optimizeNames(b,E){if(super.optimizeNames(b,E))return this.iterable=X(this.iterable,b,E),this}get names(){return V(super.names,this.iterable.names)}}class M extends y{constructor(b,E,C){super(),this.name=b,this.args=E,this.async=C}render(b){return`${this.async?"async ":""}function ${this.name}(${this.args})`+super.render(b)}}M.kind="func";class A extends p{render(b){return"return "+super.render(b)}}A.kind="return";class U extends y{render(b){let E="try"+super.render(b);return this.catch&&(E+=this.catch.render(b)),this.finally&&(E+=this.finally.render(b)),E}optimizeNodes(){var b,E;return super.optimizeNodes(),(b=this.catch)===null||b===void 0||b.optimizeNodes(),(E=this.finally)===null||E===void 0||E.optimizeNodes(),this}optimizeNames(b,E){var C,F;return super.optimizeNames(b,E),(C=this.catch)===null||C===void 0||C.optimizeNames(b,E),(F=this.finally)===null||F===void 0||F.optimizeNames(b,E),this}get names(){const b=super.names;return this.catch&&V(b,this.catch.names),this.finally&&V(b,this.finally.names),b}}class T extends y{constructor(b){super(),this.error=b}render(b){return`catch(${this.error})`+super.render(b)}}T.kind="catch";class w extends y{render(b){return"finally"+super.render(b)}}w.kind="finally";class B{constructor(b,E={}){this._values={},this._blockStarts=[],this._constants={},this.opts={...E,_n:E.lines?`
`:""},this._extScope=b,this._scope=new t.Scope({parent:b}),this._nodes=[new v]}toString(){return this._root.render(this.opts)}name(b){return this._scope.name(b)}scopeName(b){return this._extScope.name(b)}scopeValue(b,E){const C=this._extScope.value(b,E);return(this._values[C.prefix]||(this._values[C.prefix]=new Set)).add(C),C}getScopeValue(b,E){return this._extScope.getValue(b,E)}scopeRefs(b){return this._extScope.scopeRefs(b,this._values)}scopeCode(){return this._extScope.scopeCode(this._values)}_def(b,E,C,F){const k=this._scope.toName(E);return C!==void 0&&F&&(this._constants[k.str]=C),this._leafNode(new a(b,k,C)),k}const(b,E,C){return this._def(t.varKinds.const,b,E,C)}let(b,E,C){return this._def(t.varKinds.let,b,E,C)}var(b,E,C){return this._def(t.varKinds.var,b,E,C)}assign(b,E,C){return this._leafNode(new o(b,E,C))}add(b,E){return this._leafNode(new c(b,n.operators.ADD,E))}code(b){return typeof b=="function"?b():b!==e.nil&&this._leafNode(new m(b)),this}object(...b){const E=["{"];for(const[C,F]of b)E.length>1&&E.push(","),E.push(C),(C!==F||this.opts.es5)&&(E.push(":"),(0,e.addCodeArg)(E,F));return E.push("}"),new e._Code(E)}if(b,E,C){if(this._blockNode(new u(b)),E&&C)this.code(E).else().code(C).endIf();else if(E)this.code(E).endIf();else if(C)throw new Error('CodeGen: "else" body without "then" body');return this}elseIf(b){return this._elseNode(new u(b))}else(){return this._elseNode(new f)}endIf(){return this._endBlockNode(u,f)}_for(b,E){return this._blockNode(b),E&&this.code(E).endFor(),this}for(b,E){return this._for(new x(b),E)}forRange(b,E,C,F,k=this.opts.es5?t.varKinds.var:t.varKinds.let){const ee=this._scope.toName(b);return this._for(new S(k,ee,E,C),()=>F(ee))}forOf(b,E,C,F=t.varKinds.const){const k=this._scope.toName(b);if(this.opts.es5){const ee=E instanceof e.Name?E:this.var("_arr",E);return this.forRange("_i",0,(0,e._)`${ee}.length`,oe=>{this.var(k,(0,e._)`${ee}[${oe}]`),C(k)})}return this._for(new _("of",F,k,E),()=>C(k))}forIn(b,E,C,F=this.opts.es5?t.varKinds.var:t.varKinds.const){if(this.opts.ownProperties)return this.forOf(b,(0,e._)`Object.keys(${E})`,C);const k=this._scope.toName(b);return this._for(new _("in",F,k,E),()=>C(k))}endFor(){return this._endBlockNode(g)}label(b){return this._leafNode(new l(b))}break(b){return this._leafNode(new d(b))}return(b){const E=new A;if(this._blockNode(E),this.code(b),E.nodes.length!==1)throw new Error('CodeGen: "return" should have one node');return this._endBlockNode(A)}try(b,E,C){if(!E&&!C)throw new Error('CodeGen: "try" without "catch" and "finally"');const F=new U;if(this._blockNode(F),this.code(b),E){const k=this.name("e");this._currNode=F.catch=new T(k),E(k)}return C&&(this._currNode=F.finally=new w,this.code(C)),this._endBlockNode(T,w)}throw(b){return this._leafNode(new h(b))}block(b,E){return this._blockStarts.push(this._nodes.length),b&&this.code(b).endBlock(E),this}endBlock(b){const E=this._blockStarts.pop();if(E===void 0)throw new Error("CodeGen: not in self-balancing block");const C=this._nodes.length-E;if(C<0||b!==void 0&&C!==b)throw new Error(`CodeGen: wrong number of nodes: ${C} vs ${b} expected`);return this._nodes.length=E,this}func(b,E=e.nil,C,F){return this._blockNode(new M(b,E,C)),F&&this.code(F).endFunc(),this}endFunc(){return this._endBlockNode(M)}optimize(b=1){for(;b-- >0;)this._root.optimizeNodes(),this._root.optimizeNames(this._root.names,this._constants)}_leafNode(b){return this._currNode.nodes.push(b),this}_blockNode(b){this._currNode.nodes.push(b),this._nodes.push(b)}_endBlockNode(b,E){const C=this._currNode;if(C instanceof b||E&&C instanceof E)return this._nodes.pop(),this;throw new Error(`CodeGen: not in block "${E?`${b.kind}/${E.kind}`:b.kind}"`)}_elseNode(b){const E=this._currNode;if(!(E instanceof u))throw new Error('CodeGen: "else" without "if"');return this._currNode=E.else=b,this}get _root(){return this._nodes[0]}get _currNode(){const b=this._nodes;return b[b.length-1]}set _currNode(b){const E=this._nodes;E[E.length-1]=b}}n.CodeGen=B;function V(L,b){for(const E in b)L[E]=(L[E]||0)+(b[E]||0);return L}function H(L,b){return b instanceof e._CodeOrName?V(L,b.names):L}function X(L,b,E){if(L instanceof e.Name)return C(L);if(!F(L))return L;return new e._Code(L._items.reduce((k,ee)=>(ee instanceof e.Name&&(ee=C(ee)),ee instanceof e._Code?k.push(...ee._items):k.push(ee),k),[]));function C(k){const ee=E[k.str];return ee===void 0||b[k.str]!==1?k:(delete b[k.str],ee)}function F(k){return k instanceof e._Code&&k._items.some(ee=>ee instanceof e.Name&&b[ee.str]===1&&E[ee.str]!==void 0)}}function j(L,b){for(const E in b)L[E]=(L[E]||0)-(b[E]||0)}function K(L){return typeof L=="boolean"||typeof L=="number"||L===null?!L:(0,e._)`!${O(L)}`}n.not=K;const ie=P(n.operators.AND);function $(...L){return L.reduce(ie)}n.and=$;const fe=P(n.operators.OR);function Z(...L){return L.reduce(fe)}n.or=Z;function P(L){return(b,E)=>b===e.nil?E:E===e.nil?b:(0,e._)`${O(b)} ${L} ${O(E)}`}function O(L){return L instanceof e.Name?L:(0,e._)`(${L})`}})(ga)),ga}var Qe={},_c;function ct(){if(_c)return Qe;_c=1,Object.defineProperty(Qe,"__esModule",{value:!0}),Qe.checkStrictMode=Qe.getErrorPath=Qe.Type=Qe.useFunc=Qe.setEvaluated=Qe.evaluatedPropsToName=Qe.mergeEvaluated=Qe.eachItem=Qe.unescapeJsonPointer=Qe.escapeJsonPointer=Qe.escapeFragment=Qe.unescapeFragment=Qe.schemaRefOrVal=Qe.schemaHasRulesButRef=Qe.schemaHasRules=Qe.checkUnknownRules=Qe.alwaysValidSchema=Qe.toHash=void 0;const n=tt(),e=js();function t(_){const M={};for(const A of _)M[A]=!0;return M}Qe.toHash=t;function i(_,M){return typeof M=="boolean"?M:Object.keys(M).length===0?!0:(r(_,M),!s(M,_.self.RULES.all))}Qe.alwaysValidSchema=i;function r(_,M=_.schema){const{opts:A,self:U}=_;if(!A.strictSchema||typeof M=="boolean")return;const T=U.RULES.keywords;for(const w in M)T[w]||S(_,`unknown keyword: "${w}"`)}Qe.checkUnknownRules=r;function s(_,M){if(typeof _=="boolean")return!_;for(const A in _)if(M[A])return!0;return!1}Qe.schemaHasRules=s;function a(_,M){if(typeof _=="boolean")return!_;for(const A in _)if(A!=="$ref"&&M.all[A])return!0;return!1}Qe.schemaHasRulesButRef=a;function o({topSchemaRef:_,schemaPath:M},A,U,T){if(!T){if(typeof A=="number"||typeof A=="boolean")return A;if(typeof A=="string")return(0,n._)`${A}`}return(0,n._)`${_}${M}${(0,n.getProperty)(U)}`}Qe.schemaRefOrVal=o;function c(_){return h(decodeURIComponent(_))}Qe.unescapeFragment=c;function l(_){return encodeURIComponent(d(_))}Qe.escapeFragment=l;function d(_){return typeof _=="number"?`${_}`:_.replace(/~/g,"~0").replace(/\//g,"~1")}Qe.escapeJsonPointer=d;function h(_){return _.replace(/~1/g,"/").replace(/~0/g,"~")}Qe.unescapeJsonPointer=h;function m(_,M){if(Array.isArray(_))for(const A of _)M(A);else M(_)}Qe.eachItem=m;function p({mergeNames:_,mergeToName:M,mergeValues:A,resultToName:U}){return(T,w,B,V)=>{const H=B===void 0?w:B instanceof n.Name?(w instanceof n.Name?_(T,w,B):M(T,w,B),B):w instanceof n.Name?(M(T,B,w),w):A(w,B);return V===n.Name&&!(H instanceof n.Name)?U(T,H):H}}Qe.mergeEvaluated={props:p({mergeNames:(_,M,A)=>_.if((0,n._)`${A} !== true && ${M} !== undefined`,()=>{_.if((0,n._)`${M} === true`,()=>_.assign(A,!0),()=>_.assign(A,(0,n._)`${A} || {}`).code((0,n._)`Object.assign(${A}, ${M})`))}),mergeToName:(_,M,A)=>_.if((0,n._)`${A} !== true`,()=>{M===!0?_.assign(A,!0):(_.assign(A,(0,n._)`${A} || {}`),v(_,A,M))}),mergeValues:(_,M)=>_===!0?!0:{..._,...M},resultToName:y}),items:p({mergeNames:(_,M,A)=>_.if((0,n._)`${A} !== true && ${M} !== undefined`,()=>_.assign(A,(0,n._)`${M} === true ? true : ${A} > ${M} ? ${A} : ${M}`)),mergeToName:(_,M,A)=>_.if((0,n._)`${A} !== true`,()=>_.assign(A,M===!0?!0:(0,n._)`${A} > ${M} ? ${A} : ${M}`)),mergeValues:(_,M)=>_===!0?!0:Math.max(_,M),resultToName:(_,M)=>_.var("items",M)})};function y(_,M){if(M===!0)return _.var("props",!0);const A=_.var("props",(0,n._)`{}`);return M!==void 0&&v(_,A,M),A}Qe.evaluatedPropsToName=y;function v(_,M,A){Object.keys(A).forEach(U=>_.assign((0,n._)`${M}${(0,n.getProperty)(U)}`,!0))}Qe.setEvaluated=v;const f={};function u(_,M){return _.scopeValue("func",{ref:M,code:f[M.code]||(f[M.code]=new e._Code(M.code))})}Qe.useFunc=u;var g;(function(_){_[_.Num=0]="Num",_[_.Str=1]="Str"})(g||(Qe.Type=g={}));function x(_,M,A){if(_ instanceof n.Name){const U=M===g.Num;return A?U?(0,n._)`"[" + ${_} + "]"`:(0,n._)`"['" + ${_} + "']"`:U?(0,n._)`"/" + ${_}`:(0,n._)`"/" + ${_}.replace(/~/g, "~0").replace(/\\//g, "~1")`}return A?(0,n.getProperty)(_).toString():"/"+d(_)}Qe.getErrorPath=x;function S(_,M,A=_.opts.strictSchema){if(A){if(M=`strict mode: ${M}`,A===!0)throw new Error(M);_.self.logger.warn(M)}}return Qe.checkStrictMode=S,Qe}var Dr={},vc;function ei(){if(vc)return Dr;vc=1,Object.defineProperty(Dr,"__esModule",{value:!0});const n=tt(),e={data:new n.Name("data"),valCxt:new n.Name("valCxt"),instancePath:new n.Name("instancePath"),parentData:new n.Name("parentData"),parentDataProperty:new n.Name("parentDataProperty"),rootData:new n.Name("rootData"),dynamicAnchors:new n.Name("dynamicAnchors"),vErrors:new n.Name("vErrors"),errors:new n.Name("errors"),this:new n.Name("this"),self:new n.Name("self"),scope:new n.Name("scope"),json:new n.Name("json"),jsonPos:new n.Name("jsonPos"),jsonLen:new n.Name("jsonLen"),jsonPart:new n.Name("jsonPart")};return Dr.default=e,Dr}var yc;function ra(){return yc||(yc=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.extendErrors=n.resetErrorsCount=n.reportExtraError=n.reportError=n.keyword$DataError=n.keywordError=void 0;const e=tt(),t=ct(),i=ei();n.keywordError={message:({keyword:f})=>(0,e.str)`must pass "${f}" keyword validation`},n.keyword$DataError={message:({keyword:f,schemaType:u})=>u?(0,e.str)`"${f}" keyword must be ${u} ($data)`:(0,e.str)`"${f}" keyword is invalid ($data)`};function r(f,u=n.keywordError,g,x){const{it:S}=f,{gen:_,compositeRule:M,allErrors:A}=S,U=h(f,u,g);x??(M||A)?c(_,U):l(S,(0,e._)`[${U}]`)}n.reportError=r;function s(f,u=n.keywordError,g){const{it:x}=f,{gen:S,compositeRule:_,allErrors:M}=x,A=h(f,u,g);c(S,A),_||M||l(x,i.default.vErrors)}n.reportExtraError=s;function a(f,u){f.assign(i.default.errors,u),f.if((0,e._)`${i.default.vErrors} !== null`,()=>f.if(u,()=>f.assign((0,e._)`${i.default.vErrors}.length`,u),()=>f.assign(i.default.vErrors,null)))}n.resetErrorsCount=a;function o({gen:f,keyword:u,schemaValue:g,data:x,errsCount:S,it:_}){if(S===void 0)throw new Error("ajv implementation error");const M=f.name("err");f.forRange("i",S,i.default.errors,A=>{f.const(M,(0,e._)`${i.default.vErrors}[${A}]`),f.if((0,e._)`${M}.instancePath === undefined`,()=>f.assign((0,e._)`${M}.instancePath`,(0,e.strConcat)(i.default.instancePath,_.errorPath))),f.assign((0,e._)`${M}.schemaPath`,(0,e.str)`${_.errSchemaPath}/${u}`),_.opts.verbose&&(f.assign((0,e._)`${M}.schema`,g),f.assign((0,e._)`${M}.data`,x))})}n.extendErrors=o;function c(f,u){const g=f.const("err",u);f.if((0,e._)`${i.default.vErrors} === null`,()=>f.assign(i.default.vErrors,(0,e._)`[${g}]`),(0,e._)`${i.default.vErrors}.push(${g})`),f.code((0,e._)`${i.default.errors}++`)}function l(f,u){const{gen:g,validateName:x,schemaEnv:S}=f;S.$async?g.throw((0,e._)`new ${f.ValidationError}(${u})`):(g.assign((0,e._)`${x}.errors`,u),g.return(!1))}const d={keyword:new e.Name("keyword"),schemaPath:new e.Name("schemaPath"),params:new e.Name("params"),propertyName:new e.Name("propertyName"),message:new e.Name("message"),schema:new e.Name("schema"),parentSchema:new e.Name("parentSchema")};function h(f,u,g){const{createErrors:x}=f.it;return x===!1?(0,e._)`{}`:m(f,u,g)}function m(f,u,g={}){const{gen:x,it:S}=f,_=[p(S,g),y(f,g)];return v(f,u,_),x.object(..._)}function p({errorPath:f},{instancePath:u}){const g=u?(0,e.str)`${f}${(0,t.getErrorPath)(u,t.Type.Str)}`:f;return[i.default.instancePath,(0,e.strConcat)(i.default.instancePath,g)]}function y({keyword:f,it:{errSchemaPath:u}},{schemaPath:g,parentSchema:x}){let S=x?u:(0,e.str)`${u}/${f}`;return g&&(S=(0,e.str)`${S}${(0,t.getErrorPath)(g,t.Type.Str)}`),[d.schemaPath,S]}function v(f,{params:u,message:g},x){const{keyword:S,data:_,schemaValue:M,it:A}=f,{opts:U,propertyName:T,topSchemaRef:w,schemaPath:B}=A;x.push([d.keyword,S],[d.params,typeof u=="function"?u(f):u||(0,e._)`{}`]),U.messages&&x.push([d.message,typeof g=="function"?g(f):g]),U.verbose&&x.push([d.schema,M],[d.parentSchema,(0,e._)`${w}${B}`],[i.default.data,_]),T&&x.push([d.propertyName,T])}})(ma)),ma}var xc;function Ud(){if(xc)return ni;xc=1,Object.defineProperty(ni,"__esModule",{value:!0}),ni.boolOrEmptySchema=ni.topBoolOrEmptySchema=void 0;const n=ra(),e=tt(),t=ei(),i={message:"boolean schema is false"};function r(o){const{gen:c,schema:l,validateName:d}=o;l===!1?a(o,!1):typeof l=="object"&&l.$async===!0?c.return(t.default.data):(c.assign((0,e._)`${d}.errors`,null),c.return(!0))}ni.topBoolOrEmptySchema=r;function s(o,c){const{gen:l,schema:d}=o;d===!1?(l.var(c,!1),a(o)):l.var(c,!0)}ni.boolOrEmptySchema=s;function a(o,c){const{gen:l,data:d}=o,h={gen:l,keyword:"false schema",data:d,schema:!1,schemaCode:!1,schemaValue:!1,params:{},it:o};(0,n.reportError)(h,i,void 0,c)}return ni}var It={},ii={},Sc;function Nu(){if(Sc)return ii;Sc=1,Object.defineProperty(ii,"__esModule",{value:!0}),ii.getRules=ii.isJSONType=void 0;const n=["string","number","integer","boolean","null","object","array"],e=new Set(n);function t(r){return typeof r=="string"&&e.has(r)}ii.isJSONType=t;function i(){const r={number:{type:"number",rules:[]},string:{type:"string",rules:[]},array:{type:"array",rules:[]},object:{type:"object",rules:[]}};return{types:{...r,integer:!0,boolean:!0,null:!0},rules:[{rules:[]},r.number,r.string,r.array,r.object],post:{rules:[]},all:{},keywords:{}}}return ii.getRules=i,ii}var Tn={},Mc;function Fu(){if(Mc)return Tn;Mc=1,Object.defineProperty(Tn,"__esModule",{value:!0}),Tn.shouldUseRule=Tn.shouldUseGroup=Tn.schemaHasRulesForType=void 0;function n({schema:i,self:r},s){const a=r.RULES.types[s];return a&&a!==!0&&e(i,a)}Tn.schemaHasRulesForType=n;function e(i,r){return r.rules.some(s=>t(i,s))}Tn.shouldUseGroup=e;function t(i,r){var s;return i[r.keyword]!==void 0||((s=r.definition.implements)===null||s===void 0?void 0:s.some(a=>i[a]!==void 0))}return Tn.shouldUseRule=t,Tn}var Ec;function Ys(){if(Ec)return It;Ec=1,Object.defineProperty(It,"__esModule",{value:!0}),It.reportTypeError=It.checkDataTypes=It.checkDataType=It.coerceAndCheckDataType=It.getJSONTypes=It.getSchemaTypes=It.DataType=void 0;const n=Nu(),e=Fu(),t=ra(),i=tt(),r=ct();var s;(function(g){g[g.Correct=0]="Correct",g[g.Wrong=1]="Wrong"})(s||(It.DataType=s={}));function a(g){const x=o(g.type);if(x.includes("null")){if(g.nullable===!1)throw new Error("type: null contradicts nullable: false")}else{if(!x.length&&g.nullable!==void 0)throw new Error('"nullable" cannot be used without "type"');g.nullable===!0&&x.push("null")}return x}It.getSchemaTypes=a;function o(g){const x=Array.isArray(g)?g:g?[g]:[];if(x.every(n.isJSONType))return x;throw new Error("type must be JSONType or JSONType[]: "+x.join(","))}It.getJSONTypes=o;function c(g,x){const{gen:S,data:_,opts:M}=g,A=d(x,M.coerceTypes),U=x.length>0&&!(A.length===0&&x.length===1&&(0,e.schemaHasRulesForType)(g,x[0]));if(U){const T=y(x,_,M.strictNumbers,s.Wrong);S.if(T,()=>{A.length?h(g,x,A):f(g)})}return U}It.coerceAndCheckDataType=c;const l=new Set(["string","number","integer","boolean","null"]);function d(g,x){return x?g.filter(S=>l.has(S)||x==="array"&&S==="array"):[]}function h(g,x,S){const{gen:_,data:M,opts:A}=g,U=_.let("dataType",(0,i._)`typeof ${M}`),T=_.let("coerced",(0,i._)`undefined`);A.coerceTypes==="array"&&_.if((0,i._)`${U} == 'object' && Array.isArray(${M}) && ${M}.length == 1`,()=>_.assign(M,(0,i._)`${M}[0]`).assign(U,(0,i._)`typeof ${M}`).if(y(x,M,A.strictNumbers),()=>_.assign(T,M))),_.if((0,i._)`${T} !== undefined`);for(const B of S)(l.has(B)||B==="array"&&A.coerceTypes==="array")&&w(B);_.else(),f(g),_.endIf(),_.if((0,i._)`${T} !== undefined`,()=>{_.assign(M,T),m(g,T)});function w(B){switch(B){case"string":_.elseIf((0,i._)`${U} == "number" || ${U} == "boolean"`).assign(T,(0,i._)`"" + ${M}`).elseIf((0,i._)`${M} === null`).assign(T,(0,i._)`""`);return;case"number":_.elseIf((0,i._)`${U} == "boolean" || ${M} === null
              || (${U} == "string" && ${M} && ${M} == +${M})`).assign(T,(0,i._)`+${M}`);return;case"integer":_.elseIf((0,i._)`${U} === "boolean" || ${M} === null
              || (${U} === "string" && ${M} && ${M} == +${M} && !(${M} % 1))`).assign(T,(0,i._)`+${M}`);return;case"boolean":_.elseIf((0,i._)`${M} === "false" || ${M} === 0 || ${M} === null`).assign(T,!1).elseIf((0,i._)`${M} === "true" || ${M} === 1`).assign(T,!0);return;case"null":_.elseIf((0,i._)`${M} === "" || ${M} === 0 || ${M} === false`),_.assign(T,null);return;case"array":_.elseIf((0,i._)`${U} === "string" || ${U} === "number"
              || ${U} === "boolean" || ${M} === null`).assign(T,(0,i._)`[${M}]`)}}}function m({gen:g,parentData:x,parentDataProperty:S},_){g.if((0,i._)`${x} !== undefined`,()=>g.assign((0,i._)`${x}[${S}]`,_))}function p(g,x,S,_=s.Correct){const M=_===s.Correct?i.operators.EQ:i.operators.NEQ;let A;switch(g){case"null":return(0,i._)`${x} ${M} null`;case"array":A=(0,i._)`Array.isArray(${x})`;break;case"object":A=(0,i._)`${x} && typeof ${x} == "object" && !Array.isArray(${x})`;break;case"integer":A=U((0,i._)`!(${x} % 1) && !isNaN(${x})`);break;case"number":A=U();break;default:return(0,i._)`typeof ${x} ${M} ${g}`}return _===s.Correct?A:(0,i.not)(A);function U(T=i.nil){return(0,i.and)((0,i._)`typeof ${x} == "number"`,T,S?(0,i._)`isFinite(${x})`:i.nil)}}It.checkDataType=p;function y(g,x,S,_){if(g.length===1)return p(g[0],x,S,_);let M;const A=(0,r.toHash)(g);if(A.array&&A.object){const U=(0,i._)`typeof ${x} != "object"`;M=A.null?U:(0,i._)`!${x} || ${U}`,delete A.null,delete A.array,delete A.object}else M=i.nil;A.number&&delete A.integer;for(const U in A)M=(0,i.and)(M,p(U,x,S,_));return M}It.checkDataTypes=y;const v={message:({schema:g})=>`must be ${g}`,params:({schema:g,schemaValue:x})=>typeof g=="string"?(0,i._)`{type: ${g}}`:(0,i._)`{type: ${x}}`};function f(g){const x=u(g);(0,t.reportError)(x,v)}It.reportTypeError=f;function u(g){const{gen:x,data:S,schema:_}=g,M=(0,r.schemaRefOrVal)(g,_,"type");return{gen:x,keyword:"type",data:S,schema:_.type,schemaCode:M,schemaValue:M,parentSchema:_,params:{},it:g}}return It}var ir={},bc;function Ld(){if(bc)return ir;bc=1,Object.defineProperty(ir,"__esModule",{value:!0}),ir.assignDefaults=void 0;const n=tt(),e=ct();function t(r,s){const{properties:a,items:o}=r.schema;if(s==="object"&&a)for(const c in a)i(r,c,a[c].default);else s==="array"&&Array.isArray(o)&&o.forEach((c,l)=>i(r,l,c.default))}ir.assignDefaults=t;function i(r,s,a){const{gen:o,compositeRule:c,data:l,opts:d}=r;if(a===void 0)return;const h=(0,n._)`${l}${(0,n.getProperty)(s)}`;if(c){(0,e.checkStrictMode)(r,`default is ignored for: ${h}`);return}let m=(0,n._)`${h} === undefined`;d.useDefaults==="empty"&&(m=(0,n._)`${m} || ${h} === null || ${h} === ""`),o.if(m,(0,n._)`${h} = ${(0,n.stringify)(a)}`)}return ir}var on={},ft={},Ac;function pn(){if(Ac)return ft;Ac=1,Object.defineProperty(ft,"__esModule",{value:!0}),ft.validateUnion=ft.validateArray=ft.usePattern=ft.callValidateCode=ft.schemaProperties=ft.allSchemaProperties=ft.noPropertyInData=ft.propertyInData=ft.isOwnProperty=ft.hasPropFunc=ft.reportMissingProp=ft.checkMissingProp=ft.checkReportMissingProp=void 0;const n=tt(),e=ct(),t=ei(),i=ct();function r(g,x){const{gen:S,data:_,it:M}=g;S.if(d(S,_,x,M.opts.ownProperties),()=>{g.setParams({missingProperty:(0,n._)`${x}`},!0),g.error()})}ft.checkReportMissingProp=r;function s({gen:g,data:x,it:{opts:S}},_,M){return(0,n.or)(..._.map(A=>(0,n.and)(d(g,x,A,S.ownProperties),(0,n._)`${M} = ${A}`)))}ft.checkMissingProp=s;function a(g,x){g.setParams({missingProperty:x},!0),g.error()}ft.reportMissingProp=a;function o(g){return g.scopeValue("func",{ref:Object.prototype.hasOwnProperty,code:(0,n._)`Object.prototype.hasOwnProperty`})}ft.hasPropFunc=o;function c(g,x,S){return(0,n._)`${o(g)}.call(${x}, ${S})`}ft.isOwnProperty=c;function l(g,x,S,_){const M=(0,n._)`${x}${(0,n.getProperty)(S)} !== undefined`;return _?(0,n._)`${M} && ${c(g,x,S)}`:M}ft.propertyInData=l;function d(g,x,S,_){const M=(0,n._)`${x}${(0,n.getProperty)(S)} === undefined`;return _?(0,n.or)(M,(0,n.not)(c(g,x,S))):M}ft.noPropertyInData=d;function h(g){return g?Object.keys(g).filter(x=>x!=="__proto__"):[]}ft.allSchemaProperties=h;function m(g,x){return h(x).filter(S=>!(0,e.alwaysValidSchema)(g,x[S]))}ft.schemaProperties=m;function p({schemaCode:g,data:x,it:{gen:S,topSchemaRef:_,schemaPath:M,errorPath:A},it:U},T,w,B){const V=B?(0,n._)`${g}, ${x}, ${_}${M}`:x,H=[[t.default.instancePath,(0,n.strConcat)(t.default.instancePath,A)],[t.default.parentData,U.parentData],[t.default.parentDataProperty,U.parentDataProperty],[t.default.rootData,t.default.rootData]];U.opts.dynamicRef&&H.push([t.default.dynamicAnchors,t.default.dynamicAnchors]);const X=(0,n._)`${V}, ${S.object(...H)}`;return w!==n.nil?(0,n._)`${T}.call(${w}, ${X})`:(0,n._)`${T}(${X})`}ft.callValidateCode=p;const y=(0,n._)`new RegExp`;function v({gen:g,it:{opts:x}},S){const _=x.unicodeRegExp?"u":"",{regExp:M}=x.code,A=M(S,_);return g.scopeValue("pattern",{key:A.toString(),ref:A,code:(0,n._)`${M.code==="new RegExp"?y:(0,i.useFunc)(g,M)}(${S}, ${_})`})}ft.usePattern=v;function f(g){const{gen:x,data:S,keyword:_,it:M}=g,A=x.name("valid");if(M.allErrors){const T=x.let("valid",!0);return U(()=>x.assign(T,!1)),T}return x.var(A,!0),U(()=>x.break()),A;function U(T){const w=x.const("len",(0,n._)`${S}.length`);x.forRange("i",0,w,B=>{g.subschema({keyword:_,dataProp:B,dataPropType:e.Type.Num},A),x.if((0,n.not)(A),T)})}}ft.validateArray=f;function u(g){const{gen:x,schema:S,keyword:_,it:M}=g;if(!Array.isArray(S))throw new Error("ajv implementation error");if(S.some(w=>(0,e.alwaysValidSchema)(M,w))&&!M.opts.unevaluated)return;const U=x.let("valid",!1),T=x.name("_valid");x.block(()=>S.forEach((w,B)=>{const V=g.subschema({keyword:_,schemaProp:B,compositeRule:!0},T);x.assign(U,(0,n._)`${U} || ${T}`),g.mergeValidEvaluated(V,T)||x.if((0,n.not)(U))})),g.result(U,()=>g.reset(),()=>g.error(!0))}return ft.validateUnion=u,ft}var Tc;function Nd(){if(Tc)return on;Tc=1,Object.defineProperty(on,"__esModule",{value:!0}),on.validateKeywordUsage=on.validSchemaType=on.funcKeywordCode=on.macroKeywordCode=void 0;const n=tt(),e=ei(),t=pn(),i=ra();function r(m,p){const{gen:y,keyword:v,schema:f,parentSchema:u,it:g}=m,x=p.macro.call(g.self,f,u,g),S=l(y,v,x);g.opts.validateSchema!==!1&&g.self.validateSchema(x,!0);const _=y.name("valid");m.subschema({schema:x,schemaPath:n.nil,errSchemaPath:`${g.errSchemaPath}/${v}`,topSchemaRef:S,compositeRule:!0},_),m.pass(_,()=>m.error(!0))}on.macroKeywordCode=r;function s(m,p){var y;const{gen:v,keyword:f,schema:u,parentSchema:g,$data:x,it:S}=m;c(S,p);const _=!x&&p.compile?p.compile.call(S.self,u,g,S):p.validate,M=l(v,f,_),A=v.let("valid");m.block$data(A,U),m.ok((y=p.valid)!==null&&y!==void 0?y:A);function U(){if(p.errors===!1)B(),p.modifying&&a(m),V(()=>m.error());else{const H=p.async?T():w();p.modifying&&a(m),V(()=>o(m,H))}}function T(){const H=v.let("ruleErrs",null);return v.try(()=>B((0,n._)`await `),X=>v.assign(A,!1).if((0,n._)`${X} instanceof ${S.ValidationError}`,()=>v.assign(H,(0,n._)`${X}.errors`),()=>v.throw(X))),H}function w(){const H=(0,n._)`${M}.errors`;return v.assign(H,null),B(n.nil),H}function B(H=p.async?(0,n._)`await `:n.nil){const X=S.opts.passContext?e.default.this:e.default.self,j=!("compile"in p&&!x||p.schema===!1);v.assign(A,(0,n._)`${H}${(0,t.callValidateCode)(m,M,X,j)}`,p.modifying)}function V(H){var X;v.if((0,n.not)((X=p.valid)!==null&&X!==void 0?X:A),H)}}on.funcKeywordCode=s;function a(m){const{gen:p,data:y,it:v}=m;p.if(v.parentData,()=>p.assign(y,(0,n._)`${v.parentData}[${v.parentDataProperty}]`))}function o(m,p){const{gen:y}=m;y.if((0,n._)`Array.isArray(${p})`,()=>{y.assign(e.default.vErrors,(0,n._)`${e.default.vErrors} === null ? ${p} : ${e.default.vErrors}.concat(${p})`).assign(e.default.errors,(0,n._)`${e.default.vErrors}.length`),(0,i.extendErrors)(m)},()=>m.error())}function c({schemaEnv:m},p){if(p.async&&!m.$async)throw new Error("async keyword in sync schema")}function l(m,p,y){if(y===void 0)throw new Error(`keyword "${p}" failed to compile`);return m.scopeValue("keyword",typeof y=="function"?{ref:y}:{ref:y,code:(0,n.stringify)(y)})}function d(m,p,y=!1){return!p.length||p.some(v=>v==="array"?Array.isArray(m):v==="object"?m&&typeof m=="object"&&!Array.isArray(m):typeof m==v||y&&typeof m>"u")}on.validSchemaType=d;function h({schema:m,opts:p,self:y,errSchemaPath:v},f,u){if(Array.isArray(f.keyword)?!f.keyword.includes(u):f.keyword!==u)throw new Error("ajv implementation error");const g=f.dependencies;if(g?.some(x=>!Object.prototype.hasOwnProperty.call(m,x)))throw new Error(`parent schema must have dependencies of ${u}: ${g.join(",")}`);if(f.validateSchema&&!f.validateSchema(m[u])){const S=`keyword "${u}" value is invalid at path "${v}": `+y.errorsText(f.validateSchema.errors);if(p.validateSchema==="log")y.logger.error(S);else throw new Error(S)}}return on.validateKeywordUsage=h,on}var wn={},wc;function Fd(){if(wc)return wn;wc=1,Object.defineProperty(wn,"__esModule",{value:!0}),wn.extendSubschemaMode=wn.extendSubschemaData=wn.getSubschema=void 0;const n=tt(),e=ct();function t(s,{keyword:a,schemaProp:o,schema:c,schemaPath:l,errSchemaPath:d,topSchemaRef:h}){if(a!==void 0&&c!==void 0)throw new Error('both "keyword" and "schema" passed, only one allowed');if(a!==void 0){const m=s.schema[a];return o===void 0?{schema:m,schemaPath:(0,n._)`${s.schemaPath}${(0,n.getProperty)(a)}`,errSchemaPath:`${s.errSchemaPath}/${a}`}:{schema:m[o],schemaPath:(0,n._)`${s.schemaPath}${(0,n.getProperty)(a)}${(0,n.getProperty)(o)}`,errSchemaPath:`${s.errSchemaPath}/${a}/${(0,e.escapeFragment)(o)}`}}if(c!==void 0){if(l===void 0||d===void 0||h===void 0)throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');return{schema:c,schemaPath:l,topSchemaRef:h,errSchemaPath:d}}throw new Error('either "keyword" or "schema" must be passed')}wn.getSubschema=t;function i(s,a,{dataProp:o,dataPropType:c,data:l,dataTypes:d,propertyName:h}){if(l!==void 0&&o!==void 0)throw new Error('both "data" and "dataProp" passed, only one allowed');const{gen:m}=a;if(o!==void 0){const{errorPath:y,dataPathArr:v,opts:f}=a,u=m.let("data",(0,n._)`${a.data}${(0,n.getProperty)(o)}`,!0);p(u),s.errorPath=(0,n.str)`${y}${(0,e.getErrorPath)(o,c,f.jsPropertySyntax)}`,s.parentDataProperty=(0,n._)`${o}`,s.dataPathArr=[...v,s.parentDataProperty]}if(l!==void 0){const y=l instanceof n.Name?l:m.let("data",l,!0);p(y),h!==void 0&&(s.propertyName=h)}d&&(s.dataTypes=d);function p(y){s.data=y,s.dataLevel=a.dataLevel+1,s.dataTypes=[],a.definedProperties=new Set,s.parentData=a.data,s.dataNames=[...a.dataNames,y]}}wn.extendSubschemaData=i;function r(s,{jtdDiscriminator:a,jtdMetadata:o,compositeRule:c,createErrors:l,allErrors:d}){c!==void 0&&(s.compositeRule=c),l!==void 0&&(s.createErrors=l),d!==void 0&&(s.allErrors=d),s.jtdDiscriminator=a,s.jtdMetadata=o}return wn.extendSubschemaMode=r,wn}var Ft={},ya,Rc;function Ou(){return Rc||(Rc=1,ya=function n(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var i,r,s;if(Array.isArray(e)){if(i=e.length,i!=t.length)return!1;for(r=i;r--!==0;)if(!n(e[r],t[r]))return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();if(s=Object.keys(e),i=s.length,i!==Object.keys(t).length)return!1;for(r=i;r--!==0;)if(!Object.prototype.hasOwnProperty.call(t,s[r]))return!1;for(r=i;r--!==0;){var a=s[r];if(!n(e[a],t[a]))return!1}return!0}return e!==e&&t!==t}),ya}var xa={exports:{}},Cc;function Od(){if(Cc)return xa.exports;Cc=1;var n=xa.exports=function(i,r,s){typeof r=="function"&&(s=r,r={}),s=r.cb||s;var a=typeof s=="function"?s:s.pre||function(){},o=s.post||function(){};e(r,a,o,i,"",i)};n.keywords={additionalItems:!0,items:!0,contains:!0,additionalProperties:!0,propertyNames:!0,not:!0,if:!0,then:!0,else:!0},n.arrayKeywords={items:!0,allOf:!0,anyOf:!0,oneOf:!0},n.propsKeywords={$defs:!0,definitions:!0,properties:!0,patternProperties:!0,dependencies:!0},n.skipKeywords={default:!0,enum:!0,const:!0,required:!0,maximum:!0,minimum:!0,exclusiveMaximum:!0,exclusiveMinimum:!0,multipleOf:!0,maxLength:!0,minLength:!0,pattern:!0,format:!0,maxItems:!0,minItems:!0,uniqueItems:!0,maxProperties:!0,minProperties:!0};function e(i,r,s,a,o,c,l,d,h,m){if(a&&typeof a=="object"&&!Array.isArray(a)){r(a,o,c,l,d,h,m);for(var p in a){var y=a[p];if(Array.isArray(y)){if(p in n.arrayKeywords)for(var v=0;v<y.length;v++)e(i,r,s,y[v],o+"/"+p+"/"+v,c,o,p,a,v)}else if(p in n.propsKeywords){if(y&&typeof y=="object")for(var f in y)e(i,r,s,y[f],o+"/"+p+"/"+t(f),c,o,p,a,f)}else(p in n.keywords||i.allKeys&&!(p in n.skipKeywords))&&e(i,r,s,y,o+"/"+p,c,o,p,a)}s(a,o,c,l,d,h,m)}}function t(i){return i.replace(/~/g,"~0").replace(/\//g,"~1")}return xa.exports}var Pc;function sa(){if(Pc)return Ft;Pc=1,Object.defineProperty(Ft,"__esModule",{value:!0}),Ft.getSchemaRefs=Ft.resolveUrl=Ft.normalizeId=Ft._getFullPath=Ft.getFullPath=Ft.inlineRef=void 0;const n=ct(),e=Ou(),t=Od(),i=new Set(["type","format","pattern","maxLength","minLength","maxProperties","minProperties","maxItems","minItems","maximum","minimum","uniqueItems","multipleOf","required","enum","const"]);function r(v,f=!0){return typeof v=="boolean"?!0:f===!0?!a(v):f?o(v)<=f:!1}Ft.inlineRef=r;const s=new Set(["$ref","$recursiveRef","$recursiveAnchor","$dynamicRef","$dynamicAnchor"]);function a(v){for(const f in v){if(s.has(f))return!0;const u=v[f];if(Array.isArray(u)&&u.some(a)||typeof u=="object"&&a(u))return!0}return!1}function o(v){let f=0;for(const u in v){if(u==="$ref")return 1/0;if(f++,!i.has(u)&&(typeof v[u]=="object"&&(0,n.eachItem)(v[u],g=>f+=o(g)),f===1/0))return 1/0}return f}function c(v,f="",u){u!==!1&&(f=h(f));const g=v.parse(f);return l(v,g)}Ft.getFullPath=c;function l(v,f){return v.serialize(f).split("#")[0]+"#"}Ft._getFullPath=l;const d=/#\/?$/;function h(v){return v?v.replace(d,""):""}Ft.normalizeId=h;function m(v,f,u){return u=h(u),v.resolve(f,u)}Ft.resolveUrl=m;const p=/^[a-z_][-a-z0-9._]*$/i;function y(v,f){if(typeof v=="boolean")return{};const{schemaId:u,uriResolver:g}=this.opts,x=h(v[u]||f),S={"":x},_=c(g,x,!1),M={},A=new Set;return t(v,{allKeys:!0},(w,B,V,H)=>{if(H===void 0)return;const X=_+B;let j=S[H];typeof w[u]=="string"&&(j=K.call(this,w[u])),ie.call(this,w.$anchor),ie.call(this,w.$dynamicAnchor),S[B]=j;function K($){const fe=this.opts.uriResolver.resolve;if($=h(j?fe(j,$):$),A.has($))throw T($);A.add($);let Z=this.refs[$];return typeof Z=="string"&&(Z=this.refs[Z]),typeof Z=="object"?U(w,Z.schema,$):$!==h(X)&&($[0]==="#"?(U(w,M[$],$),M[$]=w):this.refs[$]=X),$}function ie($){if(typeof $=="string"){if(!p.test($))throw new Error(`invalid anchor "${$}"`);K.call(this,`#${$}`)}}}),M;function U(w,B,V){if(B!==void 0&&!e(w,B))throw T(V)}function T(w){return new Error(`reference "${w}" resolves to more than one schema`)}}return Ft.getSchemaRefs=y,Ft}var Ic;function aa(){if(Ic)return An;Ic=1,Object.defineProperty(An,"__esModule",{value:!0}),An.getData=An.KeywordCxt=An.validateFunctionCode=void 0;const n=Ud(),e=Ys(),t=Fu(),i=Ys(),r=Ld(),s=Nd(),a=Fd(),o=tt(),c=ei(),l=sa(),d=ct(),h=ra();function m(z){if(_(z)&&(A(z),S(z))){f(z);return}p(z,()=>(0,n.topBoolOrEmptySchema)(z))}An.validateFunctionCode=m;function p({gen:z,validateName:W,schema:D,schemaEnv:ce,opts:re},pe){re.code.es5?z.func(W,(0,o._)`${c.default.data}, ${c.default.valCxt}`,ce.$async,()=>{z.code((0,o._)`"use strict"; ${g(D,re)}`),v(z,re),z.code(pe)}):z.func(W,(0,o._)`${c.default.data}, ${y(re)}`,ce.$async,()=>z.code(g(D,re)).code(pe))}function y(z){return(0,o._)`{${c.default.instancePath}="", ${c.default.parentData}, ${c.default.parentDataProperty}, ${c.default.rootData}=${c.default.data}${z.dynamicRef?(0,o._)`, ${c.default.dynamicAnchors}={}`:o.nil}}={}`}function v(z,W){z.if(c.default.valCxt,()=>{z.var(c.default.instancePath,(0,o._)`${c.default.valCxt}.${c.default.instancePath}`),z.var(c.default.parentData,(0,o._)`${c.default.valCxt}.${c.default.parentData}`),z.var(c.default.parentDataProperty,(0,o._)`${c.default.valCxt}.${c.default.parentDataProperty}`),z.var(c.default.rootData,(0,o._)`${c.default.valCxt}.${c.default.rootData}`),W.dynamicRef&&z.var(c.default.dynamicAnchors,(0,o._)`${c.default.valCxt}.${c.default.dynamicAnchors}`)},()=>{z.var(c.default.instancePath,(0,o._)`""`),z.var(c.default.parentData,(0,o._)`undefined`),z.var(c.default.parentDataProperty,(0,o._)`undefined`),z.var(c.default.rootData,c.default.data),W.dynamicRef&&z.var(c.default.dynamicAnchors,(0,o._)`{}`)})}function f(z){const{schema:W,opts:D,gen:ce}=z;p(z,()=>{D.$comment&&W.$comment&&H(z),w(z),ce.let(c.default.vErrors,null),ce.let(c.default.errors,0),D.unevaluated&&u(z),U(z),X(z)})}function u(z){const{gen:W,validateName:D}=z;z.evaluated=W.const("evaluated",(0,o._)`${D}.evaluated`),W.if((0,o._)`${z.evaluated}.dynamicProps`,()=>W.assign((0,o._)`${z.evaluated}.props`,(0,o._)`undefined`)),W.if((0,o._)`${z.evaluated}.dynamicItems`,()=>W.assign((0,o._)`${z.evaluated}.items`,(0,o._)`undefined`))}function g(z,W){const D=typeof z=="object"&&z[W.schemaId];return D&&(W.code.source||W.code.process)?(0,o._)`/*# sourceURL=${D} */`:o.nil}function x(z,W){if(_(z)&&(A(z),S(z))){M(z,W);return}(0,n.boolOrEmptySchema)(z,W)}function S({schema:z,self:W}){if(typeof z=="boolean")return!z;for(const D in z)if(W.RULES.all[D])return!0;return!1}function _(z){return typeof z.schema!="boolean"}function M(z,W){const{schema:D,gen:ce,opts:re}=z;re.$comment&&D.$comment&&H(z),B(z),V(z);const pe=ce.const("_errs",c.default.errors);U(z,pe),ce.var(W,(0,o._)`${pe} === ${c.default.errors}`)}function A(z){(0,d.checkUnknownRules)(z),T(z)}function U(z,W){if(z.opts.jtd)return K(z,[],!1,W);const D=(0,e.getSchemaTypes)(z.schema),ce=(0,e.coerceAndCheckDataType)(z,D);K(z,D,!ce,W)}function T(z){const{schema:W,errSchemaPath:D,opts:ce,self:re}=z;W.$ref&&ce.ignoreKeywordsWithRef&&(0,d.schemaHasRulesButRef)(W,re.RULES)&&re.logger.warn(`$ref: keywords ignored in schema at path "${D}"`)}function w(z){const{schema:W,opts:D}=z;W.default!==void 0&&D.useDefaults&&D.strictSchema&&(0,d.checkStrictMode)(z,"default is ignored in the schema root")}function B(z){const W=z.schema[z.opts.schemaId];W&&(z.baseId=(0,l.resolveUrl)(z.opts.uriResolver,z.baseId,W))}function V(z){if(z.schema.$async&&!z.schemaEnv.$async)throw new Error("async schema in sync schema")}function H({gen:z,schemaEnv:W,schema:D,errSchemaPath:ce,opts:re}){const pe=D.$comment;if(re.$comment===!0)z.code((0,o._)`${c.default.self}.logger.log(${pe})`);else if(typeof re.$comment=="function"){const ve=(0,o.str)`${ce}/$comment`,Be=z.scopeValue("root",{ref:W.root});z.code((0,o._)`${c.default.self}.opts.$comment(${pe}, ${ve}, ${Be}.schema)`)}}function X(z){const{gen:W,schemaEnv:D,validateName:ce,ValidationError:re,opts:pe}=z;D.$async?W.if((0,o._)`${c.default.errors} === 0`,()=>W.return(c.default.data),()=>W.throw((0,o._)`new ${re}(${c.default.vErrors})`)):(W.assign((0,o._)`${ce}.errors`,c.default.vErrors),pe.unevaluated&&j(z),W.return((0,o._)`${c.default.errors} === 0`))}function j({gen:z,evaluated:W,props:D,items:ce}){D instanceof o.Name&&z.assign((0,o._)`${W}.props`,D),ce instanceof o.Name&&z.assign((0,o._)`${W}.items`,ce)}function K(z,W,D,ce){const{gen:re,schema:pe,data:ve,allErrors:Be,opts:ye,self:be}=z,{RULES:ze}=be;if(pe.$ref&&(ye.ignoreKeywordsWithRef||!(0,d.schemaHasRulesButRef)(pe,ze))){re.block(()=>F(z,"$ref",ze.all.$ref.definition));return}ye.jtd||$(z,W),re.block(()=>{for(const N of ze.rules)Ze(N);Ze(ze.post)});function Ze(N){(0,t.shouldUseGroup)(pe,N)&&(N.type?(re.if((0,i.checkDataType)(N.type,ve,ye.strictNumbers)),ie(z,N),W.length===1&&W[0]===N.type&&D&&(re.else(),(0,i.reportTypeError)(z)),re.endIf()):ie(z,N),Be||re.if((0,o._)`${c.default.errors} === ${ce||0}`))}}function ie(z,W){const{gen:D,schema:ce,opts:{useDefaults:re}}=z;re&&(0,r.assignDefaults)(z,W.type),D.block(()=>{for(const pe of W.rules)(0,t.shouldUseRule)(ce,pe)&&F(z,pe.keyword,pe.definition,W.type)})}function $(z,W){z.schemaEnv.meta||!z.opts.strictTypes||(fe(z,W),z.opts.allowUnionTypes||Z(z,W),P(z,z.dataTypes))}function fe(z,W){if(W.length){if(!z.dataTypes.length){z.dataTypes=W;return}W.forEach(D=>{L(z.dataTypes,D)||E(z,`type "${D}" not allowed by context "${z.dataTypes.join(",")}"`)}),b(z,W)}}function Z(z,W){W.length>1&&!(W.length===2&&W.includes("null"))&&E(z,"use allowUnionTypes to allow union type keyword")}function P(z,W){const D=z.self.RULES.all;for(const ce in D){const re=D[ce];if(typeof re=="object"&&(0,t.shouldUseRule)(z.schema,re)){const{type:pe}=re.definition;pe.length&&!pe.some(ve=>O(W,ve))&&E(z,`missing type "${pe.join(",")}" for keyword "${ce}"`)}}}function O(z,W){return z.includes(W)||W==="number"&&z.includes("integer")}function L(z,W){return z.includes(W)||W==="integer"&&z.includes("number")}function b(z,W){const D=[];for(const ce of z.dataTypes)L(W,ce)?D.push(ce):W.includes("integer")&&ce==="number"&&D.push("integer");z.dataTypes=D}function E(z,W){const D=z.schemaEnv.baseId+z.errSchemaPath;W+=` at "${D}" (strictTypes)`,(0,d.checkStrictMode)(z,W,z.opts.strictTypes)}class C{constructor(W,D,ce){if((0,s.validateKeywordUsage)(W,D,ce),this.gen=W.gen,this.allErrors=W.allErrors,this.keyword=ce,this.data=W.data,this.schema=W.schema[ce],this.$data=D.$data&&W.opts.$data&&this.schema&&this.schema.$data,this.schemaValue=(0,d.schemaRefOrVal)(W,this.schema,ce,this.$data),this.schemaType=D.schemaType,this.parentSchema=W.schema,this.params={},this.it=W,this.def=D,this.$data)this.schemaCode=W.gen.const("vSchema",oe(this.$data,W));else if(this.schemaCode=this.schemaValue,!(0,s.validSchemaType)(this.schema,D.schemaType,D.allowUndefined))throw new Error(`${ce} value must be ${JSON.stringify(D.schemaType)}`);("code"in D?D.trackErrors:D.errors!==!1)&&(this.errsCount=W.gen.const("_errs",c.default.errors))}result(W,D,ce){this.failResult((0,o.not)(W),D,ce)}failResult(W,D,ce){this.gen.if(W),ce?ce():this.error(),D?(this.gen.else(),D(),this.allErrors&&this.gen.endIf()):this.allErrors?this.gen.endIf():this.gen.else()}pass(W,D){this.failResult((0,o.not)(W),void 0,D)}fail(W){if(W===void 0){this.error(),this.allErrors||this.gen.if(!1);return}this.gen.if(W),this.error(),this.allErrors?this.gen.endIf():this.gen.else()}fail$data(W){if(!this.$data)return this.fail(W);const{schemaCode:D}=this;this.fail((0,o._)`${D} !== undefined && (${(0,o.or)(this.invalid$data(),W)})`)}error(W,D,ce){if(D){this.setParams(D),this._error(W,ce),this.setParams({});return}this._error(W,ce)}_error(W,D){(W?h.reportExtraError:h.reportError)(this,this.def.error,D)}$dataError(){(0,h.reportError)(this,this.def.$dataError||h.keyword$DataError)}reset(){if(this.errsCount===void 0)throw new Error('add "trackErrors" to keyword definition');(0,h.resetErrorsCount)(this.gen,this.errsCount)}ok(W){this.allErrors||this.gen.if(W)}setParams(W,D){D?Object.assign(this.params,W):this.params=W}block$data(W,D,ce=o.nil){this.gen.block(()=>{this.check$data(W,ce),D()})}check$data(W=o.nil,D=o.nil){if(!this.$data)return;const{gen:ce,schemaCode:re,schemaType:pe,def:ve}=this;ce.if((0,o.or)((0,o._)`${re} === undefined`,D)),W!==o.nil&&ce.assign(W,!0),(pe.length||ve.validateSchema)&&(ce.elseIf(this.invalid$data()),this.$dataError(),W!==o.nil&&ce.assign(W,!1)),ce.else()}invalid$data(){const{gen:W,schemaCode:D,schemaType:ce,def:re,it:pe}=this;return(0,o.or)(ve(),Be());function ve(){if(ce.length){if(!(D instanceof o.Name))throw new Error("ajv implementation error");const ye=Array.isArray(ce)?ce:[ce];return(0,o._)`${(0,i.checkDataTypes)(ye,D,pe.opts.strictNumbers,i.DataType.Wrong)}`}return o.nil}function Be(){if(re.validateSchema){const ye=W.scopeValue("validate$data",{ref:re.validateSchema});return(0,o._)`!${ye}(${D})`}return o.nil}}subschema(W,D){const ce=(0,a.getSubschema)(this.it,W);(0,a.extendSubschemaData)(ce,this.it,W),(0,a.extendSubschemaMode)(ce,W);const re={...this.it,...ce,items:void 0,props:void 0};return x(re,D),re}mergeEvaluated(W,D){const{it:ce,gen:re}=this;ce.opts.unevaluated&&(ce.props!==!0&&W.props!==void 0&&(ce.props=d.mergeEvaluated.props(re,W.props,ce.props,D)),ce.items!==!0&&W.items!==void 0&&(ce.items=d.mergeEvaluated.items(re,W.items,ce.items,D)))}mergeValidEvaluated(W,D){const{it:ce,gen:re}=this;if(ce.opts.unevaluated&&(ce.props!==!0||ce.items!==!0))return re.if(D,()=>this.mergeEvaluated(W,o.Name)),!0}}An.KeywordCxt=C;function F(z,W,D,ce){const re=new C(z,D,W);"code"in D?D.code(re,ce):re.$data&&D.validate?(0,s.funcKeywordCode)(re,D):"macro"in D?(0,s.macroKeywordCode)(re,D):(D.compile||D.validate)&&(0,s.funcKeywordCode)(re,D)}const k=/^\/(?:[^~]|~0|~1)*$/,ee=/^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;function oe(z,{dataLevel:W,dataNames:D,dataPathArr:ce}){let re,pe;if(z==="")return c.default.rootData;if(z[0]==="/"){if(!k.test(z))throw new Error(`Invalid JSON-pointer: ${z}`);re=z,pe=c.default.rootData}else{const be=ee.exec(z);if(!be)throw new Error(`Invalid JSON-pointer: ${z}`);const ze=+be[1];if(re=be[2],re==="#"){if(ze>=W)throw new Error(ye("property/index",ze));return ce[W-ze]}if(ze>W)throw new Error(ye("data",ze));if(pe=D[W-ze],!re)return pe}let ve=pe;const Be=re.split("/");for(const be of Be)be&&(pe=(0,o._)`${pe}${(0,o.getProperty)((0,d.unescapeJsonPointer)(be))}`,ve=(0,o._)`${ve} && ${pe}`);return ve;function ye(be,ze){return`Cannot access ${be} ${ze} levels up, current level is ${W}`}}return An.getData=oe,An}var Ur={},Dc;function Jo(){if(Dc)return Ur;Dc=1,Object.defineProperty(Ur,"__esModule",{value:!0});class n extends Error{constructor(t){super("validation failed"),this.errors=t,this.ajv=this.validation=!0}}return Ur.default=n,Ur}var Lr={},Uc;function oa(){if(Uc)return Lr;Uc=1,Object.defineProperty(Lr,"__esModule",{value:!0});const n=sa();class e extends Error{constructor(i,r,s,a){super(a||`can't resolve reference ${s} from id ${r}`),this.missingRef=(0,n.resolveUrl)(i,r,s),this.missingSchema=(0,n.normalizeId)((0,n.getFullPath)(i,this.missingRef))}}return Lr.default=e,Lr}var Wt={},Lc;function Qo(){if(Lc)return Wt;Lc=1,Object.defineProperty(Wt,"__esModule",{value:!0}),Wt.resolveSchema=Wt.getCompilingSchema=Wt.resolveRef=Wt.compileSchema=Wt.SchemaEnv=void 0;const n=tt(),e=Jo(),t=ei(),i=sa(),r=ct(),s=aa();class a{constructor(u){var g;this.refs={},this.dynamicAnchors={};let x;typeof u.schema=="object"&&(x=u.schema),this.schema=u.schema,this.schemaId=u.schemaId,this.root=u.root||this,this.baseId=(g=u.baseId)!==null&&g!==void 0?g:(0,i.normalizeId)(x?.[u.schemaId||"$id"]),this.schemaPath=u.schemaPath,this.localRefs=u.localRefs,this.meta=u.meta,this.$async=x?.$async,this.refs={}}}Wt.SchemaEnv=a;function o(f){const u=d.call(this,f);if(u)return u;const g=(0,i.getFullPath)(this.opts.uriResolver,f.root.baseId),{es5:x,lines:S}=this.opts.code,{ownProperties:_}=this.opts,M=new n.CodeGen(this.scope,{es5:x,lines:S,ownProperties:_});let A;f.$async&&(A=M.scopeValue("Error",{ref:e.default,code:(0,n._)`require("ajv/dist/runtime/validation_error").default`}));const U=M.scopeName("validate");f.validateName=U;const T={gen:M,allErrors:this.opts.allErrors,data:t.default.data,parentData:t.default.parentData,parentDataProperty:t.default.parentDataProperty,dataNames:[t.default.data],dataPathArr:[n.nil],dataLevel:0,dataTypes:[],definedProperties:new Set,topSchemaRef:M.scopeValue("schema",this.opts.code.source===!0?{ref:f.schema,code:(0,n.stringify)(f.schema)}:{ref:f.schema}),validateName:U,ValidationError:A,schema:f.schema,schemaEnv:f,rootId:g,baseId:f.baseId||g,schemaPath:n.nil,errSchemaPath:f.schemaPath||(this.opts.jtd?"":"#"),errorPath:(0,n._)`""`,opts:this.opts,self:this};let w;try{this._compilations.add(f),(0,s.validateFunctionCode)(T),M.optimize(this.opts.code.optimize);const B=M.toString();w=`${M.scopeRefs(t.default.scope)}return ${B}`,this.opts.code.process&&(w=this.opts.code.process(w,f));const H=new Function(`${t.default.self}`,`${t.default.scope}`,w)(this,this.scope.get());if(this.scope.value(U,{ref:H}),H.errors=null,H.schema=f.schema,H.schemaEnv=f,f.$async&&(H.$async=!0),this.opts.code.source===!0&&(H.source={validateName:U,validateCode:B,scopeValues:M._values}),this.opts.unevaluated){const{props:X,items:j}=T;H.evaluated={props:X instanceof n.Name?void 0:X,items:j instanceof n.Name?void 0:j,dynamicProps:X instanceof n.Name,dynamicItems:j instanceof n.Name},H.source&&(H.source.evaluated=(0,n.stringify)(H.evaluated))}return f.validate=H,f}catch(B){throw delete f.validate,delete f.validateName,w&&this.logger.error("Error compiling schema, function code:",w),B}finally{this._compilations.delete(f)}}Wt.compileSchema=o;function c(f,u,g){var x;g=(0,i.resolveUrl)(this.opts.uriResolver,u,g);const S=f.refs[g];if(S)return S;let _=m.call(this,f,g);if(_===void 0){const M=(x=f.localRefs)===null||x===void 0?void 0:x[g],{schemaId:A}=this.opts;M&&(_=new a({schema:M,schemaId:A,root:f,baseId:u}))}if(_!==void 0)return f.refs[g]=l.call(this,_)}Wt.resolveRef=c;function l(f){return(0,i.inlineRef)(f.schema,this.opts.inlineRefs)?f.schema:f.validate?f:o.call(this,f)}function d(f){for(const u of this._compilations)if(h(u,f))return u}Wt.getCompilingSchema=d;function h(f,u){return f.schema===u.schema&&f.root===u.root&&f.baseId===u.baseId}function m(f,u){let g;for(;typeof(g=this.refs[u])=="string";)u=g;return g||this.schemas[u]||p.call(this,f,u)}function p(f,u){const g=this.opts.uriResolver.parse(u),x=(0,i._getFullPath)(this.opts.uriResolver,g);let S=(0,i.getFullPath)(this.opts.uriResolver,f.baseId,void 0);if(Object.keys(f.schema).length>0&&x===S)return v.call(this,g,f);const _=(0,i.normalizeId)(x),M=this.refs[_]||this.schemas[_];if(typeof M=="string"){const A=p.call(this,f,M);return typeof A?.schema!="object"?void 0:v.call(this,g,A)}if(typeof M?.schema=="object"){if(M.validate||o.call(this,M),_===(0,i.normalizeId)(u)){const{schema:A}=M,{schemaId:U}=this.opts,T=A[U];return T&&(S=(0,i.resolveUrl)(this.opts.uriResolver,S,T)),new a({schema:A,schemaId:U,root:f,baseId:S})}return v.call(this,g,M)}}Wt.resolveSchema=p;const y=new Set(["properties","patternProperties","enum","dependencies","definitions"]);function v(f,{baseId:u,schema:g,root:x}){var S;if(((S=f.fragment)===null||S===void 0?void 0:S[0])!=="/")return;for(const A of f.fragment.slice(1).split("/")){if(typeof g=="boolean")return;const U=g[(0,r.unescapeFragment)(A)];if(U===void 0)return;g=U;const T=typeof g=="object"&&g[this.opts.schemaId];!y.has(A)&&T&&(u=(0,i.resolveUrl)(this.opts.uriResolver,u,T))}let _;if(typeof g!="boolean"&&g.$ref&&!(0,r.schemaHasRulesButRef)(g,this.RULES)){const A=(0,i.resolveUrl)(this.opts.uriResolver,u,g.$ref);_=p.call(this,x,A)}const{schemaId:M}=this.opts;if(_=_||new a({schema:g,schemaId:M,root:x,baseId:u}),_.schema!==_.root.schema)return _}return Wt}const Bd="https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",kd="Meta-schema for $data reference (JSON AnySchema extension proposal)",zd="object",Vd=["$data"],Hd={$data:{type:"string",anyOf:[{format:"relative-json-pointer"},{format:"json-pointer"}]}},Gd=!1,$d={$id:Bd,description:kd,type:zd,required:Vd,properties:Hd,additionalProperties:Gd};var Nr={},rr={exports:{}},Sa,Nc;function Bu(){if(Nc)return Sa;Nc=1;const n=RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),e=RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),t=RegExp.prototype.test.bind(/^\d*$/u),i=RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),r=RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),s=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),a=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),o=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),c=new Array(256);{const P="0123456789ABCDEF";for(let O=0;O<256;O++)c[O]="%"+P[O>>4]+P[O&15]}function l(P){return P<2048?c[192|P>>6]+c[128|P&63]:P<65536?c[224|P>>12]+c[128|P>>6&63]+c[128|P&63]:c[240|P>>18]+c[128|P>>12&63]+c[128|P>>6&63]+c[128|P&63]}function d(P){let O="",L=0,b=0;for(b=0;b<P.length;b++)if(L=P[b].charCodeAt(0),L!==48){if(!(L>=48&&L<=57||L>=65&&L<=70||L>=97&&L<=102))return"";O+=P[b];break}for(b+=1;b<P.length;b++){if(L=P[b].charCodeAt(0),!(L>=48&&L<=57||L>=65&&L<=70||L>=97&&L<=102))return"";O+=P[b]}return O}const h=RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/),m=RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),p=RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/),y=RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);function v(P){if(P.length===0)return!1;for(let O=0;O<P.length;O++)if(!p(P[O])){if(P[O]==="%"&&O+2<P.length&&i(P.slice(O+1,O+3))){O+=2;continue}return!1}return!0}function f(P){let O=-1,L=0,b=-1,E=0;for(let k=0;k<P.length;k++)P[k]==="0"?(b===-1&&(b=k),E++,E>L&&(L=E,O=b)):(b=-1,E=0);if(L<2)return P.join(":");const C=P.slice(0,O).join(":"),F=P.slice(O+L).join(":");return C+"::"+F}function u(P){const O=P.indexOf("::");if(O!==-1&&P.indexOf("::",O+1)!==-1)return;const L=O===-1?P.split(":"):P.slice(0,O).split(":"),b=O===-1?[]:P.slice(O+2).split(":");O!==-1&&(L.length===1&&L[0]===""&&(L.length=0),b.length===1&&b[0]===""&&(b.length=0));const E=L.concat(b);let C=0;for(let k=0;k<E.length;k++){const ee=E[k];if(ee==="")return;if(ee.indexOf(".")!==-1){if(k!==E.length-1||O!==-1&&b.length===0||!e(ee))return;C+=2;continue}if(!h(ee))return;E[k]=parseInt(ee,16).toString(16),C++}if(O===-1)return C!==8?void 0:f(E);if(C>=8)return;const F=E.slice(0,L.length);for(let k=C;k<8;k++)F.push("0");for(let k=L.length;k<E.length;k++)F.push(E[k]);return f(F)}function g(P){const O=P[0]==="["&&P[P.length-1]==="]";if((P[0]==="["||P[P.length-1]==="]")&&!O)return{host:P,isIPV6:!1,error:!0};let b=O?P.slice(1,-1):P;if(O&&m(b))return b=b.toLowerCase(),{host:`[${b}]`,escapedHost:b,isIPV6:!1,isIPVFuture:!0};if(x(b,":")<2)return{host:P,isIPV6:!1,error:O};let E="";const C=b.indexOf("%");if(C!==-1){const k=b.slice(C,C+3).toLowerCase()==="%25"?3:1;if(E=b.slice(C+k),!v(E))return{host:P,isIPV6:!1,error:!0};b=b.slice(0,C)}const F=u(b);return F===void 0?{host:P,isIPV6:!1,error:!0}:{host:F+(E?"%"+E:""),escapedHost:F+(E?"%25"+E:""),isIPV6:!0}}function x(P,O){let L=0;for(let b=0;b<P.length;b++)P[b]===O&&L++;return L}function S(P){let O=P;const L=[];let b=-1,E=0;for(;E=O.length;){if(E===1){if(O===".")break;if(O==="/"){L.push("/");break}else{L.push(O);break}}else if(E===2){if(O[0]==="."){if(O[1]===".")break;if(O[1]==="/"){O=O.slice(2);continue}}else if(O[0]==="/"&&(O[1]==="."||O[1]==="/")){L.push("/");break}}else if(E===3&&O==="/.."){L.length!==0&&L.pop(),L.push("/");break}if(O[0]==="."){if(O[1]==="."){if(O[2]==="/"){O=O.slice(3);continue}}else if(O[1]==="/"){O=O.slice(2);continue}}else if(O[0]==="/"&&O[1]==="."){if(O[2]==="/"){O=O.slice(2);continue}else if(O[2]==="."&&O[3]==="/"){O=O.slice(3),L.length!==0&&L.pop();continue}}if((b=O.indexOf("/",1))===-1){L.push(O);break}else L.push(O.slice(0,b)),O=O.slice(b)}return L.join("")}function _(P){if(P===""||P[0]==="/")return S(P);const O=P.split("/"),L=O.length-1,b=[];let E=!1;for(let C=0;C<=L;C++){const F=O[C];F==="."||F===".."?(F===".."&&(b.length!==0&&b[b.length-1]!==".."?b.pop():b.push("..")),E=C===L):b.push(F)}return E&&b[b.length-1]!==".."&&b.push(""),(b.length===0||b[0]===""||b[0].includes(":"))&&b.unshift("."),b.join("/")}const M={"@":"%40","/":"%2F","?":"%3F","#":"%23",":":"%3A"},A=/[@/?#:]/g,U=/[@/?#]/g;function T(P,O){const L=O?U:A;return L.lastIndex=0,P.replace(L,b=>M[b])}function w(P,O=!1){if(P.indexOf("%")===-1)return P;let L="";for(let b=0;b<P.length;b++){if(P[b]==="%"&&b+2<P.length){const E=P.slice(b+1,b+3);if(i(E)){const C=E.toUpperCase(),F=String.fromCharCode(parseInt(C,16));O&&r(F)?L+=F:L+="%"+C,b+=2;continue}}L+=P[b]}return L}function B(P){let O="";for(let L=0;L<P.length;L++){const b=P[L];if(b==="%"&&L+2<P.length){const E=P.slice(L+1,L+3);if(i(E)){const C=E.toUpperCase(),F=String.fromCharCode(parseInt(C,16));F!=="."&&r(F)?O+=F:O+="%"+C,L+=2;continue}}if(s(b))O+=b;else{const E=P.charCodeAt(L);if(E<128)O+=ie(E)?b:c[E];else if(E<55296||E>57343)O+=l(E);else if(E<=56319&&L+1<P.length){const C=P.charCodeAt(L+1);C>=56320&&C<=57343?(O+=l(65536+(E-55296<<10)+(C-56320)),L++):O+=l(65533)}else O+=l(65533)}}return O}function V(P,O=!1){let L="",b=O&&P[0]!=="/";for(let E=0;E<P.length;E++){const C=P[E];if(C==="%"&&E+2<P.length){const F=P.slice(E+1,E+3);if(i(F)){L+="%"+F.toUpperCase(),E+=2;continue}}if(C==="/"&&(b=!1),s(C)&&(C!==":"||!b))L+=C;else{const F=P.charCodeAt(E);if(F<128)L+=c[F];else if(F<55296||F>57343)L+=l(F);else if(F<=56319&&E+1<P.length){const k=P.charCodeAt(E+1);k>=56320&&k<=57343?(L+=l(65536+(F-55296<<10)+(k-56320)),E++):L+=l(65533)}else L+=l(65533)}}return L}function H(P,O){let L="";for(let b=0;b<P.length;b++){const E=P[b];if(E==="%"&&b+2<P.length){const C=P.slice(b+1,b+3);if(i(C)){L+="%"+C.toUpperCase(),b+=2;continue}}if(O(E))L+=E;else{const C=P.charCodeAt(b);if(C<128)L+=c[C];else if(C<55296||C>57343)L+=l(C);else if(C<=56319&&b+1<P.length){const F=P.charCodeAt(b+1);F>=56320&&F<=57343?(L+=l(65536+(C-55296<<10)+(F-56320)),b++):L+=l(65533)}else L+=l(65533)}}return L}function X(P){return H(P,o)}function j(P){return H(P,a)}function K(P){return H(P,a)}function ie(P){return P>=48&&P<=57||P>=65&&P<=90||P>=97&&P<=122||P===42||P===43||P===45||P===46||P===47||P===64||P===95}function $(P){let O="";for(let L=0;L<P.length;L++){const b=P[L];if(b==="%"&&L+2<P.length){const E=P.slice(L+1,L+3);if(i(E)){const C=E.toUpperCase(),F=String.fromCharCode(parseInt(C,16));r(F)?O+=F:O+="%"+C,L+=2;continue}}if(a(b))O+=b;else{const E=P.charCodeAt(L);if(E<128)O+=ie(E)?b:c[E];else if(E<55296||E>57343)O+=l(E);else if(E<=56319&&L+1<P.length){const C=P.charCodeAt(L+1);C>=56320&&C<=57343?(O+=l(65536+(E-55296<<10)+(C-56320)),L++):O+=l(65533)}else O+=l(65533)}}return O}function fe(P){let O="";for(let L=0;L<P.length;L++){if(P[L]==="%"&&L+2<P.length){const b=P.slice(L+1,L+3);if(i(b)){O+="%"+b.toUpperCase(),L+=2;continue}}O+=escape(P[L])}return O}function Z(P){const O=[];if(P.userinfo!==void 0&&(O.push(X(P.userinfo)),O.push("@")),P.host!==void 0){let L=P.host;if(!e(L)){let b=g(L);b.isIPV6!==!0&&b.isIPVFuture!==!0&&(L=w(L,!0),b=g(L)),b.isIPV6===!0||b.isIPVFuture===!0?L=`[${b.escapedHost}]`:L=T(L,!1)}O.push(L)}if(typeof P.port=="number"||typeof P.port=="string"){const L=String(P.port);if(!t(L))throw new TypeError("URI port is malformed.");O.push(":"),O.push(L)}return O.length?O.join(""):void 0}return Sa={nonSimpleDomain:y,recomposeAuthority:Z,reescapeHostDelimiters:T,normalizePercentEncoding:w,normalizePathEncoding:B,serializePathEncoding:V,normalizeQueryFragmentEncoding:$,encodeUserinfo:X,encodeQuery:j,encodeFragment:K,escapePreservingEscapes:fe,removeDotSegments:S,removeDotSegmentsRelative:_,isIPv4:e,isUUID:n,normalizeIPv6:g,stringArrayToHexStripped:d},Sa}var Ma,Fc;function Wd(){if(Fc)return Ma;Fc=1;const{isUUID:n}=Bu(),e=/^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,t=["http","https","ws","wss","urn","urn:uuid"];function i(_){return t.indexOf(_)!==-1}function r(_){return _.secure===!0?!0:_.secure===!1?!1:_.scheme?_.scheme.length===3&&(_.scheme[0]==="w"||_.scheme[0]==="W")&&(_.scheme[1]==="s"||_.scheme[1]==="S")&&(_.scheme[2]==="s"||_.scheme[2]==="S"):!1}function s(_){return _.host||(_.error=_.error||"HTTP URIs must have a host."),_}function a(_){const M=String(_.scheme).toLowerCase()==="https";return(_.port===(M?443:80)||_.port==="")&&(_.port=void 0),_.path||(_.path="/"),_}function o(_){return _.secure=r(_),_.resourceName=(_.path||"/")+(_.query?"?"+_.query:""),_.path=void 0,_.query=void 0,_}function c(_){if((_.port===(r(_)?443:80)||_.port==="")&&(_.port=void 0),typeof _.secure=="boolean"&&(_.scheme=_.secure?"wss":"ws",_.secure=void 0),_.resourceName){const M=_.resourceName.indexOf("?"),A=M===-1?_.resourceName:_.resourceName.slice(0,M);_.path=A&&A!=="/"?A:void 0,_.query=M===-1?void 0:_.resourceName.slice(M+1),_.resourceName=void 0}return _.fragment=void 0,_}function l(_,M){if(!_.path)return _.error="URN can not be parsed",_;const A=_.path.match(e);if(A&&A[0]===_.path){const U=M.scheme||_.scheme||"urn";_.nid=A[1].toLowerCase(),_.nss=A[2];const T=`${U}:${M.nid||_.nid}`,w=S(T);_.path=void 0,w&&(_=w.parse(_,M))}else _.error=_.error||"URN can not be parsed.";return _}function d(_,M){if(_.nid===void 0)throw new Error("URN without nid cannot be serialized");const A=M.scheme||_.scheme||"urn",U=_.nid.toLowerCase(),T=`${A}:${M.nid||U}`,w=S(T);w&&(_=w.serialize(_,M));const B=_,V=_.nss;return B.path=`${U||M.nid}:${V}`,M.skipEscape=!0,B}function h(_,M){const A=_;return A.uuid=A.nss,A.nss=void 0,!M.tolerant&&(!A.uuid||!n(A.uuid))&&(A.error=A.error||"UUID is not valid."),A}function m(_){const M=_;return M.nss=(_.uuid||"").toLowerCase(),M}const p={scheme:"http",domainHost:!0,parse:s,serialize:a},y={scheme:"https",domainHost:p.domainHost,parse:s,serialize:a},v={scheme:"ws",domainHost:!0,parse:o,serialize:c},f={scheme:"wss",domainHost:v.domainHost,parse:v.parse,serialize:v.serialize},x={http:p,https:y,ws:v,wss:f,urn:{scheme:"urn",parse:l,serialize:d,skipNormalize:!0},"urn:uuid":{scheme:"urn:uuid",parse:h,serialize:m,skipNormalize:!0}};Object.setPrototypeOf(x,null);function S(_){return _&&(x[_]||x[_.toLowerCase()])||void 0}return Ma={wsIsSecure:r,SCHEMES:x,isValidSchemeName:i,getSchemeHandler:S},Ma}var Oc;function qd(){if(Oc)return rr.exports;Oc=1;const{normalizeIPv6:n,removeDotSegments:e,removeDotSegmentsRelative:t,recomposeAuthority:i,normalizePercentEncoding:r,normalizePathEncoding:s,serializePathEncoding:a,normalizeQueryFragmentEncoding:o,encodeQuery:c,encodeFragment:l,reescapeHostDelimiters:d,isIPv4:h,nonSimpleDomain:m}=Bu(),{SCHEMES:p,getSchemeHandler:y}=Wd(),v=/^[A-Za-z][A-Za-z0-9+.-]*$/u,f="URI scheme is malformed.",u="URI host is malformed.",g=/[\0-\x20"#/:<>?@[\\\]^`{|}\x7F]/u;function x(E){const C=String(E);if(!v.test(C))throw new TypeError(f);return C}function S(E,C){return typeof E=="string"?E=P(E,C):typeof E=="object"&&(E=Z(U(E,C),C)),E}function _(E,C,F){const k=F?Object.assign({scheme:"null"},F):{scheme:"null"},{parsed:ee,malformedAuthorityOrPort:oe,malformedPercentEncoding:z,malformedSchemeSpecific:W,malformedHost:D,malformedScheme:ce}=fe(E,k),{parsed:re,malformedAuthorityOrPort:pe,malformedPercentEncoding:ve,malformedSchemeSpecific:Be,malformedHost:ye,malformedScheme:be}=fe(C,k);if(oe||pe||z||ve||W||Be||D||ye||ce||be)throw new Error(ee.error||re.error||"URI is malformed.");const ze=M(ee,re,k,!0),Ze=y(F&&F.scheme||ze.scheme),N=ze.host,R=N!==void 0&&N!==""&&(h(N)||n(N).isIPV6);if(ie(ze,F||{},Ze,R))throw new Error(u);K(ze,F||{},Ze,R);const J=N&&N.indexOf("%")!==-1&&!new RegExp("\\P{ASCII}","u").test(N);if(ze.error&&!J)throw new Error(ze.error);return k.skipEscape=!0,U(ze,k)}function M(E,C,F,k){const ee={};if(k||(E=Z(U(E,F),F),C=Z(U(C,F),F)),F=F||{},!F.tolerant&&C.scheme)ee.scheme=C.scheme,ee.userinfo=C.userinfo,ee.host=C.host,ee.port=C.port,ee.path=e(C.path||""),ee.query=C.query;else{if(C.userinfo!==void 0||C.host!==void 0||C.port!==void 0)ee.userinfo=C.userinfo,ee.host=C.host,ee.port=C.port,ee.path=e(C.path||""),ee.query=C.query;else{if(!C.path)ee.path=E.path,C.query!==void 0?ee.query=C.query:ee.query=E.query;else{if(C.path[0]==="/")ee.path=e(C.path);else{const oe=E.userinfo!==void 0||E.host!==void 0||E.port!==void 0;oe&&!E.path?ee.path="/"+C.path:E.path?ee.path=E.path.slice(0,E.path.lastIndexOf("/")+1)+C.path:ee.path=C.path,ee.path=E.scheme===void 0&&!oe&&ee.path[0]!=="/"?t(ee.path):e(ee.path)}ee.query=C.query}ee.userinfo=E.userinfo,ee.host=E.host,ee.port=E.port}ee.scheme=E.scheme}return ee.fragment=C.fragment,ee}function A(E,C,F){const k=L(E,F),ee=L(C,F);return k!==void 0&&ee!==void 0&&k===ee}function U(E,C){const F={host:E.host,scheme:E.scheme,userinfo:E.userinfo,port:E.port,path:E.path,query:E.query,nid:E.nid,nss:E.nss,uuid:E.uuid,fragment:E.fragment,reference:E.reference,resourceName:E.resourceName,secure:E.secure,error:""},k=Object.assign({},C),ee=[];F.scheme&&(F.scheme=x(F.scheme));const oe=y(k.scheme||F.scheme);oe&&oe.serialize&&oe.serialize(F,k);const z=F.userinfo!==void 0||F.host!==void 0||F.port!==void 0,W=(F.scheme===void 0||k.reference==="suffix")&&!z,D=!k.skipEscape&&W;F.path!==void 0&&(k.skipEscape?F.path=r(F.path):F.path=a(F.path,D)),k.reference!=="suffix"&&F.scheme&&(F.scheme=x(F.scheme),ee.push(F.scheme,":"));const ce=i(F);if(ce!==void 0&&(k.reference!=="suffix"&&ee.push("//"),ee.push(ce),F.path&&F.path[0]!=="/"&&ee.push("/")),F.path!==void 0){let re=F.path;!k.absolutePath&&(!oe||!oe.absolutePath)&&(re=W&&re[0]!=="/"?t(re):e(re)),W&&(re=a(re,!0)),ce===void 0&&re[0]==="/"&&re[1]==="/"&&(re="/%2F"+re.slice(2)),ee.push(re)}return F.query!==void 0&&ee.push("?",c(F.query)),F.fragment!==void 0&&ee.push("#",l(F.fragment)),ee.join("")}const T=/^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,w=/^(?:[^#/:?]+:)?\/\/([^/?#]*)/,B=/^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;function V(E,C){if(C[2]!==void 0&&E.path&&E.path[0]!=="/")return'URI path must start with "/" when authority is present.';if(typeof E.port=="number"&&(E.port<0||E.port>65535))return"URI port is malformed."}function H(E){if(E===void 0)return!1;let C=E.indexOf("%");for(;C!==-1;){if(C+2>=E.length||!/^[\da-f]{2}$/iu.test(E.slice(C+1,C+3)))return!0;C=E.indexOf("%",C+3)}return!1}function X(E){return E[0]==="["&&E[E.length-1]==="]"}function j(E){const C=E[4];return H(E[3])||C!==void 0&&!X(C)&&H(C)||H(E[6])||H(E[7])||H(E[8])}function K(E,C,F,k){if(ie(E,C,F,k))return E.error=E.error||u,!0;if(!C.unicodeSupport&&(!F||!F.unicodeSupport)&&E.host&&!X(E.host)&&(C.domainHost||F&&F.domainHost)&&k===!1&&m(E.host)){let ee;try{ee=new URL("http://"+E.host)}catch(oe){return E.error=E.error||"Host's domain name can not be converted to ASCII: "+oe,!0}if(!$(ee))return E.error=E.error||u,!0;E.host=ee.hostname}return!1}function ie(E,C,F,k){return!!(E.host&&k===!1&&!X(E.host)&&(C.domainHost||F&&F.domainHost)&&g.test(E.host))}function $(E){return E.username===""&&E.password===""&&E.port===""&&E.pathname==="/"&&E.search===""&&E.hash===""&&E.hostname!==""}function fe(E,C){const F=Object.assign({},C),k={scheme:void 0,userinfo:void 0,host:"",port:void 0,path:"",query:void 0,fragment:void 0};let ee=!1,oe=!1,z=!1,W=!1,D=!1,ce=!1,re=!1;F.reference==="suffix"&&(F.scheme?E=F.scheme+":"+E:E="//"+E);const pe=E.match(w);pe!==null&&pe[1].indexOf("\\")!==-1&&(k.error="URI authority must not contain a literal backslash.",ee=!0);const ve=E.match(B);if(ve!==null){const ye=ve[1],be=ye.replace(/[\t\n\r]/g,"");be.length>=2&&(be.slice(0,2)!=="//"?(k.error=k.error||"URI authority must not contain a literal backslash.",ee=!0):ye.length!==be.length&&(k.error=k.error||"URI authority introducer must not contain whitespace.",ee=!0))}const Be=E.match(T);if(Be){k.scheme=Be[1],k.userinfo=Be[3],k.host=Be[4],k.port=parseInt(Be[5],10),k.path=Be[6]||"",k.query=Be[7],k.fragment=Be[8],k.scheme!==void 0&&(v.test(k.scheme)?k.scheme=k.scheme.toLowerCase():(k.error=k.error||f,ce=!0)),oe=j(Be),oe&&(k.error=k.error||"URI contains malformed percent-encoding."),isNaN(k.port)&&(k.port=Be[5]);const ye=V(k,Be);if(ye!==void 0&&(k.error=k.error||ye,ee=!0),k.host)if(h(k.host)===!1){const Ze=X(k.host),N=k.host.indexOf("[")!==-1||k.host.indexOf("]")!==-1,R=n(k.host);re=R.isIPV6||R.isIPVFuture===!0,D=N&&(!Ze||R.error===!0),k.host=re?R.host:R.host.toLowerCase(),D&&(k.error=k.error||u,ee=!0)}else re=!0;k.scheme===void 0&&k.userinfo===void 0&&k.host===void 0&&k.port===void 0&&k.query===void 0&&!k.path?k.reference="same-document":k.scheme===void 0?k.reference="relative":k.fragment===void 0?k.reference="absolute":k.reference="uri",F.reference&&F.reference!=="suffix"&&F.reference!==k.reference&&(k.error=k.error||"URI is not a "+F.reference+" reference.");const be=y(F.scheme||k.scheme);if(D||(W=K(k,F,be,re)),E.indexOf("%")!==-1&&k.host!==void 0&&!D){let ze=re?k.host:r(k.host,!0);re||(ze=r(ze.toLowerCase())),k.host=re||F.scheme!=="null"?d(ze,re):ze}(!be||be&&!be.skipNormalize)&&(k.path&&(k.path=s(k.path)),k.query&&(k.query=o(k.query)),k.fragment&&(k.fragment=o(k.fragment))),be&&be.parse&&(be.parse(k,F),be===p.urn&&k.nid===void 0&&(z=!0))}else k.error=k.error||"URI can not be parsed.";return{parsed:k,malformedAuthorityOrPort:ee,malformedPercentEncoding:oe,malformedSchemeSpecific:z,malformedHost:W,malformedScheme:ce}}function Z(E,C){return fe(E,C).parsed}function P(E,C){return O(E,C).normalized}function O(E,C){const{parsed:F,malformedAuthorityOrPort:k,malformedPercentEncoding:ee,malformedSchemeSpecific:oe,malformedHost:z,malformedScheme:W}=fe(E,C);return{normalized:k||ee||oe||z||W?E:U(F,C),malformedAuthorityOrPort:k,malformedPercentEncoding:ee,malformedSchemeSpecific:oe,malformedHost:z,malformedScheme:W}}function L(E,C){if(typeof E!="string"&&typeof E!="object")return;let F;try{F=typeof E=="string"?E:U(E,C)}catch{return}const{normalized:k,malformedAuthorityOrPort:ee,malformedPercentEncoding:oe,malformedSchemeSpecific:z,malformedHost:W,malformedScheme:D}=O(F,C);return ee||oe||z||W||D?void 0:k}const b={SCHEMES:p,normalize:S,resolve:_,resolveComponent:M,equal:A,serialize:U,parse:Z};return rr.exports=b,rr.exports.default=b,rr.exports.fastUri=b,rr.exports}var Bc;function Xd(){if(Bc)return Nr;Bc=1,Object.defineProperty(Nr,"__esModule",{value:!0});const n=qd();return n.code='require("ajv/dist/runtime/uri").default',Nr.default=n,Nr}var kc;function jd(){return kc||(kc=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.CodeGen=n.Name=n.nil=n.stringify=n.str=n._=n.KeywordCxt=void 0;var e=aa();Object.defineProperty(n,"KeywordCxt",{enumerable:!0,get:function(){return e.KeywordCxt}});var t=tt();Object.defineProperty(n,"_",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(n,"str",{enumerable:!0,get:function(){return t.str}}),Object.defineProperty(n,"stringify",{enumerable:!0,get:function(){return t.stringify}}),Object.defineProperty(n,"nil",{enumerable:!0,get:function(){return t.nil}}),Object.defineProperty(n,"Name",{enumerable:!0,get:function(){return t.Name}}),Object.defineProperty(n,"CodeGen",{enumerable:!0,get:function(){return t.CodeGen}});const i=Jo(),r=oa(),s=Nu(),a=Qo(),o=tt(),c=sa(),l=Ys(),d=ct(),h=$d,m=Xd(),p=(Z,P)=>new RegExp(Z,P);p.code="new RegExp";const y=["removeAdditional","useDefaults","coerceTypes"],v=new Set(["validate","serialize","parse","wrapper","root","schema","keyword","pattern","formats","validate$data","func","obj","Error"]),f={errorDataPath:"",format:"`validateFormats: false` can be used instead.",nullable:'"nullable" keyword is supported by default.',jsonPointers:"Deprecated jsPropertySyntax can be used instead.",extendRefs:"Deprecated ignoreKeywordsWithRef can be used instead.",missingRefs:"Pass empty schema with $id that should be ignored to ajv.addSchema.",processCode:"Use option `code: {process: (code, schemaEnv: object) => string}`",sourceCode:"Use option `code: {source: true}`",strictDefaults:"It is default now, see option `strict`.",strictKeywords:"It is default now, see option `strict`.",uniqueItems:'"uniqueItems" keyword is always validated.',unknownFormats:"Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",cache:"Map is used as cache, schema object as key.",serialize:"Map is used as cache, schema object as key.",ajvErrors:"It is default now."},u={ignoreKeywordsWithRef:"",jsPropertySyntax:"",unicode:'"minLength"/"maxLength" account for unicode characters by default.'},g=200;function x(Z){var P,O,L,b,E,C,F,k,ee,oe,z,W,D,ce,re,pe,ve,Be,ye,be,ze,Ze,N,R,J;const ae=Z.strict,de=(P=Z.code)===null||P===void 0?void 0:P.optimize,se=de===!0||de===void 0?1:de||0,Ue=(L=(O=Z.code)===null||O===void 0?void 0:O.regExp)!==null&&L!==void 0?L:p,xe=(b=Z.uriResolver)!==null&&b!==void 0?b:m.default;return{strictSchema:(C=(E=Z.strictSchema)!==null&&E!==void 0?E:ae)!==null&&C!==void 0?C:!0,strictNumbers:(k=(F=Z.strictNumbers)!==null&&F!==void 0?F:ae)!==null&&k!==void 0?k:!0,strictTypes:(oe=(ee=Z.strictTypes)!==null&&ee!==void 0?ee:ae)!==null&&oe!==void 0?oe:"log",strictTuples:(W=(z=Z.strictTuples)!==null&&z!==void 0?z:ae)!==null&&W!==void 0?W:"log",strictRequired:(ce=(D=Z.strictRequired)!==null&&D!==void 0?D:ae)!==null&&ce!==void 0?ce:!1,code:Z.code?{...Z.code,optimize:se,regExp:Ue}:{optimize:se,regExp:Ue},loopRequired:(re=Z.loopRequired)!==null&&re!==void 0?re:g,loopEnum:(pe=Z.loopEnum)!==null&&pe!==void 0?pe:g,meta:(ve=Z.meta)!==null&&ve!==void 0?ve:!0,messages:(Be=Z.messages)!==null&&Be!==void 0?Be:!0,inlineRefs:(ye=Z.inlineRefs)!==null&&ye!==void 0?ye:!0,schemaId:(be=Z.schemaId)!==null&&be!==void 0?be:"$id",addUsedSchema:(ze=Z.addUsedSchema)!==null&&ze!==void 0?ze:!0,validateSchema:(Ze=Z.validateSchema)!==null&&Ze!==void 0?Ze:!0,validateFormats:(N=Z.validateFormats)!==null&&N!==void 0?N:!0,unicodeRegExp:(R=Z.unicodeRegExp)!==null&&R!==void 0?R:!0,int32range:(J=Z.int32range)!==null&&J!==void 0?J:!0,uriResolver:xe}}class S{constructor(P={}){this.schemas={},this.refs={},this.formats=Object.create(null),this._compilations=new Set,this._loading={},this._cache=new Map,P=this.opts={...P,...x(P)};const{es5:O,lines:L}=this.opts.code;this.scope=new o.ValueScope({scope:{},prefixes:v,es5:O,lines:L}),this.logger=V(P.logger);const b=P.validateFormats;P.validateFormats=!1,this.RULES=(0,s.getRules)(),_.call(this,f,P,"NOT SUPPORTED"),_.call(this,u,P,"DEPRECATED","warn"),this._metaOpts=w.call(this),P.formats&&U.call(this),this._addVocabularies(),this._addDefaultMetaSchema(),P.keywords&&T.call(this,P.keywords),typeof P.meta=="object"&&this.addMetaSchema(P.meta),A.call(this),P.validateFormats=b}_addVocabularies(){this.addKeyword("$async")}_addDefaultMetaSchema(){const{$data:P,meta:O,schemaId:L}=this.opts;let b=h;L==="id"&&(b={...h},b.id=b.$id,delete b.$id),O&&P&&this.addMetaSchema(b,b[L],!1)}defaultMeta(){const{meta:P,schemaId:O}=this.opts;return this.opts.defaultMeta=typeof P=="object"?P[O]||P:void 0}validate(P,O){let L;if(typeof P=="string"){if(L=this.getSchema(P),!L)throw new Error(`no schema with key or ref "${P}"`)}else L=this.compile(P);const b=L(O);return"$async"in L||(this.errors=L.errors),b}compile(P,O){const L=this._addSchema(P,O);return L.validate||this._compileSchemaEnv(L)}compileAsync(P,O){if(typeof this.opts.loadSchema!="function")throw new Error("options.loadSchema should be a function");const{loadSchema:L}=this.opts;return b.call(this,P,O);async function b(oe,z){await E.call(this,oe.$schema);const W=this._addSchema(oe,z);return W.validate||C.call(this,W)}async function E(oe){oe&&!this.getSchema(oe)&&await b.call(this,{$ref:oe},!0)}async function C(oe){try{return this._compileSchemaEnv(oe)}catch(z){if(!(z instanceof r.default))throw z;return F.call(this,z),await k.call(this,z.missingSchema),C.call(this,oe)}}function F({missingSchema:oe,missingRef:z}){if(this.refs[oe])throw new Error(`AnySchema ${oe} is loaded but ${z} cannot be resolved`)}async function k(oe){const z=await ee.call(this,oe);this.refs[oe]||await E.call(this,z.$schema),this.refs[oe]||this.addSchema(z,oe,O)}async function ee(oe){const z=this._loading[oe];if(z)return z;try{return await(this._loading[oe]=L(oe))}finally{delete this._loading[oe]}}}addSchema(P,O,L,b=this.opts.validateSchema){if(Array.isArray(P)){for(const C of P)this.addSchema(C,void 0,L,b);return this}let E;if(typeof P=="object"){const{schemaId:C}=this.opts;if(E=P[C],E!==void 0&&typeof E!="string")throw new Error(`schema ${C} must be string`)}return O=(0,c.normalizeId)(O||E),this._checkUnique(O),this.schemas[O]=this._addSchema(P,L,O,b,!0),this}addMetaSchema(P,O,L=this.opts.validateSchema){return this.addSchema(P,O,!0,L),this}validateSchema(P,O){if(typeof P=="boolean")return!0;let L;if(L=P.$schema,L!==void 0&&typeof L!="string")throw new Error("$schema must be a string");if(L=L||this.opts.defaultMeta||this.defaultMeta(),!L)return this.logger.warn("meta-schema not available"),this.errors=null,!0;const b=this.validate(L,P);if(!b&&O){const E="schema is invalid: "+this.errorsText();if(this.opts.validateSchema==="log")this.logger.error(E);else throw new Error(E)}return b}getSchema(P){let O;for(;typeof(O=M.call(this,P))=="string";)P=O;if(O===void 0){const{schemaId:L}=this.opts,b=new a.SchemaEnv({schema:{},schemaId:L});if(O=a.resolveSchema.call(this,b,P),!O)return;this.refs[P]=O}return O.validate||this._compileSchemaEnv(O)}removeSchema(P){if(P instanceof RegExp)return this._removeAllSchemas(this.schemas,P),this._removeAllSchemas(this.refs,P),this;switch(typeof P){case"undefined":return this._removeAllSchemas(this.schemas),this._removeAllSchemas(this.refs),this._cache.clear(),this;case"string":{const O=M.call(this,P);return typeof O=="object"&&this._cache.delete(O.schema),delete this.schemas[P],delete this.refs[P],this}case"object":{const O=P;this._cache.delete(O);let L=P[this.opts.schemaId];return L&&(L=(0,c.normalizeId)(L),delete this.schemas[L],delete this.refs[L]),this}default:throw new Error("ajv.removeSchema: invalid parameter")}}addVocabulary(P){for(const O of P)this.addKeyword(O);return this}addKeyword(P,O){let L;if(typeof P=="string")L=P,typeof O=="object"&&(this.logger.warn("these parameters are deprecated, see docs for addKeyword"),O.keyword=L);else if(typeof P=="object"&&O===void 0){if(O=P,L=O.keyword,Array.isArray(L)&&!L.length)throw new Error("addKeywords: keyword must be string or non-empty array")}else throw new Error("invalid addKeywords parameters");if(X.call(this,L,O),!O)return(0,d.eachItem)(L,E=>j.call(this,E)),this;ie.call(this,O);const b={...O,type:(0,l.getJSONTypes)(O.type),schemaType:(0,l.getJSONTypes)(O.schemaType)};return(0,d.eachItem)(L,b.type.length===0?E=>j.call(this,E,b):E=>b.type.forEach(C=>j.call(this,E,b,C))),this}getKeyword(P){const O=this.RULES.all[P];return typeof O=="object"?O.definition:!!O}removeKeyword(P){const{RULES:O}=this;delete O.keywords[P],delete O.all[P];for(const L of O.rules){const b=L.rules.findIndex(E=>E.keyword===P);b>=0&&L.rules.splice(b,1)}return this}addFormat(P,O){return typeof O=="string"&&(O=new RegExp(O)),this.formats[P]=O,this}errorsText(P=this.errors,{separator:O=", ",dataVar:L="data"}={}){return!P||P.length===0?"No errors":P.map(b=>`${L}${b.instancePath} ${b.message}`).reduce((b,E)=>b+O+E)}$dataMetaSchema(P,O){const L=this.RULES.all;P=JSON.parse(JSON.stringify(P));for(const b of O){const E=b.split("/").slice(1);let C=P;for(const F of E)C=C[F];for(const F in L){const k=L[F];if(typeof k!="object")continue;const{$data:ee}=k.definition,oe=C[F];ee&&oe&&(C[F]=fe(oe))}}return P}_removeAllSchemas(P,O){for(const L in P){const b=P[L];(!O||O.test(L))&&(typeof b=="string"?delete P[L]:b&&!b.meta&&(this._cache.delete(b.schema),delete P[L]))}}_addSchema(P,O,L,b=this.opts.validateSchema,E=this.opts.addUsedSchema){let C;const{schemaId:F}=this.opts;if(typeof P=="object")C=P[F];else{if(this.opts.jtd)throw new Error("schema must be object");if(typeof P!="boolean")throw new Error("schema must be object or boolean")}let k=this._cache.get(P);if(k!==void 0)return k;L=(0,c.normalizeId)(C||L);const ee=c.getSchemaRefs.call(this,P,L);return k=new a.SchemaEnv({schema:P,schemaId:F,meta:O,baseId:L,localRefs:ee}),this._cache.set(k.schema,k),E&&!L.startsWith("#")&&(L&&this._checkUnique(L),this.refs[L]=k),b&&this.validateSchema(P,!0),k}_checkUnique(P){if(this.schemas[P]||this.refs[P])throw new Error(`schema with key or id "${P}" already exists`)}_compileSchemaEnv(P){if(P.meta?this._compileMetaSchema(P):a.compileSchema.call(this,P),!P.validate)throw new Error("ajv implementation error");return P.validate}_compileMetaSchema(P){const O=this.opts;this.opts=this._metaOpts;try{a.compileSchema.call(this,P)}finally{this.opts=O}}}S.ValidationError=i.default,S.MissingRefError=r.default,n.default=S;function _(Z,P,O,L="error"){for(const b in Z){const E=b;E in P&&this.logger[L](`${O}: option ${b}. ${Z[E]}`)}}function M(Z){return Z=(0,c.normalizeId)(Z),this.schemas[Z]||this.refs[Z]}function A(){const Z=this.opts.schemas;if(Z)if(Array.isArray(Z))this.addSchema(Z);else for(const P in Z)this.addSchema(Z[P],P)}function U(){for(const Z in this.opts.formats){const P=this.opts.formats[Z];P&&this.addFormat(Z,P)}}function T(Z){if(Array.isArray(Z)){this.addVocabulary(Z);return}this.logger.warn("keywords option as map is deprecated, pass array");for(const P in Z){const O=Z[P];O.keyword||(O.keyword=P),this.addKeyword(O)}}function w(){const Z={...this.opts};for(const P of y)delete Z[P];return Z}const B={log(){},warn(){},error(){}};function V(Z){if(Z===!1)return B;if(Z===void 0)return console;if(Z.log&&Z.warn&&Z.error)return Z;throw new Error("logger must implement log, warn and error methods")}const H=/^[a-z_$][a-z0-9_$:-]*$/i;function X(Z,P){const{RULES:O}=this;if((0,d.eachItem)(Z,L=>{if(O.keywords[L])throw new Error(`Keyword ${L} is already defined`);if(!H.test(L))throw new Error(`Keyword ${L} has invalid name`)}),!!P&&P.$data&&!("code"in P||"validate"in P))throw new Error('$data keyword must have "code" or "validate" function')}function j(Z,P,O){var L;const b=P?.post;if(O&&b)throw new Error('keyword with "post" flag cannot have "type"');const{RULES:E}=this;let C=b?E.post:E.rules.find(({type:k})=>k===O);if(C||(C={type:O,rules:[]},E.rules.push(C)),E.keywords[Z]=!0,!P)return;const F={keyword:Z,definition:{...P,type:(0,l.getJSONTypes)(P.type),schemaType:(0,l.getJSONTypes)(P.schemaType)}};P.before?K.call(this,C,F,P.before):C.rules.push(F),E.all[Z]=F,(L=P.implements)===null||L===void 0||L.forEach(k=>this.addKeyword(k))}function K(Z,P,O){const L=Z.rules.findIndex(b=>b.keyword===O);L>=0?Z.rules.splice(L,0,P):(Z.rules.push(P),this.logger.warn(`rule ${O} is not defined`))}function ie(Z){let{metaSchema:P}=Z;P!==void 0&&(Z.$data&&this.opts.$data&&(P=fe(P)),Z.validateSchema=this.compile(P,!0))}const $={$ref:"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"};function fe(Z){return{anyOf:[Z,$]}}})(pa)),pa}var Fr={},Or={},Br={},zc;function Yd(){if(zc)return Br;zc=1,Object.defineProperty(Br,"__esModule",{value:!0});const n={keyword:"id",code(){throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID')}};return Br.default=n,Br}var Hn={},Vc;function Kd(){if(Vc)return Hn;Vc=1,Object.defineProperty(Hn,"__esModule",{value:!0}),Hn.callRef=Hn.getValidate=void 0;const n=oa(),e=pn(),t=tt(),i=ei(),r=Qo(),s=ct(),a={keyword:"$ref",schemaType:"string",code(l){const{gen:d,schema:h,it:m}=l,{baseId:p,schemaEnv:y,validateName:v,opts:f,self:u}=m,{root:g}=y;if((h==="#"||h==="#/")&&p===g.baseId)return S();const x=r.resolveRef.call(u,g,p,h);if(x===void 0)throw new n.default(m.opts.uriResolver,p,h);if(x instanceof r.SchemaEnv)return _(x);return M(x);function S(){if(y===g)return c(l,v,y,y.$async);const A=d.scopeValue("root",{ref:g});return c(l,(0,t._)`${A}.validate`,g,g.$async)}function _(A){const U=o(l,A);c(l,U,A,A.$async)}function M(A){const U=d.scopeValue("schema",f.code.source===!0?{ref:A,code:(0,t.stringify)(A)}:{ref:A}),T=d.name("valid"),w=l.subschema({schema:A,dataTypes:[],schemaPath:t.nil,topSchemaRef:U,errSchemaPath:h},T);l.mergeEvaluated(w),l.ok(T)}}};function o(l,d){const{gen:h}=l;return d.validate?h.scopeValue("validate",{ref:d.validate}):(0,t._)`${h.scopeValue("wrapper",{ref:d})}.validate`}Hn.getValidate=o;function c(l,d,h,m){const{gen:p,it:y}=l,{allErrors:v,schemaEnv:f,opts:u}=y,g=u.passContext?i.default.this:t.nil;m?x():S();function x(){if(!f.$async)throw new Error("async schema referenced by sync schema");const A=p.let("valid");p.try(()=>{p.code((0,t._)`await ${(0,e.callValidateCode)(l,d,g)}`),M(d),v||p.assign(A,!0)},U=>{p.if((0,t._)`!(${U} instanceof ${y.ValidationError})`,()=>p.throw(U)),_(U),v||p.assign(A,!1)}),l.ok(A)}function S(){l.result((0,e.callValidateCode)(l,d,g),()=>M(d),()=>_(d))}function _(A){const U=(0,t._)`${A}.errors`;p.assign(i.default.vErrors,(0,t._)`${i.default.vErrors} === null ? ${U} : ${i.default.vErrors}.concat(${U})`),p.assign(i.default.errors,(0,t._)`${i.default.vErrors}.length`)}function M(A){var U;if(!y.opts.unevaluated)return;const T=(U=h?.validate)===null||U===void 0?void 0:U.evaluated;if(y.props!==!0)if(T&&!T.dynamicProps)T.props!==void 0&&(y.props=s.mergeEvaluated.props(p,T.props,y.props));else{const w=p.var("props",(0,t._)`${A}.evaluated.props`);y.props=s.mergeEvaluated.props(p,w,y.props,t.Name)}if(y.items!==!0)if(T&&!T.dynamicItems)T.items!==void 0&&(y.items=s.mergeEvaluated.items(p,T.items,y.items));else{const w=p.var("items",(0,t._)`${A}.evaluated.items`);y.items=s.mergeEvaluated.items(p,w,y.items,t.Name)}}}return Hn.callRef=c,Hn.default=a,Hn}var Hc;function Zd(){if(Hc)return Or;Hc=1,Object.defineProperty(Or,"__esModule",{value:!0});const n=Yd(),e=Kd(),t=["$schema","$id","$defs","$vocabulary",{keyword:"$comment"},"definitions",n.default,e.default];return Or.default=t,Or}var kr={},zr={},Gc;function Jd(){if(Gc)return zr;Gc=1,Object.defineProperty(zr,"__esModule",{value:!0});const n=tt(),e=n.operators,t={maximum:{okStr:"<=",ok:e.LTE,fail:e.GT},minimum:{okStr:">=",ok:e.GTE,fail:e.LT},exclusiveMaximum:{okStr:"<",ok:e.LT,fail:e.GTE},exclusiveMinimum:{okStr:">",ok:e.GT,fail:e.LTE}},i={message:({keyword:s,schemaCode:a})=>(0,n.str)`must be ${t[s].okStr} ${a}`,params:({keyword:s,schemaCode:a})=>(0,n._)`{comparison: ${t[s].okStr}, limit: ${a}}`},r={keyword:Object.keys(t),type:"number",schemaType:"number",$data:!0,error:i,code(s){const{keyword:a,data:o,schemaCode:c}=s;s.fail$data((0,n._)`${o} ${t[a].fail} ${c} || isNaN(${o})`)}};return zr.default=r,zr}var Vr={},$c;function Qd(){if($c)return Vr;$c=1,Object.defineProperty(Vr,"__esModule",{value:!0});const n=tt(),t={keyword:"multipleOf",type:"number",schemaType:"number",$data:!0,error:{message:({schemaCode:i})=>(0,n.str)`must be multiple of ${i}`,params:({schemaCode:i})=>(0,n._)`{multipleOf: ${i}}`},code(i){const{gen:r,data:s,schemaCode:a,it:o}=i,c=o.opts.multipleOfPrecision,l=r.let("res"),d=c?(0,n._)`Math.abs(Math.round(${l}) - ${l}) > 1e-${c}`:(0,n._)`${l} !== parseInt(${l})`;i.fail$data((0,n._)`(${a} === 0 || (${l} = ${s}/${a}, ${d}))`)}};return Vr.default=t,Vr}var Hr={},Gr={},Wc;function ef(){if(Wc)return Gr;Wc=1,Object.defineProperty(Gr,"__esModule",{value:!0});function n(e){const t=e.length;let i=0,r=0,s;for(;r<t;)i++,s=e.charCodeAt(r++),s>=55296&&s<=56319&&r<t&&(s=e.charCodeAt(r),(s&64512)===56320&&r++);return i}return Gr.default=n,n.code='require("ajv/dist/runtime/ucs2length").default',Gr}var qc;function tf(){if(qc)return Hr;qc=1,Object.defineProperty(Hr,"__esModule",{value:!0});const n=tt(),e=ct(),t=ef(),r={keyword:["maxLength","minLength"],type:"string",schemaType:"number",$data:!0,error:{message({keyword:s,schemaCode:a}){const o=s==="maxLength"?"more":"fewer";return(0,n.str)`must NOT have ${o} than ${a} characters`},params:({schemaCode:s})=>(0,n._)`{limit: ${s}}`},code(s){const{keyword:a,data:o,schemaCode:c,it:l}=s,d=a==="maxLength"?n.operators.GT:n.operators.LT,h=l.opts.unicode===!1?(0,n._)`${o}.length`:(0,n._)`${(0,e.useFunc)(s.gen,t.default)}(${o})`;s.fail$data((0,n._)`${h} ${d} ${c}`)}};return Hr.default=r,Hr}var $r={},Xc;function nf(){if(Xc)return $r;Xc=1,Object.defineProperty($r,"__esModule",{value:!0});const n=pn(),e=ct(),t=tt(),r={keyword:"pattern",type:"string",schemaType:"string",$data:!0,error:{message:({schemaCode:s})=>(0,t.str)`must match pattern "${s}"`,params:({schemaCode:s})=>(0,t._)`{pattern: ${s}}`},code(s){const{gen:a,data:o,$data:c,schema:l,schemaCode:d,it:h}=s,m=h.opts.unicodeRegExp?"u":"";if(c){const{regExp:p}=h.opts.code,y=p.code==="new RegExp"?(0,t._)`new RegExp`:(0,e.useFunc)(a,p),v=a.let("valid");a.try(()=>a.assign(v,(0,t._)`${y}(${d}, ${m}).test(${o})`),()=>a.assign(v,!1)),s.fail$data((0,t._)`!${v}`)}else{const p=(0,n.usePattern)(s,l);s.fail$data((0,t._)`!${p}.test(${o})`)}}};return $r.default=r,$r}var Wr={},jc;function rf(){if(jc)return Wr;jc=1,Object.defineProperty(Wr,"__esModule",{value:!0});const n=tt(),t={keyword:["maxProperties","minProperties"],type:"object",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){const s=i==="maxProperties"?"more":"fewer";return(0,n.str)`must NOT have ${s} than ${r} properties`},params:({schemaCode:i})=>(0,n._)`{limit: ${i}}`},code(i){const{keyword:r,data:s,schemaCode:a}=i,o=r==="maxProperties"?n.operators.GT:n.operators.LT;i.fail$data((0,n._)`Object.keys(${s}).length ${o} ${a}`)}};return Wr.default=t,Wr}var qr={},Yc;function sf(){if(Yc)return qr;Yc=1,Object.defineProperty(qr,"__esModule",{value:!0});const n=pn(),e=tt(),t=ct(),r={keyword:"required",type:"object",schemaType:"array",$data:!0,error:{message:({params:{missingProperty:s}})=>(0,e.str)`must have required property '${s}'`,params:({params:{missingProperty:s}})=>(0,e._)`{missingProperty: ${s}}`},code(s){const{gen:a,schema:o,schemaCode:c,data:l,$data:d,it:h}=s,{opts:m}=h;if(!d&&o.length===0)return;const p=o.length>=m.loopRequired;if(h.allErrors?y():v(),m.strictRequired){const g=s.parentSchema.properties,{definedProperties:x}=s.it;for(const S of o)if(g?.[S]===void 0&&!x.has(S)){const _=h.schemaEnv.baseId+h.errSchemaPath,M=`required property "${S}" is not defined at "${_}" (strictRequired)`;(0,t.checkStrictMode)(h,M,h.opts.strictRequired)}}function y(){if(p||d)s.block$data(e.nil,f);else for(const g of o)(0,n.checkReportMissingProp)(s,g)}function v(){const g=a.let("missing");if(p||d){const x=a.let("valid",!0);s.block$data(x,()=>u(g,x)),s.ok(x)}else a.if((0,n.checkMissingProp)(s,o,g)),(0,n.reportMissingProp)(s,g),a.else()}function f(){a.forOf("prop",c,g=>{s.setParams({missingProperty:g}),a.if((0,n.noPropertyInData)(a,l,g,m.ownProperties),()=>s.error())})}function u(g,x){s.setParams({missingProperty:g}),a.forOf(g,c,()=>{a.assign(x,(0,n.propertyInData)(a,l,g,m.ownProperties)),a.if((0,e.not)(x),()=>{s.error(),a.break()})},e.nil)}}};return qr.default=r,qr}var Xr={},Kc;function af(){if(Kc)return Xr;Kc=1,Object.defineProperty(Xr,"__esModule",{value:!0});const n=tt(),t={keyword:["maxItems","minItems"],type:"array",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){const s=i==="maxItems"?"more":"fewer";return(0,n.str)`must NOT have ${s} than ${r} items`},params:({schemaCode:i})=>(0,n._)`{limit: ${i}}`},code(i){const{keyword:r,data:s,schemaCode:a}=i,o=r==="maxItems"?n.operators.GT:n.operators.LT;i.fail$data((0,n._)`${s}.length ${o} ${a}`)}};return Xr.default=t,Xr}var jr={},Yr={},Zc;function ec(){if(Zc)return Yr;Zc=1,Object.defineProperty(Yr,"__esModule",{value:!0});const n=Ou();return n.code='require("ajv/dist/runtime/equal").default',Yr.default=n,Yr}var Jc;function of(){if(Jc)return jr;Jc=1,Object.defineProperty(jr,"__esModule",{value:!0});const n=Ys(),e=tt(),t=ct(),i=ec(),s={keyword:"uniqueItems",type:"array",schemaType:"boolean",$data:!0,error:{message:({params:{i:a,j:o}})=>(0,e.str)`must NOT have duplicate items (items ## ${o} and ${a} are identical)`,params:({params:{i:a,j:o}})=>(0,e._)`{i: ${a}, j: ${o}}`},code(a){const{gen:o,data:c,$data:l,schema:d,parentSchema:h,schemaCode:m,it:p}=a;if(!l&&!d)return;const y=o.let("valid"),v=h.items?(0,n.getSchemaTypes)(h.items):[];a.block$data(y,f,(0,e._)`${m} === false`),a.ok(y);function f(){const S=o.let("i",(0,e._)`${c}.length`),_=o.let("j");a.setParams({i:S,j:_}),o.assign(y,!0),o.if((0,e._)`${S} > 1`,()=>(u()?g:x)(S,_))}function u(){return v.length>0&&!v.some(S=>S==="object"||S==="array")}function g(S,_){const M=o.name("item"),A=(0,n.checkDataTypes)(v,M,p.opts.strictNumbers,n.DataType.Wrong),U=o.const("indices",(0,e._)`{}`);o.for((0,e._)`;${S}--;`,()=>{o.let(M,(0,e._)`${c}[${S}]`),o.if(A,(0,e._)`continue`),v.length>1&&o.if((0,e._)`typeof ${M} == "string"`,(0,e._)`${M} += "_"`),o.if((0,e._)`typeof ${U}[${M}] == "number"`,()=>{o.assign(_,(0,e._)`${U}[${M}]`),a.error(),o.assign(y,!1).break()}).code((0,e._)`${U}[${M}] = ${S}`)})}function x(S,_){const M=(0,t.useFunc)(o,i.default),A=o.name("outer");o.label(A).for((0,e._)`;${S}--;`,()=>o.for((0,e._)`${_} = ${S}; ${_}--;`,()=>o.if((0,e._)`${M}(${c}[${S}], ${c}[${_}])`,()=>{a.error(),o.assign(y,!1).break(A)})))}}};return jr.default=s,jr}var Kr={},Qc;function cf(){if(Qc)return Kr;Qc=1,Object.defineProperty(Kr,"__esModule",{value:!0});const n=tt(),e=ct(),t=ec(),r={keyword:"const",$data:!0,error:{message:"must be equal to constant",params:({schemaCode:s})=>(0,n._)`{allowedValue: ${s}}`},code(s){const{gen:a,data:o,$data:c,schemaCode:l,schema:d}=s;c||d&&typeof d=="object"?s.fail$data((0,n._)`!${(0,e.useFunc)(a,t.default)}(${o}, ${l})`):s.fail((0,n._)`${d} !== ${o}`)}};return Kr.default=r,Kr}var Zr={},el;function lf(){if(el)return Zr;el=1,Object.defineProperty(Zr,"__esModule",{value:!0});const n=tt(),e=ct(),t=ec(),r={keyword:"enum",schemaType:"array",$data:!0,error:{message:"must be equal to one of the allowed values",params:({schemaCode:s})=>(0,n._)`{allowedValues: ${s}}`},code(s){const{gen:a,data:o,$data:c,schema:l,schemaCode:d,it:h}=s;if(!c&&l.length===0)throw new Error("enum must have non-empty array");const m=l.length>=h.opts.loopEnum;let p;const y=()=>p??(p=(0,e.useFunc)(a,t.default));let v;if(m||c)v=a.let("valid"),s.block$data(v,f);else{if(!Array.isArray(l))throw new Error("ajv implementation error");const g=a.const("vSchema",d);v=(0,n.or)(...l.map((x,S)=>u(g,S)))}s.pass(v);function f(){a.assign(v,!1),a.forOf("v",d,g=>a.if((0,n._)`${y()}(${o}, ${g})`,()=>a.assign(v,!0).break()))}function u(g,x){const S=l[x];return typeof S=="object"&&S!==null?(0,n._)`${y()}(${o}, ${g}[${x}])`:(0,n._)`${o} === ${S}`}}};return Zr.default=r,Zr}var tl;function uf(){if(tl)return kr;tl=1,Object.defineProperty(kr,"__esModule",{value:!0});const n=Jd(),e=Qd(),t=tf(),i=nf(),r=rf(),s=sf(),a=af(),o=of(),c=cf(),l=lf(),d=[n.default,e.default,t.default,i.default,r.default,s.default,a.default,o.default,{keyword:"type",schemaType:["string","array"]},{keyword:"nullable",schemaType:"boolean"},c.default,l.default];return kr.default=d,kr}var Jr={},Mi={},nl;function ku(){if(nl)return Mi;nl=1,Object.defineProperty(Mi,"__esModule",{value:!0}),Mi.validateAdditionalItems=void 0;const n=tt(),e=ct(),i={keyword:"additionalItems",type:"array",schemaType:["boolean","object"],before:"uniqueItems",error:{message:({params:{len:s}})=>(0,n.str)`must NOT have more than ${s} items`,params:({params:{len:s}})=>(0,n._)`{limit: ${s}}`},code(s){const{parentSchema:a,it:o}=s,{items:c}=a;if(!Array.isArray(c)){(0,e.checkStrictMode)(o,'"additionalItems" is ignored when "items" is not an array of schemas');return}r(s,c)}};function r(s,a){const{gen:o,schema:c,data:l,keyword:d,it:h}=s;h.items=!0;const m=o.const("len",(0,n._)`${l}.length`);if(c===!1)s.setParams({len:a.length}),s.pass((0,n._)`${m} <= ${a.length}`);else if(typeof c=="object"&&!(0,e.alwaysValidSchema)(h,c)){const y=o.var("valid",(0,n._)`${m} <= ${a.length}`);o.if((0,n.not)(y),()=>p(y)),s.ok(y)}function p(y){o.forRange("i",a.length,m,v=>{s.subschema({keyword:d,dataProp:v,dataPropType:e.Type.Num},y),h.allErrors||o.if((0,n.not)(y),()=>o.break())})}}return Mi.validateAdditionalItems=r,Mi.default=i,Mi}var Qr={},Ei={},il;function zu(){if(il)return Ei;il=1,Object.defineProperty(Ei,"__esModule",{value:!0}),Ei.validateTuple=void 0;const n=tt(),e=ct(),t=pn(),i={keyword:"items",type:"array",schemaType:["object","array","boolean"],before:"uniqueItems",code(s){const{schema:a,it:o}=s;if(Array.isArray(a))return r(s,"additionalItems",a);o.items=!0,!(0,e.alwaysValidSchema)(o,a)&&s.ok((0,t.validateArray)(s))}};function r(s,a,o=s.schema){const{gen:c,parentSchema:l,data:d,keyword:h,it:m}=s;v(l),m.opts.unevaluated&&o.length&&m.items!==!0&&(m.items=e.mergeEvaluated.items(c,o.length,m.items));const p=c.name("valid"),y=c.const("len",(0,n._)`${d}.length`);o.forEach((f,u)=>{(0,e.alwaysValidSchema)(m,f)||(c.if((0,n._)`${y} > ${u}`,()=>s.subschema({keyword:h,schemaProp:u,dataProp:u},p)),s.ok(p))});function v(f){const{opts:u,errSchemaPath:g}=m,x=o.length,S=x===f.minItems&&(x===f.maxItems||f[a]===!1);if(u.strictTuples&&!S){const _=`"${h}" is ${x}-tuple, but minItems or maxItems/${a} are not specified or different at path "${g}"`;(0,e.checkStrictMode)(m,_,u.strictTuples)}}}return Ei.validateTuple=r,Ei.default=i,Ei}var rl;function df(){if(rl)return Qr;rl=1,Object.defineProperty(Qr,"__esModule",{value:!0});const n=zu(),e={keyword:"prefixItems",type:"array",schemaType:["array"],before:"uniqueItems",code:t=>(0,n.validateTuple)(t,"items")};return Qr.default=e,Qr}var es={},sl;function ff(){if(sl)return es;sl=1,Object.defineProperty(es,"__esModule",{value:!0});const n=tt(),e=ct(),t=pn(),i=ku(),s={keyword:"items",type:"array",schemaType:["object","boolean"],before:"uniqueItems",error:{message:({params:{len:a}})=>(0,n.str)`must NOT have more than ${a} items`,params:({params:{len:a}})=>(0,n._)`{limit: ${a}}`},code(a){const{schema:o,parentSchema:c,it:l}=a,{prefixItems:d}=c;l.items=!0,!(0,e.alwaysValidSchema)(l,o)&&(d?(0,i.validateAdditionalItems)(a,d):a.ok((0,t.validateArray)(a)))}};return es.default=s,es}var ts={},al;function hf(){if(al)return ts;al=1,Object.defineProperty(ts,"__esModule",{value:!0});const n=tt(),e=ct(),i={keyword:"contains",type:"array",schemaType:["object","boolean"],before:"uniqueItems",trackErrors:!0,error:{message:({params:{min:r,max:s}})=>s===void 0?(0,n.str)`must contain at least ${r} valid item(s)`:(0,n.str)`must contain at least ${r} and no more than ${s} valid item(s)`,params:({params:{min:r,max:s}})=>s===void 0?(0,n._)`{minContains: ${r}}`:(0,n._)`{minContains: ${r}, maxContains: ${s}}`},code(r){const{gen:s,schema:a,parentSchema:o,data:c,it:l}=r;let d,h;const{minContains:m,maxContains:p}=o;l.opts.next?(d=m===void 0?1:m,h=p):d=1;const y=s.const("len",(0,n._)`${c}.length`);if(r.setParams({min:d,max:h}),h===void 0&&d===0){(0,e.checkStrictMode)(l,'"minContains" == 0 without "maxContains": "contains" keyword ignored');return}if(h!==void 0&&d>h){(0,e.checkStrictMode)(l,'"minContains" > "maxContains" is always invalid'),r.fail();return}if((0,e.alwaysValidSchema)(l,a)){let x=(0,n._)`${y} >= ${d}`;h!==void 0&&(x=(0,n._)`${x} && ${y} <= ${h}`),r.pass(x);return}l.items=!0;const v=s.name("valid");h===void 0&&d===1?u(v,()=>s.if(v,()=>s.break())):d===0?(s.let(v,!0),h!==void 0&&s.if((0,n._)`${c}.length > 0`,f)):(s.let(v,!1),f()),r.result(v,()=>r.reset());function f(){const x=s.name("_valid"),S=s.let("count",0);u(x,()=>s.if(x,()=>g(S)))}function u(x,S){s.forRange("i",0,y,_=>{r.subschema({keyword:"contains",dataProp:_,dataPropType:e.Type.Num,compositeRule:!0},x),S()})}function g(x){s.code((0,n._)`${x}++`),h===void 0?s.if((0,n._)`${x} >= ${d}`,()=>s.assign(v,!0).break()):(s.if((0,n._)`${x} > ${h}`,()=>s.assign(v,!1).break()),d===1?s.assign(v,!0):s.if((0,n._)`${x} >= ${d}`,()=>s.assign(v,!0)))}}};return ts.default=i,ts}var Ea={},ol;function pf(){return ol||(ol=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.validateSchemaDeps=n.validatePropertyDeps=n.error=void 0;const e=tt(),t=ct(),i=pn();n.error={message:({params:{property:c,depsCount:l,deps:d}})=>{const h=l===1?"property":"properties";return(0,e.str)`must have ${h} ${d} when property ${c} is present`},params:({params:{property:c,depsCount:l,deps:d,missingProperty:h}})=>(0,e._)`{property: ${c},
    missingProperty: ${h},
    depsCount: ${l},
    deps: ${d}}`};const r={keyword:"dependencies",type:"object",schemaType:"object",error:n.error,code(c){const[l,d]=s(c);a(c,l),o(c,d)}};function s({schema:c}){const l={},d={};for(const h in c){if(h==="__proto__")continue;const m=Array.isArray(c[h])?l:d;m[h]=c[h]}return[l,d]}function a(c,l=c.schema){const{gen:d,data:h,it:m}=c;if(Object.keys(l).length===0)return;const p=d.let("missing");for(const y in l){const v=l[y];if(v.length===0)continue;const f=(0,i.propertyInData)(d,h,y,m.opts.ownProperties);c.setParams({property:y,depsCount:v.length,deps:v.join(", ")}),m.allErrors?d.if(f,()=>{for(const u of v)(0,i.checkReportMissingProp)(c,u)}):(d.if((0,e._)`${f} && (${(0,i.checkMissingProp)(c,v,p)})`),(0,i.reportMissingProp)(c,p),d.else())}}n.validatePropertyDeps=a;function o(c,l=c.schema){const{gen:d,data:h,keyword:m,it:p}=c,y=d.name("valid");for(const v in l)(0,t.alwaysValidSchema)(p,l[v])||(d.if((0,i.propertyInData)(d,h,v,p.opts.ownProperties),()=>{const f=c.subschema({keyword:m,schemaProp:v},y);c.mergeValidEvaluated(f,y)},()=>d.var(y,!0)),c.ok(y))}n.validateSchemaDeps=o,n.default=r})(Ea)),Ea}var ns={},cl;function mf(){if(cl)return ns;cl=1,Object.defineProperty(ns,"__esModule",{value:!0});const n=tt(),e=ct(),i={keyword:"propertyNames",type:"object",schemaType:["object","boolean"],error:{message:"property name must be valid",params:({params:r})=>(0,n._)`{propertyName: ${r.propertyName}}`},code(r){const{gen:s,schema:a,data:o,it:c}=r;if((0,e.alwaysValidSchema)(c,a))return;const l=s.name("valid");s.forIn("key",o,d=>{r.setParams({propertyName:d}),r.subschema({keyword:"propertyNames",data:d,dataTypes:["string"],propertyName:d,compositeRule:!0},l),s.if((0,n.not)(l),()=>{r.error(!0),c.allErrors||s.break()})}),r.ok(l)}};return ns.default=i,ns}var is={},ll;function Vu(){if(ll)return is;ll=1,Object.defineProperty(is,"__esModule",{value:!0});const n=pn(),e=tt(),t=ei(),i=ct(),s={keyword:"additionalProperties",type:["object"],schemaType:["boolean","object"],allowUndefined:!0,trackErrors:!0,error:{message:"must NOT have additional properties",params:({params:a})=>(0,e._)`{additionalProperty: ${a.additionalProperty}}`},code(a){const{gen:o,schema:c,parentSchema:l,data:d,errsCount:h,it:m}=a;if(!h)throw new Error("ajv implementation error");const{allErrors:p,opts:y}=m;if(m.props=!0,y.removeAdditional!=="all"&&(0,i.alwaysValidSchema)(m,c))return;const v=(0,n.allSchemaProperties)(l.properties),f=(0,n.allSchemaProperties)(l.patternProperties);u(),a.ok((0,e._)`${h} === ${t.default.errors}`);function u(){o.forIn("key",d,M=>{!v.length&&!f.length?S(M):o.if(g(M),()=>S(M))})}function g(M){let A;if(v.length>8){const U=(0,i.schemaRefOrVal)(m,l.properties,"properties");A=(0,n.isOwnProperty)(o,U,M)}else v.length?A=(0,e.or)(...v.map(U=>(0,e._)`${M} === ${U}`)):A=e.nil;return f.length&&(A=(0,e.or)(A,...f.map(U=>(0,e._)`${(0,n.usePattern)(a,U)}.test(${M})`))),(0,e.not)(A)}function x(M){o.code((0,e._)`delete ${d}[${M}]`)}function S(M){if(y.removeAdditional==="all"||y.removeAdditional&&c===!1){x(M);return}if(c===!1){a.setParams({additionalProperty:M}),a.error(),p||o.break();return}if(typeof c=="object"&&!(0,i.alwaysValidSchema)(m,c)){const A=o.name("valid");y.removeAdditional==="failing"?(_(M,A,!1),o.if((0,e.not)(A),()=>{a.reset(),x(M)})):(_(M,A),p||o.if((0,e.not)(A),()=>o.break()))}}function _(M,A,U){const T={keyword:"additionalProperties",dataProp:M,dataPropType:i.Type.Str};U===!1&&Object.assign(T,{compositeRule:!0,createErrors:!1,allErrors:!1}),a.subschema(T,A)}}};return is.default=s,is}var rs={},ul;function gf(){if(ul)return rs;ul=1,Object.defineProperty(rs,"__esModule",{value:!0});const n=aa(),e=pn(),t=ct(),i=Vu(),r={keyword:"properties",type:"object",schemaType:"object",code(s){const{gen:a,schema:o,parentSchema:c,data:l,it:d}=s;d.opts.removeAdditional==="all"&&c.additionalProperties===void 0&&i.default.code(new n.KeywordCxt(d,i.default,"additionalProperties"));const h=(0,e.allSchemaProperties)(o);for(const f of h)d.definedProperties.add(f);d.opts.unevaluated&&h.length&&d.props!==!0&&(d.props=t.mergeEvaluated.props(a,(0,t.toHash)(h),d.props));const m=h.filter(f=>!(0,t.alwaysValidSchema)(d,o[f]));if(m.length===0)return;const p=a.name("valid");for(const f of m)y(f)?v(f):(a.if((0,e.propertyInData)(a,l,f,d.opts.ownProperties)),v(f),d.allErrors||a.else().var(p,!0),a.endIf()),s.it.definedProperties.add(f),s.ok(p);function y(f){return d.opts.useDefaults&&!d.compositeRule&&o[f].default!==void 0}function v(f){s.subschema({keyword:"properties",schemaProp:f,dataProp:f},p)}}};return rs.default=r,rs}var ss={},dl;function _f(){if(dl)return ss;dl=1,Object.defineProperty(ss,"__esModule",{value:!0});const n=pn(),e=tt(),t=ct(),i=ct(),r={keyword:"patternProperties",type:"object",schemaType:"object",code(s){const{gen:a,schema:o,data:c,parentSchema:l,it:d}=s,{opts:h}=d,m=(0,n.allSchemaProperties)(o),p=m.filter(S=>(0,t.alwaysValidSchema)(d,o[S]));if(m.length===0||p.length===m.length&&(!d.opts.unevaluated||d.props===!0))return;const y=h.strictSchema&&!h.allowMatchingProperties&&l.properties,v=a.name("valid");d.props!==!0&&!(d.props instanceof e.Name)&&(d.props=(0,i.evaluatedPropsToName)(a,d.props));const{props:f}=d;u();function u(){for(const S of m)y&&g(S),d.allErrors?x(S):(a.var(v,!0),x(S),a.if(v))}function g(S){for(const _ in y)new RegExp(S).test(_)&&(0,t.checkStrictMode)(d,`property ${_} matches pattern ${S} (use allowMatchingProperties)`)}function x(S){a.forIn("key",c,_=>{a.if((0,e._)`${(0,n.usePattern)(s,S)}.test(${_})`,()=>{const M=p.includes(S);M||s.subschema({keyword:"patternProperties",schemaProp:S,dataProp:_,dataPropType:i.Type.Str},v),d.opts.unevaluated&&f!==!0?a.assign((0,e._)`${f}[${_}]`,!0):!M&&!d.allErrors&&a.if((0,e.not)(v),()=>a.break())})})}}};return ss.default=r,ss}var as={},fl;function vf(){if(fl)return as;fl=1,Object.defineProperty(as,"__esModule",{value:!0});const n=ct(),e={keyword:"not",schemaType:["object","boolean"],trackErrors:!0,code(t){const{gen:i,schema:r,it:s}=t;if((0,n.alwaysValidSchema)(s,r)){t.fail();return}const a=i.name("valid");t.subschema({keyword:"not",compositeRule:!0,createErrors:!1,allErrors:!1},a),t.failResult(a,()=>t.reset(),()=>t.error())},error:{message:"must NOT be valid"}};return as.default=e,as}var os={},hl;function yf(){if(hl)return os;hl=1,Object.defineProperty(os,"__esModule",{value:!0});const e={keyword:"anyOf",schemaType:"array",trackErrors:!0,code:pn().validateUnion,error:{message:"must match a schema in anyOf"}};return os.default=e,os}var cs={},pl;function xf(){if(pl)return cs;pl=1,Object.defineProperty(cs,"__esModule",{value:!0});const n=tt(),e=ct(),i={keyword:"oneOf",schemaType:"array",trackErrors:!0,error:{message:"must match exactly one schema in oneOf",params:({params:r})=>(0,n._)`{passingSchemas: ${r.passing}}`},code(r){const{gen:s,schema:a,parentSchema:o,it:c}=r;if(!Array.isArray(a))throw new Error("ajv implementation error");if(c.opts.discriminator&&o.discriminator)return;const l=a,d=s.let("valid",!1),h=s.let("passing",null),m=s.name("_valid");r.setParams({passing:h}),s.block(p),r.result(d,()=>r.reset(),()=>r.error(!0));function p(){l.forEach((y,v)=>{let f;(0,e.alwaysValidSchema)(c,y)?s.var(m,!0):f=r.subschema({keyword:"oneOf",schemaProp:v,compositeRule:!0},m),v>0&&s.if((0,n._)`${m} && ${d}`).assign(d,!1).assign(h,(0,n._)`[${h}, ${v}]`).else(),s.if(m,()=>{s.assign(d,!0),s.assign(h,v),f&&r.mergeEvaluated(f,n.Name)})})}}};return cs.default=i,cs}var ls={},ml;function Sf(){if(ml)return ls;ml=1,Object.defineProperty(ls,"__esModule",{value:!0});const n=ct(),e={keyword:"allOf",schemaType:"array",code(t){const{gen:i,schema:r,it:s}=t;if(!Array.isArray(r))throw new Error("ajv implementation error");const a=i.name("valid");r.forEach((o,c)=>{if((0,n.alwaysValidSchema)(s,o))return;const l=t.subschema({keyword:"allOf",schemaProp:c},a);t.ok(a),t.mergeEvaluated(l)})}};return ls.default=e,ls}var us={},gl;function Mf(){if(gl)return us;gl=1,Object.defineProperty(us,"__esModule",{value:!0});const n=tt(),e=ct(),i={keyword:"if",schemaType:["object","boolean"],trackErrors:!0,error:{message:({params:s})=>(0,n.str)`must match "${s.ifClause}" schema`,params:({params:s})=>(0,n._)`{failingKeyword: ${s.ifClause}}`},code(s){const{gen:a,parentSchema:o,it:c}=s;o.then===void 0&&o.else===void 0&&(0,e.checkStrictMode)(c,'"if" without "then" and "else" is ignored');const l=r(c,"then"),d=r(c,"else");if(!l&&!d)return;const h=a.let("valid",!0),m=a.name("_valid");if(p(),s.reset(),l&&d){const v=a.let("ifClause");s.setParams({ifClause:v}),a.if(m,y("then",v),y("else",v))}else l?a.if(m,y("then")):a.if((0,n.not)(m),y("else"));s.pass(h,()=>s.error(!0));function p(){const v=s.subschema({keyword:"if",compositeRule:!0,createErrors:!1,allErrors:!1},m);s.mergeEvaluated(v)}function y(v,f){return()=>{const u=s.subschema({keyword:v},m);a.assign(h,m),s.mergeValidEvaluated(u,h),f?a.assign(f,(0,n._)`${v}`):s.setParams({ifClause:v})}}}};function r(s,a){const o=s.schema[a];return o!==void 0&&!(0,e.alwaysValidSchema)(s,o)}return us.default=i,us}var ds={},_l;function Ef(){if(_l)return ds;_l=1,Object.defineProperty(ds,"__esModule",{value:!0});const n=ct(),e={keyword:["then","else"],schemaType:["object","boolean"],code({keyword:t,parentSchema:i,it:r}){i.if===void 0&&(0,n.checkStrictMode)(r,`"${t}" without "if" is ignored`)}};return ds.default=e,ds}var vl;function bf(){if(vl)return Jr;vl=1,Object.defineProperty(Jr,"__esModule",{value:!0});const n=ku(),e=df(),t=zu(),i=ff(),r=hf(),s=pf(),a=mf(),o=Vu(),c=gf(),l=_f(),d=vf(),h=yf(),m=xf(),p=Sf(),y=Mf(),v=Ef();function f(u=!1){const g=[d.default,h.default,m.default,p.default,y.default,v.default,a.default,o.default,s.default,c.default,l.default];return u?g.push(e.default,i.default):g.push(n.default,t.default),g.push(r.default),g}return Jr.default=f,Jr}var fs={},hs={},yl;function Af(){if(yl)return hs;yl=1,Object.defineProperty(hs,"__esModule",{value:!0});const n=tt(),t={keyword:"format",type:["number","string"],schemaType:"string",$data:!0,error:{message:({schemaCode:i})=>(0,n.str)`must match format "${i}"`,params:({schemaCode:i})=>(0,n._)`{format: ${i}}`},code(i,r){const{gen:s,data:a,$data:o,schema:c,schemaCode:l,it:d}=i,{opts:h,errSchemaPath:m,schemaEnv:p,self:y}=d;if(!h.validateFormats)return;o?v():f();function v(){const u=s.scopeValue("formats",{ref:y.formats,code:h.code.formats}),g=s.const("fDef",(0,n._)`${u}[${l}]`),x=s.let("fType"),S=s.let("format");s.if((0,n._)`typeof ${g} == "object" && !(${g} instanceof RegExp)`,()=>s.assign(x,(0,n._)`${g}.type || "string"`).assign(S,(0,n._)`${g}.validate`),()=>s.assign(x,(0,n._)`"string"`).assign(S,g)),i.fail$data((0,n.or)(_(),M()));function _(){return h.strictSchema===!1?n.nil:(0,n._)`${l} && !${S}`}function M(){const A=p.$async?(0,n._)`(${g}.async ? await ${S}(${a}) : ${S}(${a}))`:(0,n._)`${S}(${a})`,U=(0,n._)`(typeof ${S} == "function" ? ${A} : ${S}.test(${a}))`;return(0,n._)`${S} && ${S} !== true && ${x} === ${r} && !${U}`}}function f(){const u=y.formats[c];if(!u){_();return}if(u===!0)return;const[g,x,S]=M(u);g===r&&i.pass(A());function _(){if(h.strictSchema===!1){y.logger.warn(U());return}throw new Error(U());function U(){return`unknown format "${c}" ignored in schema at path "${m}"`}}function M(U){const T=U instanceof RegExp?(0,n.regexpCode)(U):h.code.formats?(0,n._)`${h.code.formats}${(0,n.getProperty)(c)}`:void 0,w=s.scopeValue("formats",{key:c,ref:U,code:T});return typeof U=="object"&&!(U instanceof RegExp)?[U.type||"string",U.validate,(0,n._)`${w}.validate`]:["string",U,w]}function A(){if(typeof u=="object"&&!(u instanceof RegExp)&&u.async){if(!p.$async)throw new Error("async format in sync schema");return(0,n._)`await ${S}(${a})`}return typeof x=="function"?(0,n._)`${S}(${a})`:(0,n._)`${S}.test(${a})`}}}};return hs.default=t,hs}var xl;function Tf(){if(xl)return fs;xl=1,Object.defineProperty(fs,"__esModule",{value:!0});const e=[Af().default];return fs.default=e,fs}var ri={},Sl;function wf(){return Sl||(Sl=1,Object.defineProperty(ri,"__esModule",{value:!0}),ri.contentVocabulary=ri.metadataVocabulary=void 0,ri.metadataVocabulary=["title","description","default","deprecated","readOnly","writeOnly","examples"],ri.contentVocabulary=["contentMediaType","contentEncoding","contentSchema"]),ri}var Ml;function Rf(){if(Ml)return Fr;Ml=1,Object.defineProperty(Fr,"__esModule",{value:!0});const n=Zd(),e=uf(),t=bf(),i=Tf(),r=wf(),s=[n.default,e.default,(0,t.default)(),i.default,r.metadataVocabulary,r.contentVocabulary];return Fr.default=s,Fr}var ps={},sr={},El;function Cf(){if(El)return sr;El=1,Object.defineProperty(sr,"__esModule",{value:!0}),sr.DiscrError=void 0;var n;return(function(e){e.Tag="tag",e.Mapping="mapping"})(n||(sr.DiscrError=n={})),sr}var bl;function Pf(){if(bl)return ps;bl=1,Object.defineProperty(ps,"__esModule",{value:!0});const n=tt(),e=Cf(),t=Qo(),i=oa(),r=ct(),a={keyword:"discriminator",type:"object",schemaType:"object",error:{message:({params:{discrError:o,tagName:c}})=>o===e.DiscrError.Tag?`tag "${c}" must be string`:`value of tag "${c}" must be in oneOf`,params:({params:{discrError:o,tag:c,tagName:l}})=>(0,n._)`{error: ${o}, tag: ${l}, tagValue: ${c}}`},code(o){const{gen:c,data:l,schema:d,parentSchema:h,it:m}=o,{oneOf:p}=h;if(!m.opts.discriminator)throw new Error("discriminator: requires discriminator option");const y=d.propertyName;if(typeof y!="string")throw new Error("discriminator: requires propertyName");if(d.mapping)throw new Error("discriminator: mapping is not supported");if(!p)throw new Error("discriminator: requires oneOf keyword");const v=c.let("valid",!1),f=c.const("tag",(0,n._)`${l}${(0,n.getProperty)(y)}`);c.if((0,n._)`typeof ${f} == "string"`,()=>u(),()=>o.error(!1,{discrError:e.DiscrError.Tag,tag:f,tagName:y})),o.ok(v);function u(){const S=x();c.if(!1);for(const _ in S)c.elseIf((0,n._)`${f} === ${_}`),c.assign(v,g(S[_]));c.else(),o.error(!1,{discrError:e.DiscrError.Mapping,tag:f,tagName:y}),c.endIf()}function g(S){const _=c.name("valid"),M=o.subschema({keyword:"oneOf",schemaProp:S},_);return o.mergeEvaluated(M,n.Name),_}function x(){var S;const _={},M=U(h);let A=!0;for(let B=0;B<p.length;B++){let V=p[B];if(V?.$ref&&!(0,r.schemaHasRulesButRef)(V,m.self.RULES)){const X=V.$ref;if(V=t.resolveRef.call(m.self,m.schemaEnv.root,m.baseId,X),V instanceof t.SchemaEnv&&(V=V.schema),V===void 0)throw new i.default(m.opts.uriResolver,m.baseId,X)}const H=(S=V?.properties)===null||S===void 0?void 0:S[y];if(typeof H!="object")throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${y}"`);A=A&&(M||U(V)),T(H,B)}if(!A)throw new Error(`discriminator: "${y}" must be required`);return _;function U({required:B}){return Array.isArray(B)&&B.includes(y)}function T(B,V){if(B.const)w(B.const,V);else if(B.enum)for(const H of B.enum)w(H,V);else throw new Error(`discriminator: "properties/${y}" must have "const" or "enum"`)}function w(B,V){if(typeof B!="string"||B in _)throw new Error(`discriminator: "${y}" values must be unique strings`);_[B]=V}}}};return ps.default=a,ps}const If="http://json-schema.org/draft-07/schema#",Df="http://json-schema.org/draft-07/schema#",Uf="Core schema meta-schema",Lf={schemaArray:{type:"array",minItems:1,items:{$ref:"#"}},nonNegativeInteger:{type:"integer",minimum:0},nonNegativeIntegerDefault0:{allOf:[{$ref:"#/definitions/nonNegativeInteger"},{default:0}]},simpleTypes:{enum:["array","boolean","integer","null","number","object","string"]},stringArray:{type:"array",items:{type:"string"},uniqueItems:!0,default:[]}},Nf=["object","boolean"],Ff={$id:{type:"string",format:"uri-reference"},$schema:{type:"string",format:"uri"},$ref:{type:"string",format:"uri-reference"},$comment:{type:"string"},title:{type:"string"},description:{type:"string"},default:!0,readOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0},multipleOf:{type:"number",exclusiveMinimum:0},maximum:{type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{$ref:"#/definitions/nonNegativeInteger"},minLength:{$ref:"#/definitions/nonNegativeIntegerDefault0"},pattern:{type:"string",format:"regex"},additionalItems:{$ref:"#"},items:{anyOf:[{$ref:"#"},{$ref:"#/definitions/schemaArray"}],default:!0},maxItems:{$ref:"#/definitions/nonNegativeInteger"},minItems:{$ref:"#/definitions/nonNegativeIntegerDefault0"},uniqueItems:{type:"boolean",default:!1},contains:{$ref:"#"},maxProperties:{$ref:"#/definitions/nonNegativeInteger"},minProperties:{$ref:"#/definitions/nonNegativeIntegerDefault0"},required:{$ref:"#/definitions/stringArray"},additionalProperties:{$ref:"#"},definitions:{type:"object",additionalProperties:{$ref:"#"},default:{}},properties:{type:"object",additionalProperties:{$ref:"#"},default:{}},patternProperties:{type:"object",additionalProperties:{$ref:"#"},propertyNames:{format:"regex"},default:{}},dependencies:{type:"object",additionalProperties:{anyOf:[{$ref:"#"},{$ref:"#/definitions/stringArray"}]}},propertyNames:{$ref:"#"},const:!0,enum:{type:"array",items:!0,minItems:1,uniqueItems:!0},type:{anyOf:[{$ref:"#/definitions/simpleTypes"},{type:"array",items:{$ref:"#/definitions/simpleTypes"},minItems:1,uniqueItems:!0}]},format:{type:"string"},contentMediaType:{type:"string"},contentEncoding:{type:"string"},if:{$ref:"#"},then:{$ref:"#"},else:{$ref:"#"},allOf:{$ref:"#/definitions/schemaArray"},anyOf:{$ref:"#/definitions/schemaArray"},oneOf:{$ref:"#/definitions/schemaArray"},not:{$ref:"#"}},Of={$schema:If,$id:Df,title:Uf,definitions:Lf,type:Nf,properties:Ff,default:!0};var Al;function Bf(){return Al||(Al=1,(function(n,e){Object.defineProperty(e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=e.Ajv=void 0;const t=jd(),i=Rf(),r=Pf(),s=Of,a=["/properties"],o="http://json-schema.org/draft-07/schema";class c extends t.default{_addVocabularies(){super._addVocabularies(),i.default.forEach(y=>this.addVocabulary(y)),this.opts.discriminator&&this.addKeyword(r.default)}_addDefaultMetaSchema(){if(super._addDefaultMetaSchema(),!this.opts.meta)return;const y=this.opts.$data?this.$dataMetaSchema(s,a):s;this.addMetaSchema(y,o,!1),this.refs["http://json-schema.org/schema"]=o}defaultMeta(){return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(o)?o:void 0)}}e.Ajv=c,n.exports=e=c,n.exports.Ajv=c,Object.defineProperty(e,"__esModule",{value:!0}),e.default=c;var l=aa();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){return l.KeywordCxt}});var d=tt();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return d._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return d.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return d.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return d.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return d.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){return d.CodeGen}});var h=Jo();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return h.default}});var m=oa();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return m.default}})})(Ir,Ir.exports)),Ir.exports}var kf=Bf();const zf=Dd(kf),Vf="object",Hf=["version","requestId","source","status","image","regions","text","metrics","error"],Gf={version:{const:1},requestId:{type:"string",minLength:36,maxLength:36,pattern:"^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"},source:{enum:["openvino","curated","mock"]},status:{enum:["ok","no_text","error"]},image:{anyOf:[{type:"object",required:["width","height"],properties:{width:{type:"integer",minimum:1,maximum:9007199254740991},height:{type:"integer",minimum:1,maximum:9007199254740991}},additionalProperties:!1},{type:"null"}]},regions:{type:"array",items:{type:"object",required:["box","text","detectionScore"],properties:{box:{type:"array",items:{type:"number",minimum:0,maximum:1},minItems:4,maxItems:4},text:{type:"string"},detectionScore:{anyOf:[{type:"number",minimum:0,maximum:1},{type:"null"}]}},additionalProperties:!1}},text:{type:"string"},metrics:{anyOf:[{type:"object",required:["device","models","detectionMs","recognitionMs","totalMs"],properties:{device:{type:"string"},models:{type:"array",items:{type:"string"}},detectionMs:{type:"number",minimum:0},recognitionMs:{type:"number",minimum:0},totalMs:{type:"number",minimum:0}},additionalProperties:!1},{type:"null"}]},error:{anyOf:[{type:"object",required:["code","message"],properties:{code:{enum:["BAD_IMAGE","TOO_LARGE","BUSY","TIMEOUT","MODEL_UNAVAILABLE","UNSUPPORTED","INTERNAL"]},message:{type:"string"}},additionalProperties:!1},{type:"null"}]}},$f=!1,Wf="http://json-schema.org/draft-07/schema#",qf=[{if:{properties:{status:{const:"ok"}}},then:{properties:{text:{pattern:"[^ \\t\\r\\n\\f\\u000b]"},regions:{minItems:1,contains:{type:"object",required:["text"],properties:{text:{pattern:"[^ \\t\\r\\n\\f\\u000b]"}}}}}}},{if:{properties:{status:{enum:["error","no_text"]}}},then:{properties:{text:{const:""},regions:{maxItems:0}}}},{if:{properties:{status:{const:"error"}}},then:{properties:{error:{type:"object"}}}},{if:{properties:{status:{enum:["ok","no_text"]}}},then:{properties:{error:{type:"null"}}}},{if:{properties:{source:{enum:["curated","mock"]}}},then:{properties:{metrics:{type:"null"}}}},{if:{properties:{source:{const:"openvino"},status:{enum:["ok","no_text"]}}},then:{properties:{metrics:{type:"object"}}}}],Xf={type:Vf,required:Hf,properties:Gf,additionalProperties:$f,$schema:Wf,allOf:qf},jf=new zf({strictTypes:!1,strictNumbers:!0}).compile(Xf);function Hu(n){return jf(n)&&n.regions.every(({box:[e,t,i,r]})=>e<i&&t<r)}function ao(n){if(/[^A-Za-z0-9 \t-\r]/.test(n))throw new Error("Unsupported reference character");const e=n.trim().toLowerCase().replace(/\s+/g," ");if(!e)throw new Error("Empty reference");return e}const Yf='.td-game{--td-bg:#06091a;--td-panel:#0d142b;--td-panel-2:#151f3a;--td-accent:#49f5ff;--td-line:#304161;--td-muted:#b8c9e7;--td-warn:#ffdc87;padding:clamp(.5rem,1vw,1rem);border-radius:.65rem;font-variant-numeric:tabular-nums}.td-game__shell{max-width:94rem;container-type:inline-size}.td-game__header{margin-bottom:.75rem}.td-game__header>div{display:flex;gap:.85em;align-items:center;flex-wrap:wrap}.td-game__title{font-size:1.34em;font-style:italic;font-weight:950;text-transform:uppercase}.td-game__eyebrow{font-size:.74em;letter-spacing:.15em}.td-game__header .td-game__eyebrow{border-left:.45rem solid;padding-left:.7rem}.td-game__badge{font-weight:700;font-size:.76em;border-radius:.3rem}.td-game__layout{grid-template-columns:minmax(0,2.25fr) minmax(22rem,1fr);align-items:start}.td-game__track{position:relative;min-width:0;--view:clamp(22rem,min(45cqw,100dvh - 12rem),44rem)}.td-game__scene-wrap,.td-game__hud{height:var(--view,clamp(15rem,35dvh,25rem));min-height:0}.td-game__scene{min-height:0;position:absolute;inset:0}.td-game__scene-wrap{border-radius:.6rem}.td-game__center .td-game__scene-wrap{margin-bottom:1rem}.td-game__hud{position:absolute;inset:0 0 auto;pointer-events:none;background:linear-gradient(#06091acc,transparent 22%,transparent 72%,#06091a99);border-radius:.6rem}.td-game__hud>*{position:absolute;background:#070b20e8;border:1px solid #506386;border-radius:.35rem;padding:.38em .8em;line-height:1.15;text-transform:uppercase;font-weight:850}.td-game__hud .td-game__stat{display:flex;flex-direction:column-reverse;gap:.22em}.td-game__hud .td-game__stat span,.td-game__charge,.td-game__city{font-size:.7em;letter-spacing:.1em;color:var(--td-accent);font-weight:850}.td-game__hud [data-dial=rank]{left:2%;top:3%}.td-game__hud [data-dial=clock]{right:2%;top:3%;text-align:right}.td-game__city{left:50%;transform:translate(-50%);top:3%;white-space:nowrap}.td-game__hud [data-dial=speed]{bottom:4%;left:2%;background:linear-gradient(105deg,#080c27,#0c1735dd);border-left:.25rem solid var(--td-accent);flex-direction:row;align-items:baseline}.td-game__hud [data-dial=speed] strong{font-size:clamp(1.6em,4cqw,3.5em);font-style:italic;line-height:1}.td-game__charge{bottom:4%;right:2%;width:25%;padding:.75em 1em}.td-game__charge:after{content:"";display:block;height:.8em;margin-top:.5em;background:linear-gradient(90deg,var(--td-accent) var(--charge),#364268 var(--charge));-webkit-mask:repeating-linear-gradient(105deg,#000 0 8%,transparent 8% 10%);mask:repeating-linear-gradient(105deg,#000 0 8%,transparent 8% 10%)}.td-game__charge[data-active=true]{color:var(--td-warn);box-shadow:0 0 1em #31eaff99}.td-game__completion{display:flex;align-items:center;gap:1em;color:var(--td-accent);font-size:.75em;font-weight:850;letter-spacing:.1em;text-transform:uppercase;margin-top:.8rem}.td-game__completion .td-game__progress{flex:1;border-radius:2px}.td-game__bots{grid-template-columns:repeat(4,minmax(0,1fr))}.td-game__bot{border-radius:.3rem}.td-game__bot:nth-child(1) span{background:#ff4487}.td-game__bot:nth-child(2) span{background:#ffbc26}.td-game__bot:nth-child(3) span{background:#ab7cff}.td-game__bot:nth-child(4) span{background:#9dff36}.td-game__panel{border-radius:.6rem;border-top:2px solid var(--td-accent)}.td-game__layout .td-game__panel{padding:.9rem;overflow-wrap:anywhere}.td-game__layout h2{font-size:1.26em;margin:.15em 0}.td-game__layout h3{color:var(--td-muted);font-size:.73em;letter-spacing:.11em;text-transform:uppercase;margin:0}.td-game__layout .td-game__row{font-size:.76em;color:var(--td-muted)}.td-game__layout .td-game__raw{margin:.3rem 0 .65rem;min-height:0;max-height:5em;padding:.46rem;font-size:.9em}.td-game__layout .td-game__mission-image{max-height:17dvh}.td-game__input{margin:.5rem 0 .1rem;border-radius:.3rem;min-height:2.6rem;padding:.48rem}.td-game__input:focus{outline:2px solid var(--td-accent);outline-offset:1px}.td-game__notice,.td-game__mechanics,.td-game__recovery{font-size:.82em;margin:.35rem 0}.td-game__mechanics{color:var(--td-accent);font-weight:700}.td-game__layout .td-game__stats{gap:.25rem}.td-game__layout .td-game__stat{min-width:0;flex:1 1 4rem;padding:.3rem .4rem;font-size:.88em}.td-game__actions button{font-size:.9em;border-radius:.35rem;padding:.55em .9em}.td-game button:hover{outline:2px solid var(--td-accent);outline-offset:2px}.td-game[data-contrast=true] .td-game__hud>*,.td-game[data-contrast=true] .td-game__restoration{background:#000;border-color:#fff}@container (max-width:65rem){.td-game__bots{grid-template-columns:repeat(2,minmax(0,1fr))}.td-game__charge{width:27%}}@container (max-width:52rem){.td-game__layout{grid-template-columns:1fr;gap:.5rem}.td-game__track{--view:clamp(13rem,49cqw,22rem)}.td-game__hud{font-size:.82em}.td-game__header>div{gap:.3rem}.td-game__layout .td-game__actions{flex-direction:row}.td-game__layout .td-game__actions button{width:auto}}@container (max-width:32rem){.td-game__city{top:30%;left:2%;transform:none;font-size:.66em}.td-game__hud [data-dial=speed]{flex-direction:column;padding:.3em}.td-game__charge{width:25%;padding:.5em}.td-game__hud .td-game__stat{min-width:0}.td-game__bot{grid-template-columns:1fr auto}.td-game__bot-progress{display:none}.td-game__header{gap:.4rem}}',Hs=10,Gu=1600,Kf=420,Zf=900;function $u(n){const e=[],t=/\S+/g;let i;for(;(i=t.exec(n))!==null;)e.push({index:e.length,start:i.index,end:i.index+i[0].length});return e}function Tl(n,e){const t=$u(n);return{cleanStreak:0,nitroReady:!1,nitroUntil:0,nitroCount:0,perfectDrifts:0,driftWord:e&&t.length?t[Math.floor((t.length-1)/2)]:null,driftComplete:!1,driftClean:!0,bonusPoints:0,routeChoice:"safe",routeChosen:!1,routeChoiceApplied:!1}}function Jf(n,e,t,i,r){const s={...n},a=n.nitroReady,o=t.errors>e.errors,c=t.corrections>e.corrections,l=t.acceptedChars>e.acceptedChars;if(o||c?s.cleanStreak=0:l&&(s.cleanStreak++,s.cleanStreak>=Hs&&(s.nitroReady=!0)),o&&n.driftWord&&e.typed.length>=n.driftWord.start&&e.typed.length<n.driftWord.end&&(s.driftClean=!1),c&&n.driftWord&&e.typed.length>n.driftWord.start&&e.typed.length<=n.driftWord.end&&(s.driftClean=!1),l){$u(i).some(m=>t.typed.length===m.end&&e.typed.length<m.end)&&a&&(s.nitroReady=!1,s.cleanStreak=0,s.nitroCount++,s.nitroUntil=r+Gu);const h=n.driftWord;h&&!n.driftComplete&&t.typed.length===h.end&&e.typed.length<h.end&&(s.driftComplete=!0,s.driftClean&&(s.perfectDrifts++,s.bonusPoints+=10))}return s}function Qf(n,e){return n.routeChoice===e&&n.routeChosen?n:{...n,routeChoice:e,routeChosen:!0}}function eh(n){return n.routeChoiceApplied?n:{...n,routeChoiceApplied:!0,bonusPoints:n.bonusPoints+(n.routeChoice==="bold"?15:5)}}function wl(n,e){return n.nitroUntil>e}function th(n,e,t){return n==="native"&&e.source==="openvino"&&e.status==="ok"&&t.trim()===""}function ba(n,e,t){return!t&&!n.signal.aborted&&n===e}function nh(){let n=0,e=0,t=0,i=0,r=0,s=0,a=0,o=0,c=0;return{recordFrame(l,d=0){!Number.isFinite(l)||l<0||(n++,e+=l,t=Math.max(t,l),Number.isFinite(d)&&d>0&&(i++,r+=d,s=Math.max(s,d)))},recordUiResponse(l){!Number.isFinite(l)||l<0||(a++,o+=l,c=Math.max(c,l))},snapshot(){return{renderedFrames:n,averageFrameMs:n?e/n:0,maxFrameMs:t,averageFrameIntervalMs:i?r/i:0,maxFrameIntervalMs:s,averageFps:i?1e3/(r/i):0,inputEvents:a,averageUiResponseMs:a?o/a:0,maxUiResponseMs:c}}}}function ih(n,e,t){let i=null,r=!1;const s=a=>{i=null,r&&(t(a),r&&(i=n(s)))};return{start(){r||(r=!0,i=n(s))},stop(){r&&(r=!1,i!==null&&e(i),i=null)},get running(){return r}}}function Rl(){return{typed:"",attemptedChars:0,acceptedChars:0,correctAttempts:0,errors:0,corrections:0}}function rh(n,e,t){if(t==="Backspace")return n.typed.length?{...n,typed:n.typed.slice(0,-1),corrections:n.corrections+1}:n;if(t.length!==1||!/^[\x20-\x7e]$/.test(t))return n;const i=n.attemptedChars+1;return t.toLowerCase()!==e[n.typed.length]?{...n,attemptedChars:i,errors:n.errors+1}:{...n,typed:n.typed+t.toLowerCase(),attemptedChars:i,acceptedChars:n.acceptedChars+1,correctAttempts:n.correctAttempts+1}}function sh(n){let e=2166136261;for(const t of n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return Array.from({length:4},(t,i)=>{const r=110+(e>>>i*5&127);return{id:`bot-${i+1}`,label:`BOT 0${i+1}`,paceCpm:r}})}function ah(n,e,t){return t<=0?n.map(()=>1):n.map(i=>Math.min(1,Math.max(0,e*i.paceCpm/(t*6e4))))}function oh(n,e){return 1+e.filter(t=>t>n).length}function ch(n,e,t,i,r,s){const a=Math.max(0,i)/6e4;return{wpm:a>0?Math.round(n/5/a):0,accuracy:t>0?Math.round(e/t*100):100,rank:oh(r,s)}}class lh{accumulatedMs=0;resumedAt=null;start(e){this.accumulatedMs=0,this.resumedAt=e}pause(e){this.resumedAt!==null&&(this.accumulatedMs+=Math.max(0,e-this.resumedAt),this.resumedAt=null)}resume(e){this.resumedAt===null&&(this.resumedAt=e)}elapsed(e){return this.accumulatedMs+(this.resumedAt===null?0:Math.max(0,e-this.resumedAt))}get running(){return this.resumedAt!==null}}function uh(){const n=new Set;let e=!1;return{add(t){if(e){t();return}n.add(t)},dispose(){if(!e){e=!0;for(const t of[...n].reverse())t();n.clear()}},get disposed(){return e}}}function dh(n){let e=!1;return t=>e?!1:(e=!0,n(t),!0)}const tc="180",fh=0,Cl=1,hh=2,Wu=1,ph=2,Un=3,Jn=0,Ht=1,vn=2,Kn=0,$i=1,Ks=2,Pl=3,Il=4,mh=5,hi=100,gh=101,_h=102,vh=103,yh=104,xh=200,Sh=201,Mh=202,Eh=203,oo=204,co=205,bh=206,Ah=207,Th=208,wh=209,Rh=210,Ch=211,Ph=212,Ih=213,Dh=214,lo=0,uo=1,fo=2,qi=3,ho=4,po=5,mo=6,go=7,qu=0,Uh=1,Lh=2,Zn=0,Nh=1,Fh=2,Oh=3,Bh=4,kh=5,zh=6,Vh=7,Xu=300,Xi=301,ji=302,_o=303,vo=304,ca=306,Zs=1e3,mi=1001,yo=1002,jt=1003,Hh=1004,ms=1005,xn=1006,Aa=1007,gi=1008,kn=1009,ju=1010,Yu=1011,xr=1012,nc=1013,vi=1014,Sn=1015,wr=1016,ic=1017,rc=1018,Sr=1020,Ku=35902,Zu=35899,Ju=1021,Qu=1022,hn=1023,Mr=1026,Er=1027,sc=1028,ac=1029,ed=1030,oc=1031,cc=1033,Gs=33776,$s=33777,Ws=33778,qs=33779,xo=35840,So=35841,Mo=35842,Eo=35843,bo=36196,Ao=37492,To=37496,wo=37808,Ro=37809,Co=37810,Po=37811,Io=37812,Do=37813,Uo=37814,Lo=37815,No=37816,Fo=37817,Oo=37818,Bo=37819,ko=37820,zo=37821,Vo=36492,Ho=36494,Go=36495,$o=36283,Wo=36284,qo=36285,Xo=36286,Gh=3200,$h=3201,Wh=0,qh=1,Yn="",Vt="srgb",Yi="srgb-linear",Js="linear",mt="srgb",bi=7680,Dl=519,Xh=512,jh=513,Yh=514,td=515,Kh=516,Zh=517,Jh=518,Qh=519,jo=35044,ep=35048,Ul="300 es",Mn=2e3,Qs=2001;class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ll=1234567;const vr=Math.PI/180,br=180/Math.PI;function Fn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function lc(n,e){return(n%e+e)%e}function tp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function np(n,e,t){return n!==e?(t-n)/(e-n):0}function yr(n,e,t){return(1-t)*n+t*e}function ip(n,e,t,i){return yr(n,e,1-Math.exp(-t*i))}function rp(n,e=1){return e-Math.abs(lc(n,e*2)-e)}function sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function op(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cp(n,e){return n+Math.random()*(e-n)}function lp(n){return n*(.5-Math.random())}function up(n){n!==void 0&&(Ll=n);let e=Ll+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(n){return n*vr}function fp(n){return n*br}function hp(n){return(n&n-1)===0&&n!==0}function pp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),d=a((e+i)/2),h=s((e-i)/2),m=a((e-i)/2),p=s((i-e)/2),y=a((i-e)/2);switch(r){case"XYX":n.set(o*d,c*h,c*m,o*l);break;case"YZY":n.set(c*m,o*d,c*h,o*l);break;case"ZXZ":n.set(c*h,c*m,o*d,o*l);break;case"XZX":n.set(o*d,c*y,c*p,o*l);break;case"YXY":n.set(c*p,o*d,c*y,o*l);break;case"ZYZ":n.set(c*y,c*p,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Nl={DEG2RAD:vr,RAD2DEG:br,generateUUID:Fn,clamp:it,euclideanModulo:lc,mapLinear:tp,inverseLerp:np,lerp:yr,damp:ip,pingpong:rp,smoothstep:sp,smootherstep:ap,randInt:op,randFloat:cp,randFloatSpread:lp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:hp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:ht,denormalize:fn};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3];const m=s[a+0],p=s[a+1],y=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=m,e[t+1]=p,e[t+2]=y,e[t+3]=v;return}if(h!==v||c!==m||l!==p||d!==y){let f=1-o;const u=c*m+l*p+d*y+h*v,g=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const _=Math.sqrt(x),M=Math.atan2(_,u*g);f=Math.sin(f*M)/_,o=Math.sin(o*M)/_}const S=o*g;if(c=c*f+m*S,l=l*f+p*S,d=d*f+y*S,h=h*f+v*S,f===1-o){const _=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=_,l*=_,d*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],h=s[a],m=s[a+1],p=s[a+2],y=s[a+3];return e[t]=o*y+d*h+c*p-l*m,e[t+1]=c*y+d*m+l*h-o*p,e[t+2]=l*y+d*p+o*m-c*h,e[t+3]=d*y-o*h-c*m-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),h=o(s/2),m=c(i/2),p=c(r/2),y=c(s/2);switch(a){case"XYZ":this._x=m*d*h+l*p*y,this._y=l*p*h-m*d*y,this._z=l*d*y+m*p*h,this._w=l*d*h-m*p*y;break;case"YXZ":this._x=m*d*h+l*p*y,this._y=l*p*h-m*d*y,this._z=l*d*y-m*p*h,this._w=l*d*h+m*p*y;break;case"ZXY":this._x=m*d*h-l*p*y,this._y=l*p*h+m*d*y,this._z=l*d*y+m*p*h,this._w=l*d*h-m*p*y;break;case"ZYX":this._x=m*d*h-l*p*y,this._y=l*p*h+m*d*y,this._z=l*d*y-m*p*h,this._w=l*d*h+m*p*y;break;case"YZX":this._x=m*d*h+l*p*y,this._y=l*p*h+m*d*y,this._z=l*d*y-m*p*h,this._w=l*d*h-m*p*y;break;case"XZY":this._x=m*d*h-l*p*y,this._y=l*p*h-m*d*y,this._z=l*d*y+m*p*h,this._w=l*d*h+m*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],m=i+o+h;if(m>0){const p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,m=Math.sin(t*d)/l;return this._w=a*h+this._w*m,this._x=i*h+this._x*m,this._y=r*h+this._y*m,this._z=s*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,i=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*d,this.y=i+c*d+o*l-s*h,this.z=r+c*h+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new Q,Fl=new Rr;class Ye{constructor(e,t,i,r,s,a,o,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],m=i[2],p=i[5],y=i[8],v=r[0],f=r[3],u=r[6],g=r[1],x=r[4],S=r[7],_=r[2],M=r[5],A=r[8];return s[0]=a*v+o*g+c*_,s[3]=a*f+o*x+c*M,s[6]=a*u+o*S+c*A,s[1]=l*v+d*g+h*_,s[4]=l*f+d*x+h*M,s[7]=l*u+d*S+h*A,s[2]=m*v+p*g+y*_,s[5]=m*f+p*x+y*M,s[8]=m*u+p*S+y*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,m=o*c-d*s,p=l*s-a*c,y=t*h+i*m+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/y;return e[0]=h*v,e[1]=(r*l-d*i)*v,e[2]=(o*i-r*a)*v,e[3]=m*v,e[4]=(d*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Ye;function nd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){const n=ea("canvas");return n.style.display="block",n}const Ol={};function Ar(n){n in Ol||(Ol[n]=!0,console.warn(n))}function vp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Bl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){const n={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?Js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yi]:{primaries:e,whitePoint:i,transfer:Js,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}const ut=yp();function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ai;class xp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ai===void 0&&(Ai=ea("canvas")),Ai.width=e.width,Ai.height=e.height;const r=Ai.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ai}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=On(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(On(t[i]/255)*255):t[i]=On(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sp=0;class uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ra(r[a].image)):s.push(Ra(r[a]))}else s=Ra(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mp=0;const Ca=new Q;class Pt extends Zi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=mi,r=mi,s=xn,a=gi,o=hn,c=kn,l=Pt.DEFAULT_ANISOTROPY,d=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Fn(),this.name="",this.source=new uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Xu;Pt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],h=c[8],m=c[1],p=c[5],y=c[9],v=c[2],f=c[6],u=c[10];if(Math.abs(d-m)<.01&&Math.abs(h-v)<.01&&Math.abs(y-f)<.01){if(Math.abs(d+m)<.1&&Math.abs(h+v)<.1&&Math.abs(y+f)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,S=(p+1)/2,_=(u+1)/2,M=(d+m)/4,A=(h+v)/4,U=(y+f)/4;return x>S&&x>_?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=A/i):S>_?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=M/r,s=U/r):_<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),i=A/s,r=U/s),this.set(i,r,s,t),this}let g=Math.sqrt((f-y)*(f-y)+(h-v)*(h-v)+(m-d)*(m-d));return Math.abs(g)<.001&&(g=1),this.x=(f-y)/g,this.y=(h-v)/g,this.z=(m-d)/g,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Pt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new uc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Ep{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class id extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bp extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gs.copy(i.boundingBox)),gs.applyMatrix4(e.matrixWorld),this.union(gs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),_s.subVectors(this.max,ar),Ti.subVectors(e.a,ar),wi.subVectors(e.b,ar),Ri.subVectors(e.c,ar),Gn.subVectors(wi,Ti),$n.subVectors(Ri,wi),si.subVectors(Ti,Ri);let t=[0,-Gn.z,Gn.y,0,-$n.z,$n.y,0,-si.z,si.y,Gn.z,0,-Gn.x,$n.z,0,-$n.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-$n.y,$n.x,0,-si.y,si.x,0];return!Pa(t,Ti,wi,Ri,_s)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Ti,wi,Ri,_s))?!1:(vs.crossVectors(Gn,$n),t=[vs.x,vs.y,vs.z],Pa(t,Ti,wi,Ri,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],cn=new Q,gs=new xi,Ti=new Q,wi=new Q,Ri=new Q,Gn=new Q,$n=new Q,si=new Q,ar=new Q,_s=new Q,vs=new Q,ai=new Q;function Pa(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ai.fromArray(n,s);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),c=e.dot(ai),l=t.dot(ai),d=i.dot(ai);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Ap=new xi,or=new Q,Ia=new Q;class Ji{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ap.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);const t=or.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(or,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Ia)),this.expandByPoint(or.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Cn=new Q,Da=new Q,ys=new Q,Wn=new Q,Ua=new Q,xs=new Q,La=new Q;class rd{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Da.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Da);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=Wn.dot(this.direction),c=-Wn.dot(ys),l=Wn.lengthSq(),d=Math.abs(1-a*a);let h,m,p,y;if(d>0)if(h=a*c-o,m=a*o-c,y=s*d,h>=0)if(m>=-y)if(m<=y){const v=1/d;h*=v,m*=v,p=h*(h+a*m+2*o)+m*(a*h+m+2*c)+l}else m=s,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*c)+l;else m=-s,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*c)+l;else m<=-y?(h=Math.max(0,-(-a*s+o)),m=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+m*(m+2*c)+l):m<=y?(h=0,m=Math.min(Math.max(-s,-c),s),p=m*(m+2*c)+l):(h=Math.max(0,-(a*s+o)),m=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+m*(m+2*c)+l);else m=a>0?-s:s,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Da).addScaledVector(ys,m),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const i=Cn.dot(this.direction),r=Cn.dot(Cn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,r=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,r=(e.min.x-m.x)*l),d>=0?(s=(e.min.y-m.y)*d,a=(e.max.y-m.y)*d):(s=(e.max.y-m.y)*d,a=(e.min.y-m.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-m.z)*h,c=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,c=(e.min.z-m.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,i,r,s){Ua.subVectors(t,e),xs.subVectors(i,e),La.crossVectors(Ua,xs);let a=this.direction.dot(La),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,e);const c=o*this.direction.dot(xs.crossVectors(Wn,xs));if(c<0)return null;const l=o*this.direction.dot(Ua.cross(Wn));if(l<0||c+l>a)return null;const d=-o*Wn.dot(La);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,r,s,a,o,c,l,d,h,m,p,y,v,f){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,h,m,p,y,v,f)}set(e,t,i,r,s,a,o,c,l,d,h,m,p,y,v,f){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=d,u[10]=h,u[14]=m,u[3]=p,u[7]=y,u[11]=v,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const m=a*d,p=a*h,y=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+y*l,t[5]=m-v*l,t[9]=-o*c,t[2]=v-m*l,t[6]=y+p*l,t[10]=a*c}else if(e.order==="YXZ"){const m=c*d,p=c*h,y=l*d,v=l*h;t[0]=m+v*o,t[4]=y*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-y,t[6]=v+m*o,t[10]=a*c}else if(e.order==="ZXY"){const m=c*d,p=c*h,y=l*d,v=l*h;t[0]=m-v*o,t[4]=-a*h,t[8]=y+p*o,t[1]=p+y*o,t[5]=a*d,t[9]=v-m*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const m=a*d,p=a*h,y=o*d,v=o*h;t[0]=c*d,t[4]=y*l-p,t[8]=m*l+v,t[1]=c*h,t[5]=v*l+m,t[9]=p*l-y,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const m=a*c,p=a*l,y=o*c,v=o*l;t[0]=c*d,t[4]=v-m*h,t[8]=y*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+y,t[10]=m-v*h}else if(e.order==="XZY"){const m=a*c,p=a*l,y=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=m*h+v,t[5]=a*d,t[9]=p*h-y,t[2]=y*h-p,t[6]=o*d,t[10]=v*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,wp)}lookAt(e,t,i){const r=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),qn.crossVectors(i,qt),qn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),qn.crossVectors(i,qt)),qn.normalize(),Ss.crossVectors(qt,qn),r[0]=qn.x,r[4]=Ss.x,r[8]=qt.x,r[1]=qn.y,r[5]=Ss.y,r[9]=qt.y,r[2]=qn.z,r[6]=Ss.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],m=i[9],p=i[13],y=i[2],v=i[6],f=i[10],u=i[14],g=i[3],x=i[7],S=i[11],_=i[15],M=r[0],A=r[4],U=r[8],T=r[12],w=r[1],B=r[5],V=r[9],H=r[13],X=r[2],j=r[6],K=r[10],ie=r[14],$=r[3],fe=r[7],Z=r[11],P=r[15];return s[0]=a*M+o*w+c*X+l*$,s[4]=a*A+o*B+c*j+l*fe,s[8]=a*U+o*V+c*K+l*Z,s[12]=a*T+o*H+c*ie+l*P,s[1]=d*M+h*w+m*X+p*$,s[5]=d*A+h*B+m*j+p*fe,s[9]=d*U+h*V+m*K+p*Z,s[13]=d*T+h*H+m*ie+p*P,s[2]=y*M+v*w+f*X+u*$,s[6]=y*A+v*B+f*j+u*fe,s[10]=y*U+v*V+f*K+u*Z,s[14]=y*T+v*H+f*ie+u*P,s[3]=g*M+x*w+S*X+_*$,s[7]=g*A+x*B+S*j+_*fe,s[11]=g*U+x*V+S*K+_*Z,s[15]=g*T+x*H+S*ie+_*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],m=e[10],p=e[14],y=e[3],v=e[7],f=e[11],u=e[15];return y*(+s*c*h-r*l*h-s*o*m+i*l*m+r*o*p-i*c*p)+v*(+t*c*p-t*l*m+s*a*m-r*a*p+r*l*d-s*c*d)+f*(+t*l*h-t*o*p-s*a*h+i*a*p+s*o*d-i*l*d)+u*(-r*o*d-t*c*h+t*o*m+r*a*h-i*a*m+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],m=e[10],p=e[11],y=e[12],v=e[13],f=e[14],u=e[15],g=h*f*l-v*m*l+v*c*p-o*f*p-h*c*u+o*m*u,x=y*m*l-d*f*l-y*c*p+a*f*p+d*c*u-a*m*u,S=d*v*l-y*h*l+y*o*p-a*v*p-d*o*u+a*h*u,_=y*h*c-d*v*c-y*o*m+a*v*m+d*o*f-a*h*f,M=t*g+i*x+r*S+s*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return e[0]=g*A,e[1]=(v*m*s-h*f*s-v*r*p+i*f*p+h*r*u-i*m*u)*A,e[2]=(o*f*s-v*c*s+v*r*l-i*f*l-o*r*u+i*c*u)*A,e[3]=(h*c*s-o*m*s-h*r*l+i*m*l+o*r*p-i*c*p)*A,e[4]=x*A,e[5]=(d*f*s-y*m*s+y*r*p-t*f*p-d*r*u+t*m*u)*A,e[6]=(y*c*s-a*f*s-y*r*l+t*f*l+a*r*u-t*c*u)*A,e[7]=(a*m*s-d*c*s+d*r*l-t*m*l-a*r*p+t*c*p)*A,e[8]=S*A,e[9]=(y*h*s-d*v*s-y*i*p+t*v*p+d*i*u-t*h*u)*A,e[10]=(a*v*s-y*o*s+y*i*l-t*v*l-a*i*u+t*o*u)*A,e[11]=(d*o*s-a*h*s-d*i*l+t*h*l+a*i*p-t*o*p)*A,e[12]=_*A,e[13]=(d*v*r-y*h*r+y*i*m-t*v*m-d*i*f+t*h*f)*A,e[14]=(y*o*r-a*v*r-y*i*c+t*v*c+a*i*f-t*o*f)*A,e[15]=(a*h*r-d*o*r+d*i*c-t*h*c-a*i*m+t*o*m)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,h=o+o,m=s*l,p=s*d,y=s*h,v=a*d,f=a*h,u=o*h,g=c*l,x=c*d,S=c*h,_=i.x,M=i.y,A=i.z;return r[0]=(1-(v+u))*_,r[1]=(p+S)*_,r[2]=(y-x)*_,r[3]=0,r[4]=(p-S)*M,r[5]=(1-(m+u))*M,r[6]=(f+g)*M,r[7]=0,r[8]=(y+x)*A,r[9]=(f-g)*A,r[10]=(1-(m+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ci.set(r[0],r[1],r[2]).length();const a=Ci.set(r[4],r[5],r[6]).length(),o=Ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);const l=1/s,d=1/a,h=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=d,ln.elements[5]*=d,ln.elements[6]*=d,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Mn,c=!1){const l=this.elements,d=2*s/(t-e),h=2*s/(i-r),m=(t+e)/(t-e),p=(i+r)/(i-r);let y,v;if(c)y=s/(a-s),v=a*s/(a-s);else if(o===Mn)y=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Qs)y=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Mn,c=!1){const l=this.elements,d=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),p=-(i+r)/(i-r);let y,v;if(c)y=1/(a-s),v=a/(a-s);else if(o===Mn)y=-2/(a-s),v=-(a+s)/(a-s);else if(o===Qs)y=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=y,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ci=new Q,ln=new _t,Tp=new Q(0,0,0),wp=new Q(1,1,1),qn=new Q,Ss=new Q,qt=new Q,zl=new _t,Vl=new Rr;class zn{constructor(e=0,t=0,i=0,r=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],m=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class sd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rp=0;const Hl=new Q,Pi=new Rr,Pn=new _t,Ms=new Q,cr=new Q,Cp=new Q,Pp=new Rr,Gl=new Q(1,0,0),$l=new Q(0,1,0),Wl=new Q(0,0,1),ql={type:"added"},Ip={type:"removed"},Ii={type:"childadded",child:null},Na={type:"childremoved",child:null};class kt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new Q,t=new zn,i=new Rr,r=new Q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ye}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Wl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(cr,Ms,this.up):Pn.lookAt(Ms,cr,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),Pi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),m=a(e.skeletons),p=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}kt.DEFAULT_UP=new Q(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new Q,In=new Q,Fa=new Q,Dn=new Q,Di=new Q,Ui=new Q,Xl=new Q,Oa=new Q,Ba=new Q,ka=new Q,za=new Et,Va=new Et,Ha=new Et;class tn{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),un.subVectors(e,t),r.cross(un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){un.subVectors(r,t),In.subVectors(i,t),Fa.subVectors(e,t);const a=un.dot(un),o=un.dot(In),c=un.dot(Fa),l=In.dot(In),d=In.dot(Fa),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const m=1/h,p=(l*c-o*d)*m,y=(a*d-o*c)*m;return s.set(1-p-y,y,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return za.setScalar(0),Va.setScalar(0),Ha.setScalar(0),za.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,i),Ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(za,s.x),a.addScaledVector(Va,s.y),a.addScaledVector(Ha,s.z),a}static isFrontFacing(e,t,i,r){return un.subVectors(i,t),In.subVectors(e,t),un.cross(In).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Di.subVectors(r,i),Ui.subVectors(s,i),Oa.subVectors(e,i);const c=Di.dot(Oa),l=Ui.dot(Oa);if(c<=0&&l<=0)return t.copy(i);Ba.subVectors(e,r);const d=Di.dot(Ba),h=Ui.dot(Ba);if(d>=0&&h<=d)return t.copy(r);const m=c*h-d*l;if(m<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Di,a);ka.subVectors(e,s);const p=Di.dot(ka),y=Ui.dot(ka);if(y>=0&&p<=y)return t.copy(s);const v=p*l-c*y;if(v<=0&&l>=0&&y<=0)return o=l/(l-y),t.copy(i).addScaledVector(Ui,o);const f=d*y-p*h;if(f<=0&&h-d>=0&&p-y>=0)return Xl.subVectors(s,r),o=(h-d)/(h-d+(p-y)),t.copy(r).addScaledVector(Xl,o);const u=1/(f+v+m);return a=v*u,o=m*u,t.copy(i).addScaledVector(Di,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=lc(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ga(a,s,e+1/3),this.g=Ga(a,s,e),this.b=Ga(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ut.workingToColorSpace(Lt.copy(this),e),Math.round(it(Lt.r*255,0,255))*65536+Math.round(it(Lt.g*255,0,255))*256+Math.round(it(Lt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Lt.copy(this),t);const i=Lt.r,r=Lt.g,s=Lt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Vt){ut.workingToColorSpace(Lt.copy(this),e);const t=Lt.r,i=Lt.g,r=Lt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Es);const i=yr(Xn.h,Es.h,t),r=yr(Xn.s,Es.s,t),s=yr(Xn.l,Es.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ot;ot.NAMES=ad;let Dp=0;class Qi extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=$i,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=co,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oo&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new Q,bs=new rt;let Up=0;class nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jo,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}}class od extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cd extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rn extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Lp=0;const Qt=new _t,$a=new kt,Li=new Q,Xt=new xi,lr=new xi,Ct=new Q;class mn extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?cd:od)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,i){return Qt.makeTranslation(e,t,i),this.applyMatrix4(Qt),this}scale(e,t,i){return Qt.makeScale(e,t,i),this.applyMatrix4(Qt),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Xt.min,lr.min),Xt.expandByPoint(Ct),Ct.addVectors(Xt.max,lr.max),Xt.expandByPoint(Ct)):(Xt.expandByPoint(lr.min),Xt.expandByPoint(lr.max))}Xt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Ct.fromBufferAttribute(o,l),c&&(Li.fromBufferAttribute(e,l),Ct.add(Li)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<i.count;U++)o[U]=new Q,c[U]=new Q;const l=new Q,d=new Q,h=new Q,m=new rt,p=new rt,y=new rt,v=new Q,f=new Q;function u(U,T,w){l.fromBufferAttribute(i,U),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),m.fromBufferAttribute(s,U),p.fromBufferAttribute(s,T),y.fromBufferAttribute(s,w),d.sub(l),h.sub(l),p.sub(m),y.sub(m);const B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(v.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(B),f.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(B),o[U].add(v),o[T].add(v),o[w].add(v),c[U].add(f),c[T].add(f),c[w].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let U=0,T=g.length;U<T;++U){const w=g[U],B=w.start,V=w.count;for(let H=B,X=B+V;H<X;H+=3)u(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const x=new Q,S=new Q,_=new Q,M=new Q;function A(U){_.fromBufferAttribute(r,U),M.copy(_);const T=o[U];x.copy(T),x.sub(_.multiplyScalar(_.dot(T))).normalize(),S.crossVectors(M,T);const B=S.dot(c[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,B)}for(let U=0,T=g.length;U<T;++U){const w=g[U],B=w.start,V=w.count;for(let H=B,X=B+V;H<X;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);const r=new Q,s=new Q,a=new Q,o=new Q,c=new Q,l=new Q,d=new Q,h=new Q;if(e)for(let m=0,p=e.count;m<p;m+=3){const y=e.getX(m+0),v=e.getX(m+1),f=e.getX(m+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(d),c.add(d),l.add(d),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let m=0,p=t.count;m<p;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,m=new l.constructor(c.length*d);let p=0,y=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let u=0;u<d;u++)m[y++]=l[p++]}return new nn(m,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const m=l[d],p=e(m,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,m=l.length;h<m;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let m=0,p=h.length;m<p;m++)d.push(h[m].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new _t,oi=new rd,As=new Ji,Yl=new Q,Ts=new Q,ws=new Q,Rs=new Q,Wa=new Q,Cs=new Q,Kl=new Q,Ps=new Q;class Tt extends kt{constructor(e=new mn,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Cs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(Wa.fromBufferAttribute(h,e),a?Cs.addScaledVector(Wa,d):Cs.addScaledVector(Wa.sub(t),d))}t.add(Cs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(As.containsPoint(oi.origin)===!1&&(oi.intersectSphere(As,Yl)===null||oi.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(jl.copy(s).invert(),oi.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,m=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=m.length;y<v;y++){const f=m[y],u=a[f.materialIndex],g=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=g,_=x;S<_;S+=3){const M=o.getX(S),A=o.getX(S+1),U=o.getX(S+2);r=Is(this,u,e,i,l,d,h,M,A,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const y=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=y,u=v;f<u;f+=3){const g=o.getX(f),x=o.getX(f+1),S=o.getX(f+2);r=Is(this,a,e,i,l,d,h,g,x,S),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,v=m.length;y<v;y++){const f=m[y],u=a[f.materialIndex],g=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let S=g,_=x;S<_;S+=3){const M=S,A=S+1,U=S+2;r=Is(this,u,e,i,l,d,h,M,A,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const y=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=y,u=v;f<u;f+=3){const g=f,x=f+1,S=f+2;r=Is(this,a,e,i,l,d,h,g,x,S),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function Np(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Jn,o),c===null)return null;Ps.copy(o),Ps.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ps);return l<t.near||l>t.far?null:{distance:l,point:Ps.clone(),object:n}}function Is(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Ts),n.getVertexPosition(c,ws),n.getVertexPosition(l,Rs);const d=Np(n,e,t,i,Ts,ws,Rs,Kl);if(d){const h=new Q;tn.getBarycoord(Kl,Ts,ws,Rs,h),r&&(d.uv=tn.getInterpolatedAttribute(r,o,c,l,h,new rt)),s&&(d.uv1=tn.getInterpolatedAttribute(s,o,c,l,h,new rt)),a&&(d.normal=tn.getInterpolatedAttribute(a,o,c,l,h,new Q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const m={a:o,b:c,c:l,normal:new Q,materialIndex:0};tn.getNormal(Ts,ws,Rs,m.normal),d.face=m,d.barycoord=h}return d}class er extends mn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],h=[];let m=0,p=0;y("z","y","x",-1,-1,i,t,e,a,s,0),y("z","y","x",1,-1,i,t,-e,a,s,1),y("x","z","y",1,1,e,i,t,r,a,2),y("x","z","y",1,-1,e,i,-t,r,a,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(h,2));function y(v,f,u,g,x,S,_,M,A,U,T){const w=S/A,B=_/U,V=S/2,H=_/2,X=M/2,j=A+1,K=U+1;let ie=0,$=0;const fe=new Q;for(let Z=0;Z<K;Z++){const P=Z*B-H;for(let O=0;O<j;O++){const L=O*w-V;fe[v]=L*g,fe[f]=P*x,fe[u]=X,l.push(fe.x,fe.y,fe.z),fe[v]=0,fe[f]=0,fe[u]=M>0?1:-1,d.push(fe.x,fe.y,fe.z),h.push(O/A),h.push(1-Z/U),ie+=1}}for(let Z=0;Z<U;Z++)for(let P=0;P<A;P++){const O=m+P+j*Z,L=m+P+j*(Z+1),b=m+(P+1)+j*(Z+1),E=m+(P+1)+j*Z;c.push(O,L,E),c.push(L,b,E),$+=6}o.addGroup(p,$,T),p+=$,m+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Bt(n){const e={};for(let t=0;t<n.length;t++){const i=Ki(n[t]);for(const r in i)e[r]=i[r]}return e}function Fp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ld(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Op={clone:Ki,merge:Bt};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ud extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new Q,Zl=new rt,Jl=new rt;class en extends ud{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Fi=1;class zp extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(Ni,Fi,e,t);r.layers=this.layers,this.add(r);const s=new en(Ni,Fi,e,t);s.layers=this.layers,this.add(s);const a=new en(Ni,Fi,e,t);a.layers=this.layers,this.add(a);const o=new en(Ni,Fi,e,t);o.layers=this.layers,this.add(o);const c=new en(Ni,Fi,e,t);c.layers=this.layers,this.add(c);const l=new en(Ni,Fi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,m,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class dd extends Pt{constructor(e=[],t=Xi,i,r,s,a,o,c,l,d){super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vp extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new er(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Kn});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=xn),new zp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class gr extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,i),u=this._getHandJoint(l,v);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=d.position.distanceTo(h.position),p=.02,y=.005;l.inputState.pinching&&m>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class dc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=i}clone(){return new dc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gp extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $p{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new Q;class ta{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fd extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Oi;const ur=new Q,Bi=new Q,ki=new Q,zi=new rt,dr=new rt,hd=new _t,Ds=new Q,fr=new Q,Us=new Q,Ql=new rt,Xa=new rt,eu=new rt;class pd extends kt{constructor(e=new fd){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new mn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $p(t,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new ta(i,3,0,!1)),Oi.setAttribute("uv",new ta(i,2,3,!1))}this.geometry=Oi,this.material=e,this.center=new rt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-ki.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Ls(Ds.set(-.5,-.5,0),ki,a,Bi,r,s),Ls(fr.set(.5,-.5,0),ki,a,Bi,r,s),Ls(Us.set(.5,.5,0),ki,a,Bi,r,s),Ql.set(0,0),Xa.set(1,0),eu.set(1,1);let o=e.ray.intersectTriangle(Ds,fr,Us,!1,ur);if(o===null&&(Ls(fr.set(-.5,.5,0),ki,a,Bi,r,s),Xa.set(0,1),o=e.ray.intersectTriangle(Ds,Us,fr,!1,ur),o===null))return;const c=e.ray.origin.distanceTo(ur);c<e.near||c>e.far||t.push({distance:c,point:ur.clone(),uv:tn.getInterpolation(ur,Ds,fr,Us,Ql,Xa,eu,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ls(n,e,t,i,r,s){zi.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(dr.x=s*zi.x-r*zi.y,dr.y=r*zi.x+s*zi.y):dr.copy(zi),n.copy(e),n.x+=dr.x,n.y+=dr.y,n.applyMatrix4(hd)}class Wp extends Pt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=jt,d=jt,h,m){super(null,a,o,c,l,d,r,s,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tu extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new _t,nu=new _t,Ns=[],iu=new xi,qp=new _t,hr=new Tt,pr=new Ji;class md extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vi),iu.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vi),pr.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),e.ray.intersectsSphere(pr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Vi),nu.multiplyMatrices(i,Vi),hr.matrixWorld=nu,hr.raycast(e,Ns);for(let a=0,o=Ns.length;a<o;a++){const c=Ns[a];c.instanceId=s,c.object=this,t.push(c)}Ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wp(new Float32Array(r*this.count),r,this.count,sc,Sn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new Q,Xp=new Q,jp=new Ye;class di{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ja.subVectors(i,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ja),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||jp.getNormalMatrix(e),r=this.coplanarPoint(ja).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Ji,Yp=new rt(.5,.5),Fs=new Q;class gd{constructor(e=new di,t=new di,i=new di,r=new di,s=new di,a=new di){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],m=s[6],p=s[7],y=s[8],v=s[9],f=s[10],u=s[11],g=s[12],x=s[13],S=s[14],_=s[15];if(r[0].setComponents(l-a,p-d,u-y,_-g).normalize(),r[1].setComponents(l+a,p+d,u+y,_+g).normalize(),r[2].setComponents(l+o,p+h,u+v,_+x).normalize(),r[3].setComponents(l-o,p-h,u-v,_-x).normalize(),i)r[4].setComponents(c,m,f,S).normalize(),r[5].setComponents(l-c,p-m,u-f,_-S).normalize();else if(r[4].setComponents(l-c,p-m,u-f,_-S).normalize(),t===Mn)r[5].setComponents(l+c,p+m,u+f,_+S).normalize();else if(t===Qs)r[5].setComponents(c,m,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=Yp.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Fs.x=r.normal.x>0?e.max.x:e.min.x,Fs.y=r.normal.y>0?e.max.y:e.min.y,Fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new Q,ia=new Q,ru=new _t,mr=new rd,Os=new Ji,Ya=new Q,su=new Q;class Yo extends kt{constructor(e=new mn,t=new _d){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)na.fromBufferAttribute(t,r-1),ia.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=na.distanceTo(ia);e.setAttribute("lineDistance",new rn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(r),Os.radius+=s,e.ray.intersectsSphere(Os)===!1)return;ru.copy(r).invert(),mr.copy(e.ray).applyMatrix4(ru);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,m=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let v=p,f=y-1;v<f;v+=l){const u=d.getX(v),g=d.getX(v+1),x=Bs(this,e,mr,c,u,g,v);x&&t.push(x)}if(this.isLineLoop){const v=d.getX(y-1),f=d.getX(p),u=Bs(this,e,mr,c,v,f,y-1);u&&t.push(u)}}else{const p=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=p,f=y-1;v<f;v+=l){const u=Bs(this,e,mr,c,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){const v=Bs(this,e,mr,c,y-1,p,y-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Bs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(na.fromBufferAttribute(o,r),ia.fromBufferAttribute(o,s),t.distanceSqToSegment(na,ia,Ya,su)>i)return;Ya.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:su.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const au=new Q,ou=new Q;class Kp extends Yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)au.fromBufferAttribute(t,r),ou.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+au.distanceTo(ou);e.setAttribute("lineDistance",new rn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vd extends Pt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yd extends Pt{constructor(e,t,i=vi,r,s,a,o=jt,c=jt,l,d=Mr,h=1){if(d!==Mr&&d!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class xd extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bn extends mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,h=e/o,m=t/c,p=[],y=[],v=[],f=[];for(let u=0;u<d;u++){const g=u*m-a;for(let x=0;x<l;x++){const S=x*h-s;y.push(S,-g,0),v.push(0,0,1),f.push(x/o),f.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<o;g++){const x=g+l*u,S=g+l*(u+1),_=g+1+l*(u+1),M=g+1+l*u;p.push(x,S,M),p.push(S,_,M)}this.setIndex(p),this.setAttribute("position",new rn(y,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zp extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jp extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qp extends ud{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class em extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function cu(n,e,t,i){const r=tm(i);switch(t){case Ju:return n*e;case sc:return n*e/r.components*r.byteLength;case ac:return n*e/r.components*r.byteLength;case ed:return n*e*2/r.components*r.byteLength;case oc:return n*e*2/r.components*r.byteLength;case Qu:return n*e*3/r.components*r.byteLength;case hn:return n*e*4/r.components*r.byteLength;case cc:return n*e*4/r.components*r.byteLength;case Gs:case $s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ws:case qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(n,16)*Math.max(e,8)/4;case xo:case Mo:return Math.max(n,8)*Math.max(e,8)/2;case bo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Ho:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $o:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qo:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case kn:case ju:return{byteLength:1,components:1};case xr:case Yu:case wr:return{byteLength:2,components:1};case ic:case rc:return{byteLength:2,components:4};case vi:case nc:case Sn:return{byteLength:4,components:1};case Ku:case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);function Sd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nm(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((p,y)=>p.start-y.start);let m=0;for(let p=1;p<h.length;p++){const y=h[m],v=h[p];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++m,h[m]=v)}h.length=m+1;for(let p=0,y=h.length;p<y;p++){const v=h[p];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_m=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Rm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ng=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,l_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,u_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,S_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,L_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:im,alphahash_pars_fragment:rm,alphamap_fragment:sm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:cm,aomap_fragment:lm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:hm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:vm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:xm,clipping_planes_vertex:Sm,color_fragment:Mm,color_pars_fragment:Em,color_pars_vertex:bm,color_vertex:Am,common:Tm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Dm,colorspace_fragment:Um,colorspace_pars_fragment:Lm,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Ym,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Wm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Xm,lights_pars_begin:jm,lights_toon_fragment:Km,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:rg,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:cg,map_fragment:lg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:_g,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:xg,normal_fragment_maps:Sg,normal_pars_fragment:Mg,normal_pars_vertex:Eg,normal_vertex:bg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Dg,project_vertex:Ug,dithering_fragment:Lg,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Vg,skinbase_vertex:Hg,skinning_pars_vertex:Gg,skinning_vertex:$g,skinnormal_vertex:Wg,specularmap_fragment:qg,specularmap_pars_fragment:Xg,tonemapping_fragment:jg,tonemapping_pars_fragment:Yg,transmission_fragment:Kg,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:Qg,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:r_,backgroundCube_frag:s_,cube_vert:a_,cube_frag:o_,depth_vert:c_,depth_frag:l_,distanceRGBA_vert:u_,distanceRGBA_frag:d_,equirect_vert:f_,equirect_frag:h_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:x_,meshmatcap_frag:S_,meshnormal_vert:M_,meshnormal_frag:E_,meshphong_vert:b_,meshphong_frag:A_,meshphysical_vert:T_,meshphysical_frag:w_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:P_,points_frag:I_,shadow_vert:D_,shadow_frag:U_,sprite_vert:L_,sprite_frag:N_},we={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},_n={basic:{uniforms:Bt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Bt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Bt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Bt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Bt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Bt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Bt([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Bt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Bt([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Bt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Bt([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Bt([we.common,we.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Bt([we.lights,we.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};_n.physical={uniforms:Bt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ks={r:0,b:0,g:0},li=new zn,F_=new _t;function O_(n,e,t,i,r,s,a){const o=new ot(0);let c=s===!0?0:1,l,d,h=null,m=0,p=null;function y(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?t:e).get(S)),S}function v(x){let S=!1;const _=y(x);_===null?u(o,c):_&&_.isColor&&(u(_,1),S=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(x,S){const _=y(S);_&&(_.isCubeTexture||_.mapping===ca)?(d===void 0&&(d=new Tt(new er(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ki(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),li.copy(S.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(li)),d.material.toneMapped=ut.getTransfer(_.colorSpace)!==mt,(h!==_||m!==_.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=_,m=_.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Tt(new Bn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ki(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,m=_.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,S){x.getRGB(ks,ld(n)),i.buffers.color.setClear(ks.r,ks.g,ks.b,S,a)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),c=S,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(o,c)},render:v,addToRenderList:f,dispose:g}}function B_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(w,B,V,H,X){let j=!1;const K=h(H,V,B);s!==K&&(s=K,l(s.object)),j=p(w,H,V,X),j&&y(w,H,V,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(w,B,V,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function d(w){return n.deleteVertexArray(w)}function h(w,B,V){const H=V.wireframe===!0;let X=i[w.id];X===void 0&&(X={},i[w.id]=X);let j=X[B.id];j===void 0&&(j={},X[B.id]=j);let K=j[H];return K===void 0&&(K=m(c()),j[H]=K),K}function m(w){const B=[],V=[],H=[];for(let X=0;X<t;X++)B[X]=0,V[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:H,object:w,attributes:{},index:null}}function p(w,B,V,H){const X=s.attributes,j=B.attributes;let K=0;const ie=V.getAttributes();for(const $ in ie)if(ie[$].location>=0){const Z=X[$];let P=j[$];if(P===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),Z===void 0||Z.attribute!==P||P&&Z.data!==P.data)return!0;K++}return s.attributesNum!==K||s.index!==H}function y(w,B,V,H){const X={},j=B.attributes;let K=0;const ie=V.getAttributes();for(const $ in ie)if(ie[$].location>=0){let Z=j[$];Z===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));const P={};P.attribute=Z,Z&&Z.data&&(P.data=Z.data),X[$]=P,K++}s.attributes=X,s.attributesNum=K,s.index=H}function v(){const w=s.newAttributes;for(let B=0,V=w.length;B<V;B++)w[B]=0}function f(w){u(w,0)}function u(w,B){const V=s.newAttributes,H=s.enabledAttributes,X=s.attributeDivisors;V[w]=1,H[w]===0&&(n.enableVertexAttribArray(w),H[w]=1),X[w]!==B&&(n.vertexAttribDivisor(w,B),X[w]=B)}function g(){const w=s.newAttributes,B=s.enabledAttributes;for(let V=0,H=B.length;V<H;V++)B[V]!==w[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function x(w,B,V,H,X,j,K){K===!0?n.vertexAttribIPointer(w,B,V,X,j):n.vertexAttribPointer(w,B,V,H,X,j)}function S(w,B,V,H){v();const X=H.attributes,j=V.getAttributes(),K=B.defaultAttributeValues;for(const ie in j){const $=j[ie];if($.location>=0){let fe=X[ie];if(fe===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),fe!==void 0){const Z=fe.normalized,P=fe.itemSize,O=e.get(fe);if(O===void 0)continue;const L=O.buffer,b=O.type,E=O.bytesPerElement,C=b===n.INT||b===n.UNSIGNED_INT||fe.gpuType===nc;if(fe.isInterleavedBufferAttribute){const F=fe.data,k=F.stride,ee=fe.offset;if(F.isInstancedInterleavedBuffer){for(let oe=0;oe<$.locationSize;oe++)u($.location+oe,F.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let oe=0;oe<$.locationSize;oe++)f($.location+oe);n.bindBuffer(n.ARRAY_BUFFER,L);for(let oe=0;oe<$.locationSize;oe++)x($.location+oe,P/$.locationSize,b,Z,k*E,(ee+P/$.locationSize*oe)*E,C)}else{if(fe.isInstancedBufferAttribute){for(let F=0;F<$.locationSize;F++)u($.location+F,fe.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let F=0;F<$.locationSize;F++)f($.location+F);n.bindBuffer(n.ARRAY_BUFFER,L);for(let F=0;F<$.locationSize;F++)x($.location+F,P/$.locationSize,b,Z,P*E,P/$.locationSize*F*E,C)}}else if(K!==void 0){const Z=K[ie];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv($.location,Z);break;case 3:n.vertexAttrib3fv($.location,Z);break;case 4:n.vertexAttrib4fv($.location,Z);break;default:n.vertexAttrib1fv($.location,Z)}}}}g()}function _(){U();for(const w in i){const B=i[w];for(const V in B){const H=B[V];for(const X in H)d(H[X].object),delete H[X];delete B[V]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;const B=i[w.id];for(const V in B){const H=B[V];for(const X in H)d(H[X].object),delete H[X];delete B[V]}delete i[w.id]}function A(w){for(const B in i){const V=i[B];if(V[w.id]===void 0)continue;const H=V[w.id];for(const X in H)d(H[X].object),delete H[X];delete V[w.id]}}function U(){T(),a=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:g}}function k_(n,e,t){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,h){h!==0&&(n.drawArraysInstanced(i,l,d,h),t.update(d,i,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let p=0;for(let y=0;y<h;y++)p+=d[y];t.update(p,i,1)}function c(l,d,h,m){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<l.length;y++)a(l[y],d[y],m[y]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,d,0,m,0,h);let y=0;for(let v=0;v<h;v++)y+=d[v]*m[v];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function z_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==hn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const U=A===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!U)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=y>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:S,vertexTextures:_,maxSamples:M}}function V_(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new di,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const p=h.length!==0||m||i!==0||r;return r=m,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,m){t=d(h,m,0)},this.setState=function(h,m,p){const y=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,u=n.get(h);if(!r||y===null||y.length===0||s&&!f)s?d(null):l();else{const g=s?0:i,x=g*4;let S=u.clippingState||null;c.value=S,S=d(y,m,x,p);for(let _=0;_!==x;++_)S[_]=t[_];u.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,m,p,y){const v=h!==null?h.length:0;let f=null;if(v!==0){if(f=c.value,y!==!0||f===null){const u=p+v*4,g=m.matrixWorldInverse;o.getNormalMatrix(g),(f===null||f.length<u)&&(f=new Float32Array(u));for(let x=0,S=p;x!==v;++x,S+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(f,S),f[S+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function H_(n){let e=new WeakMap;function t(a,o){return o===_o?a.mapping=Xi:o===vo&&(a.mapping=ji),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===_o||o===vo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Vp(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Gi=4,lu=[.125,.215,.35,.446,.526,.582],pi=20,Ka=new Qp,uu=new ot;let Za=null,Ja=0,Qa=0,eo=!1;const fi=(1+Math.sqrt(5))/2,Hi=1/fi,du=[new Q(-fi,Hi,0),new Q(fi,Hi,0),new Q(-Hi,0,fi),new Q(Hi,0,fi),new Q(0,fi,-Hi),new Q(0,fi,Hi),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],G_=new Q;class fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=G_}=s;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ja,Qa),this._renderer.xr.enabled=eo,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:wr,format:hn,colorSpace:Yi,depthBuffer:!1},r=hu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(s)),this._blurMaterial=W_(s,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Ka)}_sceneToCubeUV(e,t,i,r,s){const c=new en(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(uu),h.toneMapping=Zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new Nn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),f=new Tt(new er,v);let u=!1;const g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,u=!0):(v.color.copy(uu),u=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[x],s.y,s.z)):S===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[x]));const _=this._cubeSize;zs(r,S*_,x>2?_:0,_,_),h.setRenderTarget(r),u&&h.render(f,c),h.render(e,c)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Xi||e.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;zs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ka)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=du[(r-s-1)%du.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Tt(this._lodPlanes[r],l),m=l.uniforms,p=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*pi-1),v=s/y,f=isFinite(s)?1+Math.floor(d*v):pi;f>pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${pi}`);const u=[];let g=0;for(let A=0;A<pi;++A){const U=A/v,T=Math.exp(-U*U/2);u.push(T),A===0?g+=T:A<f&&(g+=2*T)}for(let A=0;A<u.length;A++)u[A]=u[A]/g;m.envMap.value=e.texture,m.samples.value=f,m.weights.value=u,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:x}=this;m.dTheta.value=y,m.mipInt.value=x-i;const S=this._sizeLods[r],_=3*S*(r>x-Gi?r-x+Gi:0),M=4*(this._cubeSize-S);zs(t,_,M,3*S,2*S),c.setRenderTarget(t),c.render(h,Ka)}}function $_(n){const e=[],t=[],i=[];let r=n;const s=n-Gi+1+lu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Gi?c=lu[a-n+Gi-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,h=1+l,m=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,y=6,v=3,f=2,u=1,g=new Float32Array(v*y*p),x=new Float32Array(f*y*p),S=new Float32Array(u*y*p);for(let M=0;M<p;M++){const A=M%3*2/3-1,U=M>2?0:-1,T=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];g.set(T,v*y*M),x.set(m,f*y*M);const w=[M,M,M,M,M,M];S.set(w,u*y*M)}const _=new mn;_.setAttribute("position",new nn(g,v)),_.setAttribute("uv",new nn(x,f)),_.setAttribute("faceIndex",new nn(S,u)),e.push(_),r>Gi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hu(n,e,t){const i=new yi(n,e,t);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function W_(n,e,t){const i=new Float32Array(pi),r=new Q(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function pu(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function mu(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function q_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===_o||c===vo,d=c===Xi||c===ji;if(l||d){let h=e.get(o);const m=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new fu(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new fu(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function X_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function j_(n,e,t,i){const r={},s=new WeakMap;function a(h){const m=h.target;m.index!==null&&e.remove(m.index);for(const y in m.attributes)e.remove(m.attributes[y]);m.removeEventListener("dispose",a),delete r[m.id];const p=s.get(m);p&&(e.remove(p),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(h,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function c(h){const m=h.attributes;for(const p in m)e.update(m[p],n.ARRAY_BUFFER)}function l(h){const m=[],p=h.index,y=h.attributes.position;let v=0;if(p!==null){const g=p.array;v=p.version;for(let x=0,S=g.length;x<S;x+=3){const _=g[x+0],M=g[x+1],A=g[x+2];m.push(_,M,M,A,A,_)}}else if(y!==void 0){const g=y.array;v=y.version;for(let x=0,S=g.length/3-1;x<S;x+=3){const _=x+0,M=x+1,A=x+2;m.push(_,M,M,A,A,_)}}else return;const f=new(nd(m)?cd:od)(m,1);f.version=v;const u=s.get(h);u&&e.remove(u),s.set(h,f)}function d(h){const m=s.get(h);if(m){const p=h.index;p!==null&&m.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function Y_(n,e,t){let i;function r(m){i=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function c(m,p){n.drawElements(i,p,s,m*a),t.update(p,i,1)}function l(m,p,y){y!==0&&(n.drawElementsInstanced(i,p,s,m*a,y),t.update(p,i,y))}function d(m,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,m,0,y);let f=0;for(let u=0;u<y;u++)f+=p[u];t.update(f,i,1)}function h(m,p,y,v){if(y===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<m.length;u++)l(m[u]/a,p[u],v[u]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,s,m,0,v,0,y);let u=0;for(let g=0;g<y;g++)u+=p[g]*v[g];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function K_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z_(n,e,t){const i=new WeakMap,r=new Et;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};m!==void 0&&m.texture.dispose();const p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),y===!0&&(x=2),v===!0&&(x=3);let S=o.attributes.position.count*x,_=1;S>e.maxTextureSize&&(_=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const M=new Float32Array(S*_*4*h),A=new id(M,S,_,h);A.type=Sn,A.needsUpdate=!0;const U=x*4;for(let w=0;w<h;w++){const B=f[w],V=u[w],H=g[w],X=S*_*4*w;for(let j=0;j<B.count;j++){const K=j*U;p===!0&&(r.fromBufferAttribute(B,j),M[X+K+0]=r.x,M[X+K+1]=r.y,M[X+K+2]=r.z,M[X+K+3]=0),y===!0&&(r.fromBufferAttribute(V,j),M[X+K+4]=r.x,M[X+K+5]=r.y,M[X+K+6]=r.z,M[X+K+7]=0),v===!0&&(r.fromBufferAttribute(H,j),M[X+K+8]=r.x,M[X+K+9]=r.y,M[X+K+10]=r.z,M[X+K+11]=H.itemSize===4?r.w:1)}}m={count:h,texture:A,size:new rt(S,_)},i.set(o,m),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const y=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:s}}function J_(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Md=new Pt,gu=new yd(1,1),Ed=new id,bd=new bp,Ad=new dd,_u=[],vu=[],yu=new Float32Array(16),xu=new Float32Array(9),Su=new Float32Array(4);function tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_u[r];if(s===void 0&&(s=new Float32Array(r),_u[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function la(n,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Q_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function t0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function n0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function i0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;Su.set(i),n.uniformMatrix2fv(this.addr,!1,Su),Rt(t,i)}}function r0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;xu.set(i),n.uniformMatrix3fv(this.addr,!1,xu),Rt(t,i)}}function s0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;yu.set(i),n.uniformMatrix4fv(this.addr,!1,yu),Rt(t,i)}}function a0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function c0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function l0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function u0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function h0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function p0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=td,s=gu):s=Md,t.setTexture2D(e||s,r)}function m0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||bd,r)}function g0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ad,r)}function _0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ed,r)}function v0(n){switch(n){case 5126:return Q_;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(n,e){n.uniform1fv(this.addr,e)}function x0(n,e){const t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function S0(n,e){const t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function M0(n,e){const t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function E0(n,e){const t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function b0(n,e){const t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A0(n,e){const t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T0(n,e){n.uniform1iv(this.addr,e)}function w0(n,e){n.uniform2iv(this.addr,e)}function R0(n,e){n.uniform3iv(this.addr,e)}function C0(n,e){n.uniform4iv(this.addr,e)}function P0(n,e){n.uniform1uiv(this.addr,e)}function I0(n,e){n.uniform2uiv(this.addr,e)}function D0(n,e){n.uniform3uiv(this.addr,e)}function U0(n,e){n.uniform4uiv(this.addr,e)}function L0(n,e,t){const i=this.cache,r=e.length,s=la(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Md,s[a])}function N0(n,e,t){const i=this.cache,r=e.length,s=la(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||bd,s[a])}function F0(n,e,t){const i=this.cache,r=e.length,s=la(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ad,s[a])}function O0(n,e,t){const i=this.cache,r=e.length,s=la(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ed,s[a])}function B0(n){switch(n){case 5126:return y0;case 35664:return x0;case 35665:return S0;case 35666:return M0;case 35674:return E0;case 35675:return b0;case 35676:return A0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}class k0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v0(t.type)}}class z0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}}class V0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const to=/(\w+)(\])?(\[|\.)?/g;function Mu(n,e){n.seq.push(e),n.map[e.id]=e}function H0(n,e,t){const i=n.name,r=i.length;for(to.lastIndex=0;;){const s=to.exec(i),a=to.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Mu(t,l===void 0?new k0(o,n,e):new z0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new V0(o),Mu(t,h)),t=h}}}class Xs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);H0(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Eu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const G0=37297;let $0=0;function W0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const bu=new Ye;function q0(n){ut._getMatrix(bu,ut.workingColorSpace,n);const e=`mat3( ${bu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Js:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Au(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+W0(n.getShaderSource(e),o)}else return s}function X0(n,e){const t=q0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j0(n,e){let t;switch(e){case Nh:t="Linear";break;case Fh:t="Reinhard";break;case Oh:t="Cineon";break;case Bh:t="ACESFilmic";break;case zh:t="AgX";break;case Vh:t="Neutral";break;case kh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vs=new Q;function Y0(){ut.getLuminanceCoefficients(Vs);const n=Vs.x.toFixed(4),e=Vs.y.toFixed(4),t=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Z0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _r(n){return n!==""}function Tu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(n){return n.replace(Q0,tv)}const ev=new Map;function tv(n,e){let t=Ke[e];if(t===void 0){const i=ev.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(n){return n.replace(nv,iv)}function iv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function sv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xi:case ji:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function av(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ji&&(e="ENVMAP_MODE_REFRACTION"),e}function ov(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Uh:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function cv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=rv(t),l=sv(t),d=av(t),h=ov(t),m=cv(t),p=K0(t),y=Z0(s),v=r.createProgram();let f,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(_r).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(_r).join(`
`),u.length>0&&(u+=`
`)):(f=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),u=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Zn?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,X0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=Ko(a),a=Tu(a,t),a=wu(a,t),o=Ko(o),o=Tu(o,t),o=wu(o,t),a=Ru(a),o=Ru(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=g+f+a,S=g+u+o,_=Eu(r,r.VERTEX_SHADER,x),M=Eu(r,r.FRAGMENT_SHADER,S);r.attachShader(v,_),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(B){if(n.debug.checkShaderErrors){const V=r.getProgramInfoLog(v)||"",H=r.getShaderInfoLog(_)||"",X=r.getShaderInfoLog(M)||"",j=V.trim(),K=H.trim(),ie=X.trim();let $=!0,fe=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,_,M);else{const Z=Au(r,_,"vertex"),P=Au(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+j+`
`+Z+`
`+P)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||ie==="")&&(fe=!1);fe&&(B.diagnostics={runnable:$,programLog:j,vertexShader:{log:K,prefix:f},fragmentShader:{log:ie,prefix:u}})}r.deleteShader(_),r.deleteShader(M),U=new Xs(r,v),T=J0(r,v)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,G0)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=M,this}let uv=0;class dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fv(e),t.set(e,i)),i}}class fv{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}}function hv(n,e,t,i,r,s,a){const o=new sd,c=new dv,l=new Set,d=[],h=r.logarithmicDepthBuffer,m=r.vertexTextures;let p=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function f(T,w,B,V,H){const X=V.fog,j=H.geometry,K=T.isMeshStandardMaterial?V.environment:null,ie=(T.isMeshStandardMaterial?t:e).get(T.envMap||K),$=ie&&ie.mapping===ca?ie.image.height:null,fe=y[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const Z=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,P=Z!==void 0?Z.length:0;let O=0;j.morphAttributes.position!==void 0&&(O=1),j.morphAttributes.normal!==void 0&&(O=2),j.morphAttributes.color!==void 0&&(O=3);let L,b,E,C;if(fe){const st=_n[fe];L=st.vertexShader,b=st.fragmentShader}else L=T.vertexShader,b=T.fragmentShader,c.update(T),E=c.getVertexShaderID(T),C=c.getFragmentShaderID(T);const F=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),ee=H.isInstancedMesh===!0,oe=H.isBatchedMesh===!0,z=!!T.map,W=!!T.matcap,D=!!ie,ce=!!T.aoMap,re=!!T.lightMap,pe=!!T.bumpMap,ve=!!T.normalMap,Be=!!T.displacementMap,ye=!!T.emissiveMap,be=!!T.metalnessMap,ze=!!T.roughnessMap,Ze=T.anisotropy>0,N=T.clearcoat>0,R=T.dispersion>0,J=T.iridescence>0,ae=T.sheen>0,de=T.transmission>0,se=Ze&&!!T.anisotropyMap,Ue=N&&!!T.clearcoatMap,xe=N&&!!T.clearcoatNormalMap,Ne=N&&!!T.clearcoatRoughnessMap,Fe=J&&!!T.iridescenceMap,me=J&&!!T.iridescenceThicknessMap,Re=ae&&!!T.sheenColorMap,ke=ae&&!!T.sheenRoughnessMap,Oe=!!T.specularMap,Ae=!!T.specularColorMap,Xe=!!T.specularIntensityMap,G=de&&!!T.transmissionMap,ge=de&&!!T.thicknessMap,Ee=!!T.gradientMap,Pe=!!T.alphaMap,he=T.alphaTest>0,le=!!T.alphaHash,Ie=!!T.extensions;let $e=Zn;T.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($e=n.toneMapping);const dt={shaderID:fe,shaderType:T.type,shaderName:T.name,vertexShader:L,fragmentShader:b,defines:T.defines,customVertexShaderID:E,customFragmentShaderID:C,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:oe,batchingColor:oe&&H._colorsTexture!==null,instancing:ee,instancingColor:ee&&H.instanceColor!==null,instancingMorph:ee&&H.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Yi,alphaToCoverage:!!T.alphaToCoverage,map:z,matcap:W,envMap:D,envMapMode:D&&ie.mapping,envMapCubeUVHeight:$,aoMap:ce,lightMap:re,bumpMap:pe,normalMap:ve,displacementMap:m&&Be,emissiveMap:ye,normalMapObjectSpace:ve&&T.normalMapType===qh,normalMapTangentSpace:ve&&T.normalMapType===Wh,metalnessMap:be,roughnessMap:ze,anisotropy:Ze,anisotropyMap:se,clearcoat:N,clearcoatMap:Ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ne,dispersion:R,iridescence:J,iridescenceMap:Fe,iridescenceThicknessMap:me,sheen:ae,sheenColorMap:Re,sheenRoughnessMap:ke,specularMap:Oe,specularColorMap:Ae,specularIntensityMap:Xe,transmission:de,transmissionMap:G,thicknessMap:ge,gradientMap:Ee,opaque:T.transparent===!1&&T.blending===$i&&T.alphaToCoverage===!1,alphaMap:Pe,alphaTest:he,alphaHash:le,combine:T.combine,mapUv:z&&v(T.map.channel),aoMapUv:ce&&v(T.aoMap.channel),lightMapUv:re&&v(T.lightMap.channel),bumpMapUv:pe&&v(T.bumpMap.channel),normalMapUv:ve&&v(T.normalMap.channel),displacementMapUv:Be&&v(T.displacementMap.channel),emissiveMapUv:ye&&v(T.emissiveMap.channel),metalnessMapUv:be&&v(T.metalnessMap.channel),roughnessMapUv:ze&&v(T.roughnessMap.channel),anisotropyMapUv:se&&v(T.anisotropyMap.channel),clearcoatMapUv:Ue&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(T.sheenRoughnessMap.channel),specularMapUv:Oe&&v(T.specularMap.channel),specularColorMapUv:Ae&&v(T.specularColorMap.channel),specularIntensityMapUv:Xe&&v(T.specularIntensityMap.channel),transmissionMapUv:G&&v(T.transmissionMap.channel),thicknessMapUv:ge&&v(T.thicknessMap.channel),alphaMapUv:Pe&&v(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ve||Ze),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(z||Pe),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:k,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:O,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:z&&T.map.isVideoTexture===!0&&ut.getTransfer(T.map.colorSpace)===mt,decodeVideoTextureEmissive:ye&&T.emissiveMap.isVideoTexture===!0&&ut.getTransfer(T.emissiveMap.colorSpace)===mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===vn,flipSided:T.side===Ht,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ie&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&T.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function u(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const B in T.defines)w.push(B),w.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(g(w,T),x(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function g(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function x(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function S(T){const w=y[T.type];let B;if(w){const V=_n[w];B=Op.clone(V.uniforms)}else B=T.uniforms;return B}function _(T,w){let B;for(let V=0,H=d.length;V<H;V++){const X=d[V];if(X.cacheKey===w){B=X,++B.usedTimes;break}}return B===void 0&&(B=new lv(n,w,T,s),d.push(B)),B}function M(T){if(--T.usedTimes===0){const w=d.indexOf(T);d[w]=d[d.length-1],d.pop(),T.destroy()}}function A(T){c.remove(T)}function U(){c.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:S,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:d,dispose:U}}function pv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Iu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,m,p,y,v,f){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:m,material:p,groupOrder:y,renderOrder:h.renderOrder,z:v,group:f},n[e]=u):(u.id=h.id,u.object=h,u.geometry=m,u.material=p,u.groupOrder=y,u.renderOrder=h.renderOrder,u.z=v,u.group=f),e++,u}function o(h,m,p,y,v,f){const u=a(h,m,p,y,v,f);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function c(h,m,p,y,v,f){const u=a(h,m,p,y,v,f);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function l(h,m){t.length>1&&t.sort(h||mv),i.length>1&&i.sort(m||Pu),r.length>1&&r.sort(m||Pu)}function d(){for(let h=e,m=n.length;h<m;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function gv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Iu,n.set(i,[a])):r>=s.length?(a=new Iu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _v(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new ot};break;case"SpotLight":t={position:new Q,direction:new Q,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function vv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yv=0;function xv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sv(n){const e=new _v,t=vv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);const r=new Q,s=new _t,a=new _t;function o(l){let d=0,h=0,m=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,y=0,v=0,f=0,u=0,g=0,x=0,S=0,_=0,M=0,A=0;l.sort(xv);for(let T=0,w=l.length;T<w;T++){const B=l[T],V=B.color,H=B.intensity,X=B.distance,j=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)d+=V.r*H,h+=V.g*H,m+=V.b*H;else if(B.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(B.sh.coefficients[K],H);A++}else if(B.isDirectionalLight){const K=e.get(B);if(K.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ie=B.shadow,$=t.get(B);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=B.shadow.matrix,g++}i.directional[p]=K,p++}else if(B.isSpotLight){const K=e.get(B);K.position.setFromMatrixPosition(B.matrixWorld),K.color.copy(V).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(B.angle),K.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),K.decay=B.decay,i.spot[v]=K;const ie=B.shadow;if(B.map&&(i.spotLightMap[_]=B.map,_++,ie.updateMatrices(B),B.castShadow&&M++),i.spotLightMatrix[v]=ie.matrix,B.castShadow){const $=t.get(B);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=j,S++}v++}else if(B.isRectAreaLight){const K=e.get(B);K.color.copy(V).multiplyScalar(H),K.halfWidth.set(B.width*.5,0,0),K.halfHeight.set(0,B.height*.5,0),i.rectArea[f]=K,f++}else if(B.isPointLight){const K=e.get(B);if(K.color.copy(B.color).multiplyScalar(B.intensity),K.distance=B.distance,K.decay=B.decay,B.castShadow){const ie=B.shadow,$=t.get(B);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,i.pointShadow[y]=$,i.pointShadowMap[y]=j,i.pointShadowMatrix[y]=B.shadow.matrix,x++}i.point[y]=K,y++}else if(B.isHemisphereLight){const K=e.get(B);K.skyColor.copy(B.color).multiplyScalar(H),K.groundColor.copy(B.groundColor).multiplyScalar(H),i.hemi[u]=K,u++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=m;const U=i.hash;(U.directionalLength!==p||U.pointLength!==y||U.spotLength!==v||U.rectAreaLength!==f||U.hemiLength!==u||U.numDirectionalShadows!==g||U.numPointShadows!==x||U.numSpotShadows!==S||U.numSpotMaps!==_||U.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=f,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=S+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,U.directionalLength=p,U.pointLength=y,U.spotLength=v,U.rectAreaLength=f,U.hemiLength=u,U.numDirectionalShadows=g,U.numPointShadows=x,U.numSpotShadows=S,U.numSpotMaps=_,U.numLightProbes=A,i.version=yv++)}function c(l,d){let h=0,m=0,p=0,y=0,v=0;const f=d.matrixWorldInverse;for(let u=0,g=l.length;u<g;u++){const x=l[u];if(x.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),h++}else if(x.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),p++}else if(x.isRectAreaLight){const S=i.rectArea[y];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(f),a.identity(),s.copy(x.matrixWorld),s.premultiply(f),a.extractRotation(s),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const S=i.point[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(f),m++}else if(x.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(f),v++}}}return{setup:o,setupView:c,state:i}}function Du(n){const e=new Sv(n),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Mv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Du(n),e.set(r,[o])):s>=a.length?(o=new Du(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Av(n,e,t){let i=new gd;const r=new rt,s=new rt,a=new Et,o=new Zp({depthPacking:$h}),c=new Jp,l={},d=t.maxTextureSize,h={[Jn]:Ht,[Ht]:Jn,[vn]:vn},m=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ev,fragmentShader:bv}),p=m.clone();p.defines.HORIZONTAL_PASS=1;const y=new mn;y.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(y,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let u=this.type;this.render=function(M,A,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;const T=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Kn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const H=u!==Un&&this.type===Un,X=u===Un&&this.type!==Un;for(let j=0,K=M.length;j<K;j++){const ie=M[j],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const fe=$.getFrameExtents();if(r.multiply(fe),s.copy($.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/fe.x),r.x=s.x*fe.x,$.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/fe.y),r.y=s.y*fe.y,$.mapSize.y=s.y)),$.map===null||H===!0||X===!0){const P=this.type!==Un?{minFilter:jt,magFilter:jt}:{};$.map!==null&&$.map.dispose(),$.map=new yi(r.x,r.y,P),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const Z=$.getViewportCount();for(let P=0;P<Z;P++){const O=$.getViewport(P);a.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),V.viewport(a),$.updateMatrices(ie,P),i=$.getFrustum(),S(A,U,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===Un&&g($,U),$.needsUpdate=!1}u=this.type,f.needsUpdate=!1,n.setRenderTarget(T,w,B)};function g(M,A){const U=e.update(v);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yi(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,U,m,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,U,p,v,null)}function x(M,A,U,T){let w=null;const B=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)w=B;else if(w=U.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const V=w.uuid,H=A.uuid;let X=l[V];X===void 0&&(X={},l[V]=X);let j=X[H];j===void 0&&(j=w.clone(),X[H]=j,A.addEventListener("dispose",_)),w=j}if(w.visible=A.visible,w.wireframe=A.wireframe,T===Un?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const V=n.properties.get(w);V.light=U}return w}function S(M,A,U,T,w){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Un)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);const H=e.update(M),X=M.material;if(Array.isArray(X)){const j=H.groups;for(let K=0,ie=j.length;K<ie;K++){const $=j[K],fe=X[$.materialIndex];if(fe&&fe.visible){const Z=x(M,fe,T,w);M.onBeforeShadow(n,M,A,U,H,Z,$),n.renderBufferDirect(U,null,H,Z,M,$),M.onAfterShadow(n,M,A,U,H,Z,$)}}}else if(X.visible){const j=x(M,X,T,w);M.onBeforeShadow(n,M,A,U,H,j,null),n.renderBufferDirect(U,null,H,j,M,null),M.onAfterShadow(n,M,A,U,H,j,null)}}const V=M.children;for(let H=0,X=V.length;H<X;H++)S(V[H],A,U,T,w)}function _(M){M.target.removeEventListener("dispose",_);for(const U in l){const T=l[U],w=M.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const Tv={[lo]:uo,[fo]:mo,[ho]:go,[qi]:po,[uo]:lo,[mo]:fo,[go]:ho,[po]:qi};function wv(n,e){function t(){let G=!1;const ge=new Et;let Ee=null;const Pe=new Et(0,0,0,0);return{setMask:function(he){Ee!==he&&!G&&(n.colorMask(he,he,he,he),Ee=he)},setLocked:function(he){G=he},setClear:function(he,le,Ie,$e,dt){dt===!0&&(he*=$e,le*=$e,Ie*=$e),ge.set(he,le,Ie,$e),Pe.equals(ge)===!1&&(n.clearColor(he,le,Ie,$e),Pe.copy(ge))},reset:function(){G=!1,Ee=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,ge=!1,Ee=null,Pe=null,he=null;return{setReversed:function(le){if(ge!==le){const Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ge=le;const $e=he;he=null,this.setClear($e)}},getReversed:function(){return ge},setTest:function(le){le?F(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(le){Ee!==le&&!G&&(n.depthMask(le),Ee=le)},setFunc:function(le){if(ge&&(le=Tv[le]),Pe!==le){switch(le){case lo:n.depthFunc(n.NEVER);break;case uo:n.depthFunc(n.ALWAYS);break;case fo:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case ho:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=le}},setLocked:function(le){G=le},setClear:function(le){he!==le&&(ge&&(le=1-le),n.clearDepth(le),he=le)},reset:function(){G=!1,Ee=null,Pe=null,he=null,ge=!1}}}function r(){let G=!1,ge=null,Ee=null,Pe=null,he=null,le=null,Ie=null,$e=null,dt=null;return{setTest:function(st){G||(st?F(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(st){ge!==st&&!G&&(n.stencilMask(st),ge=st)},setFunc:function(st,Yt,Kt){(Ee!==st||Pe!==Yt||he!==Kt)&&(n.stencilFunc(st,Yt,Kt),Ee=st,Pe=Yt,he=Kt)},setOp:function(st,Yt,Kt){(le!==st||Ie!==Yt||$e!==Kt)&&(n.stencilOp(st,Yt,Kt),le=st,Ie=Yt,$e=Kt)},setLocked:function(st){G=st},setClear:function(st){dt!==st&&(n.clearStencil(st),dt=st)},reset:function(){G=!1,ge=null,Ee=null,Pe=null,he=null,le=null,Ie=null,$e=null,dt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let d={},h={},m=new WeakMap,p=[],y=null,v=!1,f=null,u=null,g=null,x=null,S=null,_=null,M=null,A=new ot(0,0,0),U=0,T=!1,w=null,B=null,V=null,H=null,X=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ie=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),K=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=ie>=2);let fe=null,Z={};const P=n.getParameter(n.SCISSOR_BOX),O=n.getParameter(n.VIEWPORT),L=new Et().fromArray(P),b=new Et().fromArray(O);function E(G,ge,Ee,Pe){const he=new Uint8Array(4),le=n.createTexture();n.bindTexture(G,le),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Ee;Ie++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ge+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return le}const C={};C[n.TEXTURE_2D]=E(n.TEXTURE_2D,n.TEXTURE_2D,1),C[n.TEXTURE_CUBE_MAP]=E(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[n.TEXTURE_2D_ARRAY]=E(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),C[n.TEXTURE_3D]=E(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(qi),pe(!1),ve(Cl),F(n.CULL_FACE),ce(Kn);function F(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function k(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function ee(G,ge){return h[G]!==ge?(n.bindFramebuffer(G,ge),h[G]=ge,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function oe(G,ge){let Ee=p,Pe=!1;if(G){Ee=m.get(ge),Ee===void 0&&(Ee=[],m.set(ge,Ee));const he=G.textures;if(Ee.length!==he.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Ie=he.length;le<Ie;le++)Ee[le]=n.COLOR_ATTACHMENT0+le;Ee.length=he.length,Pe=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Ee)}function z(G){return y!==G?(n.useProgram(G),y=G,!0):!1}const W={[hi]:n.FUNC_ADD,[gh]:n.FUNC_SUBTRACT,[_h]:n.FUNC_REVERSE_SUBTRACT};W[vh]=n.MIN,W[yh]=n.MAX;const D={[xh]:n.ZERO,[Sh]:n.ONE,[Mh]:n.SRC_COLOR,[oo]:n.SRC_ALPHA,[Rh]:n.SRC_ALPHA_SATURATE,[Th]:n.DST_COLOR,[bh]:n.DST_ALPHA,[Eh]:n.ONE_MINUS_SRC_COLOR,[co]:n.ONE_MINUS_SRC_ALPHA,[wh]:n.ONE_MINUS_DST_COLOR,[Ah]:n.ONE_MINUS_DST_ALPHA,[Ch]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[Ih]:n.CONSTANT_ALPHA,[Dh]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(G,ge,Ee,Pe,he,le,Ie,$e,dt,st){if(G===Kn){v===!0&&(k(n.BLEND),v=!1);return}if(v===!1&&(F(n.BLEND),v=!0),G!==mh){if(G!==f||st!==T){if((u!==hi||S!==hi)&&(n.blendEquation(n.FUNC_ADD),u=hi,S=hi),st)switch(G){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ks:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,x=null,_=null,M=null,A.set(0,0,0),U=0,f=G,T=st}return}he=he||ge,le=le||Ee,Ie=Ie||Pe,(ge!==u||he!==S)&&(n.blendEquationSeparate(W[ge],W[he]),u=ge,S=he),(Ee!==g||Pe!==x||le!==_||Ie!==M)&&(n.blendFuncSeparate(D[Ee],D[Pe],D[le],D[Ie]),g=Ee,x=Pe,_=le,M=Ie),($e.equals(A)===!1||dt!==U)&&(n.blendColor($e.r,$e.g,$e.b,dt),A.copy($e),U=dt),f=G,T=!1}function re(G,ge){G.side===vn?k(n.CULL_FACE):F(n.CULL_FACE);let Ee=G.side===Ht;ge&&(Ee=!Ee),pe(Ee),G.blending===$i&&G.transparent===!1?ce(Kn):ce(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const Pe=G.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function ve(G){G!==fh?(F(n.CULL_FACE),G!==B&&(G===Cl?n.cullFace(n.BACK):G===hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),B=G}function Be(G){G!==V&&(K&&n.lineWidth(G),V=G)}function ye(G,ge,Ee){G?(F(n.POLYGON_OFFSET_FILL),(H!==ge||X!==Ee)&&(n.polygonOffset(ge,Ee),H=ge,X=Ee)):k(n.POLYGON_OFFSET_FILL)}function be(G){G?F(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function ze(G){G===void 0&&(G=n.TEXTURE0+j-1),fe!==G&&(n.activeTexture(G),fe=G)}function Ze(G,ge,Ee){Ee===void 0&&(fe===null?Ee=n.TEXTURE0+j-1:Ee=fe);let Pe=Z[Ee];Pe===void 0&&(Pe={type:void 0,texture:void 0},Z[Ee]=Pe),(Pe.type!==G||Pe.texture!==ge)&&(fe!==Ee&&(n.activeTexture(Ee),fe=Ee),n.bindTexture(G,ge||C[G]),Pe.type=G,Pe.texture=ge)}function N(){const G=Z[fe];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(G){L.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),L.copy(G))}function ke(G){b.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),b.copy(G))}function Oe(G,ge){let Ee=l.get(ge);Ee===void 0&&(Ee=new WeakMap,l.set(ge,Ee));let Pe=Ee.get(G);Pe===void 0&&(Pe=n.getUniformBlockIndex(ge,G.name),Ee.set(G,Pe))}function Ae(G,ge){const Pe=l.get(ge).get(G);c.get(ge)!==Pe&&(n.uniformBlockBinding(ge,Pe,G.__bindingPointIndex),c.set(ge,Pe))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},fe=null,Z={},h={},m=new WeakMap,p=[],y=null,v=!1,f=null,u=null,g=null,x=null,S=null,_=null,M=null,A=new ot(0,0,0),U=0,T=!1,w=null,B=null,V=null,H=null,X=null,L.set(0,0,n.canvas.width,n.canvas.height),b.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:k,bindFramebuffer:ee,drawBuffers:oe,useProgram:z,setBlending:ce,setMaterial:re,setFlipSided:pe,setCullFace:ve,setLineWidth:Be,setPolygonOffset:ye,setScissorTest:be,activeTexture:ze,bindTexture:Ze,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:J,texImage2D:Fe,texImage3D:me,updateUBOMapping:Oe,uniformBlockBinding:Ae,texStorage2D:xe,texStorage3D:Ne,texSubImage2D:ae,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:Ue,scissor:Re,viewport:ke,reset:Xe}}function Rv(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,d=new WeakMap;let h;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,R){return p?new OffscreenCanvas(N,R):ea("canvas")}function v(N,R,J){let ae=1;const de=Ze(N);if((de.width>J||de.height>J)&&(ae=J/Math.max(de.width,de.height)),ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const se=Math.floor(ae*de.width),Ue=Math.floor(ae*de.height);h===void 0&&(h=y(se,Ue));const xe=R?y(se,Ue):h;return xe.width=se,xe.height=Ue,xe.getContext("2d").drawImage(N,0,0,se,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+se+"x"+Ue+")."),xe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function f(N){return N.generateMipmaps}function u(N){n.generateMipmap(N)}function g(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(N,R,J,ae,de=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=R;if(R===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8)),R===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),R===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8)),R===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RG8UI),J===n.UNSIGNED_SHORT&&(se=n.RG16UI),J===n.UNSIGNED_INT&&(se=n.RG32UI),J===n.BYTE&&(se=n.RG8I),J===n.SHORT&&(se=n.RG16I),J===n.INT&&(se=n.RG32I)),R===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(se=n.RGB16UI),J===n.UNSIGNED_INT&&(se=n.RGB32UI),J===n.BYTE&&(se=n.RGB8I),J===n.SHORT&&(se=n.RGB16I),J===n.INT&&(se=n.RGB32I)),R===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),J===n.UNSIGNED_INT&&(se=n.RGBA32UI),J===n.BYTE&&(se=n.RGBA8I),J===n.SHORT&&(se=n.RGBA16I),J===n.INT&&(se=n.RGBA32I)),R===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),R===n.RGBA){const Ue=de?Js:ut.getTransfer(ae);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=Ue===mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function S(N,R){let J;return N?R===null||R===vi||R===Sr?J=n.DEPTH24_STENCIL8:R===Sn?J=n.DEPTH32F_STENCIL8:R===xr&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vi||R===Sr?J=n.DEPTH_COMPONENT24:R===Sn?J=n.DEPTH_COMPONENT32F:R===xr&&(J=n.DEPTH_COMPONENT16),J}function _(N,R){return f(N)===!0||N.isFramebufferTexture&&N.minFilter!==jt&&N.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function M(N){const R=N.target;R.removeEventListener("dispose",M),U(R),R.isVideoTexture&&d.delete(R)}function A(N){const R=N.target;R.removeEventListener("dispose",A),w(R)}function U(N){const R=i.get(N);if(R.__webglInit===void 0)return;const J=N.source,ae=m.get(J);if(ae){const de=ae[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(N),Object.keys(ae).length===0&&m.delete(J)}i.remove(N)}function T(N){const R=i.get(N);n.deleteTexture(R.__webglTexture);const J=N.source,ae=m.get(J);delete ae[R.__cacheKey],a.memory.textures--}function w(N){const R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let de=0;de<R.__webglFramebuffer[ae].length;de++)n.deleteFramebuffer(R.__webglFramebuffer[ae][de]);else n.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)n.deleteFramebuffer(R.__webglFramebuffer[ae]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const J=N.textures;for(let ae=0,de=J.length;ae<de;ae++){const se=i.get(J[ae]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(J[ae])}i.remove(N)}let B=0;function V(){B=0}function H(){const N=B;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),B+=1,N}function X(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function j(N,R){const J=i.get(N);if(N.isVideoTexture&&be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const ae=N.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(J,N,R);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+R)}function K(N,R){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){C(J,N,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+R)}function ie(N,R){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){C(J,N,R);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+R)}function $(N,R){const J=i.get(N);if(N.version>0&&J.__version!==N.version){F(J,N,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+R)}const fe={[Zs]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},Z={[jt]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[ms]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},P={[Xh]:n.NEVER,[Qh]:n.ALWAYS,[jh]:n.LESS,[td]:n.LEQUAL,[Yh]:n.EQUAL,[Jh]:n.GEQUAL,[Kh]:n.GREATER,[Zh]:n.NOTEQUAL};function O(N,R){if(R.type===Sn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xn||R.magFilter===Aa||R.magFilter===ms||R.magFilter===gi||R.minFilter===xn||R.minFilter===Aa||R.minFilter===ms||R.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,fe[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,fe[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,fe[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Z[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Z[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,P[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===jt||R.minFilter!==ms&&R.minFilter!==gi||R.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function L(N,R){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",M));const ae=R.source;let de=m.get(ae);de===void 0&&(de={},m.set(ae,de));const se=X(R);if(se!==N.__cacheKey){de[se]===void 0&&(de[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),de[se].usedTimes++;const Ue=de[N.__cacheKey];Ue!==void 0&&(de[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(R)),N.__cacheKey=se,N.__webglTexture=de[se].texture}return J}function b(N,R,J){return Math.floor(Math.floor(N/J)/R)}function E(N,R,J,ae){const se=N.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,J,ae,R.data);else{se.sort((me,Re)=>me.start-Re.start);let Ue=0;for(let me=1;me<se.length;me++){const Re=se[Ue],ke=se[me],Oe=Re.start+Re.count,Ae=b(ke.start,R.width,4),Xe=b(Re.start,R.width,4);ke.start<=Oe+1&&Ae===Xe&&b(ke.start+ke.count-1,R.width,4)===Ae?Re.count=Math.max(Re.count,ke.start+ke.count-Re.start):(++Ue,se[Ue]=ke)}se.length=Ue+1;const xe=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let me=0,Re=se.length;me<Re;me++){const ke=se[me],Oe=Math.floor(ke.start/4),Ae=Math.ceil(ke.count/4),Xe=Oe%R.width,G=Math.floor(Oe/R.width),ge=Ae,Ee=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Xe,G,ge,Ee,J,ae,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function C(N,R,J){let ae=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ae=n.TEXTURE_3D);const de=L(N,R),se=R.source;t.bindTexture(ae,N.__webglTexture,n.TEXTURE0+J);const Ue=i.get(se);if(se.version!==Ue.__version||de===!0){t.activeTexture(n.TEXTURE0+J);const xe=ut.getPrimaries(ut.workingColorSpace),Ne=R.colorSpace===Yn?null:ut.getPrimaries(R.colorSpace),Fe=R.colorSpace===Yn||xe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let me=v(R.image,!1,r.maxTextureSize);me=ze(R,me);const Re=s.convert(R.format,R.colorSpace),ke=s.convert(R.type);let Oe=x(R.internalFormat,Re,ke,R.colorSpace,R.isVideoTexture);O(ae,R);let Ae;const Xe=R.mipmaps,G=R.isVideoTexture!==!0,ge=Ue.__version===void 0||de===!0,Ee=se.dataReady,Pe=_(R,me);if(R.isDepthTexture)Oe=S(R.format===Er,R.type),ge&&(G?t.texStorage2D(n.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,Re,ke,null));else if(R.isDataTexture)if(Xe.length>0){G&&ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Xe[0].width,Xe[0].height);for(let he=0,le=Xe.length;he<le;he++)Ae=Xe[he],G?Ee&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ae.width,Ae.height,Re,ke,Ae.data):t.texImage2D(n.TEXTURE_2D,he,Oe,Ae.width,Ae.height,0,Re,ke,Ae.data);R.generateMipmaps=!1}else G?(ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,me.width,me.height),Ee&&E(R,me,Re,ke)):t.texImage2D(n.TEXTURE_2D,0,Oe,me.width,me.height,0,Re,ke,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){G&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,Xe[0].width,Xe[0].height,me.depth);for(let he=0,le=Xe.length;he<le;he++)if(Ae=Xe[he],R.format!==hn)if(Re!==null)if(G){if(Ee)if(R.layerUpdates.size>0){const Ie=cu(Ae.width,Ae.height,R.format,R.type);for(const $e of R.layerUpdates){const dt=Ae.data.subarray($e*Ie/Ae.data.BYTES_PER_ELEMENT,($e+1)*Ie/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,$e,Ae.width,Ae.height,1,Re,dt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ae.width,Ae.height,me.depth,Re,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Oe,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ae.width,Ae.height,me.depth,Re,ke,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Oe,Ae.width,Ae.height,me.depth,0,Re,ke,Ae.data)}else{G&&ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Xe[0].width,Xe[0].height);for(let he=0,le=Xe.length;he<le;he++)Ae=Xe[he],R.format!==hn?Re!==null?G?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Oe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ee&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ae.width,Ae.height,Re,ke,Ae.data):t.texImage2D(n.TEXTURE_2D,he,Oe,Ae.width,Ae.height,0,Re,ke,Ae.data)}else if(R.isDataArrayTexture)if(G){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,me.width,me.height,me.depth),Ee)if(R.layerUpdates.size>0){const he=cu(me.width,me.height,R.format,R.type);for(const le of R.layerUpdates){const Ie=me.data.subarray(le*he/me.data.BYTES_PER_ELEMENT,(le+1)*he/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,me.width,me.height,1,Re,ke,Ie)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,ke,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,Re,ke,me.data);else if(R.isData3DTexture)G?(ge&&t.texStorage3D(n.TEXTURE_3D,Pe,Oe,me.width,me.height,me.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,ke,me.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,Re,ke,me.data);else if(R.isFramebufferTexture){if(ge)if(G)t.texStorage2D(n.TEXTURE_2D,Pe,Oe,me.width,me.height);else{let he=me.width,le=me.height;for(let Ie=0;Ie<Pe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Oe,he,le,0,Re,ke,null),he>>=1,le>>=1}}else if(Xe.length>0){if(G&&ge){const he=Ze(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,he.width,he.height)}for(let he=0,le=Xe.length;he<le;he++)Ae=Xe[he],G?Ee&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Re,ke,Ae):t.texImage2D(n.TEXTURE_2D,he,Oe,Re,ke,Ae);R.generateMipmaps=!1}else if(G){if(ge){const he=Ze(me);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,he.width,he.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,ke,me)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Re,ke,me);f(R)&&u(ae),Ue.__version=se.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function F(N,R,J){if(R.image.length!==6)return;const ae=L(N,R),de=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);const se=i.get(de);if(de.version!==se.__version||ae===!0){t.activeTexture(n.TEXTURE0+J);const Ue=ut.getPrimaries(ut.workingColorSpace),xe=R.colorSpace===Yn?null:ut.getPrimaries(R.colorSpace),Ne=R.colorSpace===Yn||Ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Fe=R.isCompressedTexture||R.image[0].isCompressedTexture,me=R.image[0]&&R.image[0].isDataTexture,Re=[];for(let le=0;le<6;le++)!Fe&&!me?Re[le]=v(R.image[le],!0,r.maxCubemapSize):Re[le]=me?R.image[le].image:R.image[le],Re[le]=ze(R,Re[le]);const ke=Re[0],Oe=s.convert(R.format,R.colorSpace),Ae=s.convert(R.type),Xe=x(R.internalFormat,Oe,Ae,R.colorSpace),G=R.isVideoTexture!==!0,ge=se.__version===void 0||ae===!0,Ee=de.dataReady;let Pe=_(R,ke);O(n.TEXTURE_CUBE_MAP,R);let he;if(Fe){G&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Xe,ke.width,ke.height);for(let le=0;le<6;le++){he=Re[le].mipmaps;for(let Ie=0;Ie<he.length;Ie++){const $e=he[Ie];R.format!==hn?Oe!==null?G?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,Xe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,0,0,$e.width,$e.height,Oe,Ae,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,Xe,$e.width,$e.height,0,Oe,Ae,$e.data)}}}else{if(he=R.mipmaps,G&&ge){he.length>0&&Pe++;const le=Ze(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Xe,le.width,le.height)}for(let le=0;le<6;le++)if(me){G?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Re[le].width,Re[le].height,Oe,Ae,Re[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Xe,Re[le].width,Re[le].height,0,Oe,Ae,Re[le].data);for(let Ie=0;Ie<he.length;Ie++){const dt=he[Ie].image[le].image;G?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,0,0,dt.width,dt.height,Oe,Ae,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,Xe,dt.width,dt.height,0,Oe,Ae,dt.data)}}else{G?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe,Ae,Re[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Xe,Oe,Ae,Re[le]);for(let Ie=0;Ie<he.length;Ie++){const $e=he[Ie];G?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,0,0,Oe,Ae,$e.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,Xe,Oe,Ae,$e.image[le])}}}f(R)&&u(n.TEXTURE_CUBE_MAP),se.__version=de.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function k(N,R,J,ae,de,se){const Ue=s.convert(J.format,J.colorSpace),xe=s.convert(J.type),Ne=x(J.internalFormat,Ue,xe,J.colorSpace),Fe=i.get(R),me=i.get(J);if(me.__renderTarget=R,!Fe.__hasExternalTextures){const Re=Math.max(1,R.width>>se),ke=Math.max(1,R.height>>se);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,se,Ne,Re,ke,R.depth,0,Ue,xe,null):t.texImage2D(de,se,Ne,Re,ke,0,Ue,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ye(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,de,me.__webglTexture,0,Be(R)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,de,me.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(N,R,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){const ae=R.depthTexture,de=ae&&ae.isDepthTexture?ae.type:null,se=S(R.stencilBuffer,de),Ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=Be(R);ye(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,se,R.width,R.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,se,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,N)}else{const ae=R.textures;for(let de=0;de<ae.length;de++){const se=ae[de],Ue=s.convert(se.format,se.colorSpace),xe=s.convert(se.type),Ne=x(se.internalFormat,Ue,xe,se.colorSpace),Fe=Be(R);J&&ye(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ne,R.width,R.height):ye(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Ne,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=i.get(R.depthTexture);ae.__renderTarget=R,(!ae.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),j(R.depthTexture,0);const de=ae.__webglTexture,se=Be(R);if(R.depthTexture.format===Mr)ye(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(R.depthTexture.format===Er)ye(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function z(N){const R=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const ae=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ae){const de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ae.removeEventListener("dispose",de)};ae.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=ae}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const ae=N.texture.mipmaps;ae&&ae.length>0?oe(R.__webglFramebuffer[0],N):oe(R.__webglFramebuffer,N)}else if(J){R.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ae]),R.__webglDepthbuffer[ae]===void 0)R.__webglDepthbuffer[ae]=n.createRenderbuffer(),ee(R.__webglDepthbuffer[ae],N,!1);else{const de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,se)}}else{const ae=N.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ee(R.__webglDepthbuffer,N,!1);else{const de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(N,R,J){const ae=i.get(N);R!==void 0&&k(ae.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&z(N)}function D(N){const R=N.texture,J=i.get(N),ae=i.get(R);N.addEventListener("dispose",A);const de=N.textures,se=N.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=R.version,a.memory.textures++),se){J.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer[xe]=[];for(let Ne=0;Ne<R.mipmaps.length;Ne++)J.__webglFramebuffer[xe][Ne]=n.createFramebuffer()}else J.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer=[];for(let xe=0;xe<R.mipmaps.length;xe++)J.__webglFramebuffer[xe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let xe=0,Ne=de.length;xe<Ne;xe++){const Fe=i.get(de[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ye(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let xe=0;xe<de.length;xe++){const Ne=de[xe];J.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[xe]);const Fe=s.convert(Ne.format,Ne.colorSpace),me=s.convert(Ne.type),Re=x(Ne.internalFormat,Fe,me,Ne.colorSpace,N.isXRRenderTarget===!0),ke=Be(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Re,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,J.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),O(n.TEXTURE_CUBE_MAP,R);for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)k(J.__webglFramebuffer[xe][Ne],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne);else k(J.__webglFramebuffer[xe],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);f(R)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,Ne=de.length;xe<Ne;xe++){const Fe=de[xe],me=i.get(Fe);let Re=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Re=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),O(Re,Fe),k(J.__webglFramebuffer,N,Fe,n.COLOR_ATTACHMENT0+xe,Re,0),f(Fe)&&u(Re)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ae.__webglTexture),O(xe,R),R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)k(J.__webglFramebuffer[Ne],N,R,n.COLOR_ATTACHMENT0,xe,Ne);else k(J.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,xe,0);f(R)&&u(xe),t.unbindTexture()}N.depthBuffer&&z(N)}function ce(N){const R=N.textures;for(let J=0,ae=R.length;J<ae;J++){const de=R[J];if(f(de)){const se=g(N),Ue=i.get(de).__webglTexture;t.bindTexture(se,Ue),u(se),t.unbindTexture()}}}const re=[],pe=[];function ve(N){if(N.samples>0){if(ye(N)===!1){const R=N.textures,J=N.width,ae=N.height;let de=n.COLOR_BUFFER_BIT;const se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(N),xe=R.length>1;if(xe)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ne=N.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);const me=i.get(R[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,J,ae,0,0,J,ae,de,n.NEAREST),c===!0&&(re.length=0,pe.length=0,re.push(n.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(re.push(se),pe.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);const me=i.get(R[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Be(N){return Math.min(r.maxSamples,N.samples)}function ye(N){const R=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function be(N){const R=a.render.frame;d.get(N)!==R&&(d.set(N,R),N.update())}function ze(N,R){const J=N.colorSpace,ae=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Yi&&J!==Yn&&(ut.getTransfer(J)===mt?(ae!==hn||de!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),R}function Ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=W,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ye}function Cv(n,e){function t(i,r=Yn){let s;const a=ut.getTransfer(r);if(i===kn)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ju)return n.BYTE;if(i===Yu)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===wr)return n.HALF_FLOAT;if(i===Ju)return n.ALPHA;if(i===Qu)return n.RGB;if(i===hn)return n.RGBA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===sc)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===ed)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===Gs||i===$s||i===Ws||i===qs)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===So||i===Mo||i===Eo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===Ao||i===To)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bo||i===Ao)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===To)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wo||i===Ro||i===Co||i===Po||i===Io||i===Do||i===Uo||i===Lo||i===No||i===Fo||i===Oo||i===Bo||i===ko||i===zo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Do)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zo)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Ho||i===Go)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Vo)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$o||i===Wo||i===qo||i===Xo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$o)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new xd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qn({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uv extends Zi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,m=null,p=null,y=null;const v=typeof XRWebGLBinding<"u",f=new Dv,u={},g=t.getContextAttributes();let x=null,S=null;const _=[],M=[],A=new rt;let U=null;const T=new en;T.viewport=new Et;const w=new en;w.viewport=new Et;const B=[T,w],V=new em;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let F=_[C];return F===void 0&&(F=new qa,_[C]=F),F.getTargetRaySpace()},this.getControllerGrip=function(C){let F=_[C];return F===void 0&&(F=new qa,_[C]=F),F.getGripSpace()},this.getHand=function(C){let F=_[C];return F===void 0&&(F=new qa,_[C]=F),F.getHandSpace()};function j(C){const F=M.indexOf(C.inputSource);if(F===-1)return;const k=_[F];k!==void 0&&(k.update(C.inputSource,C.frame,l||a),k.dispatchEvent({type:C.type,data:C.inputSource}))}function K(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ie);for(let C=0;C<_.length;C++){const F=M[C];F!==null&&(M[C]=null,_[C].disconnect(F))}H=null,X=null,f.reset();for(const C in u)delete u[C];e.setRenderTarget(x),p=null,m=null,h=null,r=null,S=null,E.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){s=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(C){if(r=C,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ie),g.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,ee=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=g.stencil?Er:Mr,ee=g.stencil?Sr:vi);const z={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),m=h.createProjectionLayer(z),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new yi(m.textureWidth,m.textureHeight,{format:hn,type:kn,depthTexture:new yd(m.textureWidth,m.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const k={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new yi(p.framebufferWidth,p.framebufferHeight,{format:hn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),E.setContext(r),E.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(C){for(let F=0;F<C.removed.length;F++){const k=C.removed[F],ee=M.indexOf(k);ee>=0&&(M[ee]=null,_[ee].disconnect(k))}for(let F=0;F<C.added.length;F++){const k=C.added[F];let ee=M.indexOf(k);if(ee===-1){for(let z=0;z<_.length;z++)if(z>=M.length){M.push(k),ee=z;break}else if(M[z]===null){M[z]=k,ee=z;break}if(ee===-1)break}const oe=_[ee];oe&&oe.connect(k)}}const $=new Q,fe=new Q;function Z(C,F,k){$.setFromMatrixPosition(F.matrixWorld),fe.setFromMatrixPosition(k.matrixWorld);const ee=$.distanceTo(fe),oe=F.projectionMatrix.elements,z=k.projectionMatrix.elements,W=oe[14]/(oe[10]-1),D=oe[14]/(oe[10]+1),ce=(oe[9]+1)/oe[5],re=(oe[9]-1)/oe[5],pe=(oe[8]-1)/oe[0],ve=(z[8]+1)/z[0],Be=W*pe,ye=W*ve,be=ee/(-pe+ve),ze=be*-pe;if(F.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(ze),C.translateZ(be),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),oe[10]===-1)C.projectionMatrix.copy(F.projectionMatrix),C.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const Ze=W+be,N=D+be,R=Be-ze,J=ye+(ee-ze),ae=ce*D/N*Ze,de=re*D/N*Ze;C.projectionMatrix.makePerspective(R,J,ae,de,Ze,N),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function P(C,F){F===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(F.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(r===null)return;let F=C.near,k=C.far;f.texture!==null&&(f.depthNear>0&&(F=f.depthNear),f.depthFar>0&&(k=f.depthFar)),V.near=w.near=T.near=F,V.far=w.far=T.far=k,(H!==V.near||X!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),H=V.near,X=V.far),V.layers.mask=C.layers.mask|6,T.layers.mask=V.layers.mask&3,w.layers.mask=V.layers.mask&5;const ee=C.parent,oe=V.cameras;P(V,ee);for(let z=0;z<oe.length;z++)P(oe[z],ee);oe.length===2?Z(V,T,w):V.projectionMatrix.copy(T.projectionMatrix),O(C,V,ee)};function O(C,F,k){k===null?C.matrix.copy(F.matrixWorld):(C.matrix.copy(k.matrixWorld),C.matrix.invert(),C.matrix.multiply(F.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(F.projectionMatrix),C.projectionMatrixInverse.copy(F.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=br*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(C){c=C,m!==null&&(m.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(C){return u[C]};let L=null;function b(C,F){if(d=F.getViewerPose(l||a),y=F,d!==null){const k=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ee=!1;k.length!==V.cameras.length&&(V.cameras.length=0,ee=!0);for(let D=0;D<k.length;D++){const ce=k[D];let re=null;if(p!==null)re=p.getViewport(ce);else{const ve=h.getViewSubImage(m,ce);re=ve.viewport,D===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let pe=B[D];pe===void 0&&(pe=new en,pe.layers.enable(D),pe.viewport=new Et,B[D]=pe),pe.matrix.fromArray(ce.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ce.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(re.x,re.y,re.width,re.height),D===0&&(V.matrix.copy(pe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ee===!0&&V.cameras.push(pe)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const D=h.getDepthInformation(k[0]);D&&D.isValid&&D.texture&&f.init(D,r.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<k.length;D++){const ce=k[D].camera;if(ce){let re=u[ce];re||(re=new xd,u[ce]=re);const pe=h.getCameraImage(ce);re.sourceTexture=pe}}}}for(let k=0;k<_.length;k++){const ee=M[k],oe=_[k];ee!==null&&oe!==void 0&&oe.update(ee,F,l||a)}L&&L(C,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),y=null}const E=new Sd;E.setAnimationLoop(b),this.setAnimationLoop=function(C){L=C},this.dispose=function(){}}}const ui=new zn,Lv=new _t;function Nv(n,e){function t(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function i(f,u){u.color.getRGB(f.fogColor.value,ld(n)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function r(f,u,g,x,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(f,u):u.isMeshToonMaterial?(s(f,u),h(f,u)):u.isMeshPhongMaterial?(s(f,u),d(f,u)):u.isMeshStandardMaterial?(s(f,u),m(f,u),u.isMeshPhysicalMaterial&&p(f,u,S)):u.isMeshMatcapMaterial?(s(f,u),y(f,u)):u.isMeshDepthMaterial?s(f,u):u.isMeshDistanceMaterial?(s(f,u),v(f,u)):u.isMeshNormalMaterial?s(f,u):u.isLineBasicMaterial?(a(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?c(f,u,g,x):u.isSpriteMaterial?l(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,t(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Ht&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,t(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Ht&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,t(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,t(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);const g=e.get(u),x=g.envMap,S=g.envMapRotation;x&&(f.envMap.value=x,ui.copy(S),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),f.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(ui)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,f.aoMapTransform))}function a(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function c(f,u,g,x){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*g,f.scale.value=x*.5,u.map&&(f.map.value=u.map,t(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function l(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function d(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function h(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function m(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function p(f,u,g){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=g.texture,f.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,u){u.matcap&&(f.matcap.value=u.matcap)}function v(f,u){const g=e.get(u).light;f.referencePosition.value.setFromMatrixPosition(g.matrixWorld),f.nearDistance.value=g.shadow.camera.near,f.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,x){const S=x.program;i.uniformBlockBinding(g,S)}function l(g,x){let S=r[g.id];S===void 0&&(y(g),S=d(g),r[g.id]=S,g.addEventListener("dispose",f));const _=x.program;i.updateUBOMapping(g,_);const M=e.render.frame;s[g.id]!==M&&(m(g),s[g.id]=M)}function d(g){const x=h();g.__bindingPointIndex=x;const S=n.createBuffer(),_=g.__size,M=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function h(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(g){const x=r[g.id],S=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,A=S.length;M<A;M++){const U=Array.isArray(S[M])?S[M]:[S[M]];for(let T=0,w=U.length;T<w;T++){const B=U[T];if(p(B,M,T,_)===!0){const V=B.__offset,H=Array.isArray(B.value)?B.value:[B.value];let X=0;for(let j=0;j<H.length;j++){const K=H[j],ie=v(K);typeof K=="number"||typeof K=="boolean"?(B.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,V+X,B.__data)):K.isMatrix3?(B.__data[0]=K.elements[0],B.__data[1]=K.elements[1],B.__data[2]=K.elements[2],B.__data[3]=0,B.__data[4]=K.elements[3],B.__data[5]=K.elements[4],B.__data[6]=K.elements[5],B.__data[7]=0,B.__data[8]=K.elements[6],B.__data[9]=K.elements[7],B.__data[10]=K.elements[8],B.__data[11]=0):(K.toArray(B.__data,X),X+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,x,S,_){const M=g.value,A=x+"_"+S;if(_[A]===void 0)return typeof M=="number"||typeof M=="boolean"?_[A]=M:_[A]=M.clone(),!0;{const U=_[A];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return _[A]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function y(g){const x=g.uniforms;let S=0;const _=16;for(let A=0,U=x.length;A<U;A++){const T=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,B=T.length;w<B;w++){const V=T[w],H=Array.isArray(V.value)?V.value:[V.value];for(let X=0,j=H.length;X<j;X++){const K=H[X],ie=v(K),$=S%_,fe=$%ie.boundary,Z=$+fe;S+=fe,Z!==0&&_-Z<ie.storage&&(S+=_-Z),V.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=ie.storage}}}const M=S%_;return M>0&&(S+=_-M),g.__size=S,g.__cache={},this}function v(g){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=48,x.storage=48):g.isMatrix4?(x.boundary=64,x.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),x}function f(g){const x=g.target;x.removeEventListener("dispose",f);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const g in r)n.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:c,update:l,dispose:u}}class Ov{constructor(e={}){const{canvas:t=_p(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const y=new Uint32Array(4),v=new Int32Array(4);let f=null,u=null;const g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let _=!1;this._outputColorSpace=Vt;let M=0,A=0,U=null,T=-1,w=null;const B=new Et,V=new Et;let H=null;const X=new ot(0);let j=0,K=t.width,ie=t.height,$=1,fe=null,Z=null;const P=new Et(0,0,K,ie),O=new Et(0,0,K,ie);let L=!1;const b=new gd;let E=!1,C=!1;const F=new _t,k=new Q,ee=new Et,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let z=!1;function W(){return U===null?$:1}let D=i;function ce(I,q){return t.getContext(I,q)}try{const I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tc}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const q="webgl2";if(D=ce(q,I),D===null)throw ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let re,pe,ve,Be,ye,be,ze,Ze,N,R,J,ae,de,se,Ue,xe,Ne,Fe,me,Re,ke,Oe,Ae,Xe;function G(){re=new X_(D),re.init(),Oe=new Cv(D,re),pe=new z_(D,re,e,Oe),ve=new wv(D,re),pe.reversedDepthBuffer&&m&&ve.buffers.depth.setReversed(!0),Be=new K_(D),ye=new pv,be=new Rv(D,re,ve,ye,pe,Oe,Be),ze=new H_(S),Ze=new q_(S),N=new nm(D),Ae=new B_(D,N),R=new j_(D,N,Be,Ae),J=new J_(D,R,N,Be),me=new Z_(D,pe,be),xe=new V_(ye),ae=new hv(S,ze,Ze,re,pe,Ae,xe),de=new Nv(S,ye),se=new gv,Ue=new Mv(re),Fe=new O_(S,ze,Ze,ve,J,p,c),Ne=new Av(S,J,pe),Xe=new Fv(D,Be,pe,ve),Re=new k_(D,re,Be),ke=new Y_(D,re,Be),Be.programs=ae.programs,S.capabilities=pe,S.extensions=re,S.properties=ye,S.renderLists=se,S.shadowMap=Ne,S.state=ve,S.info=Be}G();const ge=new Uv(S,D);this.xr=ge,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const I=re.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=re.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(I){I!==void 0&&($=I,this.setSize(K,ie,!1))},this.getSize=function(I){return I.set(K,ie)},this.setSize=function(I,q,te=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,ie=q,t.width=Math.floor(I*$),t.height=Math.floor(q*$),te===!0&&(t.style.width=I+"px",t.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(K*$,ie*$).floor()},this.setDrawingBufferSize=function(I,q,te){K=I,ie=q,$=te,t.width=Math.floor(I*te),t.height=Math.floor(q*te),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(P)},this.setViewport=function(I,q,te,ne){I.isVector4?P.set(I.x,I.y,I.z,I.w):P.set(I,q,te,ne),ve.viewport(B.copy(P).multiplyScalar($).round())},this.getScissor=function(I){return I.copy(O)},this.setScissor=function(I,q,te,ne){I.isVector4?O.set(I.x,I.y,I.z,I.w):O.set(I,q,te,ne),ve.scissor(V.copy(O).multiplyScalar($).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(I){ve.setScissorTest(L=I)},this.setOpaqueSort=function(I){fe=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,te=!0){let ne=0;if(I){let Y=!1;if(U!==null){const _e=U.texture.format;Y=_e===cc||_e===oc||_e===ac}if(Y){const _e=U.texture.type,Ce=_e===kn||_e===vi||_e===xr||_e===Sr||_e===ic||_e===rc,Le=Fe.getClearColor(),De=Fe.getClearAlpha(),Ge=Le.r,We=Le.g,Ve=Le.b;Ce?(y[0]=Ge,y[1]=We,y[2]=Ve,y[3]=De,D.clearBufferuiv(D.COLOR,0,y)):(v[0]=Ge,v[1]=We,v[2]=Ve,v[3]=De,D.clearBufferiv(D.COLOR,0,v))}else ne|=D.COLOR_BUFFER_BIT}q&&(ne|=D.DEPTH_BUFFER_BIT),te&&(ne|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Fe.dispose(),se.dispose(),Ue.dispose(),ye.dispose(),ze.dispose(),Ze.dispose(),J.dispose(),Ae.dispose(),Xe.dispose(),ae.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Kt),ge.removeEventListener("sessionend",ue),Me.stop()};function Ee(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const I=Be.autoReset,q=Ne.enabled,te=Ne.autoUpdate,ne=Ne.needsUpdate,Y=Ne.type;G(),Be.autoReset=I,Ne.enabled=q,Ne.autoUpdate=te,Ne.needsUpdate=ne,Ne.type=Y}function he(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function le(I){const q=I.target;q.removeEventListener("dispose",le),Ie(q)}function Ie(I){$e(I),ye.remove(I)}function $e(I){const q=ye.get(I).programs;q!==void 0&&(q.forEach(function(te){ae.releaseProgram(te)}),I.isShaderMaterial&&ae.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,te,ne,Y,_e){q===null&&(q=oe);const Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Le=Je(I,q,te,ne,Y);ve.setMaterial(ne,Ce);let De=te.index,Ge=1;if(ne.wireframe===!0){if(De=R.getWireframeAttribute(te),De===void 0)return;Ge=2}const We=te.drawRange,Ve=te.attributes.position;let nt=We.start*Ge,pt=(We.start+We.count)*Ge;_e!==null&&(nt=Math.max(nt,_e.start*Ge),pt=Math.min(pt,(_e.start+_e.count)*Ge)),De!==null?(nt=Math.max(nt,0),pt=Math.min(pt,De.count)):Ve!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,Ve.count));const Mt=pt-nt;if(Mt<0||Mt===1/0)return;Ae.setup(Y,ne,Le,te,De);let vt,gt=Re;if(De!==null&&(vt=N.get(De),gt=ke,gt.setIndex(vt)),Y.isMesh)ne.wireframe===!0?(ve.setLineWidth(ne.wireframeLinewidth*W()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(Y.isLine){let He=ne.linewidth;He===void 0&&(He=1),ve.setLineWidth(He*W()),Y.isLineSegments?gt.setMode(D.LINES):Y.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else Y.isPoints?gt.setMode(D.POINTS):Y.isSprite&&gt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const He=Y._multiDrawStarts,xt=Y._multiDrawCounts,lt=Y._multiDrawCount,Gt=De?N.get(De).bytesPerElement:1,Si=ye.get(ne).currentProgram.getUniforms();for(let $t=0;$t<lt;$t++)Si.setValue(D,"_gl_DrawID",$t),gt.render(He[$t]/Gt,xt[$t])}else if(Y.isInstancedMesh)gt.renderInstances(nt,Mt,Y.count);else if(te.isInstancedBufferGeometry){const He=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,xt=Math.min(te.instanceCount,He);gt.renderInstances(nt,Mt,xt)}else gt.render(nt,Mt)};function dt(I,q,te){I.transparent===!0&&I.side===vn&&I.forceSinglePass===!1?(I.side=Ht,I.needsUpdate=!0,At(I,q,te),I.side=Jn,I.needsUpdate=!0,At(I,q,te),I.side=vn):At(I,q,te)}this.compile=function(I,q,te=null){te===null&&(te=I),u=Ue.get(te),u.init(q),x.push(u),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),I!==te&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights();const ne=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _e=Y.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){const Le=_e[Ce];dt(Le,te,Y),ne.add(Le)}else dt(_e,te,Y),ne.add(_e)}),u=x.pop(),ne},this.compileAsync=function(I,q,te=null){const ne=this.compile(I,q,te);return new Promise(Y=>{function _e(){if(ne.forEach(function(Ce){ye.get(Ce).currentProgram.isReady()&&ne.delete(Ce)}),ne.size===0){Y(I);return}setTimeout(_e,10)}re.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let st=null;function Yt(I){st&&st(I)}function Kt(){Me.stop()}function ue(){Me.start()}const Me=new Sd;Me.setAnimationLoop(Yt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(I){st=I,ge.setAnimationLoop(I),I===null?Me.stop():Me.start()},ge.addEventListener("sessionstart",Kt),ge.addEventListener("sessionend",ue),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(q),q=ge.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,q,U),u=Ue.get(I,x.length),u.init(q),x.push(u),F.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),b.setFromProjectionMatrix(F,Mn,q.reversedDepth),C=this.localClippingEnabled,E=xe.init(this.clippingPlanes,C),f=se.get(I,g.length),f.init(),g.push(f),ge.enabled===!0&&ge.isPresenting===!0){const _e=S.xr.getDepthSensingMesh();_e!==null&&Se(_e,q,-1/0,S.sortObjects)}Se(I,q,0,S.sortObjects),f.finish(),S.sortObjects===!0&&f.sort(fe,Z),z=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,z&&Fe.addToRenderList(f,I),this.info.render.frame++,E===!0&&xe.beginShadows();const te=u.state.shadowsArray;Ne.render(te,I,q),E===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=f.opaque,Y=f.transmissive;if(u.setupLights(),q.isArrayCamera){const _e=q.cameras;if(Y.length>0)for(let Ce=0,Le=_e.length;Ce<Le;Ce++){const De=_e[Ce];je(ne,Y,I,De)}z&&Fe.render(I);for(let Ce=0,Le=_e.length;Ce<Le;Ce++){const De=_e[Ce];qe(f,I,De,De.viewport)}}else Y.length>0&&je(ne,Y,I,q),z&&Fe.render(I),qe(f,I,q);U!==null&&A===0&&(be.updateMultisampleRenderTarget(U),be.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(S,I,q),Ae.resetDefaultState(),T=-1,w=null,x.pop(),x.length>0?(u=x[x.length-1],E===!0&&xe.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?f=g[g.length-1]:f=null};function Se(I,q,te,ne){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||b.intersectsSprite(I)){ne&&ee.setFromMatrixPosition(I.matrixWorld).applyMatrix4(F);const Ce=J.update(I),Le=I.material;Le.visible&&f.push(I,Ce,Le,te,ee.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||b.intersectsObject(I))){const Ce=J.update(I),Le=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ee.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ee.copy(Ce.boundingSphere.center)),ee.applyMatrix4(I.matrixWorld).applyMatrix4(F)),Array.isArray(Le)){const De=Ce.groups;for(let Ge=0,We=De.length;Ge<We;Ge++){const Ve=De[Ge],nt=Le[Ve.materialIndex];nt&&nt.visible&&f.push(I,Ce,nt,te,ee.z,Ve)}}else Le.visible&&f.push(I,Ce,Le,te,ee.z,null)}}const _e=I.children;for(let Ce=0,Le=_e.length;Ce<Le;Ce++)Se(_e[Ce],q,te,ne)}function qe(I,q,te,ne){const Y=I.opaque,_e=I.transmissive,Ce=I.transparent;u.setupLightsView(te),E===!0&&xe.setGlobalState(S.clippingPlanes,te),ne&&ve.viewport(B.copy(ne)),Y.length>0&&at(Y,q,te),_e.length>0&&at(_e,q,te),Ce.length>0&&at(Ce,q,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function je(I,q,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ne.id]===void 0&&(u.state.transmissionRenderTarget[ne.id]=new yi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?wr:kn,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const _e=u.state.transmissionRenderTarget[ne.id],Ce=ne.viewport||B;_e.setSize(Ce.z*S.transmissionResolutionScale,Ce.w*S.transmissionResolutionScale);const Le=S.getRenderTarget(),De=S.getActiveCubeFace(),Ge=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(X),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),z&&Fe.render(te);const We=S.toneMapping;S.toneMapping=Zn;const Ve=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),u.setupLightsView(ne),E===!0&&xe.setGlobalState(S.clippingPlanes,ne),at(I,te,ne),be.updateMultisampleRenderTarget(_e),be.updateRenderTargetMipmap(_e),re.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,Mt=q.length;pt<Mt;pt++){const vt=q[pt],gt=vt.object,He=vt.geometry,xt=vt.material,lt=vt.group;if(xt.side===vn&&gt.layers.test(ne.layers)){const Gt=xt.side;xt.side=Ht,xt.needsUpdate=!0,et(gt,te,ne,He,xt,lt),xt.side=Gt,xt.needsUpdate=!0,nt=!0}}nt===!0&&(be.updateMultisampleRenderTarget(_e),be.updateRenderTargetMipmap(_e))}S.setRenderTarget(Le,De,Ge),S.setClearColor(X,j),Ve!==void 0&&(ne.viewport=Ve),S.toneMapping=We}function at(I,q,te){const ne=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,_e=I.length;Y<_e;Y++){const Ce=I[Y],Le=Ce.object,De=Ce.geometry,Ge=Ce.group;let We=Ce.material;We.allowOverride===!0&&ne!==null&&(We=ne),Le.layers.test(te.layers)&&et(Le,q,te,De,We,Ge)}}function et(I,q,te,ne,Y,_e){I.onBeforeRender(S,q,te,ne,Y,_e),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(S,q,te,ne,I,_e),Y.transparent===!0&&Y.side===vn&&Y.forceSinglePass===!1?(Y.side=Ht,Y.needsUpdate=!0,S.renderBufferDirect(te,q,ne,Y,I,_e),Y.side=Jn,Y.needsUpdate=!0,S.renderBufferDirect(te,q,ne,Y,I,_e),Y.side=vn):S.renderBufferDirect(te,q,ne,Y,I,_e),I.onAfterRender(S,q,te,ne,Y,_e)}function At(I,q,te){q.isScene!==!0&&(q=oe);const ne=ye.get(I),Y=u.state.lights,_e=u.state.shadowsArray,Ce=Y.state.version,Le=ae.getParameters(I,Y.state,_e,q,te),De=ae.getProgramCacheKey(Le);let Ge=ne.programs;ne.environment=I.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(I.isMeshStandardMaterial?Ze:ze).get(I.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Ge===void 0&&(I.addEventListener("dispose",le),Ge=new Map,ne.programs=Ge);let We=Ge.get(De);if(We!==void 0){if(ne.currentProgram===We&&ne.lightsStateVersion===Ce)return Vn(I,Le),We}else Le.uniforms=ae.getUniforms(I),I.onBeforeCompile(Le,S),We=ae.acquireProgram(Le,De),Ge.set(De,We),ne.uniforms=Le.uniforms;const Ve=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=xe.uniform),Vn(I,Le),ne.needsLights=gn(I),ne.lightsStateVersion=Ce,ne.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.lightProbe.value=Y.state.probe,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.directionalShadowMap.value=Y.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotShadowMap.value=Y.state.spotShadowMap,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMap.value=Y.state.pointShadowMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=We,ne.uniformsList=null,We}function sn(I){if(I.uniformsList===null){const q=I.currentProgram.getUniforms();I.uniformsList=Xs.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Vn(I,q){const te=ye.get(I);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function Je(I,q,te,ne,Y){q.isScene!==!0&&(q=oe),be.resetTextureUnits();const _e=q.fog,Ce=ne.isMeshStandardMaterial?q.environment:null,Le=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Yi,De=(ne.isMeshStandardMaterial?Ze:ze).get(ne.envMap||Ce),Ge=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,We=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ve=!!te.morphAttributes.position,nt=!!te.morphAttributes.normal,pt=!!te.morphAttributes.color;let Mt=Zn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=S.toneMapping);const vt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gt=vt!==void 0?vt.length:0,He=ye.get(ne),xt=u.state.lights;if(E===!0&&(C===!0||I!==w)){const Nt=I===w&&ne.id===T;xe.setState(ne,I,Nt)}let lt=!1;ne.version===He.__version?(He.needsLights&&He.lightsStateVersion!==xt.state.version||He.outputColorSpace!==Le||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==De||ne.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==xe.numPlanes||He.numIntersection!==xe.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==We||He.morphTargets!==Ve||He.morphNormals!==nt||He.morphColors!==pt||He.toneMapping!==Mt||He.morphTargetsCount!==gt)&&(lt=!0):(lt=!0,He.__version=ne.version);let Gt=He.currentProgram;lt===!0&&(Gt=At(ne,q,Y));let Si=!1,$t=!1,nr=!1;const St=Gt.getUniforms(),Zt=He.uniforms;if(ve.useProgram(Gt.program)&&(Si=!0,$t=!0,nr=!0),ne.id!==T&&(T=ne.id,$t=!0),Si||w!==I){ve.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",I.projectionMatrix),St.setValue(D,"viewMatrix",I.matrixWorldInverse);const zt=St.map.cameraPosition;zt!==void 0&&zt.setValue(D,k.setFromMatrixPosition(I.matrixWorld)),pe.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&St.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,$t=!0,nr=!0)}if(Y.isSkinnedMesh){St.setOptional(D,Y,"bindMatrix"),St.setOptional(D,Y,"bindMatrixInverse");const Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),St.setValue(D,"boneTexture",Nt.boneTexture,be))}Y.isBatchedMesh&&(St.setOptional(D,Y,"batchingTexture"),St.setValue(D,"batchingTexture",Y._matricesTexture,be),St.setOptional(D,Y,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",Y._indirectTexture,be),St.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",Y._colorsTexture,be));const Jt=te.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&me.update(Y,te,Gt),($t||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,St.setValue(D,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Zt.envMap.value=De,Zt.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(Zt.envMapIntensity.value=q.environmentIntensity),$t&&(St.setValue(D,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&En(Zt,nr),_e&&ne.fog===!0&&de.refreshFogUniforms(Zt,_e),de.refreshMaterialUniforms(Zt,ne,$,ie,u.state.transmissionRenderTarget[I.id]),Xs.upload(D,sn(He),Zt,be)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Xs.upload(D,sn(He),Zt,be),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&St.setValue(D,"center",Y.center),St.setValue(D,"modelViewMatrix",Y.modelViewMatrix),St.setValue(D,"normalMatrix",Y.normalMatrix),St.setValue(D,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Nt=ne.uniformsGroups;for(let zt=0,ha=Nt.length;zt<ha;zt++){const ti=Nt[zt];Xe.update(ti,Gt),Xe.bind(ti,Gt)}}return Gt}function En(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function gn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,q,te){const ne=ye.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ye.get(I.texture).__webglTexture=q,ye.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){const te=ye.get(I);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0};const bn=D.createFramebuffer();this.setRenderTarget=function(I,q=0,te=0){U=I,M=q,A=te;let ne=!0,Y=null,_e=!1,Ce=!1;if(I){const De=ye.get(I);if(De.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),ne=!1;else if(De.__webglFramebuffer===void 0)be.setupRenderTarget(I);else if(De.__hasExternalTextures)be.rebindTextures(I,ye.get(I.texture).__webglTexture,ye.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ve=I.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&ye.has(Ve)&&(I.width!==Ve.image.width||I.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(I)}}const Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ce=!0);const We=ye.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(We[q])?Y=We[q][te]:Y=We[q],_e=!0):I.samples>0&&be.useMultisampledRTT(I)===!1?Y=ye.get(I).__webglMultisampledFramebuffer:Array.isArray(We)?Y=We[te]:Y=We,B.copy(I.viewport),V.copy(I.scissor),H=I.scissorTest}else B.copy(P).multiplyScalar($).floor(),V.copy(O).multiplyScalar($).floor(),H=L;if(te!==0&&(Y=bn),ve.bindFramebuffer(D.FRAMEBUFFER,Y)&&ne&&ve.drawBuffers(I,Y),ve.viewport(B),ve.scissor(V),ve.setScissorTest(H),_e){const De=ye.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,De.__webglTexture,te)}else if(Ce){const De=q;for(let Ge=0;Ge<I.textures.length;Ge++){const We=ye.get(I.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,We.__webglTexture,te,De)}}else if(I!==null&&te!==0){const De=ye.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,te)}T=-1},this.readRenderTargetPixels=function(I,q,te,ne,Y,_e,Ce,Le=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ye.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){ve.bindFramebuffer(D.FRAMEBUFFER,De);try{const Ge=I.textures[Le],We=Ge.format,Ve=Ge.type;if(!pe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-ne&&te>=0&&te<=I.height-Y&&(I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(q,te,ne,Y,Oe.convert(We),Oe.convert(Ve),_e))}finally{const Ge=U!==null?ye.get(U).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(I,q,te,ne,Y,_e,Ce,Le=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ye.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(q>=0&&q<=I.width-ne&&te>=0&&te<=I.height-Y){ve.bindFramebuffer(D.FRAMEBUFFER,De);const Ge=I.textures[Le],We=Ge.format,Ve=Ge.type;if(!pe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(q,te,ne,Y,Oe.convert(We),Oe.convert(Ve),0);const pt=U!==null?ye.get(U).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,pt);const Mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vp(D,Mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(nt),D.deleteSync(Mt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,te=0){const ne=Math.pow(2,-te),Y=Math.floor(I.image.width*ne),_e=Math.floor(I.image.height*ne),Ce=q!==null?q.x:0,Le=q!==null?q.y:0;be.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,Ce,Le,Y,_e),ve.unbindTexture()};const an=D.createFramebuffer(),Pr=D.createFramebuffer();this.copyTextureToTexture=function(I,q,te=null,ne=null,Y=0,_e=null){_e===null&&(Y!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Y,Y=0):_e=0);let Ce,Le,De,Ge,We,Ve,nt,pt,Mt;const vt=I.isCompressedTexture?I.mipmaps[_e]:I.image;if(te!==null)Ce=te.max.x-te.min.x,Le=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,We=te.min.y,Ve=te.isBox3?te.min.z:0;else{const Jt=Math.pow(2,-Y);Ce=Math.floor(vt.width*Jt),Le=Math.floor(vt.height*Jt),I.isDataArrayTexture?De=vt.depth:I.isData3DTexture?De=Math.floor(vt.depth*Jt):De=1,Ge=0,We=0,Ve=0}ne!==null?(nt=ne.x,pt=ne.y,Mt=ne.z):(nt=0,pt=0,Mt=0);const gt=Oe.convert(q.format),He=Oe.convert(q.type);let xt;q.isData3DTexture?(be.setTexture3D(q,0),xt=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(be.setTexture2DArray(q,0),xt=D.TEXTURE_2D_ARRAY):(be.setTexture2D(q,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);const lt=D.getParameter(D.UNPACK_ROW_LENGTH),Gt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Si=D.getParameter(D.UNPACK_SKIP_PIXELS),$t=D.getParameter(D.UNPACK_SKIP_ROWS),nr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const St=I.isDataArrayTexture||I.isData3DTexture,Zt=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){const Jt=ye.get(I),Nt=ye.get(q),zt=ye.get(Jt.__renderTarget),ha=ye.get(Nt.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,zt.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let ti=0;ti<De;ti++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(I).__webglTexture,Y,Ve+ti),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(q).__webglTexture,_e,Mt+ti)),D.blitFramebuffer(Ge,We,Ce,Le,nt,pt,Ce,Le,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||ye.has(I)){const Jt=ye.get(I),Nt=ye.get(q);ve.bindFramebuffer(D.READ_FRAMEBUFFER,an),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pr);for(let zt=0;zt<De;zt++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,Y,Ve+zt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,Y),Zt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,_e,Mt+zt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,_e),Y!==0?D.blitFramebuffer(Ge,We,Ce,Le,nt,pt,Ce,Le,D.COLOR_BUFFER_BIT,D.NEAREST):Zt?D.copyTexSubImage3D(xt,_e,nt,pt,Mt+zt,Ge,We,Ce,Le):D.copyTexSubImage2D(xt,_e,nt,pt,Ge,We,Ce,Le);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zt?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(xt,_e,nt,pt,Mt,Ce,Le,De,gt,He,vt.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,_e,nt,pt,Mt,Ce,Le,De,gt,vt.data):D.texSubImage3D(xt,_e,nt,pt,Mt,Ce,Le,De,gt,He,vt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,nt,pt,Ce,Le,gt,He,vt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,nt,pt,vt.width,vt.height,gt,vt.data):D.texSubImage2D(D.TEXTURE_2D,_e,nt,pt,Ce,Le,gt,He,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Si),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nr),_e===0&&q.generateMipmaps&&D.generateMipmap(xt),ve.unbindTexture()},this.initRenderTarget=function(I){ye.get(I).__webglFramebuffer===void 0&&be.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?be.setTextureCube(I,0):I.isData3DTexture?be.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?be.setTexture2DArray(I,0):be.setTexture2D(I,0),ve.unbindTexture()},this.resetState=function(){M=0,A=0,U=null,ve.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class Zo{vertices=[];colors=[];tint=new ot;face(e,t,i,r,s){this.tint.setHex(e),this.vertices.push(...t,...i,...r,...t,...r,...s);for(let a=0;a<6;a++)this.colors.push(this.tint.r,this.tint.g,this.tint.b)}box(e,t,i,r,s,a,o){const c=t-s/2,l=t+s/2,d=i+a/2,h=i-a/2,m=r-o/2,p=r+o/2;this.face(e,[c,h,p],[l,h,p],[l,d,p],[c,d,p]),this.face(e,[c,h,m],[l,h,m],[l,d,m],[c,d,m]),this.face(e,[c,d,m],[l,d,m],[l,d,p],[c,d,p]),this.face(e,[c,h,m],[l,h,m],[l,h,p],[c,h,p]);for(const y of[c,l])this.face(e,[y,h,m],[y,h,p],[y,d,p],[y,d,m])}mesh(){const e=new mn;return e.setAttribute("position",new rn(this.vertices,3)),e.setAttribute("color",new rn(this.colors,3)),new Tt(e,new Nn({vertexColors:!0,side:vn}))}}function Uu(n,e=!1){const t=new Zo,i=395547,r=6318222,s=e?5570559:16757303,a=c=>new ot(n).multiplyScalar(c).getHex(),o=[[-1.92,.85,.46],[-1.56,.98,.63],[-1.14,1,.72],[-.65,.95,.69],[.48,.96,.71],[1.1,1.04,.79],[1.62,1,.77],[1.81,.94,.68]];for(const c of[-1,1]){const l=([h,m,p])=>[[0,p,h],[c*m*.74,p,h],[c*m*.95,p+.035,h],[c*m,p-.08,h],[c*m,.34,h],[c*m*.93,.16,h],[0,.16,h]],d=[n,a(.72),a(1.6),a(.32),i,i];for(let h=1;h<o.length;h++){const m=l(o[h-1]),p=l(o[h]);d.forEach((y,v)=>t.face(y,m[v],m[v+1],p[v+1],p[v]))}if(t.face(1647428,[c*.83,.65,-.95],[c*.61,1.16,-.24],[c*.59,1.14,.5],[c*.83,.71,1.18]),t.face(n,[c*.59,1.14,.5],[c*.68,1.13,.48],[c*.89,.77,1.27],[c*.73,.77,1.27]),e){const h=c*.055,m=c*.195;t.face(i,[h,1.177,-.25],[m,1.177,-.25],[m,1.157,.51],[h,1.157,.51]),t.face(i,[h,.795,1.22],[m,.795,1.22],[m,.775,1.62],[h,.775,1.62]),t.face(i,[h,.775,1.62],[m,.775,1.62],[m,.685,1.81],[h,.685,1.81])}t.box(i,c*.96,.74,-.69,.23,.09,.17),t.box(s,c*.98,.19,0,.055,.042,1.92);for(const h of[-1.18,1.17]){const m=(p,y,v)=>[c*v,.35+Math.sin(p*Math.PI/8)*y,h+Math.cos(p*Math.PI/8)*y];for(let p=0;p<16;p++)t.face(i,m(p,.35,.77),m(p,.35,1.055),m(p+1,.35,1.055),m(p+1,.35,.77)),t.face(i,m(p,.35,1.055),m(p+1,.35,1.055),m(p+1,0,1.055),m(p,0,1.055)),t.face(p%2?r:2500671,m(p,.24,1.06),m(p+1,.24,1.06),m(p+1,.08,1.06),m(p,.08,1.06))}t.box(15794175,c*.58,.42,-1.935,.49,.075,.04),t.box(i,c*.62,.87,1.53,.062,.32,.13),t.box(n,c*.967,1.03,1.54,.055,.16,.32),t.box(16716358,c*.63,.553,1.835,.55,.123,.034),t.box(16765642,c*.63,.575,1.858,.49,.038,.02),t.box(16720989,c*.865,.49,1.853,.06,.15,.018),t.box(r,c*.705,.236,1.84,.265,.134,.05),t.box(i,c*.705,.236,1.87,.23,.106,.02),t.box(s,c*.705,.236,1.89,.19,.044,.02);for(const h of[.2,.42])t.box(2566726,c*h,.2,1.84,.035,.16,.12)}t.face(4280963,[-.84,.67,-1],[.84,.67,-1],[.61,1.16,-.24],[-.61,1.16,-.24]),t.face(n,[-.65,1.17,-.25],[.65,1.17,-.25],[.65,1.15,.51],[-.65,1.15,.51]),t.face(1054004,[-.6,1.15,.51],[.6,1.15,.51],[.74,.77,1.32],[-.74,.77,1.32]);for(let c=0;c<5;c++)t.box(3425897,0,1.122-c*.07,.59+c*.15,1.2+c*.05,.02,.04);return t.box(i,0,.31,-1.91,1.68,.31,.03),t.box(i,0,.415,1.805,1.85,.51,.038),t.box(a(.56),0,.38,1.832,1.86,.078,.03),t.box(16717641,0,.57,1.84,1.63,.029,.02),t.box(i,0,1.028,1.54,1.95,.066,.236),t.box(s,0,1.047,1.665,1.91,.024,.016),t.box(s,0,.454,1.86,.18,.042,.02),t.mesh()}function Cr(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new vd(i);return r.colorSpace=Vt,r}function ua(){let n=71;return()=>(n=n*16807%2147483647)/2147483647}function Bv(){const n=ua();return Cr(1536,1024,e=>{const t=e.createLinearGradient(0,0,0,500);t.addColorStop(0,"#080c2d"),t.addColorStop(.52,"#493283"),t.addColorStop(.76,"#e660ad"),t.addColorStop(1,"#ffaf87"),e.fillStyle=t,e.fillRect(0,0,1536,1024);for(let r=0;r<500;r++)e.fillStyle="#cbeaff99",e.fillRect(n()*1536,n()*325,2,2);e.save(),e.beginPath(),e.arc(768,313,102,0,Math.PI*2),e.shadowBlur=70,e.shadowColor="#ff9062",e.fillStyle="#ff926b",e.fill(),e.clip();const i=e.createLinearGradient(0,211,0,415);i.addColorStop(0,"#fffbc4"),i.addColorStop(1,"#ff588f"),e.fillStyle=i,e.fillRect(660,200,220,220),e.fillStyle="#df5da2";for(let r=0;r<8;r++)e.fillRect(660,309+r*14,220,r+1);e.restore();for(let r=0;r<3;r++)for(let s=0;s<1536;s+=12+n()*27){const a=385+r*45-n()*(65+Math.abs(s-768)*.34);e.fillStyle=["#87468b","#503478","#28235a"][r],e.fillRect(s,a,41,570-a),e.fillRect(s+5,a-18,2,30),e.fillStyle="#ffadcd",e.fillRect(s+5,a-18,2,3);for(let o=a+6;o<460;o+=7)n()>.45&&e.fillRect(s+3,o,14,2)}})}function kv(){const n=ua(),e=Cr(1024,1024,t=>{const i=t.createLinearGradient(0,0,1024,0);for(const[r,s]of["#277ab1","#19325e","#121934","#292344","#191835","#32204f","#361f54","#973e85"].entries())i.addColorStop(r/7,s);t.fillStyle=i,t.fillRect(0,0,1024,1024);for(let r=0;r<22e3;r++)t.fillStyle=n()>.47?"#02071c38":"#adbfff15",t.fillRect(n()*1024,n()*1024,n()*6,n()*14);for(const r of[24,1e3]){t.fillStyle="#e2fcff",t.fillRect(r-3,0,6,1024),t.fillStyle=r<512?"#19faff":"#ff50ce";for(let s=0;s<1024;s+=64)t.fillRect(r-9,s,18,36)}for(const r of[277,512,747]){t.fillStyle="#acd1ff";for(let s=0;s<1024;s+=512)t.fillRect(r-4,s,8,180)}t.fillStyle="#070c2244";for(let r=0;r<1024;r+=256)t.fillRect(0,r,1024,3)});return e.wrapT=Zs,e.repeat.y=10,e.anisotropy=4,e}function zv(n){const e=ua();return Cr(256,512,t=>{t.fillStyle=n?"#193464":"#101431",t.fillRect(0,0,256,512);for(let i=4;i<512;i+=16){t.fillStyle=n?"#224c70":"#1e2143",t.fillRect(0,i,256,12);for(let r=4;r<256;r+=16){const s=e();t.fillStyle=n?s>.68?"#ffe3a1":s>.28?"#59efff":"#23658b":s>.94?"#ab98ff":s>.8?"#3972a4":"#101632",t.fillRect(r,i+2,11,7)}}for(let i=0;i<256;i+=64)t.fillStyle="#0a102b",t.fillRect(i,0,4,512)})}function Td(){return Cr(128,128,n=>{const e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffff88"),e.addColorStop(1,"#ffffff00"),n.fillStyle=e,n.fillRect(0,0,128,128)})}function Vv(n){const e=ua(),t=Bv();n.background=t,n.fog=new dc(9917344,14,126);const i=kv(),r=new Tt(new Bn(16,160),new Nn({map:i}));r.rotation.x=-Math.PI/2,r.position.z=-66,n.add(r);const s=[!1,!0].map(v=>new Nn({map:zv(v)})),a=new er,o=new Bn(4.1,1.56),c=["NOVA","APEX","SYNC","VOLT"].map((v,f)=>new Nn({map:Cr(512,192,u=>{const g=f%2?"#ff59c6":"#35faff";u.fillStyle="#0a0d26",u.fillRect(0,0,512,192),u.strokeStyle=g,u.lineWidth=10,u.strokeRect(5,5,502,182),u.fillStyle="#fff",u.shadowBlur=22,u.shadowColor=g,u.font="italic 1000 122px Arial",u.textAlign="center",u.fillText(v,256,140)})})),l=Td(),d=[49151,16722075,3276729].map(v=>new Nn({color:v,map:l,transparent:!0,blending:Ks,depthWrite:!1,opacity:.65})),h=new Bn(7,17),m=s.map(v=>{const f=new md(a,v,32);return f.frustumCulled=!1,f.instanceMatrix.setUsage(ep),n.add(f),f}),p=new _t,y=Array.from({length:8},(v,f)=>{const u=new gr,g=new Zo,x=new Zo,S=[],_=[];for(const A of[-1,1]){const U=A<0?2554623:16728249;for(let B=0;B<2;B++){const V=6+e()*22,H=A*(13+e()*3),X=B*9-4.5;S.push(new _t().makeScale(8,V,8.4).setPosition(H,V/2,X)),g.box(1119026,H,V+.45,X,5,.9,5),g.box(U,H,V,X,8.1,.12,8.5),g.box(U,H-A*4.03,V/2,X+4.1,.09,V,.09),g.box(2630739,H+A*7,12,X,7,24+e()*20,8),x.box(16764276,H-A*4.08,3,X,.12,.22,8.5),x.box(5373919,H,4,X,8.25,.15,8.55)}const T=new Tt(o,c[(f*2+(A>0?1:0))%4]);T.position.set(A*9.8,4.8+f%3,1),T.rotation.y=-A*.7,u.add(T),g.box(1120565,A*8.25,.39,0,.75,.78,18),g.box(U,A*7.86,.64,0,.06,.095,18),g.box(5858184,A*7.86,.17,0,.06,.06,18);for(let B=-8;B<=8;B+=2)g.box(8432867,A*7.83,.4,B,.06,.12,.55);g.box(529454,A*8.25,3,5,.21,6,.24),g.box(1515590,A*7.22,6,5,2.28,.18,.32),g.box(15138815,A*7.05,5.91,5,1.95,.08,.33),g.box(U,A*8.12,3.6,5,.055,4.7,.12),x.box(6619100,A*7.81,.81,0,.11,.14,18),x.box(16771735,A*7.9,3,-4,.16,6,.16);for(const B of[-6,-4,-2])for(const V of[1.24,1.68]){const H=V<1.5?.22:-.22;g.face(U,[A*7.92,V,B],[A*7.92,V+H,B-.7],[A*7.92,V+H,B-.35],[A*7.92,V,B+.35])}const w=new Tt(h,d[A<0?0:1]);w.rotation.x=-Math.PI/2,w.position.set(A*6.3,.012,0),_.push(w),u.add(w)}const M=x.mesh();return M.visible=!1,u.add(g.mesh(),M),u.position.z=-18*f,n.add(u),{group:u,lights:M,buildings:S,reflections:_}});return{resize(v){t.repeat.set(Math.min(1,v/1.5),Math.min(1,1.5/v)),t.offset.set((1-t.repeat.x)/2,(1-t.repeat.y)*.62)},update(v,f){i.offset.y=v/16;for(const u of m)u.count=0;y.forEach(({group:u,lights:g,buildings:x,reflections:S},_)=>{u.position.z=18-(18+_*18-v%144+144)%144;const M=_*5%8/8<f,A=m[M?1:0];for(const U of x)p.copy(U),p.elements[14]+=u.position.z,A.setMatrixAt(A.count++,p);g.visible!==M&&(g.visible=M,S.forEach((U,T)=>{U.material=d[M?2:T]}))});for(const u of m)u.instanceMatrix.needsUpdate=!0},materials:[...s,...d,...c]}}function no(n,e,t){const i=Math.min(240,55+n*2);return t?i*.22:i+(e?90:0)}function Hv(n,e){const t=document.createElement("canvas");t.width=512,t.height=128;const i=t.getContext("2d");i&&(i.fillStyle="#07101c",i.fillRect(0,0,t.width,t.height),i.strokeStyle=e,i.lineWidth=8,i.strokeRect(4,4,t.width-8,t.height-8),i.fillStyle="#ffffff",i.font="800 54px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,t.width/2,t.height/2));const r=new vd(t);r.colorSpace=Vt;const s=new fd({map:r,transparent:!0,depthWrite:!1}),a=new pd(s);return a.scale.set(1.86,.465,1),a.position.y=1.87,a}function Gv(n,e,t=0){const i=document.createElement("canvas");i.className="td-game__scene",i.setAttribute("aria-hidden","true"),i.tabIndex=-1,n.append(i);const r=document.createElement("p");r.className="td-game__scene-fallback",r.textContent="3D track unavailable. Keyboard play remains available.",r.hidden=!0,n.append(r);let s;try{s=new Ov({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return i.hidden=!0,r.hidden=!1,null}s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),s.setClearColor(528671,1);const a=new Gp,o=Vv(a),c=new en(52,1,.1,165);c.position.set(0,2.55,7.4),c.rotation.x=-.115;const l=new Tt(new Bn(.14,55),new Nn);l.rotation.x=-Math.PI/2,l.visible=!1,a.add(l);const d=Td();function h(j,K,ie){const $=new Tt(new Bn(K,ie),new Nn({map:d,color:j,transparent:!0,depthWrite:!1,blending:Ks}));return $.rotation.x=-Math.PI/2,$.position.y=.018,$}const m=e.map((j,K)=>{const ie=[16729223,16759846,11238655,10354486][K],$=Uu(ie),fe=Hv(j.label,"#"+ie.toString(16));return $.position.set((K-1.5)*3.55,0,-8-K%2*4),$.add(fe,h(ie,3,6)),a.add($),$}),p=Uu(1435135,!0),y=h(57343,3.9,5.6);p.add(y),a.add(p);const v=[-1,1].map(j=>{const K=h(16713293,1.4,3.7);K.position.set(j*.68,.025,1.82);const ie=h(3338239,.76,5);return ie.position.set(j*.705,.23,3.21),ie.visible=!1,p.add(K,ie),ie}),f=[];for(let j=0;j<48;j++){const K=(j%2?1:-1)*(3.4+j%11*.39),ie=-(j*13%37),$=.09+j%7*.31;f.push(K,$,ie,K,$,ie+2.6)}const u=new mn;u.setAttribute("position",new rn(f,3));const g=new Kp(u,new _d({color:8583935,transparent:!0}));g.material.opacity=0,a.add(g);let x=t,S=x,_=0,M=null,A=null,U=0,T=0,w=15,B=!1;o.update(_,x);const V=new rt,H=()=>{const j=n.clientWidth,K=n.clientHeight;!j||!K||(s.getSize(V),(j!==V.x||K!==V.y)&&s.setSize(j,K,!1),c.aspect=j/K,o.resize(c.aspect),c.updateProjectionMatrix(),s.render(a,c))},X=new ResizeObserver(H);return X.observe(n),{frame(j,K,ie,$,fe){const Z=performance.now(),P=fe.stalled?16717120:57343;if(!K&&B&&x===S&&y.material.color.getHex()===P)return;B=!K;const O=A===null?0:Nl.clamp((j-A)/1e3,0,.06);A=j;const L=1-Math.exp(-O*7);if(K){U+=(Number(fe.nitro&&!fe.stalled)-U)*L,T+=(Number(fe.drifting)-T)*L,w+=(ie/3.6-w)*L,_+=w*O,x=Math.min(S,x+O*.48);const E=Math.sin(_*.032),C=M?M==="bold"?1.15:-1.15:0;p.position.x+=(C+E*.56+T*.85-p.position.x)*L,p.rotation.y=T*.46-Math.cos(_*.032)*.055,p.rotation.z=T*.065,c.position.x+=(p.position.x*.68-T*.65-c.position.x)*L*.58,c.position.y=2.55-U*.28+T*.18,c.position.z=7.4+U*.36,c.rotation.z=-T*.036}else x=S,U=T=0,p.position.x=0,p.rotation.set(0,0,0),c.position.set(0,2.55,7.4),c.rotation.z=0;const b=52+U*7;return Math.abs(c.fov-b)>.04&&(c.fov=b,c.updateProjectionMatrix()),o.update(_,x),v.forEach(E=>{E.visible=U>.05,E.material.opacity=U}),g.visible=U>.04||T>.04,g.position.z=_%5,g.material.opacity=U*.62+T*.25,y.material.color.setHex(P),m.forEach((E,C)=>{const F=($[C]??0)-fe.progress,k=-8-C%2*4-Nl.clamp(F*24,-4,12);K&&(E.position.z+=(k-E.position.z)*L)}),s.render(a,c),performance.now()-Z},render(){A=null,o.update(_,x),H()},restoreCity(j,K){S=j,K||(x=S),o.update(_,x)},setRouteChoice(j){M=j,l.visible=!!j,l.position.set(j==="safe"?-2.5:2.5,.03,-28),l.material.color.setHex(j==="safe"?6549968:16753231)},dispose(){X.disconnect();const j=new Set(o.materials),K=new Set,ie=new Set;a.traverse($=>{$ instanceof md&&$.dispose(),($ instanceof Tt||$ instanceof Yo)&&K.add($.geometry),($ instanceof Tt||$ instanceof Yo||$ instanceof pd)&&j.add($.material)});for(const $ of j)"map"in $&&$.map instanceof Pt&&ie.add($.map),$.dispose();a.background instanceof Pt&&ie.add(a.background),ie.forEach($=>$.dispose()),K.forEach($=>$.dispose()),s.dispose(),i.remove(),r.remove()}}}const $v=`
.td-game {
  --td-bg:#08111f;--td-panel:#111e31;--td-panel-2:#172840;--td-ink:#f3f7ff;
  --td-muted:#bdcbe0;--td-accent:#63f1d0;--td-accent-ink:#071b18;--td-line:#3a4e68;
  --td-warn:#ffe082;--td-danger:#ff8996;
  color:var(--td-ink);background:var(--td-bg);color-scheme:dark;
  border-radius:1rem;padding:clamp(.85rem,2.5vw,1.5rem);
  font:400 1rem/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif
}
.td-game[data-contrast="true"]{--td-bg:#000;--td-panel:#000;--td-panel-2:#101010;--td-ink:#fff;--td-muted:#fff;--td-accent:#ff0;--td-accent-ink:#000;--td-line:#fff;--td-warn:#ff0;--td-danger:#ff9b9b}
.td-game,.td-game *{box-sizing:border-box}
.td-game__shell{max-width:78rem;margin:auto}
.td-game__header,.td-game__row,.td-game__stats,.td-game__actions{display:flex;align-items:center;gap:.7rem;flex-wrap:wrap}
.td-game__header{justify-content:space-between;margin-bottom:.85rem}
.td-game__eyebrow{color:var(--td-accent);font-size:.78em;font-weight:850;letter-spacing:.14em;text-transform:uppercase}
.td-game__title{margin:.1rem 0 0;font-size:1.55em;line-height:1.12}
.td-game__badge,.td-game__tag{border:1px solid var(--td-line);border-radius:99px;padding:.28rem .65rem;color:var(--td-muted);font-size:.82em}
.td-game__layout{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(18rem,.9fr);gap:.9rem}
.td-game__scene-wrap{position:relative;min-height:22rem;overflow:hidden;border:1px solid var(--td-line);border-radius:.85rem;background:#08111f}
.td-game__scene{display:block;width:100%;height:100%;min-height:22rem}
.td-game__scene-fallback{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:1.2rem;color:var(--td-muted);background:linear-gradient(#0e2036,#101a2b)}
.td-game__scene-fallback[hidden]{display:none}
.td-game__panel{min-width:0;border:1px solid var(--td-line);border-radius:.85rem;background:var(--td-panel);padding:1rem}
.td-game__panel h2,.td-game__panel h3{margin:0 0 .55rem}
.td-game__panel p{color:var(--td-muted);margin:.35rem 0 .7rem}
.td-game__stats{margin:.7rem 0}
.td-game__stat{flex:1 1 5.3rem;min-width:5.3rem;background:var(--td-panel-2);border-radius:.55rem;padding:.5rem .65rem}
.td-game__stat strong{display:block;font-size:1.04em}
.td-game__stat span{display:block;color:var(--td-muted);font-size:.77em}
.td-game__progress{height:.62rem;border:1px solid var(--td-line);border-radius:99px;background:#030811;overflow:hidden}
.td-game__progress>span{display:block;height:100%;width:0;background:var(--td-accent)}
.td-game__raw{max-height:7.5rem;min-height:2.8rem;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid var(--td-line);border-radius:.5rem;background:#050b14;color:var(--td-ink);padding:.65rem;font:600 .96em/1.4 ui-monospace,SFMono-Regular,Consolas,monospace}
.td-game__mission-image{display:block;width:100%;max-height:10rem;object-fit:contain;margin:.55rem 0;border-radius:.45rem;background:#050b14}
.td-game__input{width:100%;min-height:3rem;margin:.55rem 0 .4rem;padding:.65rem .75rem;border:2px solid var(--td-line);border-radius:.55rem;background:#050b14;color:var(--td-ink);font:inherit;font-size:1.05em}
.td-game__input:focus,.td-game button:focus-visible{outline:3px solid var(--td-warn);outline-offset:3px}
.td-game__input[readonly]{opacity:.8}
.td-game button{border:0;border-radius:.6rem;padding:.68rem .9rem;background:var(--td-accent);color:var(--td-accent-ink);font:inherit;font-weight:850;cursor:pointer}
.td-game button.secondary{border:1px solid var(--td-line);background:var(--td-panel-2);color:var(--td-ink)}
.td-game button:disabled{cursor:not-allowed;opacity:.58}
.td-game__notice{min-height:1.5em;margin:.35rem 0;color:var(--td-warn);font-weight:750}
.td-game__notice[data-error="true"]{color:var(--td-danger)}
.td-game__bots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem;margin:.55rem 0}
.td-game__bot{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.4rem;border:1px solid var(--td-line);border-radius:.48rem;padding:.36rem .45rem;background:var(--td-panel-2);font-size:.78em}
.td-game__bot strong{white-space:nowrap}
.td-game__bot small{color:var(--td-muted)}
.td-game__bot-progress{height:.42rem;overflow:hidden;border-radius:99px;background:#040912;border:1px solid var(--td-line)}
.td-game__bot-progress span{display:block;height:100%;background:#a8c9ff}
.td-game__mechanics{display:flex;flex-wrap:wrap;gap:.45rem;margin:.6rem 0}
.td-game__mechanics span{border:1px solid var(--td-line);border-radius:.45rem;padding:.35rem .55rem;background:var(--td-panel-2);font-weight:750}
.td-game__route{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:.55rem 0;padding:.6rem;border:1px solid var(--td-line);border-radius:.55rem}
.td-game__route legend{padding:0 .3rem;color:var(--td-accent);font-weight:850}
.td-game__route button[aria-pressed="true"]{outline:2px solid var(--td-warn);outline-offset:2px}
.td-game__recovery{border-left:4px solid var(--td-warn);padding:.45rem .65rem;background:var(--td-panel-2);color:var(--td-warn);font-weight:800}
.td-game__recovery[hidden]{display:none}
.td-game__restoration{margin:.75rem auto;padding:.85rem 1.2rem;max-width:32rem;border:1px solid var(--td-accent);border-radius:.7rem;background:linear-gradient(110deg,#102b36,#1c4c4a,#d6a546);color:#fff;font-weight:850;box-shadow:0 0 1.4rem #63f1d044}
.td-game__center{text-align:center;padding:clamp(1rem,3vw,2.2rem)}
.td-game__center .td-game__actions{justify-content:center;margin-top:1rem}
.td-game__actions button{max-width:100%}
.td-game__sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media(max-width:780px){.td-game__layout{grid-template-columns:1fr}.td-game__scene-wrap,.td-game__scene{min-height:16rem}}
@media(max-width:440px){.td-game__actions{align-items:stretch;flex-direction:column}.td-game__actions button{width:100%}.td-game__stats{gap:.45rem}.td-game__stat{flex-basis:5rem;min-width:5rem}.td-game__bots{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.td-game *, .td-game *::before,.td-game *::after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;function Te(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function Dt(n,e=!1){const t=Te("button",e?"secondary":"",n);return t.type="button",t}function io(n){const e=Math.floor(n/1e3);return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function ro(n){return n===1?"1st":n===2?"2nd":n===3?"3rd":`${n}th`}function Wv(n,e){const t=uh(),i=new lh,r=sh(e.missions.map(ue=>ue.id).join("/")),s=e.missions.reduce((ue,Me)=>{try{return ue+ao(Me.reference).length}catch{return ue}},0),a=e.missions.map(ue=>ue.id),o=Te("style");o.textContent=$v+Yf;const c=Te("section","td-game");c.dataset.contrast=String(e.settings.highContrast),c.setAttribute("aria-label","TypeDrift recovery rally");const l=Te("div","td-game__shell"),d=Te("header","td-game__header"),h=Te("div");h.append(Te("div","td-game__eyebrow","TypeDrift · Access Rally")),h.append(Te("h2","td-game__title","Recovery Rally"));const m=Te("span","td-game__badge",`${e.mode.toUpperCase()} · ${e.settings.untimed?"Practice":"Timed"}`);d.append(h,m);const p=Te("div"),y=Te("div","td-game__sr-only");y.setAttribute("aria-live","polite"),y.setAttribute("aria-atomic","true"),l.append(d,p,y),c.append(o,l),n.append(c);let v="briefing",f={...e.settings},u=0,g=null,x="",S=Rl(),_=Tl("",!1),M=[],A=0,U=!1,T=0,w=0,B=0,V=0,H=0,X=null,j=null,K=null,ie=null,$=0,fe=0,Z=0,P=0,O=0;const L=()=>O/Math.max(1,e.missions.length),b=window.matchMedia("(prefers-reduced-motion: reduce)"),E=()=>f.reducedMotion||b.matches;let C=!1,F=!1,k=!1,ee=!1,oe={wpm:0,accuracy:100,rank:1},z=r.map(()=>0);const W=nh(),D=dh(ue=>e.onFinish(ue)),ce=()=>{$&&window.clearInterval($),$=0},re=()=>{fe&&window.clearTimeout(fe),fe=0},pe=()=>{X?.dispose(),X=null,j=null};t.add(()=>{K?.abort(),K=null}),t.add(ce),t.add(re),t.add(()=>ie?.stop()),t.add(pe),t.add(()=>c.remove());const ve=(ue=performance.now())=>i.elapsed(ue),Be=()=>s>0?Math.min(1,(A+S.typed.length)/s):u>=e.missions.length?1:0,ye=(ue=performance.now())=>(z=ah(r,ve(ue),s),oe=ch(w,B,T,ve(ue),Be(),z),oe),be=ue=>{y.textContent=ue},ze=(ue,Me=!1)=>{const Se=p.querySelector("[data-notice]");Se&&(Se.textContent=ue,Se.dataset.error=String(Me)),be(ue)},Ze=()=>{const ue=performance.now(),Me=ye(ue),Se=wl(_,ue),qe=p.querySelector(".td-game__charge");if(qe){const Je=Se?(_.nitroUntil-ue)/Gu:_.nitroReady?1:_.cleanStreak/Hs;qe.style.setProperty("--charge",Math.min(1,Je)*100+"%"),qe.dataset.active=String(Se)}const je=p.querySelector(".td-game__progress"),at=p.querySelector(".td-game__progress span");at&&(at.style.width=`${Be()*100}%`),je&&je.setAttribute("aria-valuenow",String(Math.round(Be()*100))),p.querySelectorAll("[data-stat]").forEach(Je=>{Je.dataset.stat==="clock"&&(Je.textContent=f.untimed?"Practice":io(ve())),Je.dataset.stat==="speed"&&(Je.textContent=String(Math.round(no(Me.wpm,Se,ue<Z)))),Je.dataset.stat==="accuracy"&&(Je.textContent=`${Me.accuracy}%`),Je.dataset.stat==="rank"&&(Je.textContent=`${ro(Me.rank)} / 5`),Je.dataset.stat==="progress"&&(Je.textContent=Math.round(Be()*100)+"%"),Je.dataset.stat==="errors"&&(Je.textContent=String(V)),Je.dataset.stat==="render"&&(Je.textContent=Je.textContent||"…"),Je.dataset.stat==="bonus"&&(Je.textContent=String(_.bonusPoints))}),p.querySelectorAll("[data-bot]").forEach((Je,En)=>{const gn=z[En]??0,bn=Je.querySelector(".td-game__bot-progress span"),an=Je.querySelector("small");bn&&(bn.style.width=`${gn*100}%`),an&&(an.textContent=`${Math.round(gn*100)}%`)});const sn=p.querySelector("[data-mechanics]");if(sn){const Je=Se?"Nitro boost active":_.nitroReady?"Nitro charged · next word boosts":`Nitro ${Math.min(_.cleanStreak,Hs)}/${Hs} clean characters`,En=_.driftWord?_.driftComplete?"Drift word verified":`Marked drift word · word ${_.driftWord.index+1}`:"",gn=g?.mission.cue==="junction"?`${_.routeChoice.toUpperCase()} route`:"";sn.textContent=[Je,En,gn].filter(Boolean).join(" · ")}const Vn=p.querySelector("[data-recovery]");Vn&&ue>=Z&&(Vn.hidden=!0)},N=ue=>{if(!ue.mission.imageUrl)return null;const Me=Te("img","td-game__mission-image");return Me.alt=`Source image for ${ue.mission.title}`,Me.src=ue.mission.imageUrl,Me.loading="eager",Me.addEventListener("error",()=>{Me.replaceWith(Te("p","","Source image could not be displayed. The checkpoint can still be completed."))},{once:!0}),Me},R=(ue,Me)=>{ue.append(Te("div","td-game__row",`Source: ${Me.scan.source.toUpperCase()} · OCR status: ${Me.scan.status.replace("_"," ")}`));const Se=N(Me);Se&&ue.append(Se),ue.append(Te("h3","","Raw OCR output"));const qe=Te("pre","td-game__raw",Me.scan.text.length?Me.scan.text:"[empty OCR result]");qe.setAttribute("aria-label",`Raw OCR output: ${Me.scan.text.length?Me.scan.text:"empty result"}`),ue.append(qe)},J=ue=>{const Me=Te("div","td-game__bots");Me.setAttribute("aria-label","Four deterministic rival bots"),r.forEach((Se,qe)=>{const je=Te("div","td-game__bot");je.dataset.bot=Se.id,je.append(Te("strong","",Se.label));const at=Te("div","td-game__bot-progress");at.setAttribute("aria-hidden","true"),at.append(Te("span")),je.append(at,Te("small","",`${Math.round((z[qe]??0)*100)}%`)),Me.append(je)}),ue.append(Me)},ae=(ue,Me)=>{const Se=Te("div","td-game__stats");for(const[qe,je,at]of[["clock",f.untimed?"Practice":"Active time",f.untimed?"Practice":io(ve())],["speed","km/h",String(Math.round(55+oe.wpm*2))],["accuracy","Accuracy",`${oe.accuracy}%`],["rank","Position",`${ro(oe.rank)} / 5`],["errors","Errors",String(V)],["render","Latest frame · ms","…"],["bonus","Rally bonus",String(_.bonusPoints)]]){const et=Te("div","td-game__stat");et.append(Te("strong","",at));const At=et.querySelector("strong");At.dataset.stat=qe,et.append(Te("span","",je)),et.dataset.dial=qe,["clock","rank","speed"].includes(qe)?Me.append(et):Se.append(et)}ue.append(Se)},de=(ue=!1)=>{const Me=Te("div","td-game__layout"),Se=Te("div","td-game__track");if(!j)return;const qe=Te("div","td-game__hud"),je=Te("div","td-game__city",`City online · ${Math.round(L()*100)}%`),at=Te("div","td-game__charge","Nitro");qe.append(je,at),Se.append(j,qe),X?.setRouteChoice(g?.mission.cue==="junction"&&_.routeChosen?_.routeChoice:null);const et=Te("section","td-game__panel");if(et.setAttribute("aria-labelledby","td-checkpoint-title"),g){et.append(Te("div","td-game__eyebrow",`Checkpoint ${u+1} of ${e.missions.length}  /  ${g.mission.cue}`));const I=Te("h2","",g.mission.title);I.id="td-checkpoint-title",et.append(I),R(et,g)}et.append(Te("h3","","Restore the source"));const At=Te("div","td-game__progress");At.setAttribute("role","progressbar"),At.setAttribute("aria-label","Race completion"),At.setAttribute("aria-valuemin","0"),At.setAttribute("aria-valuemax","100"),At.append(Te("span"));const sn=Te("div","td-game__completion"),Vn=Te("strong");Vn.dataset.stat="progress",sn.append("Race",At,Vn),Se.append(sn);const Je=Te("input","td-game__input");Je.type="text",Je.autocomplete="off",Je.autocapitalize="off",Je.spellcheck=!1,Je.value=S.typed,Je.readOnly=ue||!g||x.length===0,Je.setAttribute("aria-label","Type the text restored from the source image"),Je.placeholder=x.length===0?"No text reference for this checkpoint":"Type the source text…",et.append(Je);const En=Te("div","td-game__notice",ue?"Paused. The race clock is stopped.":x.length===0?"No text is expected. Confirm the empty OCR checkpoint to continue.":"Backspace to revise · Esc to pause");En.dataset.notice="",En.setAttribute("role","status"),et.append(En);const gn=Te("div","td-game__mechanics");gn.dataset.mechanics="",gn.setAttribute("aria-label","Race mechanics status"),et.append(gn);const bn=Te("div","td-game__recovery","Keep typing. Accepted text is safe.");bn.dataset.recovery="",bn.setAttribute("role","status"),bn.hidden=performance.now()>=Z,et.append(bn),ae(et,qe),J(Se);const an=Te("div","td-game__actions");if(ue){const I=Dt("Resume race");I.addEventListener("click",ge);const q=Dt("Retry checkpoint",!0);q.addEventListener("click",()=>{Oe()}),an.append(I,q)}else{const I=Dt("Pause race",!0);if(I.addEventListener("click",G),x.length===0){const q=Dt("Confirm empty OCR");q.addEventListener("click",()=>{Pe()}),an.append(q)}an.append(I)}const Pr=Dt("Exit rally",!0);Pr.addEventListener("click",le),an.append(Pr),et.append(an),Me.append(Se,et),p.replaceChildren(Me),X?.render(),Ze(),ue&&an.querySelector("button")?.focus(),!ue&&v==="racing"&&window.requestAnimationFrame(()=>Je.focus()),Je.addEventListener("keydown",I=>{if(!(v!=="racing"||I.isComposing||I.ctrlKey||I.metaKey||I.altKey)){if(I.key==="Escape"){I.preventDefault(),G();return}I.key!=="Backspace"&&(I.key.length!==1||!/^[\x20-\x7e]$/.test(I.key))||(I.preventDefault(),he(I.key))}}),Je.addEventListener("paste",I=>{if(v!=="racing")return;I.preventDefault();const q=I.clipboardData?.getData("text")??"";for(const te of q){if(v!=="racing")break;he(te)}})},se=()=>{v="briefing",p.replaceChildren();const ue=Te("section","td-game__panel td-game__center");ue.setAttribute("aria-labelledby","td-briefing-heading"),j=Te("div","td-game__scene-wrap"),j.setAttribute("aria-label","Your cyan sports car and four labelled rivals on the city circuit"),j.setAttribute("role","img"),X=Gv(j,r),ue.append(j);const Me=Te("h2","","Line up for the rally");Me.id="td-briefing-heading",ue.append(Me),ue.append(Te("p","",`${e.missions.length} checkpoint${e.missions.length===1?" is":"s are"} ready. Read each source image and its raw OCR output, then restore only text you can verify.`)),ue.append(Te("p","","Drive the cyan car against four rivals. Type 10 clean characters to charge nitro. Finish marked words and routes for bonus points. Loading, pausing or hiding this tab stops the clock."));const Se=Te("div","td-game__actions"),qe=Dt("Load first checkpoint");qe.disabled=e.missions.length===0,qe.addEventListener("click",()=>{ke(0)});const je=Dt("Exit",!0);je.addEventListener("click",le),Se.append(qe,je),ue.append(Se),p.append(ue)},Ue=ue=>{v="loading",p.replaceChildren();const Me=Te("section","td-game__panel td-game__center");Me.setAttribute("role","status");const Se=Te("h2","","Loading checkpoint");Se.tabIndex=-1,Me.append(Se),Me.append(Te("p","",ue));const qe=Te("p","","Race time is stopped while the provider responds.");qe.dataset.slow="",Me.append(qe);const je=Dt("Retry checkpoint");je.addEventListener("click",()=>{ke(u)}),Me.append(je);const at=Dt("Exit rally",!0);at.addEventListener("click",le),Me.append(at),p.append(Me),Se.focus({preventScroll:!0})},xe=()=>{if(v="ready",p.replaceChildren(),!g)return;const ue=Te("section","td-game__panel");ue.append(Te("div","td-game__eyebrow",`Checkpoint ${u+1} of ${e.missions.length} · Source: ${g.scan.source.toUpperCase()}`));const Me=Te("h2","",g.mission.title);if(Me.tabIndex=-1,ue.append(Me),ue.append(Te("span","td-game__tag",g.mission.cue)),R(ue,g),ue.append(Te("p","",F?"This Reality Scan has no known reference and cannot be scored. Continue without entering or revealing an answer.":"The stored answer remains hidden. Inspect the source and restore what you can verify.")),!F&&g.mission.cue==="junction"){const je=Te("fieldset","td-game__route");je.append(Te("legend","","Choose a route · bonus only"));const at=Dt("SAFE route",!(_.routeChosen&&_.routeChoice==="safe"));at.setAttribute("aria-pressed",String(_.routeChosen&&_.routeChoice==="safe")),at.addEventListener("click",()=>Ae("safe"));const et=Dt("BOLD route",!(_.routeChosen&&_.routeChoice==="bold"));et.setAttribute("aria-pressed",String(_.routeChosen&&_.routeChoice==="bold")),et.addEventListener("click",()=>Ae("bold")),je.append(at,et),ue.append(je)}const Se=Te("div","td-game__actions");if(F){const je=Dt("Continue without scoring this scan");je.addEventListener("click",()=>{Xe()}),Se.append(je)}else{const je=Dt(u===0?"Start race":"Continue race");je.disabled=g.mission.cue==="junction"&&!_.routeChosen,je.addEventListener("click",Ee),Se.append(je)}const qe=Dt("Exit rally",!0);qe.addEventListener("click",le),Se.append(qe),ue.append(Se),p.append(ue),Me.focus({preventScroll:!0})},Ne=()=>{v="paused",de(!0)},Fe=ue=>{v="error",p.replaceChildren();const Me=Te("section","td-game__panel td-game__center");Me.setAttribute("role","alert");const Se=Te("h2","","Checkpoint could not load");Se.tabIndex=-1,Me.append(Se),Me.append(Te("p","",ue)),Me.append(Te("p","","The active race clock is stopped. Retry the same checkpoint or leave the rally."));const qe=Te("div","td-game__actions"),je=Dt("Retry checkpoint");je.addEventListener("click",()=>{ke(u)});const at=Dt("Exit rally",!0);at.addEventListener("click",le),qe.append(je,at),Me.append(qe),p.append(Me),Se.focus({preventScroll:!0})},me=()=>{v="result",p.replaceChildren();const ue=Te("section","td-game__panel td-game__center");ue.setAttribute("aria-labelledby","td-result-heading");const Me=Te("h2","","Rally complete");Me.id="td-result-heading",Me.tabIndex=-1,ue.append(Me),ue.append(Te("p","",C?`Rally complete. An unknown Reality Scan was skipped without scoring. Source: ${e.mode.toUpperCase()}.`:`All ${e.missions.length} checkpoints are verified. Source: ${e.mode.toUpperCase()}.`)),O&&ue.append(Te("div","td-game__restoration",`City restoration · ${O} checkpoint${O===1?"":"s"} verified`));const Se=ye(),qe=Te("div","td-game__stats");for(const[et,At]of[[C?"Unscored":ro(Se.rank)+" / 5","Final position"],[String(Math.round(no(Se.wpm,!1,!1))),"Final speed · sim km/h"],[`${Se.accuracy}%`,"Accuracy"],[String(V),"Errors"],[String(H),"Corrections"],[String(_.nitroCount),"Nitro boosts"],[String(_.perfectDrifts),"Perfect drifts"],[String(_.bonusPoints),"Rally bonus"],[io(ve()),"Active time"]]){const sn=Te("div","td-game__stat");sn.append(Te("strong","",et),Te("span","",At)),qe.append(sn)}j&&X&&O&&(X.setRouteChoice(null),X.restoreCity(L(),!1),ue.append(j)),ue.append(qe);const je=Te("div","td-game__actions"),at=Dt("Return to platform");at.addEventListener("click",le),je.append(at),ue.append(je),p.append(ue),Me.focus({preventScroll:!0})},Re=()=>{if(v==="result"||v==="exited")return;ie?.stop(),i.pause(performance.now());const ue=ye();me(),X?.render();const Me={version:1,mode:e.mode,missionIds:a,elapsedMs:Math.max(0,Math.round(ve())),acceptedChars:w,attemptedChars:T,correctAttempts:B,verifiedText:[...M],nitroCount:_.nitroCount,perfectDrifts:_.perfectDrifts,rank:C?null:ue.rank,completed:!0};D(Me)},ke=async ue=>{if(k||t.disposed)return;if(ie?.stop(),!e.missions[ue]){Fe("The requested checkpoint is not part of this rally.");return}u=ue,K?.abort(),re();const Me=new AbortController;K=Me,Ue(`Requesting checkpoint ${ue+1} from the injected ${e.mode.toUpperCase()} provider. The clock is paused.`),fe=window.setTimeout(()=>{if(K===Me&&v==="loading"){const Se=p.querySelector("[data-slow]");Se&&(Se.textContent="Still waiting for the provider. Race time remains stopped; retry or exit whenever you choose.")}},2500);try{const Se=await e.getCheckpoint(e.missions[ue].id,Me.signal);if(!ba(Me,K,k))return;if(!Se||Se.mission.id!==e.missions[ue].id||!Hu(Se.scan))throw new Error("The provider returned a checkpoint outside the frozen v1 contract.");if(Se.scan.status==="error")throw new Error(Se.scan.error?.message||"The OCR provider returned an error. Retry this checkpoint or exit.");g=Se,F=th(e.mode,Se.scan,Se.mission.reference),F||Se.mission.reference.trim()===""&&Se.scan.status==="no_text"?x="":x=ao(Se.mission.reference),S=Rl();const qe=Tl(x,Se.mission.cue==="drift");_={..._,driftWord:qe.driftWord,driftComplete:!1,driftClean:!0},xe()}catch(Se){if(!ba(Me,K,k))return;Fe(Se instanceof Error?Se.message:"The provider failed without an error message.")}finally{ba(Me,K,k)&&(re(),K=null)}},Oe=async()=>{i.pause(performance.now()),await ke(u)},Ae=ue=>{if(v!=="ready"||_.routeChoiceApplied||g?.mission.cue!=="junction")return;_=Qf(_,ue),X?.setRouteChoice(ue),p.querySelectorAll(".td-game__route button").forEach(Se=>{const qe=Se.textContent?.toLowerCase().startsWith(ue)??!1;Se.setAttribute("aria-pressed",String(qe)),Se.disabled=!1});const Me=[...p.querySelectorAll("button")].find(Se=>/^(Start|Continue) race$/.test(Se.textContent??""));Me&&(Me.disabled=!1),Ze(),be(`${ue.toUpperCase()} route selected. Route presentation and bonus may change; required text is unchanged.`)},Xe=async()=>{if(!(v!=="ready"||!F)){if(C=!0,F=!1,i.pause(performance.now()),u+1>=e.missions.length){Re();return}await ke(u+1)}},G=()=>{v==="racing"&&(ie?.stop(),i.pause(performance.now()),Ne(),be("Race paused. Active time is stopped."))},ge=()=>{v==="paused"&&(i.resume(performance.now()),v="racing",de(!1),st(),be("Race resumed."))},Ee=()=>{if(v==="ready"){if(g?.mission.cue==="junction"&&!_.routeChosen){be("Choose the SAFE or BOLD route before starting this junction checkpoint.");return}U?i.resume(performance.now()):(i.start(performance.now()),U=!0),v="racing",de(!1),st(),be("Race started. Type only the text you can verify from the source.")}},Pe=async()=>{if(!(v!=="racing"||!g||S.typed!==x)){if(M.push(x),A+=x.length,O++,g.mission.cue==="junction"&&(_=eh(_)),X?.restoreCity(L(),!E()),i.pause(performance.now()),u+1>=e.missions.length){Re();return}await ke(u+1)}},he=ue=>{if(v!=="racing"||!x.length)return;const Me=performance.now(),Se=S;S=rh(S,x,ue),T+=S.attemptedChars-Se.attemptedChars,w+=S.acceptedChars-Se.acceptedChars,B+=S.correctAttempts-Se.correctAttempts,V+=S.errors-Se.errors,H+=S.corrections-Se.corrections;const qe=performance.now(),je=_.driftComplete;_=Jf(_,Se,S,x,qe),S.errors>Se.errors&&(Z=qe+Kf),!je&&_.driftComplete&&_.perfectDrifts>0&&(P=qe+Zf);const at=p.querySelector(".td-game__input");at&&(at.value=S.typed),S.errors>Se.errors?ze(`Engine stall · Error ${V} · Streak reset`):S.corrections>Se.corrections?ze("Last accepted character removed. Retype it to continue."):ze("Character accepted.");const et=p.querySelector("[data-recovery]");et&&S.errors>Se.errors&&(et.hidden=!1),Ze(),W.recordUiResponse(performance.now()-Me),S.typed===x&&Pe()},le=()=>{ee||(ee=!0,v="exited",k=!0,t.dispose(),e.onExit())};let Ie=null,$e=0,dt=0;ie=ih(ue=>window.requestAnimationFrame(ue),ue=>window.cancelAnimationFrame(ue),ue=>{if(k||v!=="racing"){ie?.stop();return}const Me=Ie===null?0:ue-Ie;Ie=ue;const Se=ye(ue),qe=wl(_,ue),je=ue<Z,at=no(Se.wpm,qe,je),et=X?.frame(ue,!E(),at,z,{progress:Be(),nitro:qe,stalled:je,drifting:!f.reducedMotion&&ue<P});if(et!==void 0&&(dt=et,W.recordFrame(et,Me)),ue-$e>=100){Ze();const At=p.querySelector('[data-stat="render"]');At&&et!==void 0&&(At.textContent=dt.toFixed(2)),$e=ue}});const st=()=>{k||v!=="racing"||(Ie=null,$e=0,ie?.start())},Yt=()=>{document.hidden&&v==="racing"&&G()};document.addEventListener("visibilitychange",Yt),t.add(()=>document.removeEventListener("visibilitychange",Yt));const Kt=ue=>{f={...ue},c.dataset.contrast=String(f.highContrast),c.style.fontSize=`${f.textScale}em`,m.textContent=`${e.mode.toUpperCase()} · ${f.untimed?"Practice":"Timed"}`,(v==="racing"||v==="paused")&&Ze()};return c.style.fontSize=`${f.textScale}em`,se(),{destroy(){k||(k=!0,t.dispose())},updateSettings:Kt,getDiagnostics(){return W.snapshot()}}}const Lu=[{id:"metro",title:"Metro entrance",reference:"metro gate 7",cue:"normal",imageUrl:new URL(""+new URL("sign0-CisE-EeJ.png",import.meta.url).href,import.meta.url).href},{id:"bend",title:"Waterfront bend",reference:"keep left",cue:"drift",imageUrl:new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAu4AAAFACAIAAABsgW6eAAAOR0lEQVR4nO3de3iVhX3A8dyAyEXlloEKsrZqESjSWcXWy5iFMuesogUFOqTInQgSbFAYCrQgHUEELYIFLE4ZrOAYnYLM8ti5qk9xRcWCrNtEtBa54yUkkGTPU/d0Z4eWIZi8+Z3z+fzF8zsh74/z8pAv5z3Jm7u/piYHACCmvKQXAAA4eVIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACKwg6QXgf7RtcX7ac7Hu2dVdu3U+6SfoSOWRgf2G/vS5n6UOzzv/s2ueWt68xZmpwxVPrK6N09C5S8dOXTr+oUcTOeixT/Ifkpubm5eXV1BQUHhaYbNmTVu2at6hQ/uu3bp0vajzJd0vLijIz6kds2fNT5sMHNSvTZuinNpUz8/FJ1JSWjyhtLhW/1zH0a9/nzo+IkgZMlZ1dfXo4RPSOuass9uuWL00rWNycnLGjZlYGzuUlBYf5ytZIgc9cTU1NVW/VVFRcfDAwbd3vvPKL7asefKpnJycVq1b9rnpuiHDvtn+3HNyPm1lx6RMz149ajtl6vm5qG9/ruOQMiTCBSYy0113Tl275unUSYuWzVesXtr2rDbJLZUh9uzeu2jB0iu7//nsWfMrKyqTXgfIdlKGDHTfd+9ftnR56qRJk8ZPrFz8ufM+k9xSmaaioqJs1vy+fW49eOBg0rsAWc17Zcg0jzz8wwfKFqROGjRssPRvF5zK224yWElpcbt2Z//eh6qqq6qOVpWXl+/ds2/Hmzv/9fmX9uzem/YxL72w6fq/GLB2/YqmTZvUyb5Zei5OXOdEL2lBIqQMGWXVyjX3TJqROsnLy/v+orIrrrrsE32eU3zH8clJ5KA9e/U4wYNWVVVtWL9x5vQ529/4Vep829btE8ZOenjx3JwMUs/PxQl6d9/2ZN96D3XDBSYyx7Mbnhs3ZmJNTU3qcFbZ1Guv653cUpkjPz+/9zVfXb9x9TV/2SvtoTVPPvVPa9cntBeQ7aQMGeLnL/3bbYOKjx6tSh1OnDx+4KB+yS2VgQoLCxcsmnNRty5p83n3L0xoIyDbSRkywdZfbh9487DDhw+nDoeOvHXs+BHJLZWxGjZqOP2+yWnDVzdveXnT5oQ2ArKalCG8t3a8fcuNgw8dPJQ6vKnf9VO/c1dyS2W4i7/UrVPnz6cNn3/uhYTWAbKalCG23bv39Otz665du1OHX+31p/fPn5mbm5vcXpnv6p5XpU1efGFTQrsAWU3KENihQ+/fctOQN//rrdThJd3/5JFH59XeT9bnYx07pb8q89aOnZ4coO5JGaKqqKgY1H/E669tTR1e2OmCx5YvLCwsTG6vbNGqVcu0yf79BxLaBchqUoaQjh6tGjZ47Is/+3nq8NwO7ZavWnL6Gacnt1cWadzktLTJ+4feT2gXIKtJGeKpqakpGXv3M+t+kjosKmr9d6uWFhW1Tm6v7PLRh+Vpk2anN0toFyCrSRnimTZl1srlT6ZOTj+92RM/Wtzhj9snt1TW2bMn/SYGLVo0T2gXIKtJGYKZP3fhww8tSZ00atRo2fKFx35vMLVq6+vb0iZSEkiElCGSxx/7+xnTylInBQX5i5Y+cOllFye3VJZ6dsNzaZOvXNE9oV2ArCZlCOPpH28oHT8ldZKbm1v2wIxevf8suaWy1MubNr++Jf1Vmat6XJ7QOkBWkzLE8PxPXxwx9I6qqv9zi6V7pk/se8sNyS2VpSorKieXTk8bXn5l9ws7XZDQRkBWK0h6Afj/vbp5y+CBIysrKlOHxeOGDx812NNXxw4fPjxm+J2bf/Fa2vyOCaOdi1O04ZmN27ZuP+nf3q9/H6eA7CRlqO/+8z/e7N/3tg8++DB1OOCb37h7SkntHbT31af0VaGktHhCaXGIg5646urqDes3zphWtv2NX6U9NGzk4C9ffmlOBknkXJTNmn8qB5UyZC0pQ732m3d39eszeO+efanD1q1bzfybe5NbKlteCaipqamqqvrow4/27t23482dz//Li3t2p38D9seXlibfe2ftbwrw+0kZ6q8DBw7cPurbb+98J22+e/eeqVPu+859f53QXhnlFF8JuPa63g8tnN2ggX9JgMR42y/119hRpcdey/jY4kWPPb5sZZ1vxP9q2rTJtO/evXDJ3IaNGnpegAT5vxT1165du4/z6F133vuZz3a47CuX1MahS0qL27U7+6R/e+cuHaMc9CS0aNn8pr7Xjywe0qZNUU6GSuRcrHt2dddunU/6oJC1pAwx3DzgxhVPrK6pqfnd5MiRo7fdWvz0P69qf+45n/rhevbqUfdfVBI56HHk5uYWFOQ3atSoSZPGLVo2b9f+nC907fTFi7tefsVlDRo2yMlo9e1cAMchZQjg7iklxeOGFxW1mnf/wtT5vr37B/UfsXb9iqZNmyS3XWxeCQCi814Z6rvhowYXjxuek5NTOumOHldfmfbotq3bRw8rqa6uTmg7ABImZajXvnHz9fdMn/jxr/Py8hY8UnbsPQufWfeTtBszAZA9pAz1V8+v9Zgzb2Zubu7vJmececaSx77fuPFpaR/50LxHVq1cU+cLApA8KUP9VfLt4oKC/LRhxwvPnzN/5rEfPH7spJc3ba6r1QCoL6QM8Xz9hmtGjhmSNqysqPzWwNHv/vo3CS0FQDKkDCFNumfClVd9OW343nu7Bw0YWV5entBSACRAyhBSfn7+w4vntmuf/kPMXnvl9bGjJqb++BkAMpuUIarmLc5csuyhwsLCtPnaNU/P+d6DCS0FQF2TMgTW+QsXzp47/dh52fce/PE/rktiIwDqmpQhthv7fn3oiEFpw5qamttHlm559ZcJLQVA3ZEyhDdl2sRjbypZXl4+aMDI99473g0pAcgAUobwCgryFy154Kyz26bNf/3Ou98aOLqyojKhvQCoC1KGTNCqdcvFyx5s2Khh2vzlTZtLxk1OaCkA6oI7Y5MhLurWZdbsqXcU35U2/9GKf/h8x/NG3z70E322Dc9s3LZ1+6lv1blLx05dOtbng9Z/zgVwfFKGzHHzgBtf2bzl0cWPp81nTCs7/4LP9fxajxP/VGWz5n8qK5WUFp94VSRy0PrPuQCOzwUmMsq0GZO+dOkX04bV1dWjho5/Y9u/J7QUALVIypBRGjQo+MEP57dpU5Q2/+CDD//qluH79x1IaC8AaosLTGSaoqLWP1j24A3XDjhSeSR1/taOt4cMGrNi9aMNGmTvX/uS0uK0yR+1Tc8+nAuIJXe/u9UAAGG5wAQABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYACEzKAACBSRkAIDApAwAEJmUAgMCkDAAQmJQBAAKTMgBAYFIGAAhMygAAgUkZACAwKQMABCZlAIDApAwAEJiUAQACkzIAQGBSBgAITMoAAIFJGQAgMCkDAAQmZQCAwKQMABCYlAEAApMyAEBgUgYAyInrvwEBC9RGN78L7AAAAABJRU5ErkJggg==",import.meta.url).href},{id:"bridge",title:"Bridge junction",reference:"river road 42",cue:"junction",imageUrl:new URL(""+new URL("sign2-Dkvu-msw.png",import.meta.url).href,import.meta.url).href}];function da(n){let e;try{e=JSON.parse(n||"{}")}catch{e={}}return{textScale:[1.25,1.5].includes(e?.textScale)?e.textScale:1,highContrast:e?.highContrast===!0,reducedMotion:e?.reducedMotion===!0,untimed:e?.untimed!==!1,muted:e?.muted!==!1}}function qv(n){return n.hostname==="127.0.0.1"&&n.protocol==="http:"&&n.searchParams.get("native")==="1"}function Xv(n){const e=ao(n.reference);return{version:1,requestId:crypto.randomUUID(),source:"curated",status:"ok",image:{width:750,height:320},text:e,regions:[{text:e,box:[0,0,1,1],detectionScore:null}],error:null,metrics:null}}function jv(n,e,t){if(t.throwIfAborted(),!Hu(n)||n.requestId!==e||n.source!=="openvino")throw Error("Invalid or stale native response. Retry the scan.");if(n.error)throw Error(n.error.code+" · "+n.error.message);return n}async function Yv(){const n=await fetch("/api/v1/session",{signal:AbortSignal.timeout(1e4),redirect:"error"}),e=await n.json();if(!n.ok||e.version!==1||e.mode!=="native"||typeof e.token!="string"||!e.token)throw Error("Unable to connect to the Windows launcher.");return{token:e.token,settings:da(JSON.stringify(e.settings))}}async function wd(n,e,t){const i=crypto.randomUUID(),r=AbortSignal.any([t,AbortSignal.timeout(1e4)]);try{const s=await fetch("/api/v1/scan",{method:"POST",body:n,signal:r,redirect:"error",headers:{"X-Request-Id":i,"X-Session-Token":e}}),a=jv(await s.json(),i,r);if(!s.ok)throw Error("Scan failed. Retry or restart the launcher.");return a}catch(s){throw r.reason?.name==="TimeoutError"?Error("Scan timed out. CPU work may still be running. Retry shortly."):s}}function Kv(n,e){return e&&n.trim()?new Blob([n],{type:"text/plain;charset=utf-8"}):null}const _i=document.querySelector("main"),yn=qv(new URL(location.href)),Rd="typedrift.preferences.v1";let Tr="",dn=da(null),so=Promise.resolve();try{yn||(dn=da(localStorage.getItem(Rd)))}catch{}const yt=n=>document.getElementById(n),Ln=n=>yt(n);function Zv(n){yt(n).focus()}function Cd(n,e){const t=Kv(n,e);if(!t)return;const i=document.createElement("a");i.download="Access-Rally.txt",i.href=URL.createObjectURL(t),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}function Pd(n){const e=n.metrics;return e?"OpenVINO · "+e.device+" · "+e.totalMs.toFixed(1)+" ms total · detection "+e.detectionMs.toFixed(1)+" ms · recognition "+e.recognitionMs.toFixed(1)+" ms · "+e.models.join(" / "):""}function fa(){_i.innerHTML=`<section class="shell">
    <header><strong>/// &nbsp; ACCESS RALLY</strong><span>${yn?"Windows · Native OCR":"Curated practice · Noncompetitive"}</span></header>
    <div class="grid"><article>
    <h1 tabindex="-1" id="title">TypeDrift <em>AI</em></h1>
    <p>Restore three city signs. Type what you see to accelerate, drift through the bend and choose your route.</p>
    <p>${yn?"OpenVINO reads each sign locally. Check its draft against the image.":"Preverified text accompanies every sign. Live Reality Scan requires the Windows app."}</p>
    <button id="race">Enter rally →</button>
    ${yn?'<button id="reality">Reality Scan</button><button id="quit">Quit app</button>':""}
    <p role="status" id="status"></p></article>
    <aside><h2>Accessibility</h2>
    <label>Text size <select id="size"><option value="1">100%</option><option value="1.25">125%</option><option value="1.5">150%</option></select></label>
    <label><input type="checkbox" id="highContrast"> High contrast</label>
    <label><input type="checkbox" id="reducedMotion"> Reduced motion</label>
    <label><input type="checkbox" id="muted"> Mute sounds</label>
    <label><input type="checkbox" id="untimed"> Untimed practice</label>
    <button id="reset">Reset settings</button></aside></div></section>`;const n=yt("size");n.value=String(dn.textScale),n.onchange=()=>{dn.textScale=Number(n.value),e()};for(const t of["highContrast","reducedMotion","muted","untimed"])Ln(t).checked=dn[t],Ln(t).onchange=()=>{dn[t]=Ln(t).checked,e()};function e(){_i.style.setProperty("--scale",String(dn.textScale)),_i.classList.toggle("contrast",dn.highContrast);const t=JSON.stringify(dn);if(yn)so=so.then(async()=>{if(!(await fetch("/api/v1/settings",{method:"POST",body:t,signal:AbortSignal.timeout(3e3),headers:{"X-Session-Token":Tr}})).ok)throw Error()}).catch(()=>{yt("status")&&(yt("status").textContent="Settings could not be saved.")});else try{localStorage.setItem(Rd,t)}catch{}}e(),yt("reset").onclick=()=>{dn=da(null),fa()},yt("race").onclick=Jv,yn&&(yt("reality").onclick=Qv,yt("quit").onclick=async()=>{try{if(await so,!(await fetch("/api/v1/quit",{method:"POST",headers:{"X-Session-Token":Tr},signal:AbortSignal.timeout(5e3)})).ok)throw Error();_i.textContent="Rally closed. You can close this tab."}catch{yt("status").textContent="Quit failed. Close the launcher console."}}),Zv("title")}function Jv(){_i.innerHTML='<div id="game"></div><div class="shell" id="results" hidden></div>';const n=new Map,e=Wv(yt("game"),{missions:Lu,mode:yn?"native":"curated",settings:dn,async getCheckpoint(t,i){const r=Lu.find(o=>o.id===t);if(i.throwIfAborted(),!yn)return{mission:r,scan:Xv(r)};const s=await fetch(r.imageUrl,{signal:i});if(!s.ok)throw Error("Sign image unavailable.");const a=await wd(await s.blob(),Tr,i);return n.set(t,r.title+" · "+Pd(a)),{mission:r,scan:a}},onFinish(t){const i=yt("results");i.hidden=!1,i.innerHTML='<h2>Verification report</h2><p id="stats"></p><pre id="readings"></pre><pre id="verified"></pre><button id="save">Export verified text (.txt)</button>';const r=t.attemptedChars?(100*t.correctAttempts/t.attemptedChars).toFixed(1)+"%":"N/A",s=t.elapsedMs?Math.round(t.acceptedChars*12e3/t.elapsedMs):"N/A";yt("stats").textContent=(yn?"Native":"Noncompetitive practice")+" · Typing accuracy "+r+" · WPM "+s,yt("readings").textContent=[...n.values()].join(`
`);const a=t.verifiedText.join(`
`);yt("verified").textContent=a||"No completed signs to export.",Ln("save").disabled=!a.trim(),yt("save").onclick=()=>Cd(a,!0)},onExit(){e.destroy(),fa()}})}function Qv(){_i.innerHTML=`<section class="shell">
    <header><strong>Reality Scan</strong><button id="back">Back to home</button></header>
    <div class="grid"><article><label>Local PNG or JPEG · up to 5 MiB and 12 MP
    <input type="file" id="file" accept="image/png,image/jpeg"></label>
    <img hidden id="preview" alt="Selected sign for review">
    <button id="scan" disabled>Scan image</button><button id="cancel" disabled>Cancel</button>
    <p id="status" role="status"></p></article>
    <aside><h2>OCR draft · Unscored</h2><pre id="raw"></pre><p id="metrics"></p>
    <label>Correct the transcription<textarea rows="4" id="draft" disabled></textarea></label>
    <label><input id="confirm" type="checkbox" disabled> I reviewed this text against the image</label>
    <button id="save" disabled>Export reviewed text (.txt)</button></aside></div></section>`;const n=Ln("file"),e=Ln("confirm"),t=yt("draft"),i=yt("preview"),r=yt("status"),s=Ln("scan"),a=Ln("cancel"),o=Ln("save");let c="",l;function d(){l?.abort(),l=void 0,t.value=yt("raw").textContent=yt("metrics").textContent="",e.checked=!1,t.disabled=e.disabled=o.disabled=a.disabled=!0,s.disabled=!c}function h(){d(),c&&URL.revokeObjectURL(c),c="",i.hidden=s.disabled=!0,i.removeAttribute("src")}yt("back").onclick=()=>{h(),fa()},n.onchange=()=>{h();const p=n.files?.[0];if(r.textContent="",!!p){if(!["image/png","image/jpeg"].includes(p.type)||!p.size||p.size>5242880){r.textContent="Select a nonempty PNG or JPEG up to 5 MiB.";return}i.src=c=URL.createObjectURL(p),i.hidden=s.disabled=!1}},a.onclick=()=>{d(),r.textContent="Canceled. Local processing may still finish."},s.onclick=async()=>{d();const p=l=new AbortController;s.disabled=!0,a.disabled=!1,r.textContent="Scanning locally…";try{const y=await wd(n.files[0],Tr,p.signal);if(l!==p)return;r.textContent=y.status==="no_text"?"No text found. Transcribe manually or choose another image.":"Compare the draft with your sign.",yt("raw").textContent=y.text,yt("metrics").textContent=Pd(y),t.value=y.text,t.disabled=!1,m(),t.focus()}catch(y){l===p&&(r.textContent=String(y)+" Select Scan image to retry.")}finally{l===p&&(s.disabled=!1,a.disabled=!0)}};function m(){e.checked=!1,e.disabled=!t.value.trim(),o.disabled=!0}t.oninput=m,e.onchange=()=>{o.disabled=!e.checked||!t.value.trim()},o.onclick=()=>Cd(t.value,e.checked),n.focus()}async function Id(){if(yn)try{({token:Tr,settings:dn}=await Yv())}catch{_i.innerHTML='<section class="shell" role="alert">Native session unavailable. Check the launcher. <button id="retry">Retry</button></section>',yt("retry").onclick=Id;return}fa()}Id();
