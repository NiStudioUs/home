((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={
ebj(d,e){var w,v,u,t=A.a([],e.h("E<apB<0>>"))
for(w=d.length,v=e.h("apB<0>"),u=0;u<d.length;d.length===w||(0,A.C)(d),++u)t.push(new B.apB(d[u],v))
if(t.length===0)return A.eW(A.a([],e.h("E<0>")),e.h("J<0>"))
w=new A.ay($.aL,e.h("ay<J<0>>"))
B.enP(t,new B.by5(new A.tG(w,e.h("tG<J<0>>")),t,e))
return w},
evC(d){return d!=null},
enP(d,e){var w,v={},u=v.a=v.b=0,t=new B.cCD(v,d,e)
for(w=d.length;u<d.length;d.length===w||(0,A.C)(d),++u)d[u].bTP(t)},
by5:function by5(d,e,f){this.a=d
this.b=e
this.c=f},
agD:function agD(d,e,f){this.c=d
this.d=e
this.$ti=f},
apB:function apB(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
cCE:function cCE(d,e){this.a=d
this.b=e},
cCF:function cCF(d,e){this.a=d
this.b=e},
cCD:function cCD(d,e,f){this.a=d
this.b=e
this.c=f},
djK(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.length
if(h<5)return new A.de(0,f,g)
w=h-5
for(h=d.$flags|0,v=0;v<=w;){if((d[v]&254)!==232){++v
continue}u=e+v
t=u-g
if(t>5)f=0
else for(s=0;s<t;++s)f=(f&119)<<1&255
r=v+4
q=d[r]
p=q!==0
if(!p||q===255){o=f>>>1
o=(23>>>(o&7)&1)!==0&&o<16}else o=!1
if(o){p=v+3
o=v+2
n=v+1
m=(q<<24|d[p]<<16|d[o]<<8|d[n])>>>0
for(l=f>>>1,k=f===0,j=u+5,i=null;;){i=m-j>>>0
if(k)break
s=D.aMt[l]
q=C.c.dI(i,24-s*8)&255
if(!(q===0||q===255))break
m=(i^D.aLf[s])>>>0}h&2&&A.q(d)
d[r]=~((i>>>24&1)-1)&255
d[p]=i>>>16&255
d[o]=i>>>8&255
d[n]=i&255
v+=5
f=0}else{f=(f|1)>>>0
if(!p||q===255)f=(f|16)>>>0;++v}g=u}return new A.de(v,f,g)},
be0:function be0(d,e){this.a=d
this.b=e
this.c=0},
azg:function azg(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=0
_.a=g},
bhn:function bhn(d){var _=this
_.a=d
_.d=_.c=0
_.e=!1},
dE0(){return new B.bcW()},
bcW:function bcW(){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$
_.ay=0
_.ch=-1
_.cx=_.CW=0
_.fr=_.dy=_.dx=_.db=_.cy=$
_.fx=0},
bcY:function bcY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcX:function bcX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJ8(){var w,v=new Uint8Array(0),u=x.i9,t=A.a([],u)
u=A.a([],u)
w=B.KJ(768)
v=new B.bHx(new B.bU5(v),t,u,w,D.Nl,new Uint8Array(0))
v.bbs()
return v},
dJ9(d,e){var w=d.gt(d),v=w<e?w:e,u=new Uint8Array(v),t=d.pL(u,0,v)
return t===v?u:A.iB(u,0,t)},
bHx:function bHx(d,e,f,g,h,i){var _=this
_.a=d
_.b=2
_.c=0
_.d=3
_.e=5
_.f=0
_.r=e
_.x=_.w=$
_.y=f
_.Q=_.z=$
_.as=g
_.ay=_.ax=_.at=$
_.cy=_.cx=_.CW=_.ch=0
_.db=h
_.dx=i
_.fx=_.fr=_.dy=0
_.fy=!1
_.id=_.go=0},
rr:function rr(d,e){this.a=d
this.b=e},
aY1:function aY1(d,e){this.a=d
this.b=e},
cok:function cok(d,e){this.a=d
this.b=e},
KJ(d){var w=new Uint16Array(d)
C.cl.bX(w,0,d,1024)
return new B.a1r(w)},
a1r:function a1r(d){this.a=d},
bU5:function bU5(d){var _=this
_.a=4294967295
_.b=0
_.c=d
_.e=_.d=0},
cc9:function cc9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=0
_.e=f
_.f=0
_.r=null
_.w=g
_.y=_.x=!0
_.Q=_.z=null
_.as=0
_.at=!1
_.ax=0
_.ay=h},
b6V:function b6V(d,e){this.a=d
this.b=e},
ccx:function ccx(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.w=_.r=_.f=0
_.x=h
_.y=i
_.a=j},
el5(d,e){var w=null,v=d==null,u=v?"Invalid XZ archive":"Invalid XZ archive: "+d
if(!v&&C.e.aM(d,"LZMA dictionary size "))return new E.Xq(u,w,w)
v=D.bSM.n(0,d)
return v?new E.H8(u,w,w):new E.qD(u,w,w)},
cc6:function cc6(d,e){this.a=d
this.b=e},
cc8:function cc8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cc7:function cc7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ccD:function ccD(d){var _=this
_.a=-1
_.r=_.f=_.e=0
_.x=d},
eFE(d,e){var w=e*1032,v=d<w?d:w
if(v<=0)return null
return v<524288e3?v:524288e3},
el9(d){var w,v,u,t,s,r
if(d==null)return!1
for(w=d.length,v=0;v+4<=w;){u=d[v]
t=d[v+1]
s=d[v+2]
r=d[v+3]
if((u|t<<8)>>>0===1)return!0
v+=4+((s|r<<8)>>>0)}return!1},
ccN(d){return d.length<C.c.O(J.dDj(C.p.gac(d)),1)?new Uint8Array(A.br(d)):d},
el8(d){var w,v,u,t
if(d instanceof E.lz)return E.hE(d.c0(),0)
w=d.aaI(d.gb7(d))
v=new Uint8Array(1048576)
for(u=0;;){t=w.pL(v,0,1048576)
if(t<=0)return u
u=E.hE(A.iB(v,0,t),u)}},
ccB:function ccB(d,e,f){this.a=d
this.c=e
this.d=f},
amA:function amA(d,e){this.a=d
this.b=e},
aQA:function aQA(d,e,f,g){var _=this
_.b=0
_.c=d
_.w=_.r=_.f=_.e=_.d=0
_.x=""
_.y=null
_.z=e
_.as=_.Q=!1
_.ax=_.at=null
_.ch=f
_.cx=_.CW=null
_.cy=g
_.db=!1},
ccR:function ccR(d,e){this.a=d
this.b=e},
ccQ:function ccQ(d,e){this.a=d
this.b=e},
ccP:function ccP(d){this.a=d},
ccJ:function ccJ(d){this.a=d},
ccK:function ccK(){},
ccL:function ccL(d){this.a=d},
ccM:function ccM(d,e,f){this.a=d
this.b=e
this.c=f},
ccS:function ccS(d,e,f){this.a=d
this.b=e
this.c=f},
ccO:function ccO(d){this.a=d},
aTU:function aTU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
ckE:function ckE(d){this.a=d
this.b=0},
amB:function amB(){var _=this
_.as=_.Q=_.y=_.x=_.w=_.r=_.f=_.e=_.c=_.a=0
_.at=""
_.CW=_.ch=_.ax=null},
ccI:function ccI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dSP(d){var w,v,u,t,s,r
if(d==null)return null
w=A.lT(d)
for(v=d.length,u=0;t=u+4,t<=v;){s=w.getUint16(u,!0)
r=w.getUint16(u+2,!0)
if(s===21589&&r>=5&&u+9<=v)return(d[t]&1)!==0?w.getUint32(u+5,!0):null
u+=4+r}return null},
aQz:function aQz(){this.a=$},
ccC:function ccC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ell(d,e,f,g,h){var w,v,u,t,s,r,q
for(w=d.$flags|0,v=e,u=f,t=g;t>0;){s=h-u
s=s<t?s:t
for(r=0;r<s;++r){q=d[u+r]
w&2&&A.q(d)
d[v+r]=q}v+=s
u+=s
t-=s
if(u===h)u=0}return v},
dNl(d,e,f,g){var w,v,u
d.$flags&2&&A.q(d,11)
w=g
v=f
u=e
do{d.setUint32(u,d.getUint32(v,!0),!0)
d.setUint32(u+4,d.getUint32(v+4,!0),!0)
u+=8
v+=8
w-=8}while(w>0)},
aQM:function aQM(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.x=d
_.y=e
_.z=f
_.Q=g
_.ay=_.ax=_.at=_.as=0
_.ch=h
_.a=i
_.b=j
_.c=k
_.d=l
_.e=m
_.f=n
_.w=_.r=$},
amH(d){return new B.aQC(d,null,null)},
es7(){return A.aa(B.amH("Block header is truncated"))},
ew4(){return A.aa(B.amH("Raw block is truncated"))},
ewo(){return A.aa(B.amH("RLE block byte is missing"))},
esP(){return A.aa(B.amH("Compressed block is truncated"))},
ewc(){return A.aa(B.amH("Reserved block type"))},
es9(d){return A.aa(B.amH("Block of "+d+" bytes exceeds the block limit"))},
aQC:function aQC(d,e,f){this.a=d
this.b=e
this.c=f},
cd0:function cd0(d,e){this.a=d
this.b=e
this.c=!1},
qk(d){return new B.aQF(d,null,null)},
evX(d){var w,v
for(w=1,v=0;v<d;++v)w*=2
return w},
eDf(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(e>=f)throw A.n(B.qk("Frame header is missing"))
w=d[e]
if((w&8)!==0)throw A.n(B.qk("Reserved bit is set in the frame header"))
v=e+1
u=(w&32)===0
t=!u
if(u){if(v>=f)throw A.n(B.qk("Window descriptor is missing"))
s=d[v];++v
r=B.evX(10+(s>>>3))
q=r+C.c.a3(r,8)*(s&7)}else q=0
p=F.Gl[w&3]
o=v+p
if(o>f)throw A.n(B.qk("Dictionary id is truncated"))
for(n=0,m=0;m<p;++m)n=(n|C.c.bC(d[v+m],m<<3>>>0))>>>0
l=w>>>6
if(l===0)k=t?1:0
else k=C.c.bC(1,l)
v=o+k
if(v>f)throw A.n(B.qk("Frame content size is truncated"))
if(k>0){for(m=k-1,j=0;m>=0;--m){if(j>35184372088832)throw A.n(B.qk("Frame content size is too large to decode"))
j=j*256+d[o+m]}if(k===2)j+=256
i=j}else{v=o
i=null}if(t){i.toString
q=i}if(q>g)throw A.n(E.bbS("Window of "+q+" bytes is above the "+g+" limit"))
return new B.cd8(v-e,q,i,n,(w&4)!==0)},
elc(d,e){var w=e.c
if(w!=null&&d!==w)throw A.n(B.qk("Frame produced "+d+" bytes against the "+A.r(w)+" it declared"))},
dxf(d,e,f,g,h){if(g===0)return
if(d.gt(d)<g)throw A.n(B.qk(h))
if(d.pL(e,f,g)<g)throw A.n(B.qk(h))},
aQF:function aQF(d,e,f){this.a=d
this.b=e
this.c=f},
cd8:function cd8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cd6:function cd6(d,e,f){this.a=d
this.b=e
this.c=f},
zB(d){return new B.aQL(d,null,null)},
eva(){return A.aa(B.zB("Literals section is empty"))},
dz8(){return A.aa(B.zB("Literals header is truncated"))},
dRL(){return A.aa(B.zB("Literals are larger than a block"))},
ewp(){return A.aa(B.zB("RLE literal byte is missing"))},
ew5(){return A.aa(B.zB("Raw literals are truncated"))},
esL(){return A.aa(B.zB("Coded literals are truncated"))},
exp(){return A.aa(B.zB("Treeless literals without an earlier tree"))},
ev9(){return A.aa(B.zB("Literal streams are missing"))},
etR(){return A.aa(B.zB("Four streams need at least ten bytes"))},
etS(){return A.aa(B.zB("Four streams need at least six literals"))},
ev0(){return A.aa(B.zB("Jump table declares an empty stream"))},
ev1(){return A.aa(B.zB("Jump table overruns the streams"))},
aQL:function aQL(d,e,f){this.a=d
this.b=e
this.c=f},
cdi:function cdi(d,e,f,g,h){var _=this
_.a=d
_.c=_.b=0
_.d=e
_.e=f
_.f=g
_.r=h
_.w=!1},
pv(d){return new B.aQO(d,null,null)},
ewH(){return A.aa(B.pv("Sequences section is empty"))},
dSu(){return A.aa(B.pv("Sequence count is truncated"))},
etK(){return A.aa(B.pv("Extraneous data present in the sequences section"))},
esR(){return A.aa(B.pv("Compression modes byte is missing"))},
ewb(){return A.aa(B.pv("Reserved bits in the compression modes"))},
ewG(){return A.aa(B.pv("Sequence bitstream is missing"))},
es8(){return A.aa(B.pv("Block output is larger than a block"))},
ewr(){return A.aa(B.pv("RLE table symbol is missing"))},
ew9(){return A.aa(B.pv("Repeat mode with no table to repeat"))},
evI(d){return A.aa(B.pv("Sequences reach outside the block: "+d.k(0)))},
ewq(d){return A.aa(B.pv("RLE table symbol "+d+" is too large"))},
aQO:function aQO(d,e,f){this.a=d
this.b=e
this.c=f},
cdr:function cdr(){},
cdt:function cdt(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.y=_.x=_.w=_.r=_.f=_.e=_.d=0
_.z=!1},
dNc(d,e){return(d[e]|d[e+1]<<8|d[e+2]<<16|d[e+3]<<24)>>>0},
cd3:function cd3(d,e){this.a=d
this.b=e},
cd5:function cd5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cd4:function cd4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQP(d,e){var w,v
try{w=d.es(0,e)
return w}catch(v){if(x.lW.b(A.a2(v)))return null
else throw v}},
eFF(d,e,f){var w=B.dQP(C.at,d)
w=w
return w==null?A.fo(new A.P(d,new B.dqw(),A.ce(d).h("P<av.E,m>")),0,null):w},
eFG(d,e){var w
if(e.gt(e)<5||e.bl()!==1||e.a6()!==E.hE(d,0))return null
w=B.dQP(C.at,e.c0())
return w==null||w.length===0?null:w},
dqw:function dqw(){},
dDS(d){return new B.Xr(d,null,null)},
e3F(d){return new B.Xs(d,null,null)},
Xr:function Xr(d,e,f){this.a=d
this.b=e
this.c=f},
Xs:function Xs(d,e,f){this.a=d
this.b=e
this.c=f},
bkt:function bkt(){},
bkw:function bkw(){},
bJU(d,e,f){return new B.EA(d,e,null,A.dUA(),!0,null,null,f.h("EA<0>"))},
EA:function EA(d,e,f,g,h,i,j,k){var _=this
_.x=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i
_.b=j
_.$ti=k},
arl:function arl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
_.cC=d
_.bt=e
_.a0=f
_.k3=g
_.k4=h
_.ok=i
_.p1=null
_.p2=!1
_.p4=_.p3=null
_.R8=j
_.RG=k
_.rx=l
_.ry=m
_.to=n
_.x1=$
_.x2=null
_.xr=$
_.lB$=o
_.py$=p
_.at=q
_.ax=null
_.ay=!1
_.CW=_.ch=null
_.cx=r
_.cy=!0
_.dy=_.dx=_.db=null
_.r=s
_.a=t
_.b=null
_.c=u
_.d=v
_.e=w
_.f=a0
_.$ti=a1},
awc:function awc(){},
afT:function afT(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.a=i},
aZy:function aZy(d,e){var _=this
_.d=$
_.f=_.e=null
_.cA$=d
_.av$=e
_.c=_.a=null},
cUA:function cUA(d){this.a=d},
aZx:function aZx(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
cUz:function cUz(d,e,f){this.a=d
this.b=e
this.c=f},
aw3:function aw3(){},
eoW(d,e){var w,v,u,t=null
d.a.toString
d.z=e
w=d.abP()
v=B.dy7(d)
u=B.cRK(d,A.o(e))
u=A.fD(t,t,t,!0,!0,C.r,t,1,t,t,t,!1,t,!1,t,t,d.a.fx,t,!0,t,t,t,t,t,w,v,u,t,1,t,!0)
return A.eP(u,C.r,new A.cw(C.c7,t,t,new A.bT(new A.az(0,800,0,1/0),B.cRI(d,!1,new B.cRE(d,e),t),t),t),t,!1,!1,t,t,t)},
eoX(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.o(e).ax,l=d.gacF(),k=d.y
k===$&&A.b()
w=d.a
if(k){w.toString
v=72}else{w.toString
v=280}w.toString
k=d.abP()
w=B.dy7(d)
u=B.cRK(d,A.o(e))
u=A.fD(n,n,n,!0,!0,C.r,n,1,n,n,n,!1,n,!1,n,n,d.a.fx,n,!0,n,n,n,n,n,k,w,u,n,1,n,!0)
k=A.bz(e,C.bh)
k=(k==null?n:k.ax)===!0?C.a6:C.z
w=d.y
d.a.toString
k=A.er(n,A.kq(B.cRI(d,w,n,280),C.x,n),C.j,n,n,C.b_,n,k,n,n,n,n,v)
w=m.to
if(w==null){w=m.C
if(w==null)w=m.k3}w=A.amg(w.E(0.3),1,1)
if(l!=null){d.a.toString
t=l.a
s=x.O
r=x.H
q=A.a([B.bJU(A.eP(n,C.r,l.f.$2(e,d),n,!1,!1,n,n,n),new A.b0("sec_"+t,s),r)],x.iO)
p=d.e
if(p!=null){p=p.gI(0)
o=d.e
o.toString
q.push(B.bJU(o,new A.b0("detail_2p_"+p,s),r))}t=new A.cw(C.bm,n,n,new A.bT(new A.az(0,1/0,0,1/0),new B.W2(!0,A.bMa(C.x,n,new A.b0("nav_2p_"+t,s),C.y5,new B.cRF(d),A.doH(),n,n,n,q,!1,n,C.MQ),n),n),n)}else t=C.a8
return A.eP(u,C.r,A.X(A.a([k,w,A.as(t,1,n)],x.p),C.al,n,C.f,C.l,0,n),n,!1,!1,n,n,n)},
eoY(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.o(e).ax,k=d.gacF(),j=d.y
j===$&&A.b()
w=d.a
if(j){w.toString
v=72}else{w.toString
v=280}j=k==null
if(j)w=m
else{w=k.r
w=w==null?m:w.$2(e,d)}if(w==null){d.a.toString
u=m}else u=w
if(u==null){d.a.toString
u=new B.aZm(F.kZ,"Detail Inspector","Select an item or setting on the left to configure advanced options.",m)}t=d.e
w=j?m:k.a
s=x.O
r=x.H
q=A.a([B.bJU(A.cd(!1,C.z,!0,m,u,C.j,m,0,m,m,m,m,m,C.cL),D.ah0,r)],x.iO)
if(t!=null){p=A.N.prototype.gI.call(t,0)
q.push(B.bJU(A.n6(!1,t,new B.cRG(d),x.K),new A.b0("opened_"+p,s),r))}o=A.bMa(C.x,m,new A.b0("detail_3p_"+A.r(w),s),C.y5,new B.cRH(d),A.doH(),m,m,m,q,!1,m,C.MQ)
d.a.toString
w=d.abP()
r=B.dy7(d)
q=B.cRK(d,A.o(e))
q=A.fD(m,m,m,!0,!0,C.r,m,1,m,m,m,!1,m,!1,m,m,d.a.fx,m,!0,m,m,m,m,m,w,r,q,m,1,m,!0)
w=A.a([],x.p)
if(d.y)w.push(new A.aq(v,m,B.cRI(d,!0,m,m),m))
else{d.a.toString
w.push(A.as(B.cRI(d,!1,m,m),10,m))}r=l.to
p=r==null
if(p){n=l.C
if(n==null)n=l.k3}else n=r
w.push(A.amg(n.E(0.3),1,1))
d.a.toString
if(!j){j=k.a
s=new A.lb(new B.W2(!0,k.f.$2(e,d),m),new A.b0("sec_3p_"+j,s))
j=s}else j=C.a8
w.push(A.as(j,13,m))
if(p){j=l.C
if(j==null)j=l.k3}else j=r
w.push(A.amg(j.E(0.3),1,1))
d.a.toString
w.push(A.as(new B.W2(!0,o,m),17,m))
return A.eP(q,C.r,A.X(w,C.al,m,C.f,C.l,0,m),m,!1,!1,m,m,m)},
cRK(d,e){var w=e.p3.gkm()
if(w==null){w=e.ok.r
w=w==null?null:w.aW(e.ax.k3,C.D)}return w},
dy7(d){d.a.toString
return null},
cRI(d,e,f,g){var w,v,u=null,t=A.a([new B.aHV(d.a.e)],x.fT),s=d.r
if(s)w=u
else{w=d.d
w===$&&A.b()}d.a.toString
v=f==null?new B.cRJ(d):f
return new B.aZn(t,w,e,72,g,u,!1,d.gcgk(),v,s,u,u)},
dOQ(d,e){var w,v,u,t,s,r,q=e.d
q===$&&A.b()
w=e.e
v=e.gmg()
u=e.r
t=e.w
s=e.x
r=e.y
r===$&&A.b()
return new B.MG(new A.b1b([q,w,v,u,t,s,r]),d,null)},
cRE:function cRE(d,e){this.a=d
this.b=e},
cRF:function cRF(d){this.a=d},
cRG:function cRG(d){this.a=d},
cRH:function cRH(d){this.a=d},
cRJ:function cRJ(d){this.a=d},
aZn:function aZn(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
cRN:function cRN(d,e,f){this.a=d
this.b=e
this.c=f},
cRM:function cRM(d,e){this.a=d
this.b=e},
cRL:function cRL(d){this.a=d},
aZm:function aZm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
RT:function RT(d,e,f,g){var _=this
_.c=d
_.e=e
_.fx=f
_.a=g},
aqZ:function aqZ(d){var _=this
_.d=$
_.f=_.e=null
_.x=_.w=_.r=!1
_.y=$
_.z=null
_.Q=d
_.c=_.a=null},
cRr:function cRr(d){this.a=d},
cRs:function cRs(d){this.a=d},
cRv:function cRv(d,e){this.a=d
this.b=e},
cRt:function cRt(d){this.a=d},
cRu:function cRu(d,e,f){this.a=d
this.b=e
this.c=f},
cRq:function cRq(d){this.a=d},
cRg:function cRg(d){this.a=d},
cRh:function cRh(d){this.a=d},
cRp:function cRp(d,e){this.a=d
this.b=e},
cRn:function cRn(d){this.a=d},
cRo:function cRo(d,e){this.a=d
this.b=e},
cRk:function cRk(d,e){this.a=d
this.b=e},
cRl:function cRl(d,e){this.a=d
this.b=e},
cRj:function cRj(d){this.a=d},
cRm:function cRm(d,e){this.a=d
this.b=e},
cRi:function cRi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aZo:function aZo(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
_.iF=d
_.cC=e
_.bt=f
_.a0=g
_.k3=h
_.k4=i
_.ok=j
_.p1=null
_.p2=!1
_.p4=_.p3=null
_.R8=k
_.RG=l
_.rx=m
_.ry=n
_.to=o
_.x1=$
_.x2=null
_.xr=$
_.lB$=p
_.py$=q
_.at=r
_.ax=null
_.ay=!1
_.CW=_.ch=null
_.cx=s
_.cy=!0
_.dy=_.dx=_.db=null
_.r=t
_.a=u
_.b=null
_.c=v
_.d=w
_.e=a0
_.f=a1},
bMY:function bMY(d,e){this.a=d
this.b=e},
mr:function mr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
aHV:function aHV(d){this.b=d},
W2:function W2(d,e,f){this.c=d
this.d=e
this.a=f},
MG:function MG(d,e,f){this.r=d
this.b=e
this.a=f},
b7G:function b7G(){},
a0h:function a0h(d,e,f){this.a=d
this.b=e
this.$ti=f},
a0s:function a0s(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.z=i
_.Q=j
_.as=k
_.ay=l
_.ch=m
_.a=n
_.$ti=o},
a5Q:function a5Q(d){var _=this
_.d=null
_.e=!1
_.c=_.a=null
_.$ti=d},
cUk:function cUk(d){this.a=d},
cUn:function cUn(d){this.a=d},
cUl:function cUl(d,e){this.a=d
this.b=e},
cUm:function cUm(d){this.a=d},
cUh:function cUh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUi:function cUi(d,e){this.a=d
this.b=e},
cUj:function cUj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUf:function cUf(d){this.a=d},
cUe:function cUe(d,e){this.a=d
this.b=e},
cUg:function cUg(d){this.a=d},
cUd:function cUd(d,e){this.a=d
this.b=e},
aZs:function aZs(d,e,f,g){var _=this
_.e=d
_.f=e
_.c=f
_.a=g},
asj:function asj(d,e,f,g,h){var _=this
_.S=d
_.aD=e
_.N$=f
_.dy=g
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=h
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
a5O:function a5O(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.CW=s
_.cx=t
_.cy=u
_.db=v
_.a=w
_.$ti=a0},
a5P:function a5P(d,e,f,g,h){var _=this
_.r=_.f=_.e=_.d=!1
_.w=null
_.x=!1
_.y=d
_.z=e
_.Q=f
_.as=g
_.c=_.a=null
_.$ti=h},
cU2:function cU2(d){this.a=d},
cU1:function cU1(d,e){this.a=d
this.b=e},
cU_:function cU_(d){this.a=d},
cU0:function cU0(d){this.a=d},
cTY:function cTY(d){this.a=d},
cTZ:function cTZ(d){this.a=d},
cTX:function cTX(d,e){this.a=d
this.b=e},
cU7:function cU7(d){this.a=d},
cU8:function cU8(d){this.a=d},
cU6:function cU6(d,e){this.a=d
this.b=e},
cU9:function cU9(d){this.a=d},
cU5:function cU5(d,e){this.a=d
this.b=e},
cUa:function cUa(d){this.a=d},
cU4:function cU4(d){this.a=d},
cUb:function cUb(d){this.a=d},
cU3:function cU3(d){this.a=d},
cUc:function cUc(d,e,f){this.a=d
this.b=e
this.c=f},
aZv:function aZv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
p4(d,e,f,g){return new B.a0o(d,g,f,e,null)},
a0o:function a0o(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.a=h},
eze(){return D.anZ},
b3c:function b3c(){},
agi:function agi(d,e){this.e=d
this.a=e},
arf:function arf(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
cXs:function cXs(d,e){this.a=d
this.b=e},
aIE:function aIE(d){this.a=d},
bQo:function bQo(){},
b7J:function b7J(){},
aOm:function aOm(d,e){this.a=d
this.b=e},
c64:function c64(){},
eiU(d){var w=J.a6(d)
return new A.hc(A.aV(w.i(d,"label")),C.b.eu(D.aWW,new B.c65(d),new B.c66()),A.a3(w.i(d,"detail")))},
c65:function c65(d){this.a=d},
c66:function c66(){},
dHw(d,e,f,g){var w,v=null,u=B.dHx(0,C.rz,"0.0","",C.f0,C.a0,C.a0,C.a0,D.aTW,!1,v,v,v,v,v,v,v,0,D.aC5,C.en,"",D.oX,D.iJ,0,D.aTX,1,0,0,0,0,0,0,"","",D.eW,C.GH)
u=new B.w_(d,g,e,f,new A.cU(v,v,x.h1),A.a([],x.dw),A.a([],x.aE),A.a([],x.hx),$.vo(),$.tX,u)
u.aN(0,u.gbop(),x.bI)
u.aN(0,u.gbFN(),x.jo)
u.aN(0,u.gbCb(),x.es)
u.aN(0,u.gbAI(),x.nP)
u.aN(0,u.gbGN(),x.gA)
u.aN(0,u.gbCQ(),x.jp)
u.aN(0,u.gbCT(),x.aG)
u.aN(0,u.gbD6(),x.aj)
u.aN(0,u.gbFP(),x.lE)
u.aN(0,u.gbGF(),x.fw)
u.aN(0,u.gbC7(),x.jk)
u.aN(0,u.gbC9(),x.oG)
u.aN(0,u.gbC5(),x.iQ)
u.aN(0,u.gbDd(),x.h7)
u.aN(0,u.gbGB(),x.jv)
w=x.lb
u.aps(0,u.gbCf(),B.dQE(w),w)
w=x.kK
u.aps(0,u.gbCd(),B.dQE(w),w)
u.bw0()
return u},
dQE(d){return new B.djB(d)},
dHx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){return new B.dj(a2,v,a1,w,b5,h,l,a9,a8,a7,b0,b1,k,i,j,b3,g,b2,a0,f,a6,a3,n,d,r,q,s,o,t,p,a5,m,e,a4,u,b4)},
w_:function w_(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.at=d
_.ax=e
_.ay=f
_.ch=g
_.cx=_.CW=null
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.a=m
_.b=$
_.c=n
_.d=!1},
byl:function byl(d){this.a=d},
bym:function bym(d){this.a=d},
byn:function byn(d){this.a=d},
byo:function byo(d){this.a=d},
byp:function byp(d){this.a=d},
byt:function byt(){},
byq:function byq(){},
byr:function byr(){},
bys:function bys(d){this.a=d},
byO:function byO(d,e){this.a=d
this.b=e},
byP:function byP(d){this.a=d},
byA:function byA(){},
byN:function byN(d){this.a=d},
byw:function byw(d){this.a=d},
byx:function byx(d){this.a=d},
byy:function byy(d){this.a=d},
byz:function byz(d){this.a=d},
byB:function byB(d,e){this.a=d
this.b=e},
byC:function byC(){},
byD:function byD(){},
byE:function byE(d){this.a=d},
byF:function byF(d){this.a=d},
byG:function byG(){},
byJ:function byJ(d){this.a=d},
byH:function byH(d){this.a=d},
byI:function byI(d){this.a=d},
byK:function byK(){},
byL:function byL(d){this.a=d},
byM:function byM(d){this.a=d},
byv:function byv(){},
byu:function byu(){},
djB:function djB(d){this.a=d},
lw:function lw(){},
B2:function B2(d){this.a=d},
J2:function J2(){},
Qo:function Qo(){},
Qn:function Qn(){},
LU:function LU(d){this.a=d},
Rm:function Rm(d,e){this.a=d
this.b=e},
JL:function JL(){},
Qp:function Qp(){},
Tm:function Tm(){},
UW:function UW(d,e){this.a=d
this.b=e},
pU:function pU(d){this.a=d},
J3:function J3(d){this.a=d},
Ql:function Ql(d,e){this.a=d
this.b=e},
acv:function acv(d,e){this.a=d
this.b=e},
Qm:function Qm(d,e){this.a=d
this.b=e},
pT:function pT(d,e){this.a=d
this.b=e},
dj:function dj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ch=s
_.CW=t
_.cx=u
_.cy=v
_.db=w
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5
_.id=a6
_.k1=a7
_.k2=a8
_.k3=a9
_.k4=b0
_.ok=b1
_.p1=b2
_.p2=b3
_.p3=b4
_.p4=b5},
axV:function axV(d){this.a=d},
elJ(d){if(d<1024)return""+d+" B"
if(d<1048576)return C.d.aL(d/1024,1)+" KB"
return C.d.aL(d/1048576,1)+" MB"},
a8M:function a8M(d){this.a=d},
amY:function amY(){var _=this
_.d=null
_.e=!0
_.c=_.a=_.f=null},
cgQ:function cgQ(d){this.a=d},
cgR:function cgR(d){this.a=d},
cgS:function cgS(d,e){this.a=d
this.b=e},
cgT:function cgT(d,e){this.a=d
this.b=e},
cgY:function cgY(){},
cgW:function cgW(d){this.a=d},
cgX:function cgX(d){this.a=d},
cgZ:function cgZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cgV:function cgV(d){this.a=d},
cgU:function cgU(d,e){this.a=d
this.b=e},
ch_:function ch_(d){this.a=d},
cgO:function cgO(d,e){this.a=d
this.b=e},
cgP:function cgP(d,e){this.a=d
this.b=e},
aGH:function aGH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aav:function aav(d){this.a=d},
aof:function aof(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cnw:function cnw(d){this.a=d},
cns:function cns(){},
cnt:function cnt(){},
cnv:function cnv(d,e){this.a=d
this.b=e},
cnu:function cnu(d,e){this.a=d
this.b=e},
ebo(d){return A.fQ(new B.byT(d),!0,null,x.H)},
ebp(){return E.ajC(new B.byV(),x.H)},
acw:function acw(d,e){this.c=d
this.a=e},
byT:function byT(d){this.a=d},
byS:function byS(){},
byV:function byV(){},
byU:function byU(){},
byQ:function byQ(){},
byR:function byR(){},
acx:function acx(d,e){this.c=d
this.a=e},
aWl:function aWl(){var _=this
_.d=!1
_.c=_.a=_.e=null},
cDD:function cDD(d){this.a=d},
cCY:function cCY(d){this.a=d},
cCZ:function cCZ(){},
cD_:function cD_(){},
cDv:function cDv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cD5:function cD5(){},
cD6:function cD6(){},
cDd:function cDd(){},
cDe:function cDe(){},
cDb:function cDb(d){this.a=d},
cD4:function cD4(d){this.a=d},
cDc:function cDc(){},
cDf:function cDf(){},
cDq:function cDq(){},
cDw:function cDw(){},
cDx:function cDx(){},
cDy:function cDy(){},
cDz:function cDz(){},
cDA:function cDA(){},
cDB:function cDB(){},
cDC:function cDC(){},
cDg:function cDg(){},
cDh:function cDh(){},
cDi:function cDi(){},
cDj:function cDj(){},
cDk:function cDk(){},
cDa:function cDa(d){this.a=d},
cD2:function cD2(d){this.a=d},
cD3:function cD3(d){this.a=d},
cDl:function cDl(){},
cDm:function cDm(){},
cDn:function cDn(){},
cDo:function cDo(){},
cD9:function cD9(){},
cDp:function cDp(){},
cDr:function cDr(){},
cDs:function cDs(){},
cDt:function cDt(){},
cD8:function cD8(){},
cDu:function cDu(d,e){this.a=d
this.b=e},
cD7:function cD7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cD0:function cD0(){},
cD1:function cD1(){},
b7o:function b7o(){},
aUF:function aUF(d){this.a=d},
cpf:function cpf(d){this.a=d},
b3s:function b3s(d){this.a=d},
dah:function dah(){},
dai:function dai(d){this.a=d},
dag:function dag(d){this.a=d},
b3d:function b3d(d,e,f){this.c=d
this.d=e
this.a=f},
aQU:function aQU(d){this.a=d},
cdR:function cdR(){},
ZN:function ZN(d,e){this.c=d
this.a=e},
aWw:function aWw(){var _=this
_.d=!1
_.c=_.a=_.e=null},
cDU:function cDU(d){this.a=d},
cDV:function cDV(){},
cDW:function cDW(){},
cEa:function cEa(){},
cEb:function cEb(d){this.a=d},
cE9:function cE9(d,e,f){this.a=d
this.b=e
this.c=f},
cE8:function cE8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cE0:function cE0(){},
cE1:function cE1(){},
cE5:function cE5(d){this.a=d},
cE3:function cE3(){},
cE4:function cE4(){},
cE6:function cE6(d){this.a=d},
cE7:function cE7(d,e){this.a=d
this.b=e},
cE2:function cE2(){},
cE_:function cE_(d,e){this.a=d
this.b=e},
cDX:function cDX(d){this.a=d},
cDY:function cDY(d,e){this.a=d
this.b=e},
cDZ:function cDZ(d,e){this.a=d
this.b=e},
b7r:function b7r(){},
aO7:function aO7(d,e){this.c=d
this.a=e},
akk:function akk(d,e){this.c=d
this.a=e},
atJ:function atJ(){var _=this
_.r=_.f=_.e=_.d=null
_.x=_.w=!1
_.y=null
_.z=!1
_.c=_.a=null},
dbp:function dbp(d,e){this.a=d
this.b=e},
dbq:function dbq(d){this.a=d},
dbr:function dbr(d,e,f){this.a=d
this.b=e
this.c=f},
dbs:function dbs(d){this.a=d},
dbt:function dbt(d,e,f){this.a=d
this.b=e
this.c=f},
dbu:function dbu(d,e){this.a=d
this.b=e},
dbw:function dbw(d){this.a=d},
dbv:function dbv(d,e){this.a=d
this.b=e},
zR:function zR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aYh:function aYh(d){this.a=d},
a4Z:function a4Z(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aVJ:function aVJ(){this.d=!1
this.c=this.a=null},
cyj:function cyj(){},
cyk:function cyk(d){this.a=d},
cyi:function cyi(d){this.a=d},
cyl:function cyl(d){this.a=d},
eE3(d,e,f){var w=null
return A.e2(C.r,new B.dpQ(e,f),w,w,d,!0,!0,!0,w,w,!1,!0,x.N)},
dpQ:function dpQ(d,e){this.a=d
this.b=e},
VH:function VH(d,e,f){this.c=d
this.d=e
this.a=f},
aWd:function aWd(){var _=this
_.e=_.d=$
_.c=_.a=null},
cBL:function cBL(d){this.a=d},
cBT:function cBT(){},
cBU:function cBU(d){this.a=d},
cBV:function cBV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBP:function cBP(d,e){this.a=d
this.b=e},
cBQ:function cBQ(d){this.a=d},
cBO:function cBO(d,e){this.a=d
this.b=e},
cBR:function cBR(d){this.a=d},
cBN:function cBN(d){this.a=d},
cBS:function cBS(d,e){this.a=d
this.b=e},
cBM:function cBM(d,e){this.a=d
this.b=e},
aSq:function aSq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apu:function apu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDR:function aDR(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
byk:function byk(d,e,f){this.a=d
this.b=e
this.c=f},
am8:function am8(d){this.a=d},
b6t:function b6t(){this.c=this.a=null},
dh7:function dh7(d){this.a=d},
dh6:function dh6(d,e,f){this.a=d
this.b=e
this.c=f},
dh5:function dh5(d,e,f){this.a=d
this.b=e
this.c=f},
aDZ:function aDZ(d){this.a=d},
bzM:function bzM(d,e){this.a=d
this.b=e},
aK2:function aK2(d){this.a=d},
bTC:function bTC(d){this.a=d},
bTB:function bTB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
acJ:function acJ(d){this.a=d},
aWx:function aWx(d){var _=this
_.e=_.d=!1
_.f=null
_.r=d
_.c=_.a=null},
cEk:function cEk(){},
cEl:function cEl(d){this.a=d},
cEd:function cEd(d){this.a=d},
cEe:function cEe(d){this.a=d},
cEf:function cEf(d){this.a=d},
cEc:function cEc(d){this.a=d},
cEj:function cEj(d){this.a=d},
cEg:function cEg(){},
cEh:function cEh(d,e,f){this.a=d
this.b=e
this.c=f},
cEi:function cEi(){},
a6S:function a6S(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eDc(d){var w=d.cx,v=C.e.aM(w,"http")
if(v)return new A.yI(w,1,null,C.qR)
w=d.cy
if(w.length!==0)return new A.kJ(w,1)
return null},
eyo(d,e,f){var w=null,v="Templates",u=f.p4!==D.eW&&f.a!==D.fj,t=new B.dmU(A.ab(d,!1,x.g)),s=u?"Google Drive":w,r=u?new B.dmF(e):w
return A.a([new B.mr("account","Account",D.G6,new B.dmG(t,e),r,s),new B.mr("appearance","Appearance",C.pb,new B.dmH(t,f),new B.dmM(),"Theme"),new B.mr("organization","Organize",C.Fm,new B.dmN(t,f),new B.dmO(),"Tags"),new B.mr("templates",v,F.xr,new B.dmP(),new B.dmQ(),v),new B.mr("security","Privacy",C.Fd,new B.dmR(t,f),new B.dmS(),"App lock"),new B.mr("storage","Storage",D.Ft,new B.dmT(t,f),new B.dmI(),"Cleanup"),new B.mr("help","Help",C.Fb,new B.dmJ(),new B.dmK(),"Feature Guides"),new B.mr("about","About",C.fO,new B.dmL(t),w,w)],x.fc)},
aJX:function aJX(d,e,f){this.c=d
this.d=e
this.a=f},
bTi:function bTi(d,e){this.a=d
this.b=e},
bTj:function bTj(d,e){this.a=d
this.b=e},
bTk:function bTk(d){this.a=d},
bTl:function bTl(d,e){this.a=d
this.b=e},
aJY:function aJY(d,e,f){this.c=d
this.d=e
this.a=f},
bTm:function bTm(d,e){this.a=d
this.b=e},
bTn:function bTn(d){this.a=d},
bTo:function bTo(d){this.a=d},
bTp:function bTp(d){this.a=d},
aK_:function aK_(d,e,f){this.c=d
this.d=e
this.a=f},
bTs:function bTs(d){this.a=d},
bTt:function bTt(d){this.a=d},
dmU:function dmU(d){this.a=d},
dmG:function dmG(d,e){this.a=d
this.b=e},
dmF:function dmF(d){this.a=d},
dmH:function dmH(d,e){this.a=d
this.b=e},
dmM:function dmM(){},
dmN:function dmN(d,e){this.a=d
this.b=e},
dmO:function dmO(){},
dmP:function dmP(){},
dmE:function dmE(d){this.a=d},
dmQ:function dmQ(){},
dmR:function dmR(d,e){this.a=d
this.b=e},
dmS:function dmS(){},
dmT:function dmT(d,e){this.a=d
this.b=e},
dmI:function dmI(){},
dmJ:function dmJ(){},
dmD:function dmD(d){this.a=d},
dmK:function dmK(){},
dmL:function dmL(d){this.a=d},
mH:function mH(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aK0:function aK0(d,e,f){this.c=d
this.d=e
this.a=f},
bTu:function bTu(d,e){this.a=d
this.b=e},
bTv:function bTv(d){this.a=d},
bTw:function bTw(d){this.a=d},
aK1:function aK1(d,e,f){this.c=d
this.d=e
this.a=f},
bTx:function bTx(d){this.a=d},
bTy:function bTy(d,e){this.a=d
this.b=e},
bTz:function bTz(d,e){this.a=d
this.b=e},
bTA:function bTA(d){this.a=d},
aJW:function aJW(d){this.a=d},
aMW:function aMW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a8D:function a8D(d){this.a=d},
aRN:function aRN(){var _=this
_.d=!1
_.e=10
_.c=_.a=null},
cgu:function cgu(d,e){this.a=d
this.b=e},
cgt:function cgt(d,e){this.a=d
this.b=e},
cgv:function cgv(d,e){this.a=d
this.b=e},
cgs:function cgs(d,e){this.a=d
this.b=e},
a9W:function a9W(d){this.a=d},
aST:function aST(){var _=this
_.d="peelOff"
_.e=!1
_.w=_.r=_.f=!0
_.c=_.a=null},
ckt:function ckt(d,e){this.a=d
this.b=e},
cks:function cks(d,e){this.a=d
this.b=e},
cku:function cku(d,e){this.a=d
this.b=e},
ckr:function ckr(d,e){this.a=d
this.b=e},
ckv:function ckv(d,e){this.a=d
this.b=e},
ckq:function ckq(d,e){this.a=d
this.b=e},
ckw:function ckw(d,e){this.a=d
this.b=e},
ckp:function ckp(d,e){this.a=d
this.b=e},
ckx:function ckx(){},
cky:function cky(d,e){this.a=d
this.b=e},
cko:function cko(d,e){this.a=d
this.b=e},
aB7:function aB7(d){this.a=d},
blp:function blp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
blr:function blr(){},
blq:function blq(d){this.a=d},
bls:function bls(d,e){this.a=d
this.b=e},
blu:function blu(d){this.a=d},
blt:function blt(d){this.a=d},
blv:function blv(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
blw:function blw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
blx:function blx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bly:function bly(d,e){this.a=d
this.b=e},
blz:function blz(d,e){this.a=d
this.b=e},
bln:function bln(){},
bll:function bll(d){this.a=d},
blm:function blm(d){this.a=d},
blo:function blo(){},
blA:function blA(d,e){this.a=d
this.b=e},
blB:function blB(d,e){this.a=d
this.b=e},
blC:function blC(d){this.a=d},
blD:function blD(d,e){this.a=d
this.b=e},
Zs:function Zs(d){this.a=d},
btu:function btu(d,e){this.a=d
this.b=e},
acl:function acl(d){this.a=d},
aWe:function aWe(){var _=this
_.w=_.r=_.f=_.e=_.d=""
_.x=1
_.c=_.a=null},
cBX:function cBX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBW:function cBW(){},
cC_:function cC_(d,e){this.a=d
this.b=e},
cBZ:function cBZ(d){this.a=d},
cC0:function cC0(d,e){this.a=d
this.b=e},
cBY:function cBY(d,e){this.a=d
this.b=e},
cC1:function cC1(d,e){this.a=d
this.b=e},
cC2:function cC2(d,e){this.a=d
this.b=e},
cC3:function cC3(d,e){this.a=d
this.b=e},
cC4:function cC4(d,e){this.a=d
this.b=e},
cC5:function cC5(d,e){this.a=d
this.b=e},
aEh:function aEh(d){this.a=d},
bBo:function bBo(d,e,f){this.a=d
this.b=e
this.c=f},
bBd:function bBd(){},
bBe:function bBe(){},
bBf:function bBf(){},
bBg:function bBg(){},
bBh:function bBh(){},
bBi:function bBi(){},
bBj:function bBj(){},
bBk:function bBk(){},
bBl:function bBl(d){this.a=d},
bBn:function bBn(d,e){this.a=d
this.b=e},
bBb:function bBb(d,e){this.a=d
this.b=e},
bBa:function bBa(d){this.a=d},
bBc:function bBc(d){this.a=d},
bBm:function bBm(d,e,f){this.a=d
this.b=e
this.c=f},
xl(d,e,f,g,h,i){var w,v,u=null,t=i!=null
if(t&&i===0)return C.a8
w=A.o(d)
v=""+f
if(t)v=v+" / "+A.r(i)
t=A.V(8)
w=w.ok.Q
w=w==null?u:w.aW(h,C.D)
return A.Y(u,A.v(v+" "+e,u,u,u,u,u,w,u,u,u,u),C.j,u,u,new A.Z(g,u,u,t,u,u,C.o),u,u,u,u,C.mG,u,u,u)},
adn:function adn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QT:function QT(d,e){this.c=d
this.a=e},
aXh:function aXh(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=$
_.c=_.a=null},
cJP:function cJP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cJK:function cJK(d){this.a=d},
cJJ:function cJJ(d,e){this.a=d
this.b=e},
cJL:function cJL(d){this.a=d},
cJI:function cJI(d,e){this.a=d
this.b=e},
cJM:function cJM(d){this.a=d},
cJH:function cJH(d,e){this.a=d
this.b=e},
cJN:function cJN(d){this.a=d},
cJO:function cJO(d,e){this.a=d
this.b=e},
cJG:function cJG(d,e){this.a=d
this.b=e},
cJF:function cJF(d,e){this.a=d
this.b=e},
bDj:function bDj(d,e,f){this.a=d
this.b=e
this.c=f},
QU:function QU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aXi:function aXi(d,e){var _=this
_.d=$
_.cA$=d
_.av$=e
_.c=_.a=null},
cJY:function cJY(d,e,f){this.a=d
this.b=e
this.c=f},
cJX:function cJX(d,e,f){this.a=d
this.b=e
this.c=f},
cJW:function cJW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJV:function cJV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cJU:function cJU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cJT:function cJT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cJS:function cJS(d,e,f){this.a=d
this.b=e
this.c=f},
cJQ:function cJQ(d,e){this.a=d
this.b=e},
cJR:function cJR(d){this.a=d},
a6D:function a6D(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
da5:function da5(d){this.a=d},
avJ:function avJ(){},
dR9(d){var w=d.Q
return w==null?null:w.aOg(10)},
adp:function adp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bDk:function bDk(d){this.a=d},
bDl:function bDl(){},
bDm:function bDm(d){this.a=d},
bDn:function bDn(d){this.a=d},
bDo:function bDo(){},
bDp:function bDp(d,e){this.a=d
this.b=e},
bDq:function bDq(d){this.a=d},
bDr:function bDr(d,e){this.a=d
this.b=e},
aSr:function aSr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cjk:function cjk(){},
cjm:function cjm(){},
cjo:function cjo(d,e,f){this.a=d
this.b=e
this.c=f},
cjp:function cjp(d){this.a=d},
cjq:function cjq(){},
cjl:function cjl(d){this.a=d},
cjn:function cjn(){},
cjr:function cjr(d,e){this.a=d
this.b=e},
aXH:function aXH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cLB:function cLB(d){this.a=d},
agI:function agI(d){this.a=d},
b_8:function b_8(){this.d="none"
this.c=this.a=null},
cYM:function cYM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYJ:function cYJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cYK:function cYK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cYG:function cYG(d){this.a=d},
cYH:function cYH(d,e){this.a=d
this.b=e},
cYD:function cYD(d){this.a=d},
cYE:function cYE(d){this.a=d},
cYI:function cYI(d){this.a=d},
cYL:function cYL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cYF:function cYF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cYB:function cYB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYA:function cYA(d){this.a=d},
cYC:function cYC(d){this.a=d},
ere(d){var w
switch(d){case"off":w=F.jC
break
case"high":w=F.wN
break
case"max":w=F.wO
break
default:w=F.oL
break}return w},
ajD:function ajD(d){this.a=d},
b3j:function b3j(d){var _=this
_.d="textMedia"
_.e="longScreenshot"
_.r=_.f=!0
_.w=!1
_.x=d
_.c=_.a=null},
da_:function da_(d,e){this.a=d
this.b=e},
d9Z:function d9Z(d,e){this.a=d
this.b=e},
da0:function da0(d,e){this.a=d
this.b=e},
d9Y:function d9Y(d,e){this.a=d
this.b=e},
da1:function da1(d,e){this.a=d
this.b=e},
d9X:function d9X(d,e){this.a=d
this.b=e},
da2:function da2(d,e){this.a=d
this.b=e},
d9W:function d9W(d,e){this.a=d
this.b=e},
da3:function da3(d,e){this.a=d
this.b=e},
d9V:function d9V(d,e){this.a=d
this.b=e},
da4:function da4(d,e){this.a=d
this.b=e},
d9U:function d9U(d,e){this.a=d
this.b=e},
a34:function a34(d){this.a=d},
al5:function al5(d){this.a=d},
au4:function au4(){var _=this
_.d=$
_.e=null
_.f=0
_.w=_.r=!1
_.c=_.a=null},
de7:function de7(d,e,f){this.a=d
this.b=e
this.c=f},
de8:function de8(d){this.a=d},
de9:function de9(d){this.a=d},
dea:function dea(d){this.a=d},
aP4:function aP4(d){this.a=d},
alu:function alu(d){this.a=d},
b5s:function b5s(){var _=this
_.e=_.d=$
_.c=_.a=null},
dff:function dff(){},
dfe:function dfe(d){this.a=d},
dfc:function dfc(d,e){this.a=d
this.b=e},
dfd:function dfd(d){this.a=d},
dfi:function dfi(){},
dfh:function dfh(d){this.a=d},
dfb:function dfb(d,e){this.a=d
this.b=e},
dfg:function dfg(d){this.a=d},
dfj:function dfj(d,e){this.a=d
this.b=e},
dfa:function dfa(d){this.a=d},
aPJ:function aPJ(d){this.a=d},
cah:function cah(d,e){this.a=d
this.b=e},
caj:function caj(d){this.a=d},
cai:function cai(d,e,f){this.a=d
this.b=e
this.c=f},
aoE:function aoE(d,e){this.c=d
this.a=e},
aoF:function aoF(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
cpE:function cpE(d){this.a=d},
cpB:function cpB(d){this.a=d},
cpC:function cpC(d){this.a=d},
cpA:function cpA(d,e){this.a=d
this.b=e},
cpD:function cpD(d){this.a=d},
aex(d,e){var w=0,v=A.l(x.y),u,t
var $async$aex=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(e.r.length===0){u=!0
w=1
break}w=3
return A.c(A.ae(d,!1).cS(A.fQ(new B.bHm(e),!0,null,x.y)),$async$aex)
case 3:t=g
u=t===!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aex,v)},
bHm:function bHm(d){this.a=d},
bHl:function bHl(d){this.a=d},
bHk:function bHk(d){this.a=d},
ayU(d,e,f){return B.e3Q(d,e,f)},
e3Q(d,e,f){var w=0,v=A.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$ayU=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:f.$1("Downloading backup\u2026")
w=3
return A.c(B.drX(),$async$ayU)
case 3:r=h
n=d.b
q=A.cL(n,$.dA().a).gep()
m=A.k_(r.a,q,null,null)
t=5
w=8
return A.c(e.lD(d.a,q,r.a),$async$ayU)
case 8:p=h
if(!p)throw A.n(D.aAn)
t=2
w=7
break
case 5:t=4
k=s.pop()
o=A.a2(k)
A.au("[BackupManager]","download failed for "+n+": "+A.r(o))
n=A.r(o)
u=new B.Ai(0,0,"Failed to download the backup from Drive: "+n)
w=1
break
w=7
break
case 4:w=2
break
case 7:u=B.Ah(m,f)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ayU,v)},
Ah(d,e){return B.e3P(d,e)},
e3P(a4,a5){var w=0,v=A.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Ah=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0={}
w=3
return A.c(A.eh(a4).i4(),$async$Ah)
case 3:if(!a7){u=new B.Ai(0,0,"Backup file was not found at "+a4)
w=1
break}a5.$1("Reading backup\u2026")
r=null
t=5
w=8
return A.c(A.Ro(a4),$async$Ah)
case 8:q=a7
w=9
return A.c(q.a9D(),$async$Ah)
case 9:r=a7
e=q.r
w=10
return A.c(e.vq$.a.wM(e),$async$Ah)
case 10:t=2
w=7
break
case 5:t=4
a1=s.pop()
p=A.a2(a1)
A.au("[BackupManager]","failed to read backup "+a4+": "+A.r(p))
e=A.r(p)
u=new B.Ai(0,0,"The backup could not be read (not a valid database): "+e)
w=1
break
w=7
break
case 4:w=2
break
case 7:if(A.dFt(r)===0){u=D.ajl
w=1
break}a5.$1("Preparing restore\u2026")
a0.a=a0.b=a0.c=0
t=12
w=15
return A.c($.Ng().uz(),$async$Ah)
case 15:o=a7
n=o.a
w=16
return A.c(B.ayT(n),$async$Ah)
case 16:m=a7
l=A.a([],x.bo)
e=J.nU(r),e=e.gY(e)
case 17:if(!e.p()){w=18
break}k=e.gH(e)
j=k.a
i=J.G(m,j)
if(i==null||J.ee(k.b)){w=17
break}a3=J
w=19
return A.c(n.As(j),$async$Ah)
case 19:h=a3.is(a7)
if(J.aD(h)===0){w=17
break}g=J.cG(J.A6(J.ir(k.b)),new B.bdv(i)).dN(0)
if(!J.a7Z(h,J.dDi(g))){w=17
break}J.ar(l,new B.a6W(j,h,g,k.b))
w=17
break
case 18:if(!J.mf(l,new B.bdw())){u=D.ajk
w=1
break}a5.$1("Restoring data\u2026")
w=20
return A.c(J.dDu(n,new B.bdx(a0,m,l)),$async$Ah)
case 20:t=2
w=14
break
case 12:t=11
a2=s.pop()
f=A.a2(a2)
A.au("[BackupManager]","restore rolled back: "+A.r(f))
u=D.ajj
w=1
break
w=14
break
case 11:w=2
break
case 14:a5.$1("Restore complete")
A.au("[BackupManager]","restore complete \u2014 tombstoned: "+a0.c+", restored: "+a0.b+", tables: "+a0.a)
u=new B.Ai(a0.b,a0.a,null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ah,v)},
ayT(d){var w=0,v=A.l(x.jX),u,t,s,r,q,p,o,n,m,l,k,j
var $async$ayT=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:l=x.N
k=A.x(l,x.gi)
j=J
w=3
return A.c(d.At(),$async$ayT)
case 3:t=j.is(f),s=t.length,r=d.c.a,q=0
case 4:if(!(q<t.length)){w=6
break}p=t[q]
if(p==="userTable"||p==="android_metadata"){w=5
break}o=A.zg("PRAGMA table_info("+p+")")
A.xo(null)
if(r.ge6(r).jk$)A.aa(A.l2("error database_closed",null,null,null))
n=A.aI(l)
j=J
w=7
return A.c(r.ge6(r).xR(r.gjq(),o,null),$async$ayT)
case 7:o=j.am(f)
case 8:if(!o.p()){w=9
break}m=J.G(o.gH(o),"name")
m.toString
n.A(0,A.aV(m))
w=8
break
case 9:if(n.n(0,"hlc"))k.j(0,p,n)
case 5:t.length===s||(0,A.C)(t),++q
w=4
break
case 6:u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ayT,v)},
drX(){var w=0,v=A.l(x.i1),u
var $async$drX=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:u=A.k5(A.k_(A.k5(A.dB()?"/web_storage_dev":"/web_storage").a,".restore",null,null))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$drX,v)},
Ai:function Ai(d,e,f){this.b=d
this.c=e
this.d=f},
bdv:function bdv(d){this.a=d},
bdw:function bdw(){},
bdx:function bdx(d,e,f){this.a=d
this.b=e
this.c=f},
a6W:function a6W(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dd0:function dd0(d){this.a=d},
dd1:function dd1(){},
abK(d){var w=0,v=A.l(x.jO),u,t,s
var $async$abK=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.c(d.a.pM(),$async$abK)
case 3:t=B
w=4
return A.c(B.abI(d),$async$abK)
case 4:s=f
w=5
return A.c(B.abH(d),$async$abK)
case 5:u=new t.aCU(s,f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$abK,v)},
abJ(d,e){var w=0,v=A.l(x.o0),u,t,s
var $async$abJ=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.c(e.a.pM(),$async$abJ)
case 3:w=4
return A.c(B.abI(e),$async$abJ)
case 4:t=g
s=E
w=5
return A.c(B.abH(e),$async$abJ)
case 5:u=s.Zp("dev",g,d,t,F.jC,null)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$abJ,v)},
abI(d){return B.e9z(d)},
e9z(d){var w=0,v=A.l(x.m8),u,t=2,s=[],r,q,p,o
var $async$abI=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=d.a
w=3
return A.c(q.j8().gP(0),$async$abI)
case 3:p=f
if(J.cF(p)){u=p
w=1
break}t=5
q=q.j8()
w=8
return A.c(A.dPQ(q,1,q.$ti.h("bW.T")).gP(0).Hp(0,C.iE),$async$abI)
case 8:q=f
u=q
w=1
break
t=2
w=7
break
case 5:t=4
o=s.pop()
u=p
w=1
break
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$abI,v)},
abH(d){return B.e9y(d)},
e9y(d){var w=0,v=A.l(x.nZ),u,t=2,s=[],r,q,p,o,n
var $async$abH=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=d.a.f
p=q.$ti.h("dW<1>")
w=3
return A.c(new A.dW(q,p).gP(0),$async$abH)
case 3:o=f
if(J.cF(o)){u=o
w=1
break}t=5
w=8
return A.c(A.dPQ(new A.dW(q,p),1,p.h("bW.T")).gP(0).Hp(0,C.iE),$async$abH)
case 8:q=f
u=q
w=1
break
t=2
w=7
break
case 5:t=4
n=s.pop()
u=o
w=1
break
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$abH,v)},
aCU:function aCU(d,e){this.a=d
this.b=e},
dun(d,e){return B.ecI(d,e)},
ecI(d,e){var w=0,v=A.l(x.Z),u,t,s,r,q
var $async$dun=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:A.au("[ImportPreview]","previewFromBytes() called \u2014 "+e.length+" bytes")
t=A.cV()
try{t.sjD(new B.aQz().aPs(e,!1))}catch(p){s=A.a2(p)
q=A.a(["Failed to decode zip: "+A.r(s)],x.s)
u=new B.QS(!1,D.Gc,0,0,D.XI,q,C.a0)
w=1
break}u=B.ado(t.ba(),d)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dun,v)},
ado(e5,e6){var w=0,v=A.l(x.Z),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4
var $async$ado=A.h(function(e8,e9){if(e8===1)return A.i(e9,v)
for(;;)switch(w){case 0:d5=x.s
d6=A.a([],d5)
d7=A.a([],d5)
d8=A.a([],x.U)
d9=D.Gc
e0=0
e1=0
e2=e6.a
w=3
return A.c(e2.j8().gP(0),$async$ado)
case 3:e3=e9
w=4
return A.c(e2.CC(),$async$ado)
case 4:e4=e9
e2=e2.f
w=5
return A.c(new A.dW(e2,e2.$ti.h("dW<1>")).gP(0),$async$ado)
case 5:c1=e9
e2=x.N
c2=A.aI(e2)
for(c3=J.am(e3);c3.p();)c2.A(0,c3.gH(c3).a)
for(c3=J.cD(c1),c4=c3.gY(c1);c4.p();)c2.A(0,c4.gH(c4).a)
t=c2
c2=A.x(e2,x.I)
for(c3=c3.gY(c1);c3.p();){c4=c3.gH(c3)
c2.j(0,c4.a,c4)}s=c2
r=A.x(e2,x.ev)
for(e2=x.bW,c2=new A.LR(e5.a,e2),c2=new A.bI(c2,c2.gt(0),e2.h("bI<av.E>")),e2=e2.h("av.E");c2.p();){c3=c2.d
if(c3==null)c3=e2.a(c3)
if(!c3.ch)continue
c4=c3.a
c5=A.bN(c4,"\\","/")
c6=A.cL(c5,$.dA().a).jc(1)[1].toLowerCase()
if(c6===".json"||c6===".txt"){if(c3.ax==null)c3.TU()
c3=c3.ax
if(c3==null)c7=null
else{c3=c3.a
if(c3==null)c3=new Uint8Array(0)
c7=new E.lz(F.aS)
c7.w8(c3,F.aS,null,null)}c8=c7==null?null:c7.c0()
J.d3(r,c5,new Uint8Array(A.br(c8==null?$.a7M():c8)))}}q=new B.bDb(r)
p=new B.bDc(r)
try{o=q.$1("manifest.json")
if(o==null){u=D.aIL
w=1
break}n=p.$1("folders.json")
if(n!=null){m=0
for(e2=n,c2=A.ce(e2),e2=new A.bI(e2,J.aD(e2),c2.h("bI<av.E>")),c2=c2.h("av.E");e2.p();){c3=e2.d
l=c3==null?c2.a(c3):c3
try{k=A.dxm(l)
if(k.a!==e4){++m
j=J.eE(t,k.a)
if(j)++e1
if(J.aD(d8)<1e5){c3=k.a
c4=k.b
c9=k.d.length!==0?k.d:null
J.ar(d8,new B.jS("folder",c3,c4,"Folder",0,j,c9))}J.d3(s,k.a,k)}}catch(e7){}}d9=d9.alW(m)}e2=r
c2=A.A(e2).h("d6<1,2>")
c3=c2.h("al<D.E>")
d1=A.z(new A.al(new A.d6(e2,c2),new B.bDh(),c3),c3.h("D.E"))
i=d1
h=0
for(e2=i,c2=e2.length,c3=x.P,d2=0;d2<e2.length;e2.length===c2||(0,A.C)(e2),++d2){g=e2[d2]
try{c4=g.b
f=c3.a(C.V.e1(0,new A.nQ(!1).nh(c4,0,null,!0),null))
e=B.dv7(f)
d=B.ecH(s,e4,e.f.e)
a0=B.ecD(e)
a1=J.eE(t,e.a)
if(a1)++e1
if(J.aD(d8)<1e5){c4=e.a
c9=B.dum(e.b,e.c.a)
d3=B.ecF(e.c.a)
d.toString
d.toString
d4=e.f.e.length!==0?e.f.e:null
J.ar(d8,new B.jS("note",c4,c9,d3,a0,a1,d4))}e0+=a0;++h}catch(e7){a2=A.a2(e7)
J.ar(d6,"Failed to parse note: "+g.a+" \u2014 "+A.r(a2))}}d9=d9.Lj(h)
a3=0
a4=0
a5=0
for(e2=r,e2=new A.d6(e2,A.A(e2).h("d6<1,2>")).gY(0);e2.p();){c2=e2.d
c2.toString
a6=c2
a7=a6.a
c2=a7
c4=J.a6(c2)
c9=c4.gt(c2)
if(0>c9)A.aa(A.em(0,0,c4.gt(c2),null,null))
if(A.ib(c2,"/diaries/",0)&&J.A5(a7,"/definition.json"))try{c2=a6.b
a8=c3.a(C.V.e1(0,new A.nQ(!1).nh(c2,0,null,!0),null))
c2=J.GZ(a7,"/")
c4=A.U(c2).h("cj<1>")
c2=new A.cj(c2,c4)
c9=new A.bD(c2,1,null,c4.h("bD<ad.E>"))
c9.dk(c2,1,null,c4.h("ad.E"))
if(c9.gt(0)===0)A.aa(A.cZ())
a9=c9.dt(0,0)
b0=J.eE(t,a9)
if(b0)++e1
b1=A.dE(a8)
b2=b1!=null?B.dum(b1.a,b1.b):a9
B.bDi("diary")
J.ar(d8,new B.jS("diary",a9,b2,"",0,b0,null));++a3}catch(e7){}else{c2=a7
c4=J.a6(c2)
c9=c4.gt(c2)
if(0>c9)A.aa(A.em(0,0,c4.gt(c2),null,null))
if(A.ib(c2,"/events/",0)&&J.A5(a7,"/definition.json"))try{c2=a6.b
C.V.e1(0,new A.nQ(!1).nh(c2,0,null,!0),null)
c2=J.GZ(a7,"/")
c4=A.U(c2).h("cj<1>")
c2=new A.cj(c2,c4)
c9=new A.bD(c2,1,null,c4.h("bD<ad.E>"))
c9.dk(c2,1,null,c4.h("ad.E"))
if(c9.gt(0)===0)A.aa(A.cZ())
b3=c9.dt(0,0)
b4=J.eE(t,b3)
if(b4)++e1
B.bDi("event")
J.ar(d8,new B.jS("event",b3,b3,"",0,b4,null));++a4}catch(e7){}else{c2=a7
c4=J.a6(c2)
c9=c4.gt(c2)
if(0>c9)A.aa(A.em(0,0,c4.gt(c2),null,null))
if(A.ib(c2,"/habits/",0)&&J.A5(a7,"/habit.json"))try{c2=a6.b
b5=c3.a(C.V.e1(0,new A.nQ(!1).nh(c2,0,null,!0),null))
c2=J.GZ(a7,"/")
c4=A.U(c2).h("cj<1>")
c2=new A.cj(c2,c4)
c9=new A.bD(c2,1,null,c4.h("bD<ad.E>"))
c9.dk(c2,1,null,c4.h("ad.E"))
if(c9.gt(0)===0)A.aa(A.cZ())
b6=c9.dt(0,0)
b7=J.eE(t,b6)
if(b7)++e1
b8=A.oS(b5)
b9=b8!=null?B.dum(b8.a,b8.d):b6
B.bDi("habit")
J.ar(d8,new B.jS("habit",b6,b9,"",0,b7,null));++a5}catch(e7){}}}}d9=d9.c0I(a3,a4,a5)
e2=J.aD(d6)
c2=d9
c3=e0
c4=e1
u=new B.QS(e2===0,c2,c3,c4,d8,d6,d7)
w=1
break}catch(e7){c0=A.a2(e7)
e2=d9
c2=e0
c3=e1
d5=A.a(["Failed to scan zip: "+A.r(c0)],d5)
u=new B.QS(!1,e2,c2,c3,d8,d5,d7)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$ado,v)},
ecH(d,e,f){var w,v,u=C.e.R(f)
if(u.length===0||u==="home-folder-default")return D.caj
if(C.cH.n(0,u))return new B.a6o(B.bDi(u),null)
w=d.i(0,u)
if(w!=null){v=C.e.R(w.b)
return new B.a6o(v.length===0?"Unnamed Folder":v,null)}return new B.a6o("Home","Original folder no longer exists (id: "+u+"). Importing to Home.")},
bDi(d){switch(d){case"diary":return"Diary Global"
case"event":return"Event Global"
case"habit":return"Habit Global"
default:return"Home"}},
ecD(d){var w,v,u=null,t=d.e,s=t.a,r=s==null?u:C.e.R(s).length!==0,q=r===!0?new A.al(A.a(s.split(";"),x.s),new B.bDa(),x.cF).gt(0):0
s=t.b
s=s==null?u:s.length
if(s==null)s=0
r=t.e
r=r==null?u:r.length
if(r==null)r=0
w=t.f
w=w==null?u:w.length
if(w==null)w=0
v=t.c
v=v==null?u:v.length
if(v==null)v=0
return q+s+r+w+v+B.ecE(d.c.b)},
ecE(d){var w,v,u,t,s,r,q
if(d==null)return 0
w=0
try{if(A.Hm(d)){v=A.jw(d)
for(t=v.b,s=t.length,r=0;r<s;++r){u=t[r]
if(u instanceof A.eM||u instanceof A.kh||u instanceof A.fZ)++w}}}catch(q){}return w},
dum(d,e){var w=C.e.R(d),v=w.length!==0?w:C.e.R(e)
if(v.length===0)return"(Untitled)"
return B.ecG(v,3)},
ecG(d,e){var w=A.aO("\\s+",!0,!1,!1),v=C.e.R(A.bN(d,w," ")),u=A.a(v.split(" "),x.s)
if(u.length<=e)return v
return A.e7(u,0,A.he(e,"count",x.S),x.N).b_(0," ")+"\u2026"},
ecF(d){var w,v=C.e.R(d),u=A.bN(v,"\n"," ")
if(u.length===0)return"No text content"
w=A.z(new A.r6(u),x.mO.h("D.E"))
if(w.length<=120)return u
return A.fo(A.e7(w,0,A.he(120,"count",x.S),A.U(w).c),0,null)+"..."},
aFf:function aFf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jS:function jS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.x=j},
QS:function QS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bDb:function bDb(d){this.a=d},
bDf:function bDf(d){this.a=d},
bDg:function bDg(){},
bDc:function bDc(d){this.a=d},
bDd:function bDd(d){this.a=d},
bDe:function bDe(){},
bDh:function bDh(){},
bDa:function bDa(){},
a6o:function a6o(d,e){this.a=d
this.b=e},
bDs(d,e,f,g,h,i,j){var w=null
return B.ecJ(d,e,f,g,h,i,j)},
ecJ(d,e,f,g,h,i,j){var w=0,v=A.l(x.fm),u,t
var $async$bDs=A.h(function(k,l){if(k===1)return A.i(l,v)
for(;;)switch(w){case 0:t=null
A.au("[ImportService]","importAllFromBytes() called \u2014 "+j.length+" bytes")
w=3
return A.c(B.Bd(d,e,f,g,t,h,i,$.hS().gciL(),j),$async$bDs)
case 3:u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bDs,v)},
Bd(d,e,f,g,h,i,j,k,l){return B.ecK(d,e,f,g,h,i,j,k,l)},
ecK(d9,e0,e1,e2,e3,e4,e5,e6,e7){var w=0,v=A.l(x.fm),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8
var $async$Bd=A.h(function(e9,f0){if(e9===1){s.push(f0)
w=t}for(;;)switch(w){case 0:d2=x.s
d3=A.a([],d2)
d4=A.a([],x.oE)
d5=0
d6=D.xN
e4.$1(D.aIM)
d=x.N
r=A.x(d,x.b5)
for(a0=x.bW,a1=new A.LR(new B.aQz().aPs(e7,!1).a,a0),a1=new A.bI(a1,a1.gt(0),a0.h("bI<av.E>")),a0=a0.h("av.E");a1.p();){a2=a1.d
if(a2==null)a2=a0.a(a2)
if(!a2.ch)continue
a3=a2.a
J.d3(r,A.bN(a3,"\\","/"),a2)}a0=r
a1=A.A(a0).h("bC<1>")
a2=a1.h("al<D.E>")
a4=A.z(new A.al(new A.bC(a0,a1),new B.bDt(),a2),a2.h("D.E"))
if(a4.length===0){u=D.aIN
w=1
break}C.b.cK(a4,new B.bDu())
a5=C.b.gP(a4)
a6=A.bN(a5,"manifest.json","")
a7=J.G(r,a5).aqD()
a8=C.V.e1(0,C.at.es(0,a7==null?$.a7M():a7),null)
a0=J.a6(a8)
a9=a0.i(a8,"version")
if(!A.iL(a9)||a9>1){u=D.aIO
w=1
break}a0=A.a3(a0.i(a8,"format"))
b0=a0==null?null:C.e.R(a0)
if(!(b0==null||D.bSX.n(0,b0))){u=new B.ur(d6,d5,A.a(["Import supports folderBased and folderStructure exports. Found: "+b0+"."],d2))
w=1
break}d2=e2.a
w=3
return A.c(d2.j8().gP(0),$async$Bd)
case 3:b1=f0
w=4
return A.c(d2.DY().gP(0),$async$Bd)
case 4:b2=f0
a0=x.A
a1=A.x(d,a0)
a0=A.z(b1,a0)
C.b.B(a0,b2)
a2=a0.length
b3=0
for(;b3<a0.length;a0.length===a2||(0,A.C)(a0),++b3){b4=a0[b3]
a1.j(0,b4.a,b4)}w=5
return A.c(d2.CC(),$async$Bd)
case 5:q=f0
d2=d2.f
a0=A.x(d,x.I)
d8=J
w=6
return A.c(new A.dW(d2,d2.$ti.h("dW<1>")).gP(0),$async$Bd)
case 6:d2=d8.am(f0)
case 7:if(!d2.p()){w=8
break}a2=d2.gH(d2)
a0.j(0,a2.a,a2)
w=7
break
case 8:p=a0
b5=A.x(d,d)
b6=a6+"folders.json"
w=J.vq(r,b6)?9:10
break
case 9:b7=J.G(r,b6).aqD()
b8=x.j.a(C.V.e1(0,C.at.es(0,b7==null?$.a7M():b7),null))
o=A.a([],x.T)
for(d2=J.am(b8),d=x.P;d2.p();){n=d2.gH(d2)
try{m=A.dxm(d.a(n))
if(m.a===q)continue
a0=e5.n(0,m.a)
if(!a0){++d5
continue}J.ar(o,m)}catch(e8){l=A.a2(e8)
J.ar(d3,"Failed parsing folder metadata: "+A.r(l))}}d2=o
d=o
a0=A.U(d).h("P<1,du>")
c0=A.z(new A.P(d,new B.bDv(q,p,new A.P(d2,new B.bDw(),A.U(d2).h("P<1,e>")).hG(0),e1,b5),a0),a0.h("ad.E"))
c1=B.exm(c0,p)
c2=0
case 11:if(!(c2<c1.length)){w=13
break}k=c1[c2]
d2=J.vq(p,k.a)?"Skipping":"Creating"
e4.$1(new B.Jk(d2,"folder",k.b,d6,(c2+1)/c1.length))
t=15
w=18
return A.c(e2.lh(k),$async$Bd)
case 18:J.d3(p,k.a,k)
d6=d6.alW(d6.e+1)
t=2
w=17
break
case 15:t=14
d7=s.pop()
j=A.a2(d7)
J.ar(d3,"Failed importing folder: "+A.r(j))
w=17
break
case 14:w=2
break
case 17:case 12:++c2
w=11
break
case 13:case 10:d2=d6
e4.$1(new B.Jk("Scanning","note","Locating notes...",d2,null))
d2=r
d=A.A(d2).h("bC<1>")
a0=d.h("al<D.E>")
c3=A.z(new A.al(new A.bC(d2,d),new B.bDx(a6),a0),a0.h("D.E"))
d2=x.P,c2=0
case 19:if(!(c2<c3.length)){w=21
break}i=c3[c2]
c4=J.baq(i,0,J.aD(i)-9)
h=null
try{d=J.G(r,i)
if(d.ax==null)d.TU()
d=d.ax
if(d==null)c5=null
else{d=d.a
if(d==null)d=new Uint8Array(0)
c5=new E.lz(F.aS)
c5.w8(d,F.aS,null,null)}c6=c5==null?null:c5.c0()
g=c6==null?$.a7M():c6
f=d2.a(C.V.e1(0,new A.nQ(!1).nh(g,0,null,!0),null))
h=B.dv7(f)}catch(e8){e=A.a2(e8)
J.ar(d3,"Failed parsing note at "+A.r(i)+": "+A.r(e))
w=20
break}d=e5.n(0,h.a)
if(!d){++d5
w=20
break}if(e1)h=h.aOj(C.a_.by())
c7=C.e.R(h.b)
if(c7.length===0){c8=C.e.R(h.c.a)
if(c8.length!==0){c9=C.e.pc(c8,A.aO("\\s+",!0,!1,!1))
d=A.U(c9)
a0=new A.bD(c9,0,3,d.h("bD<1>"))
a0.dk(c9,0,3,d.c)
c7=a0.b_(0," ")
if(c9.length>3)c7+="\u2026"}}if(c7.length===0)c7="Note "+(c2+1)
d=d6
e4.$1(new B.Jk("Importing","note",c7,d,null))
d0=B.ewk(h.f.e,p,q)
if(e1&&b5.al(0,d0)){d=b5.i(0,d0)
d.toString
d0=d}h=h.eV(h.f.FL(d0))
w=22
return A.c(B.b9d(h,r,c4,e6,d3),$async$Bd)
case 22:h=f0
w=23
return A.c(B.b9c(d4,d9,e0,a1,h,e2,e3,"note"),$async$Bd)
case 23:d1=f0
if(d1==null){++d5
w=20
break}w=24
return A.c(e2.ej(d1),$async$Bd)
case 24:a1.j(0,d1.a,d1)
switch(d1.d){case"diary":d=d6.bYR(d6.b+1)
break
case"event":d=d6.bZ0(d6.c+1)
break
case"habit":d=d6.bZ9(d6.d+1)
break
default:d=d6.Lj(d6.a+1)
break}d6=d
case 20:++c2
w=19
break
case 21:u=new B.ur(d6,d5,d3)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bd,v)},
b9d(d,e,f,g,h){return B.ewm(d,e,f,g,h)},
ewm(a1,a2,a3,a4,a5){var w=0,v=A.l(x.A),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$b9d=A.h(function(a6,a7){if(a6===1)return A.i(a7,v)
for(;;)switch(w){case 0:e={}
e.a=C.fS
t=a2.i(0,a3+"media_map.json")
if(t!=null){s=t.aqD()
e.a=x.P.a(C.V.e1(0,C.at.es(0,s==null?$.a7M():s),null))}s=A.A(a2).h("bC<1>")
r=s.h("al<D.E>")
q=A.z(new A.al(new A.bC(a2,s),new B.dlU(a3),r),r.h("D.E"))
C.b.jw(q)
s=x.N
p=new B.dlY(e,a3,a2,q,A.aI(s),a5,a1,A.x(s,s),a4)
r=x.P
o=r.a(C.V.e1(0,C.V.ed(A.Gc(a1),null),null))
n=x.eO
m=n.a(J.G(o,"content"))
l=n.a(m==null?null:J.G(m,"richContent"))
k=n.a(l==null?null:J.xA(l,"logs"))
j=A.x(s,x.B)
s=k==null
n=J.nU(s?C.tH:k)
n=n.gY(n)
m=A.U(q).h("P<1,J<e>>")
case 3:if(!n.p()){w=4
break}i=n.gH(n)
h=new A.P(q,new B.dlV(a3),m).t3(0,new B.dlW(i))
g=A.hO(new A.ev(h,new B.dlX(),h.$ti.h("ev<1,e>")))
h=A.aV(i.a)
i=i.b
d=j
a0=h
w=5
return A.c(p.$2(i,g==null?"media/":g),$async$b9d)
case 5:d.j(0,a0,a7)
w=3
break
case 4:d=r
w=6
return A.c(p.$2(o,"media/"),$async$b9d)
case 6:f=d.a(a7)
if(!s)J.d3(J.G(x.G.a(J.G(f,"content")),"richContent"),"logs",j)
u=B.dv7(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$b9d,v)},
dQB(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="path",f="src",e="schema",d=A.aI(x.N),a0=new B.djs(d),a1=a4.e,a2=a1.a,a3=C.e.R(a2==null?"":a2)
if(a3.length!==0)for(a2=a3.split(";"),m=a2.length,l=0;l<m;++l)a0.$1(a2[l])
a2=a1.b
if(a2!=null)for(m=a2.length,l=0;l<a2.length;a2.length===m||(0,A.C)(a2),++l)a0.$1(a2[l].a)
a2=a1.f
if(a2!=null)for(m=a2.length,l=0;l<a2.length;a2.length===m||(0,A.C)(a2),++l)a0.$1(a2[l].a)
a1=a1.c
if(a1!=null)for(a2=a1.length,l=0;l<a1.length;a1.length===a2||(0,A.C)(a1),++l)a0.$1(a1[l].a)
k=a4.c.b
w=k
if(w!=null&&J.cF(w))if(A.Hm(w))try{v=A.jw(w)
for(a1=v.b,a2=a1.length,l=0;l<a1.length;a1.length===a2||(0,A.C)(a1),++l){u=a1[l]
if(u instanceof A.eM){m=A.a3(u.c.i(0,g))
if(m==null)m=A.a3(u.c.i(0,f))
a0.$1(m)}else if(u instanceof A.kh){m=A.a3(u.c.i(0,g))
if(m==null)m=A.a3(u.c.i(0,f))
a0.$1(m)}else if(u instanceof A.fZ)a0.$1(u.c)}}catch(j){}else try{t=A.dE(k)
if(t!=null)for(a1=J.am(J.ic(t.as)),a2=x.j;a1.p();){s=a1.gH(a1)
for(m=J.am(s.w);m.p();){r=m.gH(m)
a0.$1(r)}for(m=J.am(s.x);m.p();){q=m.gH(m)
a0.$1(q)}for(m=J.am(s.y);m.p();){p=m.gH(m)
a0.$1(p)}o=s.at
m=!1
if(o!=null){i=o
h=J.a6(i)
if(a2.b(h.i(i,"blocks")))m=h.i(i,e)==null||J.u(h.i(i,e),"block-doc")||J.u(h.i(i,e),"scribble_block_doc")}if(m)try{for(m=A.jw(o).b,i=m.length,l=0;l<m.length;m.length===i||(0,A.C)(m),++l){n=m[l]
if(n instanceof A.eM){h=A.a3(n.c.i(0,g))
if(h==null)h=A.a3(n.c.i(0,f))
a0.$1(h)}else if(n instanceof A.kh){h=A.a3(n.c.i(0,g))
if(h==null)h=A.a3(n.c.i(0,f))
a0.$1(h)}else if(n instanceof A.fZ)a0.$1(n.c)}}catch(j){}}}catch(j){}return d},
dze(d,e,f){return B.ew3(d,e,f)},
ew3(d,e,f){var w=0,v=A.l(x.H),u,t,s,r,q,p,o
var $async$dze=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if(B.dQB(d).a===0){w=1
break}t=A.aI(x.N)
for(s=new A.bu(f,f.r,f.e,A.A(f).h("bu<2>")),r=d.a;s.p();){q=s.d
if(q.a===r)continue
for(q=B.dQB(q),p=A.A(q),o=new A.rq(q,q.r,p.h("rq<1>")),o.c=q.e,p=p.c;o.p();){q=o.d
if(q==null)q=p.a(q)
t.A(0,A.cL(q,$.dA().a).gep().toLowerCase())}}w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dze,v)},
eoQ(d){var w=A.cL(d,$.dA().a).jc(1)[1],v=w.length,u=B.eoP(v===0?d:C.e.a8(d,0,d.length-v),"file")
v=A.aO("[^A-Za-z0-9\\.]",!0,!1,!1)
return u+A.bN(w,v,"")},
eoP(d,e){var w,v=C.e.R(d)
if(v.length===0)return e
w=A.aO('[\\\\/:*?"<>|]',!0,!1,!1)
v=A.bN(v,w,"_")
w=A.aO("\\s+",!0,!1,!1)
v=A.bN(v,w,"_")
w=A.aO("_+",!0,!1,!1)
v=A.bN(v,w,"_")
w=A.aO("^_+|_+$",!0,!1,!1)
v=A.bN(v,w,"")
return v.length===0?e:v},
b9c(d,e,f,g,h,i,j,k){return B.ewi(d,e,f,g,h,i,j,k)},
ewi(d,e,f,g,h,i,a0,a1){var w=0,v=A.l(x.e6),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b9c=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)A:switch(w){case 0:l=h.f
k=l.b==="true"?h.eV(l.kL("false")):h
l=k.a
if(!g.al(0,l)){u=k
w=1
break}l=g.i(0,l)
l.toString
r=l
w=r.f.b==="true"?3:4
break
case 3:w=f?5:6
break
case 5:t=8
w=11
return A.c(B.dze(r,i,g),$async$b9c)
case 11:w=12
return A.c(i.mm(r.a),$async$b9c)
case 12:t=2
w=10
break
case 8:t=7
j=s.pop()
q=A.a2(j)
A.au("[ImportService]","warning: failed permanently deleting trashed match "+r.a+": "+A.r(q))
w=10
break
case 7:w=2
break
case 10:case 6:u=k.aOj(C.a_.by())
w=1
break
case 4:r.toString
r.toString
d.push(new B.aFe())
switch(e.a){case 0:u=null
w=1
break A
case 1:u=k
w=1
break A
case 2:o=B.et0(k.b)
l=k.c
n=B.et_(l.b,o)
m=C.a_.by()
u=k.c0E(l.FM(n),m,o)
w=1
break A}case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$b9c,v)},
et_(d,e){var w,v
if(d==null)return null
w=A.a3(J.G(d,"schema"))
if(w==="event-tracker"||w==="habit-tracker"){v=A.eu(d,x.N,x.B)
v.j(0,"name",e)
return v}return d},
ewk(d,e,f){var w=C.e.R(d)
if(w.length===0||w==="home-folder-default")return f
if(C.cH.n(0,w))return w
if(e.al(0,w))return w
return f},
exm(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=x.N,h=A.aI(i)
for(w=d.length,v=0;u=d.length,v<u;d.length===w||(0,A.C)(d),++v)h.A(0,d[v].a)
w=A.x(i,x.S)
for(v=0;t=d.length,v<t;d.length===u||(0,A.C)(d),++v)w.j(0,d[v].a,0)
s=A.x(i,x.bF)
for(v=0;u=d.length,v<u;d.length===t||(0,A.C)(d),++v){r=d[v]
q=C.e.R(r.d)
if(h.n(0,q)&&!e.al(0,q)){u=r.a
p=w.i(0,u)
w.j(0,u,(p==null?0:p)+1)
J.ar(s.c4(0,q,new B.dmi()),u)}}i=A.x(i,x.I)
for(v=0;v<d.length;d.length===u||(0,A.C)(d),++v){o=d[v]
i.j(0,o.a,o)}h=x.s
u=A.a([],h)
for(t=new A.d6(w,w.$ti.h("d6<1,2>")).gY(0);t.p();){n=t.d
if(n.b===0)u.push(n.a)}m=A.a([],x.T)
while(u.length!==0){l=C.b.d6(u,0)
r=i.i(0,l)
if(r!=null)m.push(r)
t=s.i(0,l)
t=J.am(t==null?A.a([],h):t)
while(t.p()){p=t.gH(t)
k=w.i(0,p)
j=(k==null?1:k)-1
w.j(0,p,j)
if(j===0)u.push(p)}}for(i=d.length,v=0;v<d.length;d.length===i||(0,A.C)(d),++v){r=d[v]
if(!C.b.bW(m,new B.dmj(r)))m.push(r)}return m},
et0(d){var w=C.e.R(d)
if(w.length===0)return"Imported Copy"
return w+" (Imported Copy)"},
adm:function adm(d,e){this.a=d
this.b=e},
w7:function w7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFe:function aFe(){},
ur:function ur(d,e,f){this.a=d
this.b=e
this.d=f},
Jk:function Jk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bDt:function bDt(){},
bDu:function bDu(){},
bDw:function bDw(){},
bDv:function bDv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bDx:function bDx(d){this.a=d},
dlU:function dlU(d){this.a=d},
dlY:function dlY(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dm1:function dm1(d,e){this.a=d
this.b=e},
dlZ:function dlZ(d,e){this.a=d
this.b=e},
dm_:function dm_(d){this.a=d},
dm0:function dm0(d){this.a=d},
dlV:function dlV(d){this.a=d},
dlW:function dlW(d){this.a=d},
dlX:function dlX(){},
djs:function djs(d){this.a=d},
dmi:function dmi(){},
dmj:function dmj(d){this.a=d},
edp(d,e){var w,v,u,t,s=D.It.i(0,d)
if(s==null)return null
w=A.x(x.N,x.Y)
for(v=new A.d6(e,A.A(e).h("d6<1,2>")).gY(0);v.p();){u=v.d
t=u.a
if(typeof t=="string"&&s.n(0,t))w.j(0,t,u.b)}return w},
qX(d){return B.edm(d)},
edm(c4){var w=0,v=A.l(x.hV),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$qX=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:if($.JC){A.au("[LegacyMigration]","Migration check already in progress \u2014 skipping")
u=null
w=1
break}$.JC=!0
q=null
p=null
o=new A.jq(new A.jp())
t=4
w=7
return A.c(A.eQ(),$async$qX)
case 7:n=c7
b4=n
if(b4.a.ic(J.jg(b4,"legacy_v2_migration_completed"))===!0){u=null
r=[1]
w=5
break}w=8
return A.c(c4.ie(),$async$qX)
case 8:m=c7
w=9
return A.c(c4.rR(m,A.tP()),$async$qX)
case 9:l=c7
if(l==null){u=null
r=[1]
w=5
break}w=10
return A.c(c4.lI(m,"dbFolder",l),$async$qX)
case 10:k=c7
if(k==null){u=null
r=[1]
w=5
break}w=11
return A.c(new A.ec(m.a).c96(0,"files(id, name, size, modifiedTime)","modifiedTime desc","'"+k+"' in parents and name = 'notes_v2.db' and trashed = false","appDataFolder"),$async$qX)
case 11:j=c7
i=j.a
if(i==null||J.aD(i)===0){u=null
r=[1]
w=5
break}h=J.ir(i)
g=h.cx
if(g==null){u=null
r=[1]
w=5
break}b4=c4.xX("images",!0)
w=12
return A.c(x.mm.b(b4)?b4:A.b9(b4,x.N),$async$qX)
case 12:f=c7
e=1000*Date.now()
d="legacy_notes_v2_stage_"+A.r(e)+".db"
p=d
w=13
return A.c(c4.lD(g,d,f),$async$qX)
case 13:a0=c7
c3=!a0
if(c3)c7=c3
else{w=14
break}w=15
break
case 14:w=16
return A.c(o.hf(p),$async$qX)
case 16:c7=!c7
case 15:if(c7){A.au("[LegacyMigration]","Failed to download notes_v2.db for inspection")
u=null
r=[1]
w=5
break}w=17
return A.c(A.Ro(p),$async$qX)
case 17:q=c7
w=18
return A.c(q.a9D(),$async$qX)
case 18:a1=c7
w=19
return A.c(q.c.a.uf(A.zg("SELECT id, title, content, properties, isLock FROM notesTable WHERE is_deleted != 1 ORDER BY updatedAtMs DESC"),null),$async$qX)
case 19:a2=c7
a3=A.a([],x.nN)
for(b4=J.am(a2),b5=x.P,b6=x.G;b4.p();){a4=b4.gH(b4)
b7=A.a3(J.G(a4,"id"))
a5=b7==null?"":b7
a6=A.e1(J.G(a4,"isLock"))===1
if(typeof J.G(a4,"properties")=="string")try{a7=b5.a(C.V.e1(0,A.aV(J.G(a4,"properties")),null))
if(J.u(J.G(a7,"isLock"),!0))a6=!0}catch(c5){}if(a6){J.ar(a3,new B.aeg("Locked note","",null,!0))
continue}b9=A.a3(J.G(a4,"title"))
c0=b9==null?null:C.e.R(b9)
a8=c0==null?"":c0
a9=""
b0=null
if(typeof J.G(a4,"properties")=="string")try{b1=b5.a(C.V.e1(0,A.aV(J.G(a4,"properties")),null))
if(J.aD(a8)===0){b9=A.a3(J.G(b1,"title"))
c0=b9==null?null:C.e.R(b9)
a8=c0==null?"":c0}b0=A.a3(J.G(b1,"date"))}catch(c5){}if(J.aD(a8)===0)a8="Untitled Note"
if(typeof J.G(a4,"content")=="string")try{b2=C.V.e1(0,A.aV(J.G(a4,"content")),null)
if(b6.b(b2)){b9=A.a3(J.G(b2,"description"))
c1=b9==null?null:C.e.R(b9)
a9=c1==null?"":c1}else if(typeof b2=="string")a9=C.e.R(b2)}catch(c5){b9=A.a3(J.G(a4,"content"))
c1=b9==null?null:C.e.R(b9)
a9=c1==null?"":c1}if(J.aD(a9)>120)a9=J.baq(a9,0,120)+"\u2026"
J.ar(a3,new B.aeg(a8,a9,b0,!1))}b4=p
u=new B.aGq(g,b4,a3,a1)
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
c2=s.pop()
b3=A.a2(c2)
A.au("[LegacyMigration]","Error inspecting legacy backup: "+A.r(b3))
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
b4=q
if(b4==null)b4=null
else{b4=b4.r
b4=b4.vq$.a.wM(b4)}w=20
return A.c(x.p8.b(b4)?b4:A.b9(b4,x.H),$async$qX)
case 20:$.JC=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qX,v)},
Ex(d,e,f){return B.edo(d,e,f)},
edo(d,e,a0){var w=0,v=A.l(x.d9),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ex=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if($.JC){u=D.aJG
w=1
break}$.JC=!0
$.mL().at=!0
q=new A.jq(new A.jp())
t=4
j={}
w=7
return A.c($.Ng().uz(),$async$Ex)
case 7:p=a2
o=p.a
j.a=j.b=0
n=A.x(x.N,x.gi)
w=8
return A.c(J.dDu(o,new B.bFH(j,e,n)),$async$Ex)
case 8:i=a0.a.pM()
w=9
return A.c(i,$async$Ex)
case 9:w=10
return A.c(d.Wt(e.a,"notes_v2.db.migrated"),$async$Ex)
case 10:m=a2
if(!m){j=A.ao("Failed to archive remote legacy backup on Google Drive. The backup was retained and migration was not marked complete.")
throw A.n(j)}w=11
return A.c(A.eQ(),$async$Ex)
case 11:l=a2
i=l
w=12
return A.c(i.a.na(J.jg(i,"legacy_v2_migration_completed"),!0),$async$Ex)
case 12:A.au("[LegacyMigration]","\u2713 Successfully imported "+j.b+" legacy notes ("+j.a+" local conflicts retained)")
j=j.b
u=new B.a_H(!0,j,null)
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
g=s.pop()
k=A.a2(g)
A.au("[LegacyMigration]","Error importing legacy data: "+A.r(k))
j=J.cO(k)
u=new B.a_H(!1,0,j)
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
t=14
w=17
return A.c(q.hn(e.b),$async$Ex)
case 17:t=2
w=16
break
case 14:t=13
f=s.pop()
w=16
break
case 13:w=2
break
case 16:$.JC=$.mL().at=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ex,v)},
a_I(d,e){return B.edn(d,e)},
edn(d,e){var w=0,v=A.l(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$a_I=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if($.JC){u=!1
w=1
break}$.JC=!0
q=new A.jq(new A.jp())
t=4
m=d.LD(e.a)
w=7
return A.c(x.X.b(m)?m:A.b9(m,x.y),$async$a_I)
case 7:p=g
if(!p){m=A.ao("Failed to remove legacy backup from Google Drive.")
throw A.n(m)}w=8
return A.c(A.eQ(),$async$a_I)
case 8:o=g
m=o
w=9
return A.c(m.a.na(J.jg(m,"legacy_v2_migration_completed"),!0),$async$a_I)
case 9:A.au("[LegacyMigration]","Discarded legacy backup and removed notes_v2.db from Drive")
u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
n=A.a2(k)
A.au("[LegacyMigration]","Error discarding legacy data: "+A.r(n))
throw k
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
t=11
w=14
return A.c(q.hn(e.b),$async$a_I)
case 14:t=2
w=13
break
case 11:t=10
j=s.pop()
w=13
break
case 10:w=2
break
case 13:$.JC=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_I,v)},
aeg:function aeg(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
aGq:function aGq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_H:function a_H(d,e,f){this.a=d
this.b=e
this.f=f},
bFH:function bFH(d,e,f){this.a=d
this.b=e
this.c=f},
bFG:function bFG(){},
eb9(d){switch(d.a){case 0:return"Modern & Clean"
case 1:return"Handwriting"
case 2:return"Elegant Cursive"}},
AZ:function AZ(d,e){this.a=d
this.b=e},
k8:function k8(d,e){this.a=d
this.b=e},
dRc(d){if(d<1024)return""+d+" B"
if(d<1048576)return C.d.aL(d/1024,1)+" KB"
return C.d.aL(d/1048576,1)+" MB"},
exq(d){var w,v,u
if(d.length<=20)return d
w=C.e.nJ(d,".")
if(w===-1)return C.e.a8(d,0,17)+"..."
v=C.e.bq(d,w)
u=C.e.a8(d,0,w)
if(u.length<=15)return d
return C.e.a8(u,0,12)+"..."+v},
eug(d){var w=d.split("/"),v=w.length
if(v<2)return d
if(v>=3&&w[v-2]==="thumbnails")return w[v-3]+"/"+w[v-2]
return w[v-2]},
eu6(d){var w=d.toLowerCase()
if(C.e.n(w,"/thumbnails/"))return D.EM
if(C.e.c3(w,".jpg")||C.e.c3(w,".jpeg")||C.e.c3(w,".png")||C.e.c3(w,".webp")||C.e.c3(w,".gif"))return D.wX
if(C.e.c3(w,".mp4")||C.e.c3(w,".mov")||C.e.c3(w,".avi")||C.e.c3(w,".mkv"))return D.Tc
if(C.e.c3(w,".mp3")||C.e.c3(w,".m4a")||C.e.c3(w,".wav")||C.e.c3(w,".ogg")||C.e.c3(w,".aac")||C.e.c3(w,".flac"))return D.EK
if(C.e.c3(w,".pdf")||C.e.c3(w,".doc")||C.e.c3(w,".docx")||C.e.c3(w,".txt")||C.e.c3(w,".csv")||C.e.c3(w,".xls")||C.e.c3(w,".xlsx"))return D.EL
if(C.e.n(w,"/images/")||C.e.n(w,"/backgroundimages/"))return D.wX
if(C.e.n(w,"/audio/"))return D.EK
if(C.e.n(w,"/docs/"))return D.EL
return null},
Ud:function Ud(d){this.a=d},
C8:function C8(d,e){this.a=d
this.b=e},
vY:function vY(d,e){this.a=d
this.b=e},
b4g:function b4g(d,e,f){var _=this
_.d=!0
_.e=d
_.f=e
_.r=0
_.w=f
_.c=_.a=_.x=null},
dbA:function dbA(d){this.a=d},
dbB:function dbB(d,e){this.a=d
this.b=e},
dbx:function dbx(d){this.a=d},
dby:function dby(d){this.a=d},
dbz:function dbz(d,e){this.a=d
this.b=e},
dbH:function dbH(d){this.a=d},
dbG:function dbG(d,e){this.a=d
this.b=e},
dbI:function dbI(d){this.a=d},
dbF:function dbF(d,e){this.a=d
this.b=e},
dbK:function dbK(){},
dbJ:function dbJ(d,e,f){this.a=d
this.b=e
this.c=f},
dbC:function dbC(d){this.a=d},
dbD:function dbD(d,e,f){this.a=d
this.b=e
this.c=f},
dbE:function dbE(d,e,f){this.a=d
this.b=e
this.c=f},
CN:function CN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e3l(d){var w=null
return A.e2(w,new B.bb2(),w,w,d,!0,!0,!0,w,w,!1,!1,x.H)},
Ns:function Ns(d){this.a=d},
bb2:function bb2(){},
amL:function amL(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
ce0:function ce0(d){this.a=d},
ce_:function ce_(d,e){this.a=d
this.b=e},
ce1:function ce1(d){this.a=d},
aNm:function aNm(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.a=g},
ayj:function ayj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aE3:function aE3(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
dIS(d,e,f){var w=null
return A.e2(C.r,new B.bFI(f,e),w,w,d,!0,!0,!0,w,w,!1,!1,x.H)},
R9:function R9(d,e,f){this.c=d
this.d=e
this.a=f},
bFI:function bFI(d,e){this.a=d
this.b=e},
aqj:function aqj(){var _=this
_.d=!1
_.c=_.a=_.e=null},
cMv:function cMv(d){this.a=d},
cMw:function cMw(d){this.a=d},
cMs:function cMs(){},
cMq:function cMq(d){this.a=d},
cMr:function cMr(d){this.a=d},
cMt:function cMt(d){this.a=d},
cMu:function cMu(d){this.a=d},
cMy:function cMy(){},
cMx:function cMx(d,e,f){this.a=d
this.b=e
this.c=f},
e3I(d,e,f,g){var w,v=null
if(d.a.gkO())w=new A.mI(v,v,g.h("mI<0>"))
else w=A.Cb(v,v,v,v,!0,g)
w.sVM(new B.bc6(d,e,w,g))
return w.gEb(w)},
bc6:function bc6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bc1:function bc1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bc0:function bc0(d,e,f){this.a=d
this.b=e
this.c=f},
bc2:function bc2(d,e,f){this.a=d
this.b=e
this.c=f},
bc3:function bc3(d){this.a=d},
bc4:function bc4(d){this.a=d},
bc5:function bc5(d){this.a=d},
dDR(d,e,f){var w=new E.xG(d,420,C.c.a3(Date.now(),1000),e,!0)
w.at=f
return w},
e3N(d){var w,v,u=d.length,t=0
for(;;){if(!(t<u&&t<4))break
if(t<3)w=d[t]===F.WM[t]
else{v=d[t]
w=v>48&&v<=57}if(!w)return!0;++t}return!1},
eFD(d){if(d===0)return 0
else if(d<=3)return 4
else if(d<=6)return 8
else if(d<=9)return 16
else if(d<=12)return 32
return 64},
ezh(d,e,f,g,h,i,j,k){var w,v,u,t,s=j-3*k
if(s<0||s>k)throw A.n(E.pu("Stream split does not add up"))
for(w=0;w<4;++w){v=f[w]
u=g[w]
t=w===3?s:k
B.dTv(d,e,v,u,h,i+w*k,t)}},
dTv(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p
if(j===0){w=new E.amE(new DataView(new ArrayBuffer(0)))
if(!w.aao(e,f,g)||!w.gaSv())B.etq()
return}w=new E.amE(new DataView(new ArrayBuffer(0)))
if(!w.aao(e,f,g))B.ewW()
v=d.a
for(u=32-d.b,t=h.$flags|0,s=0;s<j;++s){if(w.r||w.b>w.w)B.ewX()
r=w.a
q=w.b
p=v[C.c.q1(C.c.bm(r,q),u)]
t&2&&A.q(h)
h[i+s]=p&255
w.b=q+(p>>>8)
w.ui(0)}if(!w.gaSv())B.ewY()},
ewW(){return A.aa(E.pu("Stream is empty or unterminated"))},
etq(){return A.aa(E.pu("Stream owes no symbol but carries bits"))},
ewX(){return A.aa(E.pu("Stream is shorter than its literals"))},
ewY(){return A.aa(E.pu("Stream length does not match its literals"))},
c9P(d,e){var w,v,u=d.length
if(u!==e.length)return!1
for(w=0,v=0;v<u;++v)w|=d[v]^e[v]
return w===0},
dTV(d,e){return(F.i8[(d^e)&255]^d>>>8)>>>0},
edy(d,e){var w,v=J.a6(d),u=J.a6(e)
if(v.gt(d)!==u.gt(e))return!1
for(w=0;w<v.gt(d);++w)if(!J.u(v.i(d,w),u.i(e,w)))return!1
return!0},
ec_(d){var w=J.a6(d),v=A.a3(w.i(d,"id")),u=A.a3(w.i(d,"date"))
if(u==null)u=""
return A.Ek(u,A.aV(w.i(d,"fileType")),v)},
dv7(d){var w,v,u="content",t="data",s="properties",r=x.N,q=x.B,p=A.eu(d,r,q),o=x.G
if(!o.b(p.i(0,u)))p.j(0,u,A.x(r,q))
if(!o.b(p.i(0,t)))p.j(0,t,A.x(r,q))
if(!o.b(p.i(0,s)))p.j(0,s,A.x(r,q))
r=A.a3(p.i(0,"id"))
q=A.a3(p.i(0,"title"))
if(q==null)q=""
o=x.P
w=A.dsC(o.a(p.i(0,u)))
v=A.a3(p.i(0,"contentType"))
if(v==null)v="generic"
return A.p5(w,v,A.dxl(o.a(p.i(0,t))),r,A.dvB(o.a(p.i(0,s))),q)},
dDO(){var w=$.dAV().gag()
if(w!=null)w.aR6()},
uh(d){return B.ebB(d)},
ebB(d){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$uh=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(d.io(0),$async$uh)
case 7:A.au("[GoogleDriveSyncHandler]","Attempting reconnect \u2014 performing full clean slate...")
t=9
w=12
return A.c(d.a.GV(),$async$uh)
case 12:d.a.ax=null
A.au("[GoogleDriveSyncHandler]","Clean slate complete")
t=4
w=11
break
case 9:t=8
h=s.pop()
r=A.a2(h)
A.au("[GoogleDriveSyncHandler]","Clean slate error (non-fatal): "+A.r(r))
w=11
break
case 8:w=4
break
case 11:q=d.a.f
A.au("[GoogleDriveSyncHandler]","Web: attempting silent sign-in first...")
w=13
return A.c(d.a.ix(),$async$uh)
case 13:q=f
w=q!=null?14:15
break
case 14:A.au("[GoogleDriveSyncHandler]","Web: silent sign-in succeeded, checking scopes...")
m=x.s
l=d.a.c.Fy(A.a([y.f,y.n],m))
k=x.fU
j=x.fG
w=16
return A.c(j.b(l)?l:A.b9(l,k),$async$uh)
case 16:i=f
p=i==null?!1:i
w=!p?17:18
break
case 17:A.au("[GoogleDriveSyncHandler]","Web: missing scopes, requesting them...")
m=d.a.c.m1(A.a([y.f,y.n],m))
w=19
return A.c(j.b(m)?m:A.b9(m,k),$async$uh)
case 19:i=f
p=i==null?!1:i
case 18:if(!p)q=null
case 15:w=q==null?20:21
break
case 20:w=22
return A.c(d.a.mz(),$async$uh)
case 22:q=d.a.f
case 21:if(q==null){A.au("[GoogleDriveSyncHandler]","Reconnect cancelled by user")
u=!1
w=1
break}m=d.a
l=q.b
w=23
return A.c(m.pZ("email",l),$async$uh)
case 23:m=d.a
m.toString
l=q.d
w=24
return A.c(m.pZ("url",l==null?"":l),$async$uh)
case 24:m=d.a
m.toString
l=q.c
w=25
return A.c(m.pZ("userName",l==null?"":l),$async$uh)
case 25:A.au("[GoogleDriveSyncHandler]","Reconnect succeeded \u2014 starting sync")
w=26
return A.c(d.Dk(!1),$async$uh)
case 26:m=f
u=m
w=1
break
t=2
w=6
break
case 4:t=3
g=s.pop()
o=A.a2(g)
A.au("[GoogleDriveSyncHandler]","Reconnect failed: "+A.r(o))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$uh,v)},
du5(d){var w=0,v=A.l(x.c),u
var $async$du5=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u=A.ac(["images",0,"thumbnails",0,"audio",0,"docs",0,"database",0],x.N,x.S)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$du5,v)},
du4(d){var w=0,v=A.l(x.c),u
var $async$du4=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u=A.x(x.N,x.S)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$du4,v)},
ZO(d){return B.ebG(d)},
ebG(a0){var w=0,v=A.l(x.ms),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ZO=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(a0.io(0),$async$ZO)
case 7:w=8
return A.c(a0.a.guA(),$async$ZO)
case 8:r=a2
if(!r){u=null
w=1
break}k=a0.a.kp()
w=9
return A.c(x.z.b(k)?k:A.b9(k,x.x),$async$ZO)
case 9:q=a2
p=A.ac(["images",0,"audio",0,"docs",0,"database",0],x.N,x.S)
for(k=J.am(q);k.p();){o=k.gH(k)
j=J.G(o,"length")
i=A.fj(j==null?"0":j,null)
n=i==null?0:i
h=J.G(o,"restorePath")
m=h==null?"":h
if(J.A5(m,"/audio")){j=J.G(p,"audio")
j.toString
J.d3(p,"audio",j+n)}else if(J.A5(m,"/docs")){j=J.G(p,"docs")
j.toString
J.d3(p,"docs",j+n)}else if(!J.A5(m,"/backGroundImages")){j=J.G(p,"images")
j.toString
J.d3(p,"images",j+n)}}e=J
d=p
w=10
return A.c(a0.a.DX(),$async$ZO)
case 10:e.d3(d,"database",a2)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a2(f)
A.au("[GoogleDriveSyncHandler]","getRemoteStorageStats failed: "+A.r(l))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZO,v)},
acH(d){return B.ebF(d)},
ebF(a2){var w=0,v=A.l(x.c),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$acH=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(a2.io(0),$async$acH)
case 7:w=8
return A.c(a2.a.guA(),$async$acH)
case 8:r=a4
if(!r){u=A.x(x.N,x.S)
w=1
break}h=a2.a.kp()
w=9
return A.c(x.z.b(h)?h:A.b9(h,x.x),$async$acH)
case 9:q=a4
p=A.x(x.N,x.S)
for(h=J.am(q);h.p();){o=h.gH(h)
g=J.G(o,"restorePath")
n=g==null?"":g
if(!J.A5(n,"/docs"))continue
f=J.G(o,"fileName")
m=f==null?"":f
l=J.dDp(m,".")
k=!J.u(l,-1)?J.dDt(m,l+1).toLowerCase():"other"
e=J.G(o,"length")
d=A.fj(e==null?"0":e,null)
j=d==null?0:d
e=J.G(p,k)
if(e==null)e=0
J.d3(p,k,e+j)}u=p
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.a2(a1)
A.au("[GoogleDriveSyncHandler]","getRemoteDocsBreakdown failed: "+A.r(i))
u=A.x(x.N,x.S)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$acH,v)},
dp1(d,e){return B.eBV(d,e)},
eBV(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r,q
var $async$dp1=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(E.b9F(A.kE(e,0,null),F.Gh),$async$dp1)
case 7:if(g){w=1
break}t=2
w=6
break
case 4:t=3
q=s.pop()
if(!x.mA.b(A.a2(q)))throw q
w=6
break
case 3:w=2
break
case 6:if(d.e!=null)A.cf(d,"Unable to open this link.",null,null,null,null,C.bo)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dp1,v)},
drL(){var w=0,v=A.l(x.H),u
var $async$drL=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=1
break
case 1:return A.j(u,v)}})
return A.k($async$drL,v)},
bbA(){var w=0,v=A.l(x.H),u,t,s
var $async$bbA=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:C.b.a_($.Xo)
u=$.bbv
if(u!=null)u.am(0)
$.bbv=null
C.b.a_($.e3A)
u=x.D
case 2:if(!!1){w=3
break}t=$.dDP
s=new A.ay($.aL,u)
s.a=8
s.c=t
w=4
return A.c(s,$async$bbA)
case 4:w=2
break
case 3:return A.j(null,v)}})
return A.k($async$bbA,v)},
dw8(d,e){var w=0,v=A.l(x._),u
var $async$dw8=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=$.nl().hL(0,A.nJ(!0,null,null,null,e,d))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dw8,v)},
dw9(d,e){var w=0,v=A.l(x._),u
var $async$dw9=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=$.nl().hL(0,A.nJ(!0,null,d,null,e,null))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dw9,v)},
eAG(d){}},D
J=c[1]
A=c[0]
C=c[2]
E=c[5]
F=c[6]
B=a.updateHolder(c[4],B)
D=c[8]
B.agD.prototype={
k(d){var w,v,u="ParallelWaitError",t=this.c
if(t==null){t=this.d
w=t<=1
if(w)return u
return"ParallelWaitError("+t+" errors)"}w=this.d
v=w>1
if(v)w="("+w+" errors)"
else w=""
return u+w+": "+A.r(t.a)},
gt_(){var w=this.c
w=w==null?null:w.b
return w==null?A.fm.prototype.gt_.call(this):w}}
B.apB.prototype={
bTP(d){this.a.f0(0,new B.cCE(this,d),new B.cCF(this,d),x.h)}}
B.be0.prototype={}
B.azg.prototype={
gt(d){return this.e},
qQ(d,e,f){var w,v,u,t,s,r,q=this
if(f<=e)return
w=q.d
v=w.length
u=v+f-e
t=new Uint8Array(u)
C.p.bV(t,0,v,w)
C.p.c8(t,v,u,d,e)
q.e=q.e+(f-e)
w=q.c
s=B.djK(t,w.a,w.c,w.b)
r=s.a
w.c=s.b
w.b=s.c
w.a+=r
q.b.qQ(t,0,r)
q.d=new Uint8Array(A.br(A.iB(t,r,null)))},
nS(d,e){return this.qQ(d,0,d.length)},
dc(d){return this.nS(d,null)},
ap(d){var w=new Uint8Array(1)
w[0]=d
return this.qQ(w,0,1)},
o3(d,e){return A.aa(A.aM("filtered output cannot be read back"))},
i0(d){return this.o3(d,null)}}
B.bhn.prototype={
afZ(){var w=this.a,v=w.gip()
if(v){this.e=!0
return 0}return w.bl()},
eg(d){var w,v,u,t,s=this
if(d===0)return 0
if(s.d===0){s.d=8
s.c=s.afZ()}for(w=0;v=s.d,d>v;){w=C.c.bm(w,v)+(s.c&F.na[v])
d-=v
s.d=8
s.c=s.afZ()}if(d>0){if(v===0){s.d=8
s.c=s.afZ()}v=C.c.bm(w,d)
u=s.c
t=s.d-d
w=v+(C.c.dI(u,t)&F.na[d])
s.d=t}return w}}
B.bcW.prototype={
aPv(d,e,f){return E.ax3(e,f,new B.bcY(this,!1,!1,d))},
c2k(d,e){return this.aPv(d,e,null)},
bjC(d,e,f){for(;;){if(!this.bfL(d,e,!1))return!1
if(d.gip())return!0
if(B.e3N(d.lk(4,d.gb7(d)).c0()))return!0}},
bfL(d,e,f){var w,v,u,t,s=this,r=new B.bhn(d)
s.cx=s.CW=s.ch=s.ay=0
if(r.eg(8)!==66||r.eg(8)!==90||r.eg(8)!==104)return!1
w=s.a=r.eg(8)-48
if(w<1||w>9)return!1
for(v=0;!d.gip();){u=s.bKi(r)
if(u<0)return!1
if(u===0){r.eg(8)
r.eg(8)
r.eg(8)
r.eg(8)
t=s.bKk(r,e)
if(t<0||r.e)return!1
v=(v<<1|v>>>31)^t^4294967295}else if(u===2){if(r.d+d.gt(d)*8<32)return!1
r.eg(8)
r.eg(8)
r.eg(8)
r.eg(8)
if(r.e)return!1
e.fS(0)
return!0}}return!1},
bKi(d){var w,v,u,t
for(w=!0,v=!0,u=0;u<6;++u){t=d.eg(8)
if(t!==F.Y8[u])v=!1
if(t!==F.Xh[u])w=!1
if(!w&&!v)return-1}return v?0:2},
bKk(d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=4294967295,d3=d5.eg(1),d4=((d5.eg(8)<<8|d5.eg(8))<<8|d5.eg(8))>>>0
d1.c=new Uint8Array(16)
for(w=0;w<16;++w){v=d1.c
u=d5.eg(1)
v.$flags&2&&A.q(v)
v[w]=u}d1.d=new Uint8Array(256)
for(w=0,t=0;w<16;++w,t+=16)if(d1.c[w]!==0)for(s=0;s<16;++s){v=d1.d
u=d5.eg(1)
v.$flags&2&&A.q(v)
v[t+s]=u}d1.bxY()
v=d1.fx
if(v===0)return-1
r=v+2
q=d5.eg(3)
if(q<2||q>6)return-1
v=d5.eg(15)
d1.ax=v
if(v<1)return-1
d1.w=new Uint8Array(18002)
d1.x=new Uint8Array(18002)
for(w=0;v=d1.ax,w<v;++w){for(s=0;;){if(d5.eg(1)===0)break;++s
if(s>=q)return-1}if(w<18002){v=d1.w
v.$flags&2&&A.q(v)
v[w]=s}}if(v>18002)d1.ax=18002
p=new Uint8Array(6)
for(w=0;w<q;++w)p[w]=w
for(v=d1.ax,u=d1.x,o=d1.w,n=u.$flags|0,w=0;w<v;++w){m=o[w]
l=p[m]
for(;m>0;m=k){k=m-1
p[m]=p[k]}p[0]=l
n&2&&A.q(u)
u[w]=l}d1.fr=A.bg(6,$.dAZ(),!1,x.ev)
for(j=0;j<q;++j){v=d1.fr
v[j]=new Uint8Array(258)
i=d5.eg(5)
for(w=0;w<r;++w){for(;;){if(i<1||i>20)return-1
if(d5.eg(1)===0)break
i=d5.eg(1)===0?i+1:i-1}v=d1.fr[j]
v.$flags&2&&A.q(v)
v[w]=i}}v=$.dAY()
u=x.jJ
d1.y=A.bg(6,v,!1,u)
d1.z=A.bg(6,v,!1,u)
d1.Q=A.bg(6,v,!1,u)
d1.as=new Int32Array(6)
for(j=0;j<q;++j){v=d1.y
v[j]=new Int32Array(258)
u=d1.z
u[j]=new Int32Array(258)
o=d1.Q
o[j]=new Int32Array(258)
for(n=d1.fr,h=32,g=0,w=0;w<r;++w){f=n[j][w]
if(f>g)g=f
if(f<h)h=f}d1.bv3(v[j],u[j],o[j],n[j],h,g,r)
v=d1.as
v.$flags&2&&A.q(v)
v[j]=h}e=d1.fx+1
v=d1.a
v===$&&A.b()
d=1e5*v
d1.at=new Int32Array(256)
v=new Uint8Array(4096)
d1.f=v
u=new Int32Array(16)
d1.r=u
for(a0=4095,a1=15;a1>=0;--a1){for(o=a1*16,a2=15;a2>=0;--a2){v[a0]=o+a2;--a0}u[a1]=a0+1}d1.ay=0
d1.ch=-1
a3=d1.ae9(d5)
if(a3<0)return-1
for(a4=0;;){if(a3===e)break
if(a3===0||a3===1){a5=-1
a6=1
do{if(a6>=2097152)return-1
if(a3===0)a5+=a6
else if(a3===1)a5+=2*a6
a6*=2
a3=d1.ae9(d5)}while(a3===0||a3===1);++a5
v=d1.e
v===$&&A.b()
a7=v[d1.f[d1.r[0]]]
v=d1.at
u=v[a7]
v.$flags&2&&A.q(v)
v[a7]=u+a5
v=a4+a5
a8=d1.b
if(a8===$)a8=d1.b=new Uint32Array(16384)
if(v>a8.length)d1.aC0(v,d)
while(a5>0){if(a4>=d)return-1
a8=d1.b
if(a8===$)a8=d1.b=new Uint32Array(16384)
a8.$flags&2&&A.q(a8)
a8[a4]=a7;++a4;--a5}continue}else{if(a4>=d)return-1
a9=a3-1
v=d1.r
u=d1.f
if(a9<16){b0=v[0]
a7=u[b0+a9]
for(v=u.$flags|0;a9>3;){b1=b0+a9
o=b1-1
n=u[o]
v&2&&A.q(u)
u[b1]=n
n=b1-2
u[o]=u[n]
o=b1-3
u[n]=u[o]
u[o]=u[b1-4]
a9-=4}while(a9>0){o=b0+a9
n=u[o-1]
v&2&&A.q(u)
u[o]=n;--a9}v&2&&A.q(u)
u[b0]=a7}else{b2=C.c.a3(a9,16)
b3=C.c.V(a9,16)
b0=v[b2]+b3
a7=u[b0]
for(o=u.$flags|0;n=v[b2],b0>n;b0=b4){b4=b0-1
n=u[b4]
o&2&&A.q(u)
u[b0]=n}v.$flags&2&&A.q(v)
v[b2]=n+1
while(b2>0){v[b2]=v[b2]-1
n=v[b2];--b2
b5=u[v[b2]+16-1]
o&2&&A.q(u)
u[n]=b5}v[0]=v[0]-1
n=v[0]
o&2&&A.q(u)
u[n]=a7
if(v[0]===0)for(a0=4095,a1=15;a1>=0;--a1){for(a2=15;a2>=0;--a2){u[a0]=u[v[a1]+a2];--a0}v[a1]=a0+1}}v=d1.at
u=d1.e
u===$&&A.b()
u=u[a7]
o=v[u]
v.$flags&2&&A.q(v)
v[u]=o+1
a8=d1.b
if(a8===$)a8=d1.b=new Uint32Array(16384)
if(a4===a8.length)d1.aC0(a4+1,d)
a8=d1.b
if(a8===$)a8=d1.b=new Uint32Array(16384)
v=d1.e[a7]
a8.$flags&2&&A.q(a8)
a8[a4]=v;++a4
a3=d1.ae9(d5)
continue}}if(d4>=a4)return-1
for(v=d1.at,w=0;w<=255;++w){u=v[w]
if(u<0||u>a4)return-1}v=d1.dy=new Int32Array(257)
v[0]=0
for(u=d1.at,w=1;w<=256;++w)v[w]=u[w-1]
for(w=1;w<=256;++w)v[w]=v[w]+v[w-1]
for(w=0;w<=256;++w){u=v[w]
if(u<0||u>a4)return-1}for(w=1;w<=256;++w)if(v[w-1]>v[w])return-1
for(w=0;w<a4;++w){a8=d1.b
if(a8===$){a8=d1.b=new Uint32Array(16384)
b6=a8}else b6=a8
a7=a8[w]&255
v=d1.dy
u=v[a7]
o=b6[u]
b6.$flags&2&&A.q(b6)
b6[u]=(o|w<<8)>>>0
o=v[a7]
v.$flags&2&&A.q(v)
v[a7]=o+1}b7=d1.gFg()[d4]>>>8
v=d3!==0
if(v){if(b7>=1e5*d1.a)return-1
b7=d1.gFg()[b7]
b8=b7>>>8
b9=b7&255^0
b7=b8
c0=618
c1=1}else{if(b7>=1e5*d1.a)return d2
b7=d1.gFg()[b7]
b9=b7&255
b7=b7>>>8
c0=0
c1=0}c2=a4+1
c3=d2
if(v)for(c4=0,c5=0,c6=1;;c5=b9,b9=c8){for(v=c5&255;;){if(c4===0)break
d6.ap(c5)
c3=(c3<<8^F.n9[c3>>>24&255^v])>>>0;--c4}if(c6===c2)return c3
if(c6>c2)return-1
a8=d1.b
if(a8===$){a8=d1.b=new Uint32Array(16384)
b6=a8}else b6=a8
b7=a8[b7]
b8=b7>>>8
if(c0===0){c0=D.th[c1];++c1
if(c1===512)c1=0}--c0
v=c0===1?1:0
c7=b7&255^v;++c6
c4=1
if(c6===c2){c8=b9
b7=b8
continue}if(c7!==b9){c8=c7
b7=b8
continue}b7=b6[b8]
b8=b7>>>8
if(c0===0){c0=D.th[c1];++c1
if(c1===512)c1=0}--c0
v=c0===1?1:0
c7=b7&255^v;++c6
if(c6===c2){c8=b9
b7=b8
c4=2
continue}if(c7!==b9){c8=c7
b7=b8
c4=2
continue}b7=b6[b8]
b8=b7>>>8
if(c0===0){c0=D.th[c1];++c1
if(c1===512)c1=0}--c0
v=c0===1?1:0
c7=b7&255^v;++c6
if(c6===c2){c8=b9
b7=b8
c4=3
continue}if(c7!==b9){c8=c7
b7=b8
c4=3
continue}b7=b6[b8]
if(c0===0){c0=D.th[c1];++c1
if(c1===512)c1=0}--c0
v=c0===1?1:0
c4=(b7&255^v)+4
b7=b6[b7>>>8]
b8=b7>>>8
if(c0===0){c0=D.th[c1];++c1
if(c1===512)c1=0}--c0
v=c0===1?1:0
c8=b7&255^v
c6=c6+1+1
b7=b8}else for(c9=b9,c4=0,c5=0,c6=1;;c5=c9,c9=d0){if(c4>0){for(v=c5&255;;){if(c4===1)break
d6.ap(c5)
c3=c3<<8^F.n9[c3>>>24&255^v];--c4}d6.ap(c5)
c3=(c3<<8^F.n9[c3>>>24&255^v])>>>0}if(c6>c2)return-1
if(c6===c2)return c3
v=1e5*d1.a
if(b7>=v)return-1
a8=d1.b
if(a8===$){a8=d1.b=new Uint32Array(16384)
b6=a8}else b6=a8
b7=a8[b7]
c7=b7&255
b7=b7>>>8;++c6
c4=0
if(c7!==c9){d6.ap(c9)
c3=(c3<<8^F.n9[c3>>>24&255^c9&255])>>>0
d0=c7
continue}if(c6===c2){d6.ap(c9)
c3=(c3<<8^F.n9[c3>>>24&255^c9&255])>>>0
d0=c9
continue}if(b7>=v)return-1
b7=b6[b7]
c7=b7&255
b7=b7>>>8;++c6
if(c6===c2){d0=c9
c4=2
continue}if(c7!==c9){d0=c7
c4=2
continue}if(b7>=v)return-1
b7=b6[b7]
c7=b7&255
b7=b7>>>8;++c6
if(c6===c2){d0=c9
c4=3
continue}if(c7!==c9){d0=c7
c4=3
continue}if(b7>=v)return-1
b7=b6[b7]
b8=b7>>>8
c4=(b7&255)+4
if(b8>=v)return-1
b7=b6[b8]
d0=b7&255
b7=b7>>>8
c6=c6+1+1}return c3},
ae9(d){var w,v,u,t,s=this,r=s.ay
if(r===0){r=++s.ch
w=s.ax
w===$&&A.b()
if(r>=w)return-1
w=s.ay=50
v=s.x
v===$&&A.b()
r=s.CW=v[r]
v=s.as
v===$&&A.b()
s.cx=v[r]
v=s.y
v===$&&A.b()
s.cy=v[r]
v=s.Q
v===$&&A.b()
s.db=v[r]
v=s.z
v===$&&A.b()
s.dx=v[r]
r=w}s.ay=r-1
u=s.cx
t=d.eg(u)
for(;;){if(u>20)return-1
r=s.cy
r===$&&A.b()
if(t<=r[u])break;++u
t=(t<<1|d.eg(1))>>>0}r=s.dx
r===$&&A.b()
r=t-r[u]
if(r<0||r>=258)return-1
w=s.db
w===$&&A.b()
return w[r]},
bv3(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p
for(w=f.$flags|0,v=h,u=0;v<=i;++v)for(t=0;t<j;++t)if(g[t]===v){w&2&&A.q(f)
f[u]=t;++u}for(w=e.$flags|0,v=0;v<23;++v){w&2&&A.q(e)
e[v]=0}for(v=0;v<j;++v){s=g[v]+1
r=e[s]
w&2&&A.q(e)
e[s]=r+1}for(v=1;v<23;++v){s=e[v]
r=e[v-1]
w&2&&A.q(e)
e[v]=s+r}for(s=d.$flags|0,v=0;v<23;++v){s&2&&A.q(d)
d[v]=0}for(v=h,q=0;v<=i;v=p){p=v+1
q+=e[p]-e[v]
s&2&&A.q(d)
d[v]=q-1
q=q<<1>>>0}for(v=h+1;v<=i;++v){s=d[v-1]
r=e[v]
w&2&&A.q(e)
e[v]=(s+1<<1>>>0)-r}},
bxY(){var w,v,u,t=this
t.fx=0
t.e=new Uint8Array(256)
for(w=0;w<256;++w){v=t.d
v===$&&A.b()
if(v[w]!==0){v=t.e
u=t.fx++
v.$flags&2&&A.q(v)
v[u]=w}}},
aC0(d,e){var w,v=this,u=v.gFg().length*2
if(u<d)u=d
if(u>e)u=e
if(u>v.gFg().length){w=new Uint32Array(u)
C.as.bV(w,0,v.gFg().length,v.gFg())
v.b=w}},
gFg(){var w=this.b
if(w===$)w=this.b=new Uint32Array(16384)
return w}}
B.bHx.prototype={
bbs(){var w,v,u,t=this
for(w=t.r,v=0;v<12;++v){u=new Uint16Array(16)
C.cl.bX(u,0,16,1024)
w.push(new B.a1r(u))}w=B.KJ(12)
t.w!==$&&A.aP()
t.w=w
w=B.KJ(12)
t.x!==$&&A.aP()
t.x=w
for(w=t.y,v=0;v<12;++v){u=new Uint16Array(16)
C.cl.bX(u,0,16,1024)
w.push(new B.a1r(u))}w=B.KJ(12)
t.z!==$&&A.aP()
t.z=w
w=B.KJ(12)
t.Q!==$&&A.aP()
t.Q=w
w=t.a
u=B.KJ(514)
t.at!==$&&A.aP()
t.at=new B.aY1(w,u)
u=B.KJ(514)
t.ax!==$&&A.aP()
t.ax=new B.aY1(w,u)
u=B.KJ(396)
t.ay!==$&&A.aP()
t.ay=new B.cok(w,u)
t.bj(0)},
ard(d){var w,v,u,t,s,r=this,q=r.dy
if(q<=d+(d>>>2))return
w=r.b
v=r.c
u=C.c.bm(1,w>v?w:v)-1
t=((d+u&~u)>>>0)+((q&u)>>>0)
s=r.dx
C.p.c8(s,0,t,s,q-t)
r.dy=t},
a8u(d,e,f,g,h){var w,v,u,t,s,r=this,q=1024
r.b=g==null?r.b:g
w=f==null?r.c:f
r.c=w
v=e==null?r.d:e
r.d=v
r.e=8-v
r.f=C.c.bm(1,w)-1
r.db=D.Nl
r.cy=r.cx=r.CW=r.ch=0
u=C.c.bm(1,w+v)*768
if(r.as.a.length!==u)r.as=B.KJ(u)
for(w=r.r,v=w.length,t=0;t<w.length;w.length===v||(0,A.C)(w),++t){s=w[t].a
C.cl.bX(s,0,s.length,q)}w=r.w
w===$&&A.b()
w=w.a
C.cl.bX(w,0,w.length,q)
w=r.x
w===$&&A.b()
w=w.a
C.cl.bX(w,0,w.length,q)
for(w=r.y,v=w.length,t=0;t<w.length;w.length===v||(0,A.C)(w),++t){s=w[t].a
C.cl.bX(s,0,s.length,q)}w=r.z
w===$&&A.b()
w=w.a
C.cl.bX(w,0,w.length,q)
w=r.Q
w===$&&A.b()
w=w.a
C.cl.bX(w,0,w.length,q)
w=r.as.a
C.cl.bX(w,0,w.length,q)
w=r.at
w===$&&A.b()
w=w.b.a
C.cl.bX(w,0,w.length,q)
w=r.ax
w===$&&A.b()
w=w.b.a
C.cl.bX(w,0,w.length,q)
w=r.ay
w===$&&A.b()
w=w.b.a
C.cl.bX(w,0,w.length,q)
if(h){r.dx=new Uint8Array(0)
r.dy=0}},
bj(d){return this.a8u(0,null,null,null,!1)},
aqW(d,e){return this.a8u(0,null,null,null,e)},
ai6(d){var w,v,u=this,t=u.dy,s=t+d,r=u.dx,q=r.length
if(s>q){if(q===0)q=s
while(q<s)q*=2
w=u.fr
if(w>0&&q>w&&w>=s)q=w
v=new Uint8Array(q)
if(t>0)C.p.bV(v,0,t,r)
u.dx=v}return t},
az5(d){var w,v,u,t,s,r,q=this,p=C.c.bC(1,q.b)-1
q.go=d
w=q.a
v=q.r
for(;;){u=q.dy
if(!(u<d&&w.d<=w.e-48))break
t=(u&p)>>>0
if(w.Dp(v[q.db.a].a,t)===0)q.az0()
else{s=q.w
s===$&&A.b()
if(w.Dp(s.a,q.db.a)===0)q.az2(t)
else q.az6(t)}}for(;r=q.dy,r<d;u=r){if(w.d>w.e){q.dy=u
return}t=(r&p)>>>0
if(w.Dp(v[q.db.a].a,t)===0)q.az0()
else{s=q.w
s===$&&A.b()
if(w.Dp(s.a,q.db.a)===0)q.az2(t)
else q.az6(t)}}if(w.d>w.e)q.dy=u
if(q.fy)q.dy=q.id},
aPx(d,e,f){var w,v,u,t=this
if(e>2097152){t.bjq(d,e,f)
return}w=t.a
w.at_(d.c0())
w.io(0)
v=t.fy=!1
u=t.dy
t.ai6(e)
t.az5(u+e)
f.qQ(t.dx,u,t.dy)
if(w.d>w.e?!t.fy:v)throw A.n(E.eB("LZMA data is truncated or corrupt"))},
bjq(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.a
h.at_(B.dJ9(d,65536))
h.io(0)
i.fy=!1
w=i.dy
v=w+e
u=w
for(;;){if(!(u<v&&!i.fy))break
if(h.e-h.d<65536&&!d.gip()){u=B.dJ9(d,65536)
t=h.e
s=h.d
r=t-s
t=r+u.length
q=t+64
p=h.c
if(p.length<q)o=new Uint8Array(q)
else o=p
C.p.c8(o,0,r,p,s)
C.p.bV(o,r,t,u)
C.p.bX(o,t,q,0)
h.c=o
h.d=0
h.e=t}u=i.dy
n=v-u
m=n<2048?n:2048
l=u+m
k=v-l
i.ai6(m+(k<272?k:272))
i.az5(l)
if(h.d>h.e||i.dy>v)break
u=i.dy
if(u-w>=65536){f.qQ(i.dx,w,u)
j=i.dy
u=i.fx
if(u>0)i.ard(u)
w=i.dy
v-=j-w
u=w}}if(h.d<=h.e&&!i.fy&&i.dy!==v)throw A.n(E.eB("LZMA output exceeds the declared size"))
f.qQ(i.dx,w,i.dy)
if(h.d>h.e&&!i.fy)throw A.n(E.eB("LZMA data is truncated or corrupt"))},
az0(){var w,v,u,t=this,s=t.dy,r=s>0?t.dx[s-1]:0,q=(C.c.dI(r,t.e)+C.c.bm((s&t.f)>>>0,t.d))*768,p=t.as.a
if(t.db.a<7)w=t.a.c2a(p,q)
else{v=s-t.ch-1
if(v<0)throw A.n(E.eB("LZMA match byte refers outside the dictionary"))
w=t.a.c2h(p,q,t.dx[v])}s=t.dx
u=t.dy
s.$flags&2&&A.q(s)
s[u]=w
t.dy=u+1
t.db=D.aQp[D.aOO[t.db.a]]},
az2(d){var w,v,u,t=this,s=t.at
s===$&&A.b()
w=s.a.aPu(s.b.a,d)
s=t.ay
s===$&&A.b()
v=w-2
if(v>3)v=3
u=s.a.c2c(s.b.a,v)
if(u===4294967295){t.fy=!0
t.id=t.dy
t.dy=t.go
return}t.ahY(u,w)
t.cy=t.cx
t.cx=t.CW
t.CW=t.ch
t.ch=u
t.db=t.db.a<7?D.ahW:D.ahV},
az6(d){var w,v,u=this,t=u.a,s=u.x
s===$&&A.b()
if(t.Dp(s.a,u.db.a)===0){t=t.Dp(u.y[u.db.a].a,d)
w=u.ch
if(t===0){u.ahY(w,1)
u.db=u.db.a<7?D.ahY:D.Nm
return}}else{s=u.z
s===$&&A.b()
if(t.Dp(s.a,u.db.a)===0){w=u.CW
u.CW=u.ch
u.ch=w}else{s=u.Q
s===$&&A.b()
s=t.Dp(s.a,u.db.a)
w=u.cx
if(s===0){u.cx=u.CW
u.CW=u.ch
u.ch=w}else{v=u.cy
u.cy=w
u.cx=u.CW
u.CW=u.ch
u.ch=v
w=v}}}t=u.ax
t===$&&A.b()
u.ahY(w,t.a.aPu(t.b.a,d))
u.db=u.db.a<7?D.ahX:D.Nm},
ahY(d,e){var w,v,u,t,s,r,q=this,p=q.dy,o=p-d-1,n=!0
if(o>=0)if(p+e<=q.dx.length){n=q.fx
n=n>0&&d>=n}if(n)throw A.n(E.eB("LZMA match refers outside the dictionary"))
if(d===0){n=q.dx
C.p.bX(n,p,p+e,n[o])
q.dy+=e}else if(d>=e){w=p+e
if(e<=16){for(n=q.dx,v=n.$flags|0,u=o;p<w;p=t,u=s){t=p+1
s=u+1
r=n[u]
v&2&&A.q(n)
n[p]=r}q.dy=w}else{n=q.dx
C.p.c8(n,p,w,n,o)
q.dy+=e}}else{w=p+e
for(n=q.dx,v=n.$flags|0,u=o;p<w;p=t,u=s){t=p+1
s=u+1
r=n[u]
v&2&&A.q(n)
n[p]=r}q.dy=w}}}
B.rr.prototype={
J(){return"_LzmaState."+this.b}}
B.aY1.prototype={}
B.cok.prototype={}
B.a1r.prototype={}
B.bU5.prototype={
at_(d){var w=this,v=d.length,u=v+64,t=w.c
if(t.length<u)t=w.c=new Uint8Array(u)
C.p.bV(t,0,v,d)
C.p.bX(t,v,u,0)
w.d=0
w.e=v},
io(d){var w,v,u,t,s,r=this
r.b=0
r.a=4294967295
w=++r.d
for(v=w,u=0,w=0;u<4;++u,w=v,v=s){t=r.c
s=v+1
r.d=s
v=(w<<8|t[v])>>>0
r.b=v}},
Dp(d,e){var w,v,u,t=this,s=t.a
if(s<16777216){s=t.a=s<<8>>>0
t.b=(t.b<<8|t.c[t.d++])>>>0}w=d[e]
v=C.c.O(s,11)*w
u=t.b
if(u<v){t.a=v
s=C.c.O(2048-w,5)
d.$flags&2&&A.q(d)
d[e]=w+s
return 0}t.a=s-v
t.b=u-v
d.$flags&2&&A.q(d)
d[e]=w-(w>>>5)
return 1},
c2a(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=o.d,l=o.a,k=o.b
for(w=d.$flags|0,v=1,u=0;u<8;++u){if(l<16777216){l=l<<8>>>0
t=m+1
k=(k<<8|n[m])>>>0
m=t}s=e+v
r=d[s]
q=C.c.O(l,11)*r
v=v<<1>>>0
if(k<q){p=C.c.O(2048-r,5)
w&2&&A.q(d)
d[s]=r+p
l=q}else{l-=q
k-=q
w&2&&A.q(d)
d[s]=r-(r>>>5)
v=(v|1)>>>0}}o.a=l
o.b=k
o.d=m
return v&255},
c2h(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.c,j=l.d,i=l.a,h=l.b
for(w=d.$flags|0,v=e+256,u=1,t=7;t>=0;){if(i<16777216){i=i<<8>>>0
s=j+1
h=(h<<8|k[j])>>>0
j=s}r=C.c.dI(f,t)&1
q=v+(r<<8)+u
p=d[q]
o=C.c.O(i,11)*p
if(h<o){n=C.c.O(2048-p,5)
w&2&&A.q(d)
d[q]=p+n
i=o
m=0}else{i-=o
h-=o
w&2&&A.q(d)
d[q]=p-(p>>>5)
m=1}u=(u<<1|m)>>>0;--t
if(m!==r)break}while(t>=0){if(i<16777216){i=i<<8>>>0
s=j+1
h=(h<<8|k[j])>>>0
j=s}q=e+u
p=d[q]
o=C.c.O(i,11)*p
u=u<<1>>>0
if(h<o){v=C.c.O(2048-p,5)
w&2&&A.q(d)
d[q]=p+v
i=o}else{i-=o
h-=o
w&2&&A.q(d)
d[q]=p-(p>>>5)
u=(u|1)>>>0}--t}l.a=i
l.b=h
l.d=j
return u&255},
aPu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=k.d,h=k.a,g=k.b
if(h<16777216){h=h<<8>>>0
w=i+1
g=(g<<8|j[i])>>>0
i=w}v=d[0]
u=C.c.O(h,11)*v
t=d.$flags|0
if(g<u){s=C.c.O(2048-v,5)
t&2&&A.q(d)
d[0]=v+s
h=u
r=0}else{h-=u
g-=u
t&2&&A.q(d)
d[0]=v-(v>>>5)
r=1}q=3
if(r===0){p=2+(e<<3>>>0)
o=2}else{if(h<16777216){h=h<<8>>>0
w=i+1
g=(g<<8|j[i])>>>0
i=w}v=d[1]
u=C.c.O(h,11)*v
if(g<u){s=C.c.O(2048-v,5)
t&2&&A.q(d)
d[1]=v+s
h=u
r=0}else{h-=u
g-=u
t&2&&A.q(d)
d[1]=v-(v>>>5)
r=1}if(r===0){p=130+(e<<3>>>0)
o=10}else{p=258
q=8
o=18}}for(n=1,m=0;m<q;++m){if(h<16777216){h=h<<8>>>0
w=i+1
g=(g<<8|j[i])>>>0
i=w}l=p+n
v=d[l]
u=C.c.O(h,11)*v
n=n<<1>>>0
if(g<u){s=C.c.O(2048-v,5)
t&2&&A.q(d)
d[l]=v+s
h=u}else{h-=u
g-=u
t&2&&A.q(d)
d[l]=v-(v>>>5)
n=(n|1)>>>0}}k.a=h
k.b=g
k.d=i
return o+n-C.c.bC(1,q)},
c2c(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c,g=i.d,f=i.a,e=i.b,d=a1<<6>>>0
for(w=a0.$flags|0,v=1,u=0;u<6;++u){if(f<16777216){f=f<<8>>>0
t=g+1
e=(e<<8|h[g])>>>0
g=t}s=d+v
r=a0[s]
q=C.c.O(f,11)*r
v=v<<1>>>0
if(e<q){p=C.c.O(2048-r,5)
w&2&&A.q(a0)
a0[s]=r+p
f=q}else{f-=q
e-=q
w&2&&A.q(a0)
a0[s]=r-(r>>>5)
v=(v|1)>>>0}}o=v-64
if(o<4){i.a=f
i.b=e
i.d=g
return o}n=C.c.O(o,1)-1
if(o<14){m=256+D.aWQ[o-4]
l=n
k=0}else{for(u=n-4,k=0;u>0;--u){if(f<16777216){f=f<<8>>>0
t=g+1
e=(e<<8|h[g])>>>0
g=t}f=C.c.O(f,1)
k=k<<1>>>0
if(!(e<f)){e-=f;++k}}k=k<<4
m=380
l=4}for(v=1,u=0;u<l;++u){if(f<16777216){f=f<<8>>>0
t=g+1
e=(e<<8|h[g])>>>0
g=t}s=m+v
r=a0[s]
q=C.c.O(f,11)*r
if(e<q){p=C.c.O(2048-r,5)
w&2&&A.q(a0)
a0[s]=r+p
f=q
j=0}else{f-=q
e-=q
w&2&&A.q(a0)
a0[s]=r-(r>>>5)
j=1}v=(v<<1|j)>>>0
k|=C.c.bC(j,u)}i.a=f
i.b=e
i.d=g
return(C.c.bm(o&1|2,n)|k)>>>0}}
B.cc9.prototype={
Ly(d,e,f){var w
this.r=null
w=e.a
e.a=F.aS
try{for(;;){if(!this.bUw(e,f))return!1
if(!this.bP7(e))return!1
if(e.gip())return!0}}finally{e.a=w}},
bUw(d,e){var w,v,u,t=this
t.f=d.gb7(d)
t.c=0
C.b.a_(t.e)
w=t.b
w.fx=w.fr=0
w.aqW(0,!0)
if(!t.bKI(d,e))return!1
while(!d.gip()){v=d.lk(1,d.gb7(d)).bl()
if(v===0){u=t.bKJ(d)
if(u<0)return!1
return t.bKH(d,u)}if(!t.ceh(d,e,(v+1)*4))return!1}if(t.r==null)t.r="Stream ended without a footer"
return!1},
bP7(d){var w,v
for(w=0;!d.gip();){if(d.lk(1,d.gb7(d)).bl()!==0)break
d.fM(0,1);++w}v=C.c.V(w,4)===0
if(!v)if(this.r==null)this.r="Stream padding is not a multiple of four bytes"
return v},
bKI(d,e){var w,v,u,t,s=this,r="Invalid stream flags"
if(d.gt(d)<12){if(s.r==null)s.r="Truncated stream header"
return!1}w=d.df(6).c0()
if(!(w[0]===253&&w[1]===55&&w[2]===122&&w[3]===88&&w[4]===90&&w[5]===0)){if(s.r==null)s.r="Invalid XZ stream header signature"
return!1}v=d.df(2)
if(v.bl()!==0){if(s.r==null)s.r=r
return!1}u=v.bl()
s.c=u
if((u&240)!==0){if(s.r==null)s.r=r
return!1}v.bj(0)
t=d.a6()
if(E.hE(v.c0(),0)!==t){if(s.r==null)s.r="Invalid stream header CRC checksum"
return!1}return!0},
ceh(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a9.gb7(a9)
if(!a7.cei(a9,b1))return!1
j=a7.z
i=a7.Q
w=a7.as
v=a7.at
u=a7.ax
h=a9.gb7(a9)
t=b0.gt(b0)
g=a7.c&15
s=null
f=b0 instanceof E.BG
e=!f
if(e)if(s==null)d=v&&!0
else d=!0
else d=!1
if(d){a0=s
r=a0==null?b0:a0
if(v){f=r
e=u
a1=new B.azg(f,new B.be0(e,e-5),new Uint8Array(0),f.a)}else a1=null
q=a1
try{f=q
if(f==null)f=r
if(!a7.ahH(a9,f,w))return!1
f=q
if(f!=null){e=f.b
d=f.d
e.qQ(d,0,d.length)
f.d=new Uint8Array(0)}}finally{f=s
if(f!=null)J.e2G(f)}}else if(v&&e){p=E.ms(i!=null&&i<=a7.w?i:null)
o=null
try{o=a7.ahH(a9,p,w)}catch(a2){n=p.j7()
if(v){f=u
k=B.djK(n,f,0,f-5).a}else k=J.aD(n)
m=k
b0.dc(A.iB(n,0,m))
throw a2}a3=p.j7()
m=a3.length
if(v){f=u
m=B.djK(a3,f,0,f-5).a}if(!o){b0.dc(A.iB(a3,0,m))
return!1}b0.dc(a3)}else{l=!1
try{l=a7.ahH(a9,b0,w)
if(!l)return!1}finally{if(v){e=u
k=B.djK(b0.i0(t),e,0,e-5).a
if(!l&&f)b0.b=t+k}}}f=a9.gb7(a9)
a4=b0.gt(b0)-t
if(j!=null&&j!==f-h){if(a7.r==null)a7.r="Compressed data doesn't match the length in the block header"
return!1}if(i==null)i=a4
if(i!==a4){if(a7.r==null)a7.r="Uncompressed data doesn't match the length in the block header"
return!1}a5=a7.ahJ(a9,a7.f)
if(a5<0){if(a7.r==null)a7.r="Invalid block padding"
return!1}if(a9.gt(a9)<B.eFD(g)){if(a7.r==null)a7.r="Block check is truncated"
return!1}switch(g){case 0:break
case 1:if(s!=null)a9.aqb(4).c0()
a9.a6()
break
case 2:case 3:a9.fM(0,4)
break
case 4:a6=a9.df(8).c0()
if(s!=null)if(!s.aNt(a6)){if(a7.r==null)a7.r="CRC64 check failed"
return!1}break
case 5:case 6:a9.fM(0,8)
break
case 7:case 8:case 9:a9.fM(0,16)
break
case 10:a6=a9.df(32).c0()
if(s!=null)if(!s.aNt(a6)){if(a7.r==null)a7.r="SHA-256 check failed"
return!1}break
case 11:case 12:a9.fM(0,32)
break
case 13:case 14:case 15:a9.fM(0,64)
break}a7.e.push(new B.b6V(a9.gb7(a9)-a8-a5,i))
return!0},
cei(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="Invalid filter in block header",a0="Invalid LZMA dictionary size"
if(a1.gt(a1)<a2){if(e.r==null)e.r="Truncated block header"
return!1}w=a1.df(a2-4)
w.fM(0,1)
v=w.bl()
if((v&60)!==0){if(e.r==null)e.r="Reserved bit is set in the block flags"
return!1}u=(v&3)+1
if((v&64)!==0){t=e.EY(w)
if(t<0){if(e.r==null)e.r="Invalid compressed length in block header"
return!1}}else t=null
if((v&128)!==0){s=e.EY(w)
if(s<0){if(e.r==null)e.r="Invalid uncompressed length in block header"
return!1}}else s=null
r=A.a([],x.t)
for(q=e.ay,p=0,o=0;o<u;++o){n=e.EY(w)
m=e.EY(w)
if(n<0||m<0){if(e.r==null)e.r=d
return!1}l=w.df(m).c0()
if(l.length!==m){if(e.r==null)e.r=d
return!1}if(n===3){if(m!==1){if(e.r==null)e.r="Invalid delta filter distance"
return!1}k=l[0]
r.push(n)
r.push(k)}else if(n===4){if(m!==0&&m!==4){if(e.r==null)e.r="Invalid x86 filter start offset"
return!1}j=m===4?(l[0]|l[1]<<8|l[2]<<16|l[3]<<24)>>>0:0
r.push(n)
r.push(j)}else if(n===33){if(m!==1){if(e.r==null)e.r=a0
return!1}i=l[0]
if(i>40){if(e.r==null)e.r=a0
return!1}else p=i===40?4294967295:C.c.bC(i&1|2,(i>>>1)+11)
if(p>q){if(e.r==null)e.r="LZMA dictionary size "+p+" exceeds maxDictionarySize "+q
return!1}r.push(n)
r.push(p)}else{r.push(n)
r.push(0)}}q=e.b
q.fx=p
if(p>0&&p<1073741824)q.fr=p+(p>>>2)+2097152+16
if(e.bKC(w)<0){if(e.r==null)e.r="Invalid block header padding"
return!1}w.bj(0)
h=a1.a6()
if(E.hE(w.c0(),0)!==h){if(e.r==null)e.r="Invalid block header CRC checksum"
return!1}q=r.length
g=q===4&&r[0]===4&&r[2]===33
if(!g)q=q!==2||C.b.gP(r)!==33
else q=!1
if(q){if(e.r==null)e.r="Unsupported filter chain; only LZMA2, optionally behind the x86 BCJ filter, is supported"
return!1}f=g?r[1]:0
e.z=t
e.Q=s
e.as=p
e.at=g
e.ax=f
return!0},
ahH(d,e,f){var w,v=this
v.y=v.x=!0
while(!d.gip()){w=v.cer(d,e,f)
if(w!=null)return w}if(v.r==null)v.r="LZMA2 data ended without an end marker"
return!1},
cer(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="Truncated LZMA2 chunk",d=null
if(a0.gip()){if(f.r==null)f.r=e
return!1}w=a0.bl()
v=w===0
if(!v){u=w<128?w===1:(w>>>5&3)===3
if(f.x&&!u){if(f.r==null)f.r="The first LZMA2 chunk does not reset the dictionary"
return!1}f.x=!1
if(u)f.y=!0}if(w>=192)t=6
else if(w>=128)t=5
else{s=w>0?2:0
t=s}if(a0.gt(a0)<t){if(f.r==null)f.r=e
return!1}if((w&128)===0)if(v){f.b.aqW(0,!0)
return!0}else{v=w===1
if(v||w===2){if(v)f.b.aqW(0,!0)
r=((a0.bl()<<8|a0.bl())>>>0)+1
q=a0.gt(a0)<r?a0.gt(a0):r
v=f.b
s=a0.df(q)
if(q<0)A.aa(E.eB("Invalid LZMA2 uncompressed chunk size"))
p=s.df(q).c0()
s=p.length
if(s!==q)A.aa(E.eB("Truncated LZMA2 uncompressed chunk"))
o=v.ai6(q)
C.p.fb(v.dx,o,p)
v.dy+=s
a1.dc(p)
v.ard(a2)
if(q<r){if(f.r==null)f.r=e
return!1}}else{if(f.r==null)f.r="Unknown LZMA2 control code "+w
return!1}}else{n=w>>>5&3
if(n<2&&f.y){if(f.r==null)f.r="LZMA2 chunk does not set new properties after a dictionary reset"
return!1}v=a0.bl()
s=a0.bl()
m=a0.bl()
l=a0.bl()
if(n>=2){k=a0.bl()
if(k>224){if(f.r==null)f.r="Invalid LZMA properties byte"
return!1}j=k/45|0
k-=j*45
i=C.c.a3(k,9)
h=k-i*9
if(h+i>4){if(f.r==null)f.r="Invalid LZMA literal context and position bits"
return!1}f.y=!1}else{j=d
i=j
h=i}if(n>0)f.b.a8u(0,h,i,j,n===3)
if(a0.aqb(1).bl()!==0){if(f.r==null)f.r="LZMA2 range coder does not start with 0"
return!1}g=f.b
g.aPx(a0.df(((m<<8|l)>>>0)+1),(((w&31)<<16|v<<8|s)>>>0)+1,a1)
if(g.fy||g.a.b!==0){if(f.r==null)f.r="LZMA data is corrupt"
return!1}g.ard(a2)}return d},
bKJ(d){var w,v,u,t,s,r,q,p,o,n=this,m=d.gb7(d)
d.fM(0,1)
w=n.EY(d)
v=n.e
if(w!==v.length){if(n.r==null)n.r="Stream index block count mismatch"
return-1}for(u=0;u<w;++u){t=n.EY(d)
s=n.EY(d)
r=v[u]
if(r.a!==t){if(n.r==null)n.r="Stream index compressed length mismatch"
return-1}if(r.b!==s){if(n.r==null)n.r="Stream index uncompressed length mismatch"
return-1}}if(n.ahJ(d,n.f)<0){if(n.r==null)n.r="Invalid stream index padding"
return-1}q=d.gb7(d)-m
d.a8y(q)
p=d.df(q)
if(d.gt(d)<4){if(n.r==null)n.r="Truncated stream index"
return-1}o=d.a6()
if(E.hE(p.c0(),0)!==o){if(n.r==null)n.r="Invalid stream index CRC checksum"
return-1}return q+4},
bKH(d,e){var w,v,u,t=this
if(d.gt(d)<12){if(t.r==null)t.r="Truncated stream footer"
return!1}w=d.a6()
v=d.df(6)
if((v.a6()+1)*4!==e){if(t.r==null)t.r="Stream footer has invalid index size"
return!1}if(v.bl()!==0){if(t.r==null)t.r="Invalid stream footer flags"
return!1}if(v.bl()!==t.c){if(t.r==null)t.r="Stream footer flags don't match the header flags"
return!1}v.bj(0)
if(E.hE(v.c0(),0)!==w){if(t.r==null)t.r="Invalid stream footer CRC checksum"
return!1}u=d.df(2).c0()
if(u[0]!==89||u[1]!==90){if(t.r==null)t.r="Invalid XZ stream footer signature"
return!1}return!0},
EY(d){var w,v,u,t
for(w=0,v=1,u=0;u<9;++u){if(d.gip())return-1
t=d.bl()
w+=(t&127)*v
if((t&128)===0){if(t===0&&u>0)return-1
return w}v*=128}return-1},
ahJ(d,e){var w
for(w=0;C.c.V(d.gb7(d)-e,4)!==0;){if(d.gip()||d.bl()!==0)return-1;++w}return w},
bKC(d){return this.ahJ(d,0)}}
B.b6V.prototype={}
B.ccx.prototype={
gt(d){return this.r+this.f},
ap(d){var w,v=this,u=v.e
if(v.f===u.length)v.fS(0)
w=v.f++
u.$flags&2&&A.q(u)
u[w]=d},
nS(d,e){var w,v,u=this
e=d.length
if(e<=0)return
w=u.e
v=w.length
if(e>=v){u.fS(0)
w=A.iB(d,0,e)
u.aLT(w)
return}if(u.f+e>v)u.fS(0)
v=u.f
C.p.bV(w,v,v+e,d)
u.f+=e},
dc(d){return this.nS(d,null)},
fS(d){var w=this,v=w.f
if(v===0)return
w.aLT(A.iB(w.e,0,v))
w.f=0},
aLT(d){var w,v=this,u=d.length
if(u===0)return
w=v.d
if(w===1)v.w=E.hE(d,v.w)
else if(w===4)v.y.a.eT(0,d)
else if(w===10)v.x.ko(0,d,0,u)
v.b.$2(v.c+v.r,d)
v.r+=u},
aNt(d){var w,v,u,t=this,s=t.d
if(s===10){if(d.length!==32)return!1
w=t.x.aPU()
for(v=0;v<32;++v)if(w[v]!==d[v])return!1
return!0}if(s!==1&&s!==4)return!0
if(s===4)return d.length===8&&t.y.c9P(0,d,0)
s=d.length
if(s===0)return!1
for(v=s-1,u=0;v>=0;--v)u=(u<<8|d[v])>>>0
return u===t.w},
o3(d,e){return A.aa(A.aM("An xz worker sink cannot be read back"))},
i0(d){return this.o3(d,null)}}
B.cc6.prototype={
amN(d,e,f){var w=this.bjA(d,e,!1,!0,null)
return w},
bjA(d,e,f,g,h){return E.ax3(e,h,new B.cc8(this,d,!1,g))},
bjB(d,e,f,g){return E.a7y("XZ",!1,g,new B.cc7(new B.cc9(!1,B.dJ8(),A.a([],x.iy),this.a,this.b),d,e,!1))}}
B.ccD.prototype={
aRV(d,e,f,g,h){var w=!0
return new A.jv(this.c7p(0,e,f,g,h),x.kw)},
c7p(d,e,f,g,h){var w=this
return function(){var v=d,u=e,t=f,s=g,r=h
var q=0,p=1,o=[],n=[],m,l,k,j
return function $async$aRV(i,a0,a1){if(a0===1){o.push(a1)
q=p}for(;;)switch(q){case 0:k=!0
j=u.c
p=2
l=w.aCU(u,s,r,k,t),l=new A.iK(l.a(),l.$ti.h("iK<1>"))
case 5:if(!l.p()){q=6
break}m=l.b
u.c=j
q=7
return i.b=m,1
case 7:q=5
break
case 6:n.push(4)
q=3
break
case 2:n=[1]
case 3:p=1
u.c=j
q=n.pop()
break
case 4:return 0
case 1:return i.c=o.at(-1),3}}}},
aCU(d,e,f,g,h){return new A.jv(this.bv5(d,e,f,!0,h),x.kw)},
bv5(d,e,f,g,h){var w=this
return function(){var v=d,u=e,t=f,s=g,r=h
var q=0,p=2,o=[],n,m,l,k,j,i,a0,a1,a2,a3,a4
return function $async$aCU(a5,a6,a7){if(a6===1){o.push(a7)
q=p}for(;;)switch(q){case 0:a4=w.a=w.bnu(v)
if(a4<0){q=1
break}v.c=a4
if(v.a6()!==101010256){q=1
break}v.an()
v.an()
v.an()
w.e=v.an()
w.f=v.a6()
w.r=v.a6()
n=v.an()
if(t&&n>v.gt(0))throw A.n(E.eB("zip: archive comment is truncated"))
if(n>0)v.aV0(n,!1)
w.bKN(v)
m=w.aG_(v)
a4=w.r
if(m>a4&&!w.S4(v,a4,33639248)){l=m-w.r
w.r=m}else l=0
a4=w.r
k=!0
if(a4>=0){j=w.f
i=w.a
if(a4<=i)k=t&&j>i-a4}if(k){if(t)throw A.n(E.eB("zip: central directory is damaged"))
q=1
break}k=w.f
a0=v.y9(Math.min(k,1024),k,a4)
a1=t?v.lk(w.r,0):v
a2=0
case 3:a4=a0.c
k=a0.d
k===$&&A.b()
if(!(a4<k)){q=4
break}k=a0.b
if(((k==null?0:k.length-a4)>=46?a0.a6():0)!==33639248){if(t&&w.aG_(v)<0)throw A.n(E.eB("zip: central directory is damaged"))
q=4
break}a3=new B.amB()
a3.ce8(0,a0,a1,r,u,l,t);++a2
q=5
return a5.b=a3,1
case 5:q=3
break
case 4:if(t&&C.c.V(a2,65536)!==C.c.V(w.e,65536))throw A.n(E.eB("zip: central directory entry count does not match"))
case 1:return 0
case 2:return a5.c=o.at(-1),3}}}},
aG_(d){var w,v=this,u=v.a,t=u-20
if(t>=0){d.c=t
if(d.a6()===117853008)u=t-56}w=u-v.f
if(w<0||w===v.r)return-1
return v.S4(d,w,33639248)?w:-1},
S4(d,e,f){if(e<0)return!1
d.c=e
return d.gt(0)>=4&&d.a6()===f},
bKN(d){var w,v,u,t,s,r,q=this,p=101075792,o=d.c,n=q.a-20
if(n<0)return
w=d.lk(20,n)
if(w.a6()!==117853008){d.c=o
return}w.a6()
v=w.nN()
w.a6()
u=n-56
if(v<u&&!q.S4(d,v,p)&&q.S4(d,u,p))v=u
if(!q.S4(d,v,p))throw A.n(E.eB("Invalid zip64 end of central directory offset"))
if(d.gt(0)<52){d.c=o
return}d.c=v
if(d.a6()!==101075792){d.c=o
return}d.nN()
d.an()
d.an()
d.a6()
d.a6()
d.nN()
t=d.nN()
s=d.nN()
r=d.nN()
q.e=t
q.f=s
q.r=r
d.c=o},
bnu(d){var w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=(l==null?0:l.length)-22
if(k<0)return-1
w=d.c
try{v=k-65535
u=k+4
t=1024
s=-1
for(;;){r=Math.max(0,u-t)
d.c=r
m=d.lk(u-r,d.gb7(0))
d.ju(0,d.gb7(0)+m.gt(0))
q=m.c0()
for(p=J.aD(q)-4;p>=0;--p){if(J.G(q,p)!==80||J.G(q,p+1)!==75||J.G(q,p+2)!==5||J.G(q,p+3)!==6)continue
o=r+p
s=s<0?o:s
d.c=o+20
n=d.an()
l=d.b
l=l==null?0:l.length
if(o+22+n===l)return o}if(r<=v){if(s>=0){l=s
return l}t=Math.min(t*2,65536)}if(J.u(r,0))break
u=r+4-1}l=s
return l}finally{d.c=w}}}
B.ccB.prototype={}
B.amA.prototype={
J(){return"ZipEncryptionMode."+this.b}}
B.aQA.prototype={
gaoD(){return this.ax!=null&&this.c!==F.eQ},
gaRL(){var w=this.CW
return(w==null?null:w.a)!==2},
ce7(a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4="zip: local header of ",a5="zip: data descriptor of "
if((a7.c>=0&&a7.gt(0)>=30?a7.a6():0)!==67324752){if(b0){w=a2.z.at
throw A.n(E.eB(a4+w+" is damaged"))}v=a2.z
a2.x=v.at
a2.f=v.r
a2.r=v.w
a2.w=v.x
a2.d=v.e
a2.e=v.f
return}a7.an()
a2.b=a7.an()
u=a7.an()
w=D.HH.i(0,u)
a2.c=w==null?F.eQ:w
a2.d=a7.an()
a2.e=a7.an()
a2.f=a7.a6()
a2.r=a7.a6()
a2.w=a7.a6()
t=a7.an()
s=a7.an()
if(b0&&t+s>a7.gt(0)){w=a2.z.at
throw A.n(E.eB(a4+w+" is damaged"))}v=a2.z
a7.fM(0,t)
a2.x=v.at
a2.y=a7.df(s).c0()
w=v.w
a2.r=w
r=v.x
a2.w=r
if(b0)r=w>a7.gt(0)
else r=!1
if(r)throw A.n(E.eB("zip: content of "+a2.x+" is truncated"))
a2.ch=(a2.b&1)!==0?D.Na:D.kp
a2.cx=a9
a2.ax=a7.df(w)
if(a2.ch!==D.kp&&s>2){w=a2.y
w.toString
q=E.la(w,F.aS,a3,a3)
for(;;){w=q.b
if(!((w==null?0:w.length-q.c)>=4))break
p=q.an()
o=q.an()
w=q.b
if(o>(w==null?0:w.length-q.c))break
n=q.lk(o,q.gb7(0))
q.ju(0,q.gb7(0)+n.gt(0))
if(p===39169&&o>=7){m=n.an()
n.aqG(2)
l=n.bl()
k=n.an()
a2.ch=D.Nb
a2.CW=new B.ccB(m,l,k)
w=D.HH.i(0,k)
a2.c=w==null?F.eQ:w}}}w=a2.CW
j=w==null?a3:w.d
if(j==null)j=u
a2.at=D.HH.al(0,j)?a3:j
if(b0&&(a2.b&8)!==0&&a7.gt(0)<12){w=v.at
throw A.n(E.eB(a5+w+" is damaged"))}if((a2.b&8)!==0&&a7.gt(0)>=12){i=a7.a6()
h=B.el9(a2.y)
g=i===134695760
if(g){w=v.r
w=w===i}else w=!1
if(w){f=a7.aqb(h?16:8)
w=f.gt(f)
if(w===(h?16:8)){e=h?f.nN():f.a6()
d=h?f.nN():f.a6()
if(e===a2.r&&d===a2.w)g=!1}}w=h?16:8
r=g?4:0
if(b0&&a7.gt(0)<w+r){w=v.at
throw A.n(E.eB(a5+w+" is damaged"))}if(g)a2.f=a7.a6()
else a2.f=i
a0=h?a7.nN():a7.a6()
a1=h?a7.nN():a7.a6()
w=v.w
if(w===0)a2.r=a0
w=v.x
if(w===0)a2.w=a1}},
aPz(d){E.a7y("zip",this.Q,this.as,new B.ccR(this,d))},
bxT(d){var w,v
try{w=d.$0()
return w}catch(v){if(this.db)throw A.n(B.dDS("macs don't match"))
throw v}},
azb(){var w,v,u,t=this
if(t.ch!==D.kp){v=t.ax
if(v.gt(v)<=0)t.ch=D.kp
else{v=t.ax
w=v.gb7(v)
try{v=t.ch
if(v===D.Na){v=t.ax
v.toString
t.ax=t.bjE(v)}else if(v===D.Nb){v=t.ax
v.toString
t.ax=t.bj7(v)}}catch(u){t.ax.ju(0,w)
throw u}t.ch=D.kp}}},
aza(d){var w=this,v=w.ax,u=w.ch,t=v==null?null:w.bjM()
if(t!=null){w.ax=t
w.ch=D.kp}w.db=!1
try{w.bjJ(d)}finally{if(t!=null){w.ax=v
w.ch=u}}if(w.db)throw A.n(B.dDS("macs don't match"))},
bjM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.ax
b0.toString
w=b0
if(a8.ch===D.kp||J.aD(w)<=0)return a9
v=J.Np(w)
try{b0=a8.ch
if(b0===D.Na){if(J.aD(w)<12)return a9
u=(a8.b&8)!==0?a8.d>>>8&255:a8.f>>>24
t=A.a([],x.a)
for(b0=a8.a22(),a3=b0.length,a4=0;a4<b0.length;b0.length===a3||(0,A.C)(b0),++a4){s=b0[a4]
if(s!=null&&a8.a3R(s,v)===u)J.ar(t,s)}r=t
if(J.aD(r)!==1)return a9
a8.a3R(J.ir(r),v)
q=J.aD(w)
p=w.lk(q,J.Np(w))
t=E.bE6(new B.aTU(p,new B.ccJ(a8),new B.ccK(),new Uint8Array(16384))).lk(q,0)
return t}if(b0!==D.Nb)return a9
o=a8.CW.c
if(J.u(o,1))a5=16
else a5=J.u(o,2)?24:32
n=a5
m=C.d.a3(n,2)
l=J.aD(w)-m-2-10
if(l<0)return a9
k=w.df(m).c0()
j=w.df(2).c0()
i=J.Np(w)
h=null
g=0
for(t=a8.a22(),b0=t.length,a4=0;a4<t.length;t.length===b0||(0,A.C)(t),++a4){f=t[a4]
if(f==null)continue
e=E.dUY(f,k,1000,n*2+2)
a3=e
a6=n*2
d=new Uint8Array(a3.subarray(a6,A.ni(a6,n*2+2,J.aD(a3))))
if(B.c9P(d,j)){++g
a3=e
a6=e
a7=n
h=E.dDE(new Uint8Array(A.br(new Uint8Array(a3.subarray(0,A.ni(0,n,J.aD(a3)))))),new Uint8Array(A.br(new Uint8Array(a6.subarray(a7,A.ni(a7,n*2,J.aD(a6)))))),n,!1)}}if(!J.u(g,1))return a9
t=h
t.toString
a0=t
a1=w.lk(10,i+l)
a2=w.lk(l,i)
t=E.bE6(new B.aTU(a2,new B.ccL(a0),new B.ccM(a8,a0,a1),new Uint8Array(16384))).lk(l,0)
return t}finally{J.a80(w,v)}},
bjJ(d){var w,v,u,t,s=this
if(s.ax==null)return
s.axD()
s.azb()
w=s.c
if(w===F.hV){w=s.ax
v=w.gb7(w)
w=s.ax
w.toString
new E.amy().c2l(w,d,!0,!0)
s.ax.ju(0,v)}else if(w===F.oq){w=s.ax
v=w.gb7(w)
w=B.dE0()
u=s.ax
u.toString
t=w.c2k(u,d)
s.ax.ju(0,v)
if(!t)throw A.n(E.eB("Invalid bzip2 data for "+s.x))}else if(w===F.my)s.az1(d)
else if(w===F.ju||w===F.mz)s.az9(d)
else{w=s.ax
v=w.gb7(w)
w=s.ax
w.toString
d.Ah(w)
s.ax.ju(0,v)}},
az9(d){var w,v,u=this.ax
u.toString
w=u
v=J.Np(w)
try{if(this.c===F.ju)new B.cd3(134217728,null).amN(w,d,!0)
else new B.cc6(268435456,268435456).amN(w,d,!0)}finally{J.a80(w,v)}},
az1(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.ax
l.toString
w=l
v=J.Np(w)
try{J.A8(w,2)
u=w.an()
t=w.df(u).c0()
if(J.aD(t)<5||J.G(t,0)>=225){l=E.eB("Invalid LZMA properties for "+m.x)
throw A.n(l)}s=J.G(t,0)
r=(J.G(t,1)|J.G(t,2)<<8|J.G(t,3)<<16|J.G(t,4)<<24)>>>0
o=B.dJ8()
o.fx=r<4096?4096:r
o.a8u(0,C.d.V(s,9),C.c.V(C.d.a3(s,9),5),C.d.a3(s,45),!0)
q=o
q.aPx(w,m.w,d)}catch(n){l=A.a2(n)
if(l instanceof E.qD)throw n
else{p=l
if(!E.b9D(p))throw n
l=E.eB("Invalid LZMA data for "+m.x+": "+A.r(p))
throw A.n(l)}}finally{J.a80(w,v)}},
gt(d){var w=this.ax
w=w==null?null:w.gt(w)
return w==null?0:w},
pY(d){var w={}
w.a=E.la(new Uint8Array(0),F.aS,null,null)
E.a7y("zip",this.Q,this.as,new B.ccS(w,this,d))
return w.a},
O1(){return this.pY(!0)},
bpD(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.ax==null)return E.la(new Uint8Array(0),F.aS,m,m)
n.azb()
if(!d){w=n.ax
w.toString
return w}n.axD()
w=n.c
if(w===F.hV){w=n.ax
v=w.gb7(w)
u=A.cV()
w=n.ax
w=w.gt(w)
t=n.ax
if(w<=524288e3){s=t.c0()
w=n.w
u.b=B.ccN(new E.amy().c2b(s,w,!0,!0))}else{d=E.ms(B.eFE(n.w,t.gt(t)))
w=n.ax
w.toString
t=n.w
new E.amy().c2n(w,d,t,!0,!0)
u.b=d.j7()}n.ax.ju(0,v)
return E.la(u.ba(),F.aS,m,m)}else if(w===F.oq){r=n.aiL()
w=n.ax
v=w.gb7(w)
w=B.dE0()
t=n.ax
t.toString
q=n.w
p=w.aPv(t,r,q)
u=B.ccN(r.j7())
n.ax.ju(0,v)
if(!p)throw A.n(E.eB("Invalid bzip2 data for "+n.x))
return E.la(u,F.aS,m,m)}else if(w===F.my){r=n.aiL()
n.az1(r)
return E.la(B.ccN(r.j7()),F.aS,m,m)}else if(w===F.ju||w===F.mz){r=n.aiL()
w=n.w
E.ax3(r,w,new B.ccO(n))
return E.la(B.ccN(r.j7()),F.aS,m,m)}else{o=n.w
if(n.as){w=n.ax
w=w.gt(w)>o
w=w}else w=!1
if(w)throw A.n(E.eB("The decoded data is larger than the "+o+" bytes allowed"))
w=n.ax
return w.aaI(w.gb7(w))}},
aiL(){var w=this.w
return E.ms(w>0&&w<32768?w:null)},
k(d){return this.x},
a22(){var w=A.a([null],x.e5)
return w},
bvW(d){var w,v=this.cy
v[0]=305419896
v[1]=591751049
v[2]=878082192
for(v=d.length,w=0;w<v;++w)this.a3u(d[w])},
a3u(d){var w,v=this.cy,u=B.dTV(v[0],d)
v[0]=u
w=v[1]+(u&255)>>>0
u=w*33797+((w*2056&65535)<<16>>>0)+1>>>0
v[1]=u
v[2]=B.dTV(v[2],u>>>24)},
acS(){var w=this.cy[2]&65535|2
return w*(w^1)>>>8&255},
bjE(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.ax
if(m==null)return E.la(new Uint8Array(0),F.aS,n,n)
w=m.gb7(m)
v=(o.b&8)!==0?o.d>>>8&255:o.f>>>24
m=x.a
u=A.a([],m)
for(t=o.a22(),s=t.length,r=0;r<t.length;t.length===s||(0,A.C)(t),++r){q=t[r]
if(q!=null)u.push(q)}m=A.a([],m)
for(t=u.length,r=0;r<u.length;u.length===t||(0,A.C)(u),++r){q=u[r]
if(o.a3R(q,w)===v)m.push(q)}t=m.length
if(t>1){for(r=0;s=m.length,r<s;m.length===t||(0,A.C)(m),++r){p=o.ak8(m[r],w)
if(o.aFQ(p)===o.f){m=new E.lz(F.aS)
m.w8(p,F.aS,n,n)
return m}}t=s}if(t===0){for(m=u.length,r=0;r<u.length;u.length===m||(0,A.C)(u),++r){p=o.ak8(u[r],w)
if(o.aFQ(p)===o.f){m=new E.lz(F.aS)
m.w8(p,F.aS,n,n)
return m}}throw A.n(B.e3F("zip: wrong or missing password for "+o.x))}return E.la(o.ak8(C.b.gP(m),w),F.aS,n,n)},
a3R(d,e){var w,v,u,t=this
t.ax.ju(0,e)
t.bvW(d)
for(w=0,v=0;v<12;++v,w=u){u=t.ax.bl()^t.acS()
t.a3u(u)}return w},
ak8(d,e){var w,v,u,t,s,r=this
r.a3R(d,e)
w=r.ax
v=w instanceof E.lz?new Uint8Array(A.br(w.c0())):w.c0()
for(w=v.length,u=v.$flags|0,t=0;t<w;++t){s=v[t]^r.acS()
r.a3u(s)
u&2&&A.q(v)
v[t]=s}return v},
aFQ(d){var w,v,u=this,t=u.ax,s=u.ch
u.ax=E.la(d,F.aS,null,null)
u.ch=D.kp
try{w=E.hE(u.O1().c0(),0)
return w}catch(v){return null}finally{u.ax=t
u.ch=s}},
bj7(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a2.gb7(a2),a1=this.CW.c
if(a1===1){w=a2.df(8).c0()
v=16}else if(a1===2){w=a2.df(12).c0()
v=24}else{w=a2.df(16).c0()
v=32}u=a2.df(2).c0()
if(a2.gt(a2)<10){a2.ju(0,a0)
throw A.n(E.eB("zip: content of "+this.x+" is truncated"))}t=a2.df(a2.gt(a2)-10)
s=a2.df(10)
r=new B.Xs("password error",d,d)
for(a1=this.a22(),q=a1.length,p=t instanceof E.lz,o=v*2,n=o+2,m=0;m<a1.length;a1.length===q||(0,A.C)(a1),++m){l=a1[m]
if(l==null)continue
k=E.dUY(l,w,1000,n)
j=k.length
i=new Uint8Array(A.br(new Uint8Array(k.subarray(0,A.ni(0,v,j)))))
h=new Uint8Array(A.br(new Uint8Array(k.subarray(v,A.ni(v,o,j)))))
if(!B.c9P(new Uint8Array(k.subarray(o,A.ni(o,n,j))),u))continue
g=p?new Uint8Array(A.br(t.c0())):t.c0()
f=E.dDE(i,h,v,!1)
f.cdm(g,0,g.length)
j=s.c0()
e=f.f
e===$&&A.b()
if(!B.c9P(j,e)){r=new B.Xr("macs don't match",d,d)
continue}a1=new E.lz(F.aS)
a1.w8(g,F.aS,d,d)
return a1}a2.ju(0,a0)
throw A.n(r)},
axv(d){var w,v=this
if(v.gaRL())if(d===v.f)w=d!==v.z.r
else w=!0
else w=!1
if(w)throw A.n(E.bbQ("zip: CRC32 of "+v.x+" does not match"))},
axD(){if(this.at!=null)throw A.n(E.eB("zip: unsupported compression method for "+this.x))},
ac4(d){if(d!==this.w)throw A.n(E.eB("zip: uncompressed size of "+this.x+" does not match"))}}
B.aTU.prototype={
gaRW(d){return 0},
aPt(d){var w,v,u,t,s=this
if(s.e)return!1
w=s.a
v=s.d
u=w.pL(v,0,16384)
if(u>0){t=A.iB(v,0,u)
s.b.$1(t)
d.dc(t)}if(u<=0||w.gip()){s.e=!0
s.c.$0()
return!1}return!0}}
B.ckE.prototype={
A(d,e){this.b=E.hE(e,this.b)
this.a.dc(e)}}
B.amB.prototype={
ce8(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n=this,m={}
n.a=e.an()
e.an()
n.c=e.an()
e.an()
n.e=e.an()
n.f=e.an()
n.r=e.a6()
n.w=e.a6()
n.x=e.a6()
w=e.an()
v=e.an()
u=e.an()
n.y=e.an()
e.an()
n.Q=e.a6()
n.as=e.a6()
if(j&&w+v+u>e.gt(0))throw A.n(E.eB("zip: central directory header is damaged"))
t=e.df(w).c0()
n.at=B.eFF(t,n.c,g)
m.a=null
if(v>0){s=e.df(v).c0()
n.ax=s
if(v>=4){r=E.la(s,F.aS,null,null)
for(;;){s=r.b
if(!((s==null?0:s.length-r.c)>=4))break
q=r.an()
p=r.an()
o=r.lk(p,r.gb7(0))
r.ju(0,r.gb7(0)+o.gt(0))
if(q===1){if(p>=8&&n.x===4294967295){n.x=o.nN()
p-=8}if(p>=8&&n.w===4294967295){n.w=o.nN()
p-=8}if(p>=8&&n.as===4294967295){n.as=o.nN()
p-=8}if(p>=4&&n.y===65535)n.y=o.a6()}else if(q===28789)m.a=B.eFG(t,o)}}}if(u>0)e.aqG(u)
if(i!==0)s=n.aE1(f,n.as,t)>n.aE1(f,n.as+i,t)
else s=!1
if(s){if(j)throw A.n(E.eB("zip: central directory is damaged"))
i=0}n.as+=i
n.CW=new B.ccI(m,n,f,h,j,g)
s=m.a
if(s!=null)n.at=s},
aE1(d,e,f){var w,v,u
if(e<0)return 0
d.c=e
if(d.gt(0)<30||d.a6()!==67324752)return 0
d.fM(0,22)
w=d.an()
if(w!==f.length||d.gt(0)<2+w)return 1
d.fM(0,2)
v=d.df(w).c0()
for(u=0;u<w;++u)if(v[u]!==f[u])return 1
return 2},
k(d){return this.at}}
B.aQz.prototype={
aPs(d,e){var w=null
return this.c2m(E.la(d,F.aS,w,w),w,w,w,e)},
c2m(d,e,f,g,h){var w=h,v=new E.Xp(A.a([],x.mV),A.x(x.N,x.S)),u=d.a
d.a=F.aS
try{E.a7y("zip",h,w,new B.ccC(this,d,v,h,w,f,e))}finally{d.a=u}return v},
bUy(d,e,f,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.a([],x.kZ),g=new B.ccD(h)
this.a=g
v=!f
C.b.B(h,g.aRV(0,d,i,a1,!v||a0))
if((!v||a0)&&this.a.a<0)throw A.n(E.eB("zip: end of central directory not found"))
for(h=this.a.x,g=h.length,u=0;u<h.length;h.length===g||(0,A.C)(h),++u){t=h[u]
s=t.CW
if(s!=null){s.$0()
t.CW=null}r=t.ch
q=t.Q
r.Q=f
r.as=a0
p=q>>>16
v=r.x
o=!0
if(!C.e.c3(v,"/"))if(!C.e.c3(v,"\\")){n=t.a>>>8
if(!(n===0&&(q&16)!==0))n=n===3&&(p&61440)===16384
else n=o
o=n}w=o?new E.xG(v,493,C.c.a3(Date.now(),1000),0,!1):B.dDR(v,r.w,r)
w.Q=r.c
e.A(0,w)
if(p!==0)w.b=p
if(t.a>>>8===3)if((w.b&61440)===40960){m=B.dDR(v,r.w,r)
m.Q=r.c
if(m.ax==null)m.TU()
v=m.ax
if(v==null)l=i
else{v=v.a
if(v==null)v=new Uint8Array(0)
l=new E.lz(F.aS)
l.w8(v,F.aS,i,i)}k=l==null?i:l.c0()
if(k!=null){v=new E.lz(F.aS)
v.w8(k,F.aS,i,i)
w.w=v.aqG(k.length)}}v=w
n=r.CW
v.y=(n==null?i:n.a)!==2?r.f:i
n=r.z.ax
n=B.dSP(n)
if(n==null)n=B.dSP(r.y)
if(n==null){n=r.e
j=r.d
j=C.c.a3(A.bH((n>>>9&127)+1980,n>>>5&15,n&31,j>>>11&31,j>>>5&63,j<<1&62,0).a,1000)
n=j}v.f=n}}}
B.aQM.prototype={
al4(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=C.c.bC(1,a6),f=$.dDc()[a3],e=$.dDd()[a3],d=$.dD9(),a0=h.e,a1=h.f
E.dAS(a4,a5,g,a0,a1)
for(w=a1.$flags|0,v=h.x,u=v.$flags|0,t=h.y,s=t.$flags|0,r=h.z,q=r.$flags|0,p=h.Q,o=p.$flags|0,n=0;n<g;++n){m=a0[n]
l=a1[m]
w&2&&A.q(a1)
a1[m]=l+1
k=a6-d[l]
j=a2+n
i=C.c.bm(l,k)
u&2&&A.q(v)
v[j]=a2+i-g
s&2&&A.q(t)
t[j]=k
i=e[m]
q&2&&A.q(r)
r[j]=i
i=f[m]
o&2&&A.q(p)
p[j]=i}},
yL(){var w=this,v=w.at,u=C.c.O(v,3),t=w.as,s=t-u,r=w.ay
if(s<r){w.at=v-(t-r<<3>>>0)
w.as=r
v=r}else{w.as=s
w.at=v&7
v=s}w.ax=w.ch.getUint32(v,!0)},
uS(d){var w,v,u
if(d===0)return 0
w=this.ax
v=this.at
u=C.c.q1(C.c.bm(w,v),32-d)
this.at=v+d
return u},
bQj(d){var w,v=this
if(d<=24)return v.uS(d)
w=v.uS(d-24)
v.yL()
return w*16777216+v.uS(24)},
aVO(b5,b6,b7,b8,b9,c0,c1,c2,c3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3="Sequences ran past the block",a4=a2.x,a5=a2.y,a6=a2.z,a7=a2.Q,a8=A.lT(c0.c),a9=c0.r,b0=b9.c,b1=c0.e+c3,b2=b1+64,b3=b7+b8,b4=b5[b3-1]
if(b4===0)throw A.n(B.pv("Bitstream ends in a zero byte"))
if(b8>=4){a2.ay=b7
w=32}else{a2.ay=b3-4
w=b8<<3>>>0}a2.ch=b6
b3-=4
a2.as=b3
a2.ax=b6.getUint32(b3,!0)
a2.at=8-(C.c.gf3(b4)-1)
b3=a2.a
v=a2.b
u=b3[0]+a2.uS(v[0])
a2.yL()
t=b3[1]+a2.uS(v[1])
a2.yL()
s=b3[2]+a2.uS(v[2])
r=c1[0]
q=c1[1]
p=c1[2]
o=c0.e
for(b3=a8.$flags|0,v=a9!==0,n=c2,m=b2;n>0;--n){a2.yL()
l=a7[t]+a2.bQj(a6[t])
a2.yL()
k=a7[s]+a2.uS(a6[s])
a2.yL()
j=a7[u]+a2.uS(a6[u])
if(n!==1){a2.yL()
u=a4[u]+a2.uS(a5[u])
a2.yL()
s=a4[s]+a2.uS(a5[s])
a2.yL()
t=a4[t]+a2.uS(a5[t])}if(l>3){i=l-3
p=q
q=r
r=i}else{h=j===0?l+1:l
if(h===1)i=r
else{if(h===2){i=q
g=i}else{if(h===3){i=p
g=i}else{i=r-1
if(i===0)throw A.n(B.pv("Repeat offset underflows"))
g=i}p=q}q=r
r=g}}f=o+j
e=f+k
if(e>b1)throw A.n(B.pv(a3))
B.dNl(a8,o,m,j)
m+=j
d=f-i
if(d<0){d+=a9
if(!v||d<=f)throw A.n(B.pv("Match offset "+i+" reaches before the start of the output"))
o=B.ell(c0.c,f,d,k,a9)
continue}if(i>=8){B.dNl(a8,f,d,k)
o=e}else for(o=f;o<e;d=a0,o=f){f=o+1
a0=d+1
a1=a8.getUint8(d)
b3&2&&A.q(a8,9)
a8.setUint8(o,a1)}}if(o>b1||m>b2+b0)throw A.n(B.pv(a3))
if(a2.as!==a2.ay||a2.at!==w)throw A.n(B.pv("Sequence bitstream was not fully consumed"))
b3=o+(b2+b0-m)
if(b3>b1)throw A.n(B.pv("Block output is larger than a block"))
v=c0.c
C.p.c8(v,o,b3,v,m)
c1.$flags&2&&A.q(c1)
c1[0]=r
c1[1]=q
c1[2]=p
return b3}}
B.aQC.prototype={
k(d){return"ZstdBlockException: "+this.a}}
B.cd0.prototype={
c26(d,e,f,g,h,i,j,k,l){var w,v,u,t,s,r
if(f+3>g)B.es7()
w=e[f]|e[f+1]<<8|e[f+2]<<16
this.c=(w&1)!==0
v=w>>>1&3
u=w>>>3
g=l+(v===1?1:u)
if(u>j)B.es9(u)
switch(v){case 0:if(l+u>g)B.ew4()
h.A6(0,u)
t=h.e
s=t+u
C.p.c8(h.c,t,s,k,l)
h.e=s
return 3+u
case 1:if(l>=g)B.ewo()
h.A6(0,u)
t=h.e
s=t+u
C.p.bX(h.c,t,s,k[l])
h.e=s
return 4
case 2:s=l+u
if(s>g)B.esP()
h.A6(0,j*2+128)
r=this.a
this.b.c25(0,k,l+r.c24(0,k,l,s,j,h.c,h.e+j+64),s,r,h,i,j)
return 3+u
default:B.ewc()}}}
B.aQF.prototype={
k(d){return"ZstdFrameException: "+this.a}}
B.cd8.prototype={}
B.cd6.prototype={
c29(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this.a,d=e.a
d.w=!1
d.c=0
w=e.b
v=w.c
v.$flags&2&&A.q(v)
v[0]=0
v[1]=0
v[2]=0
e.c=!1
v=a4==null
if(!v&&a4.e){u=d.d
t=a4.f
C.cl.fb(u.a,0,t.a)
u.b=t.b
d.w=!0
w.ap0(a4)}d=this.b
w=v?null:a4.d
C.as.fb(d,0,w==null?$.drk():w)
s=a2.b
w=s<131072
r=w?s:131072
q=(w?s:131072)*2+128
a1.x=q
p=a1.gt(0)
for(o=a2.c,n=a1.b,w=o!=null;;){B.dxf(a0,a5,0,3,"Block header is truncated")
m=a5[0]|a5[1]<<8|a5[2]<<16
l=m>>>3
k=(m>>>1&3)===1?1:l
if(l>r)throw A.n(B.qk("Block of "+l+" bytes is above the "+r+" its frame allows"))
j=a0.Xc(k)
if(j==null){B.dxf(a0,a5,3,k,"Block is truncated")
j=a5
i=3}else i=0
a1.A6(0,q)
h=a1.e
e.c26(0,a5,0,3,a1,d,r,j,i)
v=a1.f
u=a1.e
g=a1.w
f=v+u-g-p
if(w&&f>o){a1.e=h
if(w&&f!==o)A.aa(B.qk("Frame produced "+f+" bytes against the "+A.r(o)+" it declared"))
v=h}else v=u
if(a1.z){h=a1.y
h=h>g?h:g
if(v>h)a1.aka(n,h,v)
a1.y=a1.e}if(e.c)break}B.elc(a1.gt(0)-p,a2)
if(a2.e)B.dxf(a0,a5,0,4,"Content checksum is truncated")}}
B.aQL.prototype={
k(d){return"ZstdLiteralsException: "+this.a}}
B.cdi.prototype={
c24(d,e,f,g,h,i,j){var w,v,u=this
u.a=i
u.b=j
if(f>=g)B.eva()
w=e[f]
v=w&3
if(v===0||v===1)return u.bjz(e,f,g,h,v,w)
return u.bjf(e,f,g,h,v,w)},
bjz(d,e,f,g,h,i){var w,v,u,t,s,r=this,q=i>>>2&3
if((q&1)===0){w=i>>>3
v=1}else if(q===1){if(e+2>f)B.dz8()
w=(i>>>4|d[e+1]<<4)>>>0
v=2}else{if(e+3>f)B.dz8()
w=(i>>>4|d[e+1]<<4|d[e+2]<<12)>>>0
v=3}if(w>g)B.dRL()
u=e+v
if(h===1){if(u>=f)B.ewp()
t=r.a
s=r.b
C.p.bX(t,s,s+w,d[u])
r.c=w
return v+1}if(u+w>f)B.ew5()
t=r.a
s=r.b
C.p.c8(t,s,s+w,d,u)
r.c=w
return v+w},
bjf(d,e,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a3>>>2&3
if(f<=1){w=10
v=3}else if(f===2){w=14
v=4}else{w=18
v=5}u=e+v
if(u>a0)B.dz8()
for(t=v-1,s=0;t>=0;--t)s=s*256+d[e+t]
r=C.c.bC(1,w)-1
q=(C.c.a3(s,16)&r)>>>0
p=(C.c.cc(s,C.c.bC(1,4+w))&r)>>>0
if(q>a1)B.dRL()
if(p===0||u+p>a0)B.esL()
o=u+p
if(a2===2){u+=E.eDg(d,u,o,g.d,g.e)
g.w=!0}else if(!g.w)B.exp()
n=o-u
if(n<=0)B.ev9()
if(f===0)B.dTv(g.d,d,u,n,g.a,g.b,q)
else{if(n<10)B.etR()
if(q<6)B.etS()
m=(d[u]|d[u+1]<<8)>>>0
l=(d[u+2]|d[u+3]<<8)>>>0
k=(d[u+4]|d[u+5]<<8)>>>0
if(m===0||l===0||k===0)B.ev0()
j=6+m+l+k
if(j>=n)B.ev1()
i=g.f
i.$flags&2&&A.q(i)
i[0]=u+6
i[1]=i[0]+m
i[2]=i[1]+l
i[3]=i[2]+k
h=g.r
h.$flags&2&&A.q(h)
h[0]=m
h[1]=l
h[2]=k
h[3]=n-j
B.ezh(g.d,d,i,h,g.a,g.b,q,q+3>>>2)}g.c=q
return v+p},
gt(d){return this.c}}
B.aQO.prototype={
k(d){return"ZstdSequencesException: "+this.a}}
B.cdr.prototype={
gccm(){var w=this.r
if(w===$)w=this.r=new Uint8Array(8)
return w},
ap0(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
for(w=d.w,v=d.x,u=d.y,t=l.a,s=t.$flags|0,r=l.b,q=r.$flags|0,p=l.c,o=p.$flags|0,n=0;n<3;++n){l.al4(D.Gn[n],n,w[n],v[n],u[n])
m=D.Gn[n]
s&2&&A.q(t)
t[n]=m
m=u[n]
q&2&&A.q(r)
r[n]=m
o&2&&A.q(p)
p[n]=2}},
c25(d,e,f,g,h,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
if(f>=g)B.ewH()
w=f
q=e[w]
v=null
if(q<128){v=q;++w}else if(q<255){if(w+2>g)B.dSu()
v=(q-128<<8>>>0)+e[w+1]
w+=2}else{if(w+3>g)B.dSu()
v=e[w+1]+(e[w+2]<<8>>>0)+32512
w+=3}if(J.u(v,0)){if(!J.u(w,g))B.etK()
p=h.c
if(p>a2)B.es8()
w=a0.e
o=a0.c
n=w+p
C.p.c8(o,w,n,o,w+a2+64)
a0.e=n
return}if(w>=g)B.esR()
m=e[w];++w
if((m&3)!==0)B.ewb()
w+=i.ahK(e,w,g,0,m>>>6&3)
w+=i.ahK(e,w,g,1,m>>>4&3)
w+=i.ahK(e,w,g,2,m>>>2&3)
u=g-w
if(u<=0)B.ewG()
t=null
s=4
try{if(u>=s)t=i.aVO(e,A.lT(e),w,u,h,a0,a1,v,a2)
else{o=i.gccm()
C.p.bX(o,0,s,0)
C.p.c8(o,s,s+u,e,w)
l=i.w
if(l===$){k=A.lT(o)
i.w!==$&&A.aX()
i.w=k
l=k}t=i.aVO(o,l,s,u,h,a0,a1,v,a2)}}catch(j){o=A.a2(j)
if(x.b0.b(o)){r=o
B.evI(r)}else throw j}a0.e=t},
ahK(d,e,f,g,h){var w,v,u,t,s=this,r=D.Gn[g]
switch(h){case 0:w=s.a
v=D.aKd[g]
w.$flags&2&&A.q(w)
w[g]=v
v=s.b
w=D.aMz[g]
v.$flags&2&&A.q(v)
v[g]=w
w=s.c
w.$flags&2&&A.q(w)
w[g]=1
return 0
case 1:if(e>=f)B.ewr()
u=d[e]
if(u>F.WH[g])B.ewq(u)
w=s.x
w.$flags&2&&A.q(w)
w[r]=r
w=s.y
w.$flags&2&&A.q(w)
w[r]=0
w=s.z
v=$.dDd()[g][u]
w.$flags&2&&A.q(w)
w[r]=v
v=s.Q
w=$.dDc()[g][u]
v.$flags&2&&A.q(v)
v[r]=w
w=s.a
w.$flags&2&&A.q(w)
w[g]=r
w=s.b
w.$flags&2&&A.q(w)
w[g]=0
w=s.c
w.$flags&2&&A.q(w)
w[g]=2
return 1
case 2:w=s.d
t=E.dV7(d,e,f,w,F.WH[g],F.aNk[g])
v=t.c
s.al4(r,g,w,t.b,v)
w=s.a
w.$flags&2&&A.q(w)
w[g]=r
w=s.b
w.$flags&2&&A.q(w)
w[g]=v
v=s.c
v.$flags&2&&A.q(v)
v[g]=2
return t.d
default:if(s.c[g]===0)B.ew9()
return 0}}}
B.cdt.prototype={
gt(d){return this.f+this.e-this.w},
A6(d,e){var w,v,u,t=this,s=t.e
if(s+e<=t.d)return
w=t.w
if(w>0&&s-w>=t.a){v=t.c
C.p.c8(v,0,s-w,v,w)
w=t.e
v=t.w
w=t.e=w-v
s=t.y
t.y=s>v?s-v:0
s=t.w=0
u=w
w=s
s=u}if(w===0&&e===t.x&&s>=t.a+e){t.aka(t.b,t.y,s)
s=t.f
w=t.e
t.f=s+w
t.r=w
t.y=t.e=0
return}t.bUB(e,!0)},
aka(d,e,f){var w,v,u
for(w=e;w<f;w=u){v=f-w
v=v<1048576?v:1048576
u=w+v
d.qQ(this.c,w,u)}},
bUB(d,e){var w,v,u=this,t=u.e,s=t+d,r=u.d
if(r===0)r=s
w=e?u.w+u.a+2*d:0
while(r<s){r=r<<1>>>0
if(e&&r>=33554432){r=w
break}}if(e&&r>w)r=w
if(r<s)r=s
v=new Uint8Array(r+32)
C.p.bV(v,0,t,u.c)
u.c=v
u.d=r}}
B.cd3.prototype={
amN(d,e,f){return E.ax3(e,null,new B.cd5(this,!1,!0,d))},
bPQ(a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null
for(t=a9 instanceof E.aei,s=this.a,r=this.b,q=0,p=0;!a8.gip();){if(a8.gt(a8)<4)throw A.n(B.qk("Trailing bytes are not a frame"))
o=B.dNc(a8.lk(4,a8.gb7(a8)).c0(),0)
if(o>=407710288&&o<=407710303){if(a8.gt(a8)<8)throw A.n(B.qk("Skippable frame header is truncated"))
n=8+B.dNc(a8.lk(8,a8.gb7(a8)).c0(),4)
if(a8.gt(a8)<n)throw A.n(B.qk("Skippable frame is truncated"))
a8.fM(0,n);++p
continue}if(o!==4247762216)throw A.n(B.qk("Not a zstd frame"))
m=a8.gt(a8)<18?a8.gt(a8):18
w=B.eDf(a8.lk(m,a8.gb7(a8)).c0(),4,m,s)
v=r
if(w.d!==0)n=v==null||v.a!==w.d
else n=!1
if(n)throw A.n(B.qk("Frame needs dictionary "+w.d))
a8.fM(0,4+w.a)
n=w.b
l=new B.cdt(n,a9,new Uint8Array(0))
l.z=t
u=l
if(v!=null&&!C.p.gab(v.b)){n=u
k=v.b
j=k.length
J.e30(n,j)
C.p.bV(n.c,0,j,k)
n.w=n.e=j}if(a7==null)a7=new Uint8Array(131075)
n=a7.length
k=w.b
if(n<(k<131072?k:131072)+3){n=w.b
n=n<131072?n:131072
a7=new Uint8Array(n+3)}try{n=new Uint8Array(0)
k=new Uint16Array(2048)
j=E.eld()
i=new Uint32Array(4)
h=new Uint32Array(4)
g=new Uint16Array(1440)
f=new Uint8Array(1440)
e=new Uint8Array(1440)
d=new Uint32Array(1440)
a0=new DataView(new ArrayBuffer(0))
a1=new Int32Array(3)
a2=new Int32Array(3)
a3=new Int32Array(3)
a4=new Int16Array(53)
a5=new Uint8Array(512)
g=new B.aQM(g,f,e,d,a0,a1,a2,a3,a4,a5,new Uint16Array(53))
f=g.gbWV()
f.$5(1280,0,$.drl(),35,6)
f.$5(1376,2,$.drm(),52,6)
f.$5(1344,1,$.drn(),28,5)
new B.cd6(new B.cd0(new B.cdi(n,new E.cde(k),j,i,h),g),new Uint32Array(3),E.ccw()).c29(a8,u,w,!1,v,a7)}finally{n=u
a6=n.b
k=n.e
j=n.w
if(k>j){i=n.y
n.aka(a6,i>j?i:j,k)
n.f=n.f+(n.e-n.w)
n.y=n.r=n.w=n.e=0}}++q}if(q===0&&p===0)throw A.n(B.qk("No frame: the input is empty"))}}
B.Xr.prototype={}
B.Xs.prototype={}
B.bkt.prototype={
ga7k(){var w=$.dB2().ga7k()
return new A.aon(new B.bkw(),w,A.A(w).h("aon<bW.T>"))}}
B.EA.prototype={
Lr(d){var w=null,v=this.$ti,u=A.a([],x.mo),t=$.aL,s=v.h("ay<1?>"),r=v.h("b6<1?>"),q=A.mt(C.d3),p=A.a([],x.ow),o=$.aJ(),n=$.aL
return new B.arl(!1,!0,!1,w,w,w,u,A.aI(x.lZ),new A.bB(w,v.h("bB<nO<1>>")),new A.bB(w,x.ft),new A.r3(),w,0,new A.b6(new A.ay(t,s),r),q,p,w,this,new A.ck(w,o,x.n),new A.b6(new A.ay(n,s),r),new A.b6(new A.ay(n,s),r),v.h("arl<1>"))}}
B.arl.prototype={
al3(d){return this.$ti.h("EA<1>").a(this.c).x},
gxh(){this.$ti.h("EA<1>").a(this.c)
return!0},
gzB(){this.$ti.h("EA<1>").a(this.c)
return!1},
gpv(){return A.jt.prototype.gpv.call(this)+"("+A.r(this.$ti.h("EA<1>").a(this.c).a)+")"}}
B.awc.prototype={
x3(){var w=this.CW
if(w!=null)w.e=this.gp6(0)
return this.Yx()},
rr(d){var w=this.CW
if(w!=null)w.f=this.gHi()
return this.YJ(d)}}
B.afT.prototype={
T(){return new B.aZy(null,null)}}
B.aZy.prototype={
gabq(){var w,v=this,u=v.d
if(u===$){w=A.bQ(null,null,0,null,1,v.a.f?1:0,v)
v.d!==$&&A.aX()
v.d=w
u=w}return u},
b0(d){var w,v,u=this
u.bd(d)
if(u.a.f===d.f)return
w=u.gabq()
v=u.a
w.e=v.x
if(v.f){u.f=u.e
u.e=null
w.iG(0,0)}else w.Wy(0,1)},
l(){this.gabq().l()
this.b9P()},
u(d){var w=this,v=null,u=w.gabq(),t=w.a,s=t.f,r=w.f,q=t.r,p=t.w
return A.kU(C.ca,A.dZ(t.y,v,v,new B.aZx(C.os,!1,!1,u,s,r,q,p,u),C.aa),v,v,new B.cUA(w),v,v,v,v,v)}}
B.aZx.prototype={
aV(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.e.x
n===$&&A.b()
if(n===0)return
w=o.x
v=new A.bq(w,w)
w=e.a
u=e.b
t=new A.S(0,0,0+w,0+u)
if(!o.f){$.ap()
w=A.aK()
u=o.w
w.r=u.E(u.a*n).gq(0)
new B.cUz(o,d,v).$2(t,w)
return}s=o.r
if(s==null)s=e.ls(C.u)
r=s.a
q=s.b
p=new A.w(Math.max(r,w-r),Math.max(q,u-q)).gdG()
q=d.c
J.bP(q.save())
q.clipRRect(A.tU(A.fu(t,v)),$.rE(),!0)
n=o.b.ai(0,n)
$.ap()
w=A.aK()
w.r=o.w.gq(0)
d.dg(s,p*n,w)
q.restore()},
dq(d){var w=this,v=!0
if(d.f===w.f)if(J.u(d.r,w.r))if(d.w.m(0,w.w))if(d.x===w.x)v=d.b!==w.b
return v}}
B.aw3.prototype={
l(){var w=this,v=w.av$
if(v!=null)v.U(0,w.gd7())
w.av$=null
w.aa()},
bI(){this.c6()
this.c2()
this.d8()}}
B.aZn.prototype={
u(d){var w,v,u,t,s,r,q=A.x(x.N,x.kp)
for(w=this.c,v=0;v<1;++v)for(u=w[v].b,t=u.length,s=0;s<u.length;u.length===t||(0,A.C)(u),++s){r=u[s]
q.j(0,r.a,r)}return A.dp(new B.cRN(this,q,this.as))}}
B.aZm.prototype={
u(d){var w,v,u,t,s=null,r=A.o(d).ax,q=A.o(d).ok,p=r.RG
p=(p==null?r.k2:p).E(0.5)
w=r.rx
v=w==null
p=A.Y(s,A.a0(this.c,(v?r.k3:w).E(0.6),s,s,40),C.j,s,s,new A.Z(p,s,s,s,s,s,C.ab),s,s,s,s,C.bg,s,s,s)
u=q.w
if(u==null)u=s
else u=u.aW(v?r.k3:w,C.D)
u=A.v(this.d,s,s,s,s,s,u,s,s,s,s)
t=q.Q
if(t==null)w=s
else w=t.X((v?r.k3:w).E(0.7))
return A.aY(A.Bz(A.a_(A.a([p,C.a2,u,C.T,A.v(this.e,s,s,s,s,s,w,C.ak,s,s,s)],x.p),C.k,C.f,C.q,0,C.m),C.oI,s,!1),s,s)}}
B.RT.prototype={
gAS(){return this.e},
T(){return new B.aqZ(A.a([],x.ho))}}
B.aqZ.prototype={
a5(){var w,v=this
v.af()
w=v.a
w=w.gAS().length!==0?C.b.gP(v.a.gAS()).a:""
v.d=w
v.a.toString
v.y=!1},
b0(d){var w=this
w.bd(d)
if(!C.b.bW(w.a.gAS(),new B.cRr(w)))w.v(new B.cRs(w))},
gbm8(){this.a.toString
return D.bHG},
gmg(){var w=this.f
if(w==null){w=this.gacF()
w=w==null?null:w.w}return w},
cgl(){this.a.toString
return},
asX(d){var w=this,v=w.d
v===$&&A.b()
if(v!==d)w.v(new B.cRv(w,d))
else if(w.e!=null)w.a4F()},
n_(d,e){var w,v=this
if(v.r){v.a.toString
w=v.c
w.toString
v.aEu(w,new B.cRt(d),d,e)}else v.v(new B.cRu(v,d,e))},
a4F(){this.v(new B.cRq(this))},
gacF(){var w=this.a.gAS()
w=new A.eV(w,A.U(w).h("eV<1,mr?>"))
return w.eu(w,new B.cRg(this),new B.cRh(this))},
abP(){var w=null,v=A.v(this.a.c,w,w,w,w,w,w,w,w,w,w)
return v},
u(d){return A.dp(new B.cRp(this,A.o(d).ax))},
aEu(d,e,f,g){var w=this,v=null,u=A.a([],x.mo),t=$.aL,s=x.D,r=x.ou,q=A.mt(C.d3),p=A.a([],x.ow),o=$.aJ(),n=$.aL,m=new A.ay(n,s),l=new B.aZo(new B.cRk(w,e),!1,!0,!1,v,v,v,u,A.aI(x.lZ),new A.bB(v,x.dh),new A.bB(v,x.ft),new A.r3(),v,0,new A.b6(new A.ay(t,s),r),q,p,v,C.hC,new A.ck(v,o,x.n),new A.b6(m,r),new A.b6(new A.ay(n,s),r))
w.Q.push(new A.b0Y(f,l,g))
m.bs(0,new B.cRl(w,l),x.H)
w.a.toString
A.ae(d,!1).cS(l)},
bz6(d,e){return this.aEu(d,e,null,null)},
bMc(){var w,v,u,t,s,r,q,p=this
if(p.c==null||p.r||p.Q.length===0)return
w=p.Q
v=A.z(w,x.ai)
C.b.a_(w)
for(w=A.U(v).h("cj<1>"),u=new A.cj(v,w),t=w.h("bI<ad.E>"),u=new A.bI(u,u.gt(0),t),s=w.h("ad.E");u.p();){r=u.d
q=(r==null?s.a(r):r).b
if(q.gpE())q.b.aVk(q)}for(w=new A.cj(v,w),t=new A.bI(w,w.gt(0),t);t.p();){r=t.d
if(r==null)r=s.a(r)
if(r.a==null)continue
new B.cRm(p,r).$0()
p.c.e8()
break}},
bJX(d,e){var w,v=this
v.a.toString
v.asX(e.a)
w=e.f.$2(d,v)
v.a.toString
v.bz6(d,new B.cRi(v,e,d,800,w))},
$itb:1}
B.aZo.prototype={
al3(d){return A.ih(new A.ej(this.iF,null),A.o(d).fx,!0)},
gxh(){return!0},
grG(){return!1}}
B.bMY.prototype={
J(){return"NiPanePolicy."+this.b}}
B.mr.prototype={}
B.aHV.prototype={}
B.W2.prototype={
u(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.o(d),k=l.ax,j=l.ok,i=A.a_Q(d),h=i.r
if(h==null){h=j.w
h=h==null?m:h.aW(k.k3,C.ai)}w=i.w
if(w==null){w=j.z
if(w==null)w=m
else{v=k.rx
w=w.X(v==null?k.k3:v)}}u=A.bG9(this.d,m,m,m,w,m,h)
if(!this.c)return u
h=l.p3
w=h.gkm()
if(w==null){w=j.w
w=w==null?m:w.aW(k.k3,C.D)}v=h.gc9(h)
t=h.gf5()
s=h.gcw(h)
r=h.gcE()
q=h.ghD()
p=h.gvd()
o=h.gAc()
if(w==null)w=h.gkm()
n=h.goy()
return new A.fM(l.bYC(A.drF(p,n,v,h.y,h.c,t,q,h.Q,h.d,s,h.r,r,h.ay,h.z,w,h.as,o)),u,m)}}
B.MG.prototype={
eB(d){return!this.r.m(0,d.r)}}
B.b7G.prototype={
x3(){var w=this.CW
if(w!=null)w.e=this.gp6(0)
return this.Yx()},
rr(d){var w=this.CW
if(w!=null)w.f=this.gHi()
return this.YJ(d)}}
B.a0h.prototype={}
B.a0s.prototype={
T(){return new B.a5Q(this.$ti.h("a5Q<1>"))}}
B.a5Q.prototype={
aBZ(d){return d.e},
afn(d){var w=this.aBZ(d)
return new A.jB(w,new B.cUk(this),A.U(w).h("@<1>").bx(this.$ti.h("n3<1>")).h("jB<1,2>"))},
a5(){var w,v,u,t=this
t.af()
w=t.a
w.toString
for(w=t.afn(w),v=w.$ti,w=new A.ml(J.am(w.a),w.b,C.iw,v.h("ml<1,2>")),v=v.y[1];w.p();){u=w.d
if(u==null)v.a(u)}t.d=A.aI(t.$ti.c)},
b0(d){var w,v,u,t,s=this
s.bd(d)
w=s.a
w.toString
v=s.d
if(v==null)v=s.d=A.aI(s.$ti.c)
if(w.r!=d.r)for(w=s.afn(w),u=w.$ti,w=new A.ml(J.am(w.a),w.b,C.iw,u.h("ml<1,2>")),u=u.y[1];w.p();){t=w.d
if(t==null)t=u.a(t)
if(C.b.bW(C.XH,new B.cUn(s)))v.A(0,t.a)}w=s.a
w.toString
w=s.afn(w)
u=w.$ti
w=new A.ml(J.am(w.a),w.b,C.iw,u.h("ml<1,2>"))
u=u.y[1]
while(w.p()){t=w.d
if(t==null)u.a(t)}},
ag4(d){var w=this.a
w.w.$1(d)},
bR8(d){this.a.toString
this.v(new B.cUl(this,d))},
u(d){var w,v,u,t,s,r=null
this.a.toString
w=A.o(d)
v=A.p3(d)
u=A.bz(d,C.bh)
t=C.d.ah(((u==null?r:u.ax)===!0?C.a6:v.x).a*1.4)
s=A.dp(new B.cUm(this))
u=this.a
u=u.x?u.ch:u.ay
return A.cd(!1,C.z,!0,r,A.bh(r,r,r,A.er(r,s,C.x,r,r,C.os,C.ky,new A.bw(t),r,r,r,r,u),!0,r,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,C.Q,r),C.j,w.ax.k2,0,r,r,r,r,r,C.am)},
bzr(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
A.o(e)
w=A.p3(e)
v=A.bz(e,C.bh)
C.d.ah(((v==null?f:v.ax)===!0?C.a6:w.x).a*1.4)
w=g.a
w.toString
u=g.aBZ(w)
A.hO(u)
w=g.a
v=w.f==null
t=!v
s=t&&w.Q
r=new B.cUh(g,a0,e,w.ch-24)
w=x.p
q=A.a([],w)
for(p=0;p<u.length;++p){o=u[p]
for(n=o.b,m=0;l=n.length,m<l;++m){k=n[m]
q.push(r.$5$first$joinsNext$last$open(k,m===0,!1,m===l-1,!1))}}if(v)j=f
else{v=a0?12:0
n=a0?8:0
l=a0?F.UO:C.fl
if(a0){A.aI8(e)
i="Collapse sidebar"}else{A.aI8(e)
i="Expand sidebar"}j=new A.M(new A.fH(v,0,n,0),A.aS(!1,!1,C.dD,!0,f,f,l,!1,f,f,f,!1,f,C.B,f,f,f,new B.cUf(g),C.C,C.A,!1,f,f,f,C.j0,i,C.a1),f)}if(!t)h=f
else{v=a0?C.eo:C.aM
n=A.a([],w)
if(j!=null)n.push(j)
h=new A.bT(new A.az(0,1/0,0,1/0),new B.cUe(g,a0).$1(A.X(n,C.k,f,v,C.l,0,f)),f)}v=A.a([],w)
w=A.a([],w)
C.b.B(v,w)
w=s?0:8
n=x.k
l=A.z(q,n)
if(a0)g.a.toString
w=A.Bz(A.a_(l,C.al,C.f,C.q,0,C.m),new A.a4(0,w,0,8),f,!1)
v=A.z(v,n)
if(h!=null)v.push(h)
v.push(A.as(new A.a0n(new A.fR(new B.cUg(g),w,f,x.jR),f),1,f))
g.a.toString
return A.a_(v,C.k,C.f,C.l,0,C.m)}}
B.aZs.prototype={
bA(d){var w=new B.asj(this.e,this.f,null,new A.c3(),A.b8(x.g8))
w.bz()
w.sc_(null)
return w},
bK(d,e){e.sca4(this.e)
e.sdi(this.f)
return e}}
B.asj.prototype={
sca4(d){if(d===this.S)return
this.S=d
this.aK()},
sdi(d){if(d===this.aD)return
this.aD=d
this.aK()},
cD(){var w,v,u,t=this,s=t.N$
if(s==null){w=x.v.a(A.a8.prototype.gad.call(t))
t.fy=new A.af(A.ah(0,w.a,w.b),A.ah(0,w.c,w.d))
return}w=x.v
v=w.a(A.a8.prototype.gad.call(t)).b<1/0?w.a(A.a8.prototype.gad.call(t)).b:w.a(A.a8.prototype.gad.call(t)).a
u=t.S
if(v>u)u=v
s.e4(new A.az(0,u,0,w.a(A.a8.prototype.gad.call(t)).d),!0)
t.fy=w.a(A.a8.prototype.gad.call(t)).cj(new A.af(v,s.gM(0).b))
w=s.b
w.toString
x.fd.a(w)
w.a=new A.w(t.aD===C.bJ?t.gM(0).a-s.gM(0).a:0,0)},
cp(d){var w,v=this.N$
if(v==null)v=null
else{w=this.S
if(d>w)w=d
v=v.aT(C.c6,w,v.gcP())}return v==null?0:v},
ct(d){var w,v=this.N$
if(v==null)v=null
else{w=this.S
if(d>w)w=d
v=v.aT(C.bD,w,v.gcI())}return v==null?0:v},
e0(d){var w,v=this.N$,u=d.b,t=u<1/0?u:d.a
if(v==null)return new A.af(A.ah(0,d.a,u),A.ah(0,d.c,d.d))
w=this.S
if(t>w)w=t
return d.cj(new A.af(t,v.aT(C.aJ,new A.az(0,w,0,d.d),v.gdD()).b))}}
B.a5O.prototype={
T(){return new B.a5P(new A.EP(null),new A.Ew(),A.j4(!0,"NiSidebar entry",!0,!0,null,null,!1),A.acb(!0,"NiSidebar flyout",!1),this.$ti.h("a5P<1>"))},
apU(){return this.ch.$0()}}
B.a5P.prototype={
gaeU(){var w=this.a.cx
return(w==null?C.XH:w).length!==0},
aFd(){if(!this.gaeU())return
var w=this.w
if(w!=null)w.am(0)
w=this.y
if(!w.gaoN())w.AB(0)},
air(){var w=this.w
if(w!=null)w.am(0)
this.w=A.dF(C.cM,new B.cU2(this))},
bH9(){var w={}
this.aFd()
w.a=0
$.at.x1$.push(new B.cU1(w,this))},
bzt(d,e){var w,v,u,t,s,r=this
if(!(e instanceof A.jE))return C.bu
w=e.b
v=r.c.aF(x.E).w===C.bJ
u=v?C.dN:C.dO
t=v?C.dO:C.dN
if(r.gaeU()&&w.m(0,u)){r.bH9()
return C.bA}s=r.a
if(s.ax&&s.e&&s.CW!=null){if(w.m(0,u)&&!r.a.ay){r.a.CW.$0()
return C.bA}if(w.m(0,t)&&r.a.ay){r.a.CW.$0()
return C.bA}}return C.bu},
l(){var w=this,v=w.w
if(v!=null)v.am(0)
w.Q.l()
w.as.l()
w.aa()},
beA(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.o(a0),e=f.ax,d=e.x1
d=(d==null?C.E:d).E(0.25)
w=A.V(12)
v=A.V(12)
u=e.to
if(u==null){u=e.C
if(u==null)u=e.k3}u=A.b7(u,1)
t=h.a.c
s=f.ok
r=s.ax
if(r==null)r=g
else{q=e.rx
r=r.Ci(q==null?e.k3:q,C.L,0.4)}q=x.p
r=A.a([new A.M(D.axa,A.v(t.b,g,g,g,g,g,r,g,g,g,g),g)],q)
t=h.a.cx
t.toString
p=e.k3
s=s.z
o=e.b
n=0
for(;!1;++n){m=t[n]
l=new A.bq(8,8)
k=m.a===h.a.db
if(k){j=m.d
if(j==null)j=m.c}else j=m.c
j=A.a0(j,k?o:p,g,g,18)
if(s==null)k=g
else{i=s.aW(k?o:p,C.ai)
k=i}k=A.a([j,C.bz,new A.hz(1,C.c1,A.v(m.b,g,g,g,g,g,k,g,g,g,g),g)],q)
j=m.f
if(A.WZ(j)!=null){j=A.WZ(j)
j.toString
k.push(new A.XB(g,g,g,A.v(j,g,g,g,g,g,g,g,g,g,g),!0,g,g))}r.push(new A.n1(A.cg(!1,new A.dC(l,l,l,l),!0,new A.M(D.axd,A.X(k,C.k,g,C.f,C.l,0,g),g),g,!0,!1,g,g,g,g,g,g,g,g,g,g,g,new B.cTX(h,m),g,g,g,g,g,C.vH,g),C.am,!1,0,C.r,g,g,g,g,!0,C.j,C.z,g,g))}return A.aAH(A.o6(A.dtR(!1,new A.cw(C.bm,g,g,A.cd(!1,C.z,!0,w,A.Y(g,A.a_(r,C.w,C.f,C.q,0,C.m),C.j,g,g,new A.Z(g,g,u,v,g,g,C.o),g,g,g,g,C.e_,g,g,196),C.j,e.k2,8,g,d,g,g,g,C.am),g),g,!0,g,h.as,new B.cTY(h),new B.cTZ(h),g),C.bd,g,new B.cU_(h),new B.cU0(h),g),C.bm,h.z,D.bKI,!1,C.BV)},
u(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5=A.o(b5),a6=a5.ax,a7=a5.ok,a8=A.p3(b5),a9=A.bz(b5,C.bh),b0=new A.bw(C.d.ah(((a9==null?a4:a9.ax)===!0?C.a6:a8.x).a*1.4)),b1=a3.a,b2=b1.c,b3=b1.d,b4=b1.e
a9=b1.f?C.k4:C.ij
if(b1.x)w=C.ad
else w=b1.r?C.k4:C.ij
a9=A.dsm(w,a9)
w=b1.w
v=w?C.ad:a4
w=w?C.ad:a4
if(v==null)v=a9.a
if(w==null)w=a9.b
u=new A.dC(v,w,a9.c,a9.d)
t=b2.f
a9=t==null
s=a9?0:t
if(b3){w=b2.d
if(w==null)w=b2.c}else w=b2.c
b1=b1.y&&!b4?20:22
if(b3)v=a6.b
else{v=a6.rx
if(v==null)v=a6.k3}r=A.a0(w,v,a4,a4,b1)
q=A.WZ(s)
b1=q!=null
p=b1?A.a8N(a4,r,!0,A.v(q,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4):r
w=a3.a
if(w.ax&&b4){v=w.ay
if(b3)o=a6.b
else{o=a6.rx
if(o==null)o=a6.k3}n=w.CW
n.toString
m=new B.aZv(v,o,b0,n,a4)}else m=a4
v=!b4
if(v)l=new A.cw(C.dT,a4,1,new A.aq(w.Q-12,a4,new A.M(C.eS,A.aY(p,a4,a4),a4),a4),a4)
else{o=w.z
w=w.w?12:0
n=b5.aF(x.E).w
k=a3.a
j=k.w
i=j?40:48
if(j)h=6
else h=k.y?32:12
if(k.ax)k=48
else k=j?6:12
g=j?6:12
j=j?6:12
f=x.p
e=A.a([],f)
if(a3.a.w)e.push(D.bV2)
else C.b.B(e,A.a([p,C.kc],f))
d=a3.a.w?a7.x:a7.w
if(d==null)d=a4
else{a0=b3?C.D:C.ai
d=d.aW(b3?a6.b:a6.k3,a0)}d=A.a([A.v(b2.b,a4,2,C.K,a4,a4,d,a4,a4,a4,a4)],f)
e.push(A.as(A.a_(d,C.w,C.f,C.q,0,C.m),1,a4))
if(a3.a.w&&b1)e.push(A.a8N(a4,a4,!0,A.v(q,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4))
b1=a3.a
if(b1.at&&!b3&&!b1.ax&&!b1.w){b1=a6.rx
e.push(A.a0(C.fl,(b1==null?a6.k3:b1).E(0.5),a4,a4,20))}if(b3&&!a3.a.ax)C.b.B(e,A.a([C.R,A.Y(a4,a4,C.j,a4,a4,new A.Z(a6.b,a4,a4,A.V(2),a4,a4,C.o),a4,20,a4,a4,a4,a4,a4,4)],f))
l=new B.aZs(o-w,n,new A.bT(new A.az(0,1/0,i,1/0),new A.M(new A.fH(h,g,k,j),A.X(e,C.k,a4,C.f,C.l,0,a4),a4),a4),a4)}if(a9)t=0
a9=b2.b
b1=t>0?a9+", "+t+" new":a9
w=a3.a.ch
a1=A.bh(a4,!0,a4,A.hY(!1,!1,A.IV(A.ac([C.m1,new A.fF(new B.cU7(a3),new A.d_(A.a([],x.gy),x.aM),x.k4)],x.ha,x.nT),!1,A.cg(!1,a4,!1,new A.aq(1/0,a4,l,a4),a4,!0,!1,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a3.a.ch,a4,a4,C.ahe,a4,a4,C.vH,a4),!0,a3.Q,!0,C.il,new B.cU8(a3),a4,new B.cU9(a3),C.Iz),a4,a4,a4,a4,!0,a4,a4,a4,a3.gbzs(),a4,!0),!1,a4,a4,a4,a4,!0,a4,!1,a4,a4,a4,b2.w,a4,a4,a4,a4,a4,a4,a4,b1,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,w,a4,a4,a4,b3,a4,a4,a4,a4,a4,a4,C.Q,a4)
if(m!=null)a1=new A.bm(C.a7,a4,C.ag,C.x,A.a([a1,A.bT6(0,A.aY(m,a4,a4),0,a4,0,a4)],x.p),a4)
a2=a3.a.w?A.V(12):u
b1=a6.d
if(b1==null)b1=a6.b
b1=b1.E(b4?0.45:0.6)
w=!b3&&a3.e?a6.k3.E(0.05):C.r
o=a3.f?A.b7(a6.b,1.5):a4
a1=A.o6(new B.afT(b3,b1,0,b0,A.hi(A.cd(!1,C.z,!0,a4,a1,C.j,a4,0,a4,a4,a4,a4,a4,C.cL),new A.Z(w,a4,o,a2,a4,a4,C.o),C.wk),a4),C.bd,a4,new B.cUa(a3),new B.cUb(a3),a4)
o=new B.cUc(a3,a5,u)
a1=a3.a.w?o.$1(new A.M(C.eT,new A.wp(A.eG(a2,a1,C.W),!0,0.96,a4),a4)):new A.wp(o.$1(a1),!0,0.96,a4)
b1=a3.a
w=b1.e
o=w?12:6
w=w?12:6
if(b1.x)b1=0
else b1=b1.r?10:2
a1=new A.M(new A.a4(o,0,w,b1),a1,a4)
if(v)a1=A.i8(a1,!0,a9,a4,a4,a4)
return a3.gaeU()?new A.Ay(a3.z,new A.ws(a3.y,a3.gbez(),a1,C.qa,a4),a4):a1}}
B.aZv.prototype={
u(d){var w,v,u,t,s,r,q=this,p=null
A.aI8(d)
w=q.c
v=w?"Collapse":"Expand"
u=A.V(10)
t=q.d
s=t.E(0.1)
r=t.E(0.18)
w=w?0:-0.25
return A.bh(p,!0,p,A.i8(new A.M(C.c9,A.cg(!1,u,!0,new A.aq(40,40,A.Xk(A.a0(C.FL,t,p,p,20),C.os,q.e,w),p),p,!0,!1,r,p,C.r,s,p,p,p,p,p,p,p,q.f,p,p,p,p,p,C.vH,p),p),!0,v,p,p,p),!1,p,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,v,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.Q,p)}}
B.a0o.prototype={
u(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.o(d),i=x.p,h=A.a([],i),g=l.d,f=g!=null
if(f)h.push(A.bh(k,k,k,A.v(g,k,k,k,k,k,j.ok.x,k,k,k,k),!1,k,k,k,k,!1,k,!1,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,C.Q,k))
w=l.c
if(!(w.length!==0))f=!1
if(f)h.push(new A.aq(k,6,k,k))
if(w.length!==0){f=A.a([],i)
for(w=A.mX(w,0,x.k),v=J.am(w.a),u=w.b,w=new A.h8(v,u,A.A(w).h("h8<1>")),t=l.r,s=l.w,r=s==null,q=x.aX;w.p();){p=w.c
p=p>=0?new A.ak(u+p,v.gH(v)):A.aa(A.cZ())
o=p.b
n=A.a([],i)
if(p.a>0)n.push(new A.aq(k,6,k,k))
p=o.a
p=p==null?k:new A.b0(p,q)
m=r?C.cL:C.am
n.push(new A.n1(new A.M(t,o,k),m,!1,0,s,k,k,k,k,!0,C.j,C.z,k,p))
C.b.B(f,n)}h.push(A.eG(C.jn,A.a_(f,C.al,C.f,C.q,0,C.m),C.W))}return new A.M(C.F,A.a_(h,C.al,C.f,C.q,0,C.m),k)}}
B.b3c.prototype={
b2Q(d){return B.ebo(d)},
b2R(){return B.ebp()},
$iajq:1}
B.agi.prototype={
T(){return new B.arf()}}
B.arf.prototype={
a5(){this.af()
$.at.dA$.push(this)
this.Pe()},
l(){$.at.kA(this)
this.aa()},
qo(d){this.ab4(d)
if(d===C.ew)this.Pe()},
Pe(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Pe=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.c($.X5().akJ(),$async$Pe)
case 3:r=e
if(t.c==null){w=1
break}t.v(new B.cXs(t,r))
s=t.a
if(r)s.toString
else s.e.$0()
case 1:return A.j(u,v)}})
return A.k($async$Pe,v)},
a1X(){var w=0,v=A.l(x.H),u=this,t
var $async$a1X=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.a1_(),$async$a1X)
case 2:if(!e&&u.c!=null){t=u.c
t.toString
A.aG(t,C.P,x.J).toString
A.cf(t,"Could not open settings. Please go to Settings > Apps > Scribble Notes",null,null,null,null,C.aq)}return A.j(null,v)}})
return A.k($async$a1X,v)},
u(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(k.e)return C.a8
if(k.d===!1){w=A.o(d).ax
v=A.o(d).ok
u=x.J
A.aG(d,C.P,u).toString
t=w.id
if(t==null)t=w.fy
s=A.V(12)
r=w.fy
q=r.E(0.3)
p=w.k1
o=p==null
n=A.a0(D.aE0,o?w.go:p,j,j,24)
A.aG(d,C.P,u).toString
m=v.w
if(m==null)m=j
else m=m.aW(o?w.go:p,C.D)
l=x.p
m=A.X(A.a([n,C.aG,A.as(A.v("Notifications Disabled",j,j,j,j,j,m,j,j,j,j),1,j)],l),C.k,j,C.f,C.l,0,j)
A.aG(d,C.P,u).toString
n=v.z
if(n==null)p=j
else p=n.X(o?w.go:p)
p=A.v("Enable notifications to see sync progress and status updates.",j,j,j,j,j,p,j,j,j,j)
A.aG(d,C.P,u).toString
return A.bh(j,j,j,A.jx(new A.M(C.bg,A.a_(A.a([m,C.T,p,C.a2,A.PI(D.aGX,A.v("Open Settings",j,j,j,j,j,j,j,j,j,j),k.gbHh(),A.ku(r,j,w.go,j,j,j,j,j,j))],l),C.k,C.f,C.q,0,C.m),j),j,t,0,C.F,new A.cq(s,new A.aZ(q,1,C.O,-1)),j),!1,j,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,"Notifications disabled. Tap to open settings and enable notifications.",j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.Q,j)}k.a.toString
return C.a8}}
B.aIE.prototype={
u(d){return new B.agi(new B.bQo(),null)}}
B.b7J.prototype={}
B.aOm.prototype={
J(){return"SyncSchedule."+this.b}}
B.c64.prototype={
a9k(d){return this.chG(d)},
chG(d){var w=0,v=A.l(x.H),u
var $async$a9k=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:A.au("[SyncScheduleManager]","Not initialized")
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a9k,v)},
a4y(){var w=0,v=A.l(x.H)
var $async$a4y=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.c($.X5().ald(),$async$a4y)
case 2:A.au("[SyncScheduleManager]","Cancelled all syncs")
return A.j(null,v)}})
return A.k($async$a4y,v)}}
B.w_.prototype={
wd(d,e){var w=A.WS(d,e)
return A.fj(w==null?"":w,null)},
bw0(){var w=this,v=$.mL()
v.b2m(new B.byl(w))
v.w=new B.bym(w)
v.x=new B.byn(w)
v.y=new B.byo(w)
w.cx=w.at.a.gatr().eS(new B.byp(w))},
bMm(d){var w=J.a6(d),v=A.aV(w.i(d,"content")),u=A.aV(w.i(d,"data")),t=A.aV(w.i(d,"properties")),s=A.aV(w.i(d,"id")),r=A.aV(w.i(d,"title")),q=x.P,p=A.dsC(q.a(C.V.e1(0,v,null)))
w=A.a3(w.i(d,"contentType"))
if(w==null)w="plain"
return A.p5(p,w,A.dxl(q.a(C.V.e1(0,u,null))),s,A.dvB(q.a(C.V.e1(0,t,null))),r)},
agB(d,e){return this.bCa(d,e)},
bCa(d,e){var w=0,v=A.l(x.H),u=this,t
var $async$agB=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:t=u.c.br(D.iJ)
if(!e.d)e.a.$1(t)
t=u.c.br(D.Tz)
if(!e.d)e.a.$1(t)
return A.j(null,v)}})
return A.k($async$agB,v)},
tg(d,e){return this.bC8(d,e)},
bC8(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$tg=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
m=s.c.br(D.fj)
if(!e.d)e.a.$1(m)
r=new B.byt()
w=6
return A.c(r.$2("FCM Unregister",new B.byq()),$async$tg)
case 6:w=7
return A.c(r.$2("FirebaseAuth SignOut",new B.byr()),$async$tg)
case 7:w=8
return A.c(r.$2("GoogleSignIn Disconnect/SignOut",new B.bys(s)),$async$tg)
case 8:A.au("Auth","User signed out of Google Drive.")
u=10
m=$.dBL()
w=13
return A.c(m.a9k(D.bWr),$async$tg)
case 13:w=14
return A.c(m.a4y(),$async$tg)
case 14:A.au("[GDriveProfileBloc]","Reset sync schedule to Manual Only and cancelled all sync tasks on logout")
u=3
w=12
break
case 10:u=9
k=t.pop()
q=A.a2(k)
A.au("[GDriveProfileBloc]","Failed to reset sync schedule on logout: "+A.r(q))
w=12
break
case 9:w=3
break
case 12:w=15
return A.c(A.eQ(),$async$tg)
case 15:p=g
m=p
w=16
return A.c(m.a.L(0,J.jg(m,"sb_remote")),$async$tg)
case 16:m=p
w=17
return A.c(m.a.L(0,J.jg(m,"sb_remote_docs")),$async$tg)
case 17:m=p
w=18
return A.c(m.a.L(0,J.jg(m,"last_storage_breakdown_check")),$async$tg)
case 18:m=s.c.br(D.TA)
if(!e.d)e.a.$1(m)
u=1
w=5
break
case 3:u=2
j=t.pop()
o=A.a2(j)
n=A.ba(j)
A.au("[GDriveProfileBloc]","Logout failed: "+A.r(o))
A.au("[GDriveProfileBloc]",A.r(n))
m=s.c.br(D.eV)
if(!e.d)e.a.$1(m)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$tg,v)},
agA(d,e){return this.bC6(d,e)},
bC6(d,e){var w=0,v=A.l(x.H),u=this,t
var $async$agA=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:t=u.c.br(D.iJ)
if(!e.d)e.a.$1(t)
return A.j(null,v)}})
return A.k($async$agA,v)},
a1P(d,e){return this.bGO(d,e)},
bGO(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a1P=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
o=s.c.Tt(D.oX)
if(!e.d)e.a.$1(o)
r=J.ir(s.c.e).aOW("","true","")
w=6
return A.c(A.acu(s.ax.a.q_(r),new B.byO(s,e),x.H,x.K),$async$a1P)
case 6:q=A.a([],x.r)
J.ar(q,r)
o=s.c.c0j(D.TD,new B.byP(q))
if(!e.d)e.a.$1(o)
u=1
w=5
break
case 3:u=2
m=t.pop()
p=A.a2(m)
A.au("[GDriveProfileBloc]","Error in _onUserPasscodeSkippedChanged: "+A.r(p))
o=s.c.br(D.eV)
if(!e.d)e.a.$1(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a1P,v)},
JK(d,e){return this.bD7(d,e)},
bD7(e0,e1){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9
var $async$JK=A.h(function(e3,e4){if(e3===1){t.push(e4)
w=u}for(;;)switch(w){case 0:u=3
c4=s.c.br(D.iK)
if(!e1.d)e1.a.$1(c4)
c4=x.N
r=A.aI(c4)
q=0
c5=s.ay.a
w=6
return A.c(c5.j8().gP(0),$async$JK)
case 6:p=e4
w=7
return A.c(c5.DY().gP(0),$async$JK)
case 7:o=e4
c5=A.z(p,x.A)
n=c5
J.me(n,o)
n=n
c5=n.length
c6=x.j
c7=0
for(;c7<n.length;n.length===c5||(0,A.C)(n),++c7){m=n[c7]
c8=m.e.a
l=C.e.R(c8==null?"":c8)
if(J.aD(l)!==0)for(c8=J.GZ(l,";"),c9=c8.length,d0=0;d0<c8.length;c8.length===c9||(0,A.C)(c8),++d0){k=c8[d0]
j=J.jN(k)
if(J.aD(j)!==0)J.ar(r,A.eL(j))}c8=m.e.b
if(c8==null)c8=F.GG
c9=c8.length
d0=0
for(;d0<c8.length;c8.length===c9||(0,A.C)(c8),++d0){i=c8[d0]
h=C.e.R(i.a)
if(J.aD(h)!==0)J.ar(r,A.eL(h))}if(m.c.d){c8=m
c9=c8.e
c8=c8.c.b
d1=C.aU.b8(C.V.ed(c8==null?C.tH:c8,null))
d2=new A.rQ()
d3=A.GB(d2)
if(d3.w)A.aa(A.ao("Hash.add() called after close()."))
c8=d1.length
d3.r=d3.r+c8
d3.AQ(d1,0,c8)
d3.aI(0)
g=c9.y==="v2:"+d2.a.k(0)?c9.x:null
if(g==null)++q
else for(c8=g,c9=c8.length,d0=0;d0<c8.length;c8.length===c9||(0,A.C)(c8),++d0){f=c8[d0]
e=A.eL(J.jN(f))
d4=!1
if(J.jN(f).length!==0){d5=e
d6=J.a6(d5)
d7=d6.gt(d5)
if(0>d7)A.aa(A.em(0,0,d6.gt(d5),null,null))
if(!A.ib(d5,".nomedia/audio",0)){d4=e
d5=J.a6(d4)
d6=d5.gt(d4)
if(0>d6)A.aa(A.em(0,0,d5.gt(d4),null,null))
d4=!A.ib(d4,".nomedia/docs",0)}}if(d4)J.ar(r,e)}continue}d=m.c.b
c8=!1
if(d!=null)if(J.cF(d)){c9=d
d4=J.a6(c9)
if(c6.b(d4.i(c9,"blocks")))c8=d4.i(c9,"schema")==null||J.u(d4.i(c9,"schema"),"block-doc")||J.u(d4.i(c9,"schema"),"scribble_block_doc")}if(c8)try{for(c8=A.jw(d).b,c9=c8.length,d0=0;d0<c8.length;c8.length===c9||(0,A.C)(c8),++d0){a0=c8[d0]
if(a0 instanceof A.eM){a1=A.a3(a0.c.i(0,"path"))
if(a1!=null&&C.e.R(a1).length!==0)J.ar(r,A.eL(C.e.R(a1)))}if(a0 instanceof A.fZ){a2=a0.c
if(J.jN(a2).length!==0)J.ar(r,A.eL(J.jN(a2)))}}}catch(e2){}c8=!1
if(d!=null)if(J.cF(d)){c8=d
c9=J.a6(c8)
if(c6.b(c9.i(c8,"blocks")))c8=c9.i(c8,"schema")==null||J.u(c9.i(c8,"schema"),"block-doc")||J.u(c9.i(c8,"schema"),"scribble_block_doc")
else c8=!1
c8=!c8}if(c8)try{a3=A.dE(m.c.b)
if(a3!=null)for(c8=J.am(J.ic(a3.as));c8.p();){a4=c8.gH(c8)
for(c9=J.am(a4.w);c9.p();){a5=c9.gH(c9)
if(J.jN(a5).length!==0)J.ar(r,A.eL(J.jN(a5)))}for(c9=J.am(a4.x);c9.p();){a6=c9.gH(c9)
if(J.jN(a6).length!==0)J.ar(r,A.eL(J.jN(a6)))}for(c9=J.am(a4.y);c9.p();){a7=c9.gH(c9)
if(J.jN(a7).length!==0)J.ar(r,A.eL(J.jN(a7)))}a8=a4.at
c9=!1
if(a8!=null)if(J.cF(a8)){d4=a8
d5=J.a6(d4)
if(c6.b(d5.i(d4,"blocks")))c9=d5.i(d4,"schema")==null||J.u(d5.i(d4,"schema"),"block-doc")||J.u(d5.i(d4,"schema"),"scribble_block_doc")}if(c9)try{for(c9=A.jw(a8).b,d4=c9.length,d0=0;d0<c9.length;c9.length===d4||(0,A.C)(c9),++d0){a9=c9[d0]
if(a9 instanceof A.eM){b0=A.a3(a9.c.i(0,"path"))
if(b0!=null&&C.e.R(b0).length!==0)J.ar(r,A.eL(C.e.R(b0)))}if(a9 instanceof A.fZ){b1=a9.c
if(J.jN(b1).length!==0)J.ar(r,A.eL(J.jN(b1)))}}}catch(e2){}}}catch(e2){}}n=r
c5=A.A(n).h("qM<dK.E,e>")
b2=A.ft(new A.qM(n,new B.byA(),c5),c5.h("D.E"))
b3=A.aI(c4)
for(n=r,n=A.dx(n,n.r,A.A(n).c),c4=n.$ti.c;n.p();){c5=n.d
b4=c5==null?c4.a(c5):c5
J.ar(b3,A.cL(b4,$.dA().a).S7()[0].toLowerCase())}b5=A.a([],x.s)
n=s.at.a.NW()
w=8
return A.c(x.z.b(n)?n:A.b9(n,x.x),$async$JK)
case 8:b6=e4
for(n=J.am(b6);n.p();){b7=n.gH(n)
c4=J.G(b7,"path")
c4.toString
b8=c4
c4=b8
c5=J.a6(c4)
c6=c5.gt(c4)
if(0>c6)A.aa(A.em(0,0,c5.gt(c4),null,null))
c5=!0
if(!A.ib(c4,"backGroundImages",0)){c4=b8
c6=J.a6(c4)
c8=c6.gt(c4)
if(0>c8)A.aa(A.em(0,0,c6.gt(c4),null,null))
if(!A.ib(c4,".nomedia/audio",0)){c4=b8
c5=J.a6(c4)
c6=c5.gt(c4)
if(0>c6)A.aa(A.em(0,0,c5.gt(c4),null,null))
c4=A.ib(c4,".nomedia/docs",0)}else c4=c5}else c4=c5
if(c4){A.au("[OrphanScan]","   skip (non-image): "+A.r(b8))
continue}c4=b8
c5=J.a6(c4)
c6=c5.gt(c4)
if(0>c6)A.aa(A.em(0,0,c5.gt(c4),null,null))
if(A.ib(c4,".nomedia/thumbnails",0)){b9=A.cL(b8,$.dA().a).gep().toLowerCase()
c0=A.bN(b9,"_thumb.jpg","")
if(!J.eE(b3,c0)){J.ar(b5,b8)
A.au("[OrphanScan]","   orphaned thumbnail: "+A.r(b8))}continue}c1=J.eE(r,b8)||J.eE(b2,A.cL(b8,$.dA().a).gep().toLowerCase())
A.au("[OrphanScan]","   disk: "+A.r(b8)+"  known="+A.r(c1))
if(!c1)J.ar(b5,b8)}A.au("[OrphanScan]","Orphaned images: "+J.aD(b5))
for(n=b5,c4=n.length,c7=0;c7<n.length;n.length===c4||(0,A.C)(n),++c7){c2=n[c7]
A.au("[OrphanScan]","   orphaned: "+A.r(c2))}n=s.c.c17(b5,!0,q,D.rV)
if(!e1.d)e1.a.$1(n)
u=1
w=5
break
case 3:u=2
d9=t.pop()
c3=A.a2(d9)
A.au("[OrphanScan]","Error: "+A.r(c3))
n=s.c.br(D.eV)
if(!e1.d)e1.a.$1(n)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$JK,v)},
a1L(d,e){return this.bFO(d,e)},
bFO(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$a1L=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
q=s.c.br(D.fj)
if(!e.d)e.a.$1(q)
d.gcap()
r=!0
w=r?6:7
break
case 6:q=s.c.Tt(D.oX)
if(!e.d)e.a.$1(q)
q=s.ch.a.X6(d.gcap())
w=8
return A.c(x.X.b(q)?q:A.b9(q,x.y),$async$a1L)
case 8:case 7:q=s.c
p=s.ch.a.c
q=q.aOS(r?D.x6:q.c,p)
if(!e.d)e.a.$1(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
q=s.c.br(D.eV)
if(!e.d)e.a.$1(q)
w=5
break
case 2:w=1
break
case 5:q=s.c.br(D.rV)
if(!e.d)e.a.$1(q)
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a1L,v)},
agp(d,e){return this.bAJ(d,e)},
bAJ(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$agp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:try{t=u.c.a5_(D.TC)
if(!e.d)e.a.$1(t)}catch(r){t=u.c.br(D.eV)
if(!e.d)e.a.$1(t)}return A.j(null,v)}})
return A.k($async$agp,v)},
Rb(d,e){return this.bGG(d,e)},
bGG(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Rb=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
if(J.ee(r.c.e)){l=r.c.br(D.eV)
if(!e.d)e.a.$1(l)
w=1
break}q=J.ir(r.c.e)
k=d.a
p=k
w=d.b?7:8
break
case 7:w=9
return A.c(r.at.a.gAj(),$async$Rb)
case 9:o=g
if(o!=null&&J.G(o,"userName")!=null){j=A.a3(J.G(o,"userName"))
p=j==null?k:j}case 8:w=10
return A.c(r.ax.Xa(q.a,p),$async$Rb)
case 10:n=q.Tx(p)
l=r.c.c0S(D.rV,p,new B.byN(n))
if(!e.d)e.a.$1(l)
t=2
w=6
break
case 4:t=3
h=s.pop()
m=A.a2(h)
A.au("[UserNameUpdate]","Failed to update username: "+A.r(m))
l=r.c.br(D.eV)
if(!e.d)e.a.$1(l)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Rb,v)},
QY(d,e){return this.bCR(d,e)},
bCR(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$QY=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(r.c.p3!==0){w=1
break}t=4
n=A.dnu(d.gaN_())
w=7
return A.c(x.X.b(n)?n:A.b9(n,x.y),$async$QY)
case 7:q=g
w=q?8:9
break
case 8:n=r.c.Tt(D.oX)
if(!e.d)e.a.$1(n)
p=r.c.as
J.axT(p,new B.byw(d))
n=r.c.c_Y(p,D.x6)
if(!e.d)e.a.$1(n)
t=11
n=A.cL(d.gaN_(),$.dA().a).gep()
o=A.Ek(A.hm("yMMMMd",null).jd("jm").cF(new A.aC(Date.now(),0,!1)),"image",n)
w=14
return A.c(r.ay.my(o),$async$QY)
case 14:t=4
w=13
break
case 11:t=10
l=s.pop()
w=13
break
case 10:w=4
break
case 13:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
n=r.c.br(D.eV)
if(!e.d)e.a.$1(n)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$QY,v)},
Bw(d,e){return this.bCU(d,e)},
bCU(a4,a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Bw=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=r.c.p3
if(a0!==0){A.au("[OrphanScan]","Delete refused \u2014 "+a0+" locked note(s) pending manifest sync: "+a4.a)
w=1
break}t=4
q=!1
t=8
p=new A.jq(new A.jp())
a0=a4.a
w=14
return A.c(p.hf(a0),$async$Bw)
case 14:w=a7?11:13
break
case 11:w=15
return A.c(p.hn(a0),$async$Bw)
case 15:q=!0
w=12
break
case 13:q=!0
case 12:w=a4.b==="image"?16:17
break
case 16:o=A.als(a0)
w=20
return A.c(p.hf(o),$async$Bw)
case 20:w=a7?18:19
break
case 18:w=21
return A.c(p.hn(o),$async$Bw)
case 21:case 19:case 17:t=4
w=10
break
case 8:t=7
a1=s.pop()
w=10
break
case 7:w=4
break
case 10:if(!q){w=1
break}a0=r.c
n=a0.as
m=a0.at
l=a0.ax
a0=a4.b
switch(a0){case"audio":i=A.cx(m,!0,x.N)
C.b.eL(i,new B.byx(a4))
m=i
break
case"doc":h=A.cx(l,!0,x.N)
C.b.eL(h,new B.byy(a4))
l=h
break
case"image":case"thumbnail":default:g=A.cx(n,!0,x.N)
C.b.eL(g,new B.byz(a4))
n=g
break}f=r.c.Tt(D.oX)
if(!a5.d)a5.a.$1(f)
f=r.c
e=n
e=f.c16(m,l,e,D.x6)
if(!a5.d)a5.a.$1(e)
t=23
if(a0==="audio")d="audio"
else d=a0==="doc"?"doc":"image"
k=d
a0=A.cL(a4.a,$.dA().a).gep()
w=26
return A.c(r.ay.my(A.Ek(A.hm("yMMMMd",null).jd("jm").cF(new A.aC(Date.now(),0,!1)),k,a0)),$async$Bw)
case 26:t=4
w=25
break
case 23:t=22
a2=s.pop()
w=25
break
case 22:w=4
break
case 25:t=2
w=6
break
case 4:t=3
a3=s.pop()
a0=r.c.br(D.eV)
if(!a5.d)a5.a.$1(a0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bw,v)},
a1M(d,e){return this.bFQ(d,e)},
bFQ(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a1M=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=s.c.Tt(D.oX)
if(!e.d)e.a.$1(r)
r=s.ch.a
q=r.Nx(d.gcjB(),d.gcjQ())
w=6
return A.c(x.X.b(q)?q:A.b9(q,x.y),$async$a1M)
case 6:r=s.c.aOS(D.x6,r.c)
if(!e.d)e.a.$1(r)
u=1
w=5
break
case 3:u=2
o=t.pop()
r=s.c.br(D.eV)
if(!e.d)e.a.$1(r)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a1M,v)},
a1r(d,e){return this.bDe(d,e)},
bDe(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$a1r=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:n=$.dFp
m=n==null?$.dFp=new B.bkt():n
u=3
w=6
return A.c($.dB2().a4A(),$async$a1r)
case 6:r=g
q=J.cF(r)?J.ir(r):C.rw
s.aB7(q,e)
p=s.CW
if(p!=null)p.am(0)
s.CW=m.ga7k().eS(new B.byB(s,e))
u=1
w=5
break
case 3:u=2
l=t.pop()
p=s.c.a4W(D.Ty)
if(!e.d)e.a.$1(p)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a1r,v)},
aB7(d,e){var w,v,u
try{w=d.b
switch(w){case"mobile":v=this.c.a4W(D.Tw)
if(!e.d)e.a.$1(v)
break
case"wifi":v=this.c.a4W(D.EY)
if(!e.d)e.a.$1(v)
break
case"none":v=this.c.a4W(D.Ty)
if(!e.d)e.a.$1(v)
break}}catch(u){}},
og(d,e){return this.bFw(d,e)},
bFw(f7,f8){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6
var $async$og=A.h(function(g0,g1){if(g0===1){s.push(g1)
w=t}for(;;)switch(w){case 0:if(r.c.a===D.fj){A.au("[GDriveProfileBloc]","Skipping subscription refresh \u2014 sign-in handshake in progress")
w=1
break}t=4
d7={}
d8=x.ea
d7.a=A.a([],d8)
d9=x.T
d7.b=A.a([],d9)
e0=x.r
d7.c=A.a([],e0)
e1=x.mx
d7.d=A.a([],e1)
e2=r.at.a
w=7
return A.c(e2.guA(),$async$og)
case 7:e3=g1
q=e3==null?!1:e3
w=8
return A.c(e2.gAj(),$async$og)
case 8:p=g1
e4=r.ay.a
w=9
return A.c(e4.n0("userTable"),$async$og)
case 9:o=g1
if(J.cF(o)){e5=J.cl(o,A.dVz(),x.l2)
e6=A.z(e5,e5.$ti.h("ad.E"))}else e6=A.a([],e0)
d7.c=e6
w=e6.length!==0?10:11
break
case 10:n=e2.f
w=q&&n!=null?12:13
break
case 12:m=C.b.gP(e6)
e5=m.d
l=e5.length===0
e7=!1
if(m.c.length===0)if(n.c!=null){e5=n.c
e5.toString
e5=C.e.R(e5).length!==0
e7=e5}k=e7
w=l||k?14:15
break
case 14:A.au("[UserNameUpdate]","Backfilling for existing signed-in user: email="+n.b+", userName="+A.r(n.c))
e5=l?n.b:m.d
if(k){e8=n.c
e8.toString}else e8=m.c
j=m.c0n(e5,e8)
w=16
return A.c(r.ax.a.q_(j),$async$og)
case 16:d7.c=A.a([j],e0)
A.au("[UserNameUpdate]","User backfilled successfully")
case 15:case 13:case 11:w=17
return A.c(e4.n0("historyTable"),$async$og)
case 17:i=g1
if(J.cF(i)){e0=J.cl(i,B.eAB(),x.ck)
e9=A.z(e0,e0.$ti.h("ad.E"))}else e9=A.a([],e1)
d7.d=e9
e0=A.U(e9).h("al<1>")
h=new A.al(e9,new B.byC(),e0).gt(0)
g=new A.al(e9,new B.byD(),e0).gt(0)
w=18
return A.c(e4.n0("notesTable"),$async$og)
case 18:f=g1
if(J.cF(f)){d8=J.cl(f,r.gbMl(),x.A)
f0=A.z(d8,d8.$ti.h("ad.E"))}else f0=A.a([],d8)
d7.a=f0
w=19
return A.c(e4.n0("folderTable"),$async$og)
case 19:e=g1
if(J.cF(e)){d8=J.cl(e,A.eA3(),x.I)
f1=A.z(d8,d8.$ti.h("ad.E"))}else f1=A.a([],d9)
d7.b=f1
d=0
for(d8=f0.length,f2=0;f2<f0.length;f0.length===d8||(0,A.C)(f0),++f2){a0=f0[f2]
if(a0.e.a!=null&&a0.e.a.length!==0)d+=a0.e.a.split(";").length-1}a1=0
a2=0
try{}catch(f9){}d8=r.c.am4(new B.byE(d7))
if(!f8.d)f8.a.$1(d8)
w=p==null&&d7.c.length!==0?20:22
break
case 20:d8=r.c.c0T(C.b.gP(d7.c).c,D.eW,new B.byF(d7))
if(!f8.d)f8.a.$1(d8)
w=21
break
case 22:w=d7.c.length===0?23:25
break
case 23:a3=r.c.p4===D.x5?D.x5:D.eW
a4=p!=null?A.a3(J.G(p,"url")):null
if(p!=null){d8=A.a3(J.G(p,"userName"))
b7=d8==null?"Welcome !":d8}else b7="Welcome !"
a5=b7
a6=p!=null?A.a3(J.G(p,"email")):null
a7=p!=null?A.a3(J.G(p,"photoPath")):null
a8=e2.f
if(a4!=null&&a4.length!==0)c2=a4
else{d8=a8
c2=d8==null?null:d8.d}a9=c2
if(J.aD(a5)!==0&&!J.u(a5,"Welcome !"))c3=a5
else{d8=a8
d8=d8==null?null:d8.c
if(d8==null){d8=d7.c
d8=d8.length!==0?C.b.gP(d8).c:"Welcome !"
c3=d8}else c3=d8}b0=c3
if(a6!=null&&a6.length!==0)c4=a6
else{d8=a8
d8=d8==null?null:d8.b
if(d8==null){d8=d7.c
d8=d8.length!==0?C.b.gP(d8).d:null
c4=d8}else c4=d8}b1=c4
d8=r.c
d9=A.WS(p,"lastSyncOn")
e0=r.wd(p,"lastSyncEpochMs")
e1=r.wd(p,"lastSyncTimeTakenMs")
e4=r.wd(p,"lastSyncBytesTransferred")
e5=r.wd(p,"lastSyncUploadBytes")
e5=d8.c_f(b1,e4,r.wd(p,"lastSyncDownloadBytes"),e0,d9,e1,e5,a7,r.ch.a.c,g,h,a9,b0,a3)
if(!f8.d)f8.a.$1(e5)
w=24
break
case 25:w=p!=null?26:27
break
case 26:b2=null
b3=A.WS(p,"isNewUser")
w=b3==null?28:30
break
case 28:w=31
return A.c(e2.gp8(),$async$og)
case 31:b2=g1
w=29
break
case 30:b2=b3!=="false"
case 29:if(b2!=null&&b2){d8=r.c.a5_(D.TB)
if(!f8.d)f8.a.$1(d8)}else if(b2!=null&&!b2){d8=r.c.a5_(D.F0)
if(!f8.d)f8.a.$1(d8)}else if(b2==null){d8=r.c
d8=d8.a5_(q?D.F0:D.eW)
if(!f8.d)f8.a.$1(d8)}w=32
return A.c(e2.gAj(),$async$og)
case 32:b4=g1
d8=A.WS(b4,"storageUsed")
f4=A.jG(d8==null?"":d8)
b5=f4==null?0:f4
b6=A.WS(b4,"lastStorageCheckOn")
b7=A.a3(J.G(p,"userName"))
b8=A.a3(J.G(p,"email"))
b9=A.a3(J.G(p,"photoPath"))
c0=A.a3(J.G(p,"url"))
c1=e2.f
if(c0!=null&&c0.length!==0)a9=c0
else{d8=c1
a9=d8==null?null:d8.d}c2=a9
if(b7!=null&&b7.length!==0)b0=b7
else{d8=c1
d8=d8==null?null:d8.c
b0=d8==null?C.b.gP(d7.c).c:d8}c3=b0
if(b8!=null&&b8.length!==0)b1=b8
else{d8=c1
d8=d8==null?null:d8.b
b1=d8==null?C.b.gP(d7.c).d:d8}c4=b1
d8=r.c
d9=b9!=null&&b9.length!==0?b9:""
e0=A.WS(b4,"lastSyncOn")
e1=r.wd(b4,"lastSyncEpochMs")
e4=r.wd(b4,"lastSyncTimeTakenMs")
e5=r.wd(b4,"lastSyncBytesTransferred")
e8=r.wd(b4,"lastSyncUploadBytes")
d9=d8.c_e(c4,b6,e5,r.wd(b4,"lastSyncDownloadBytes"),e1,e0,e4,e8,d9,b5,r.ch.a.c,c2,c3)
if(!f8.d)f8.a.$1(d9)
case 27:case 24:case 21:w=33
return A.c(e2.gAj(),$async$og)
case 33:c5=g1
w=34
return A.c(A.acI(),$async$og)
case 34:c6=g1
c7=$.mL().as||c6
c8=null
w=c6?35:36
break
case 35:w=37
return A.c(A.eQ(),$async$og)
case 37:c9=g1
d8=c9
d0=d8.a.kr(0,J.jg(d8,"last_known_sync_stages"))
if(d0!=null)try{d1=x.j.a(C.V.e1(0,d0,null))
d8=J.cl(d1,new B.byG(),x.gX)
f5=A.z(d8,d8.$ti.h("ad.E"))
c8=f5}catch(f9){d2=A.a2(f9)
A.au("[GDriveProfileBloc]","Failed to decode restored stages: "+A.r(d2))}case 36:d8=r.c
d9=c7?D.dB:D.iJ
e0=c8
e1=d
e1=d8.c_d(c5,new B.byH(d7),new B.byI(d7),new B.byJ(d7),d9,e0,r.ch.a.c,e1,g,h,a1,a2)
if(!f8.d)f8.a.$1(e1)
t=2
w=6
break
case 4:t=3
f6=s.pop()
d3=A.a2(f6)
d4=A.ba(f6)
A.au("[GDriveProfileBloc]","Error in _onSubscriptionRequested: "+A.r(d3))
A.au("[GDriveProfileBloc]",A.r(d4))
w=38
return A.c(A.acI(),$async$og)
case 38:c6=g1
d5=c6
d6=$.mL().as||r.c.a===D.dB||d5
d8=r.c
d8=d8.br(d6?D.dB:D.iJ)
if(!f8.d)f8.a.$1(d8)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$og,v)},
nn(d,e){return this.bGC(d,e)},
bGC(b7,b8){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$nn=A.h(function(b9,c0){if(b9===1){s.push(c0)
w=t}for(;;)switch(w){case 0:b2=r.c.br(D.fj)
if(!b8.d)b8.a.$1(b2)
t=4
b2=r.at.a
w=7
return A.c(b2.mz(),$async$nn)
case 7:q=c0
if(q==null){A.au("[GoogleSignIn]","Sign-in closed without an account")
b2=r.c.br(D.iJ)
if(!b8.d)b8.a.$1(b2)
w=1
break}a4=q.b
w=8
return A.c(b2.pZ("email",a4),$async$nn)
case 8:a4=q.c
w=9
return A.c(b2.pZ("userName",a4==null?"":a4),$async$nn)
case 9:a4=q.d
w=10
return A.c(b2.pZ("url",a4==null?"":a4),$async$nn)
case 10:a4=q.d
w=11
return A.c(b2.pZ("photoPath",a4==null?"":a4),$async$nn)
case 11:w=12
return A.c(b2.gAj(),$async$nn)
case 12:p=c0
o=b2.c
n=!0
w=n&&o!=null&&o.z!=null?13:14
break
case 13:t=16
w=19
return A.c(o.z.gFu(),$async$nn)
case 19:m=c0
l=A.dHC(m.a.b,m.a.a)
a4=$.oM
a5=(a4==null?$.oM=$.GT():a4).wB("[DEFAULT]")
A.iU(a5,$.D5(),!0)
w=20
return A.c(A.buK(new A.uc(a5)).q2(l),$async$nn)
case 20:A.au("[FirebaseAuth]","Successfully signed into Firebase via Google")
w=21
return A.c($.axo().Wo(),$async$nn)
case 21:t=4
w=18
break
case 16:t=15
b3=s.pop()
k=A.a2(b3)
A.au("[FirebaseAuth]","Failed Firebase sign in: "+A.r(k))
w=18
break
case 15:w=4
break
case 18:case 14:if(p==null){b2=r.c.amf(D.eV,D.eW)
if(!b8.d)b8.a.$1(b2)
w=1
break}a4=J.G(p,"email")
A.au("Auth","User signed in to Google Drive ("+A.r(a4==null?"Unknown Email":a4)+")")
j=b2.f
i=A.a3(J.G(p,"url"))
if(i!=null&&i.length!==0)a7=i
else{a4=q.d
if(a4==null){a4=j
a4=a4==null?null:a4.d
a7=a4}else a7=a4}h=a7
a4=r.c
a8=A.a3(J.G(p,"userName"))
if(a8==null)a8=q.c
if(a8==null){a8=j
a8=a8==null?null:a8.c}a9=A.a3(J.G(p,"email"))
if(a9==null)a9=q.b
b0=A.a3(J.G(p,"photoPath"))
b1=o
b1=b1==null?null:b1.z
a8=a4.c1l(a9,b1,b0,h,a8,D.eW)
if(!b8.d)b8.a.$1(a8)
w=J.cF(r.c.e)?22:24
break
case 22:g=J.ir(r.c.e)
w=g.d.length===0&&J.G(p,"email")!=null?25:26
break
case 25:a4=A.a3(J.G(p,"email"))
if(a4==null)a4=""
f=g.c_4(a4)
w=27
return A.c(A.acu(r.ax.a.q_(f),new B.byK(),x.H,x.K),$async$nn)
case 27:a4=r.c.am4(new B.byL(f))
if(!b8.d)b8.a.$1(a4)
case 26:w=23
break
case 24:w=J.ee(r.c.e)?28:29
break
case 28:a4=A.a3(J.G(p,"userName"))
if(a4==null)a4="User"
a8=A.a3(J.G(p,"email"))
if(a8==null)a8=""
a9=A.a3(J.G(p,"userName"))
e=A.cae(0,"",null,"true",a8,a9==null?"":a9,a4,"","",null,"")
t=31
w=34
return A.c(r.ax.a.q_(e),$async$nn)
case 34:a4=r.c.am4(new B.byM(e))
if(!b8.d)b8.a.$1(a4)
t=4
w=33
break
case 31:t=30
b4=s.pop()
d=A.a2(b4)
A.au("[GDriveProfile]","Failed to create user: "+A.r(d))
w=33
break
case 30:w=4
break
case 33:case 29:case 23:w=35
return A.c(b2.gp8(),$async$nn)
case 35:a0=c0
w=a0!=null&&a0&&r.ch.a.ax==="manual"?36:37
break
case 36:w=38
return A.c($.dBL().a9k(D.bWs),$async$nn)
case 38:case 37:a1=null
if(a0!=null&&a0)a1=J.ee(r.c.e)?D.x5:D.TB
else a1=D.F0
b2=a1
a4=r.c
w=b2===D.x5?39:41
break
case 39:b2=a4.amf(D.iJ,a1)
if(!b8.d)b8.a.$1(b2)
w=40
break
case 41:b2=a4.c0R(D.dB,D.WQ,a1)
if(!b8.d)b8.a.$1(b2)
t=43
w=46
return A.c($.X5().aa4(C.Rp),$async$nn)
case 46:t=4
w=45
break
case 43:t=42
b5=s.pop()
w=45
break
case 42:w=4
break
case 45:$.mL().Dk(!1)
case 40:t=2
w=6
break
case 4:t=3
b6=s.pop()
a2=A.a2(b6)
a3=A.ba(b6)
A.au("[GDriveProfile]","Google Sign-In failed: "+A.r(a2)+"\nStack: "+A.r(a3))
b2=r.c.amf(D.eV,D.eW)
if(!b8.d)b8.a.$1(b2)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$nn,v)},
Ar(){var w=0,v=A.l(x.i),u,t=this,s,r,q,p,o,n,m,l
var $async$Ar=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=t.at.a
m=n.NW()
l=J
w=3
return A.c(x.z.b(m)?m:A.b9(m,x.x),$async$Ar)
case 3:m=l.am(e),s=0
case 4:if(!m.p()){w=5
break}r=J.G(m.gH(m),"length")
r.toString
s+=A.oz(r)/1024/1024
w=4
break
case 5:A.k5(A.dB()?"/web_storage_dev":"/web_storage")
q=A.dB()?"notes_dev.db":"notes.db"
w=6
return A.c(new A.jq(new A.jp()).lU(q),$async$Ar)
case 6:p=e
if(p>0)s+=p/1024/1024
w=9
return A.c(n.gAj(),$async$Ar)
case 9:w=e!=null?7:8
break
case 7:m=A.dB()?"dev":"prod"
w=10
return A.c(n.pZ(m+".storageUsed",C.d.aL(s,2)),$async$Ar)
case 10:o=E.aBh(null).jd("jm").cF(new A.aC(Date.now(),0,!1))
w=11
return A.c(n.pZ((A.dB()?"dev":"prod")+".lastStorageCheckOn",o),$async$Ar)
case 11:case 8:u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Ar,v)},
a1n(d,e){return this.bCc(d,e)},
bCc(d,e){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$a1n=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=u.c.br(D.fj)
if(!e.d)e.a.$1(r)
r=u.Ar()
w=2
return A.c(x.gt.b(r)?r:A.b9(r,x.i),$async$a1n)
case 2:t=g
s=E.aBh(null).jd("jm").cF(new A.aC(Date.now(),0,!1))
r=u.c.c0O(s,D.rV,t)
if(!e.d)e.a.$1(r)
return A.j(null,v)}})
return A.k($async$a1n,v)},
bCg(d,e){var w=d.a,v=this.c.p2
A.au("SyncBloc","status -> "+w.b+", currentStages="+new A.P(v,new B.byv(),A.U(v).h("P<1,e>")).b_(0," | "))
v=this.c
if(w===D.dB){w=v.c0l(w,D.WQ)
if(!e.d)e.a.$1(w)}else{w=v.br(w)
if(!e.d)e.a.$1(w)}},
bCe(d,e){var w=d.a
A.au("SyncBloc","stages -> "+new A.P(w,new B.byu(),A.U(w).h("P<1,e>")).b_(0," | "))
w=this.c.bZZ(w)
if(!e.d)e.a.$1(w)},
aI(d){var w=this.CW
if(w!=null)w.am(0)
w=this.cx
if(w!=null)w.am(0)
return this.r0(0)}}
B.lw.prototype={
gb1(){return A.a([],x.f)}}
B.B2.prototype={
gb1(){return A.a([this.a],x.f)}}
B.J2.prototype={}
B.Qo.prototype={}
B.Qn.prototype={}
B.LU.prototype={
gb1(){return A.a([this.a],x.f)}}
B.Rm.prototype={
gb1(){return A.a([this.a,this.b],x.f)}}
B.JL.prototype={}
B.Qp.prototype={}
B.Tm.prototype={}
B.UW.prototype={
gb1(){return A.a([this.a,this.b],x.f)}}
B.pU.prototype={
gb1(){return A.a([this.a],x.f)}}
B.J3.prototype={
gb1(){return A.a([this.a],x.f)}}
B.Ql.prototype={
J(){return"GDNetworkStatus."+this.b}}
B.acv.prototype={
J(){return"GDSettingsStatus."+this.b}}
B.Qm.prototype={
J(){return"GDPUserStatus."+this.b}}
B.pT.prototype={
J(){return"GDPStatus."+this.b}}
B.dj.prototype={
lx(b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var w=this,v=d4==null?w.a:d4,u=d0==null?w.b:d0,t=d3==null?w.c:d3,s=e4==null?w.ch:e4,r=b4==null?w.CW:b4,q=e3==null?w.cx:e3,p=d2==null?w.cy:d2,o=d7==null?w.k4:d7,n=e0==null?w.w:e0,m=d9==null?w.x:d9,l=d8==null?w.y:d8,k=e1==null?w.z:e1,j=e2==null?w.Q:e2,i=d5==null?w.dy:d5,h=c2==null?w.fr:c2,g=c6==null?w.fy:c6,f=c5==null?w.go:c5,e=c7==null?w.id:c7,d=c3==null?w.k1:c3,a0=c8==null?w.k2:c8,a1=c4==null?w.k3:c4,a2=d1!=null?d1.$0():w.d,a3=e6!=null?e6.$0():w.e,a4=b8==null?w.as:b8,a5=b6==null?w.at:b6,a6=b7==null?w.ax:b7,a7=c0!=null?c0.$0():w.r,a8=b5!=null?b5.$0():w.f,a9=e5==null?w.p4:e5,b0=c1==null?w.ok:c1,b1=d6==null?w.p2:d6,b2=c9==null?w.p3:c9
return B.dHx(w.fx,w.p1,w.db,r,a8,a5,a6,a4,a7,b0,h,d,a1,f,g,e,a0,b2,u,a2,p,t,v,i,b1,o,w.dx,l,m,n,k,j,q,s,a9,a3)},
br(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,w)},
bZZ(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w)},
c0l(d,e){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,e,w,w,w,w,w,w,w,w,w,w)},
amf(d,e){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,e,w)},
c1l(d,e,f,g,h,i){var w=null
return this.lx(w,d,w,w,w,w,e,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,g,h,i,w)},
am4(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d)},
c0R(d,e,f){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,e,w,w,w,w,w,w,w,w,f,w)},
a4W(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
c0S(d,e,f){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,e,w,f)},
Tt(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,w,w)},
aOS(d,e){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,e,w,w,w,w,w,w,w,w,w)},
c17(d,e,f,g){var w=null
return this.lx(w,w,w,w,w,d,w,w,e,w,w,w,w,w,w,w,f,w,w,w,w,g,w,w,w,w,w,w,w,w,w,w,w,w)},
c16(d,e,f,g){var w=null
return this.lx(w,w,w,d,e,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w,w,w,w,w,w,w)},
c_Y(d,e){var w=null
return this.lx(w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,w,w,w,w,w,w,w)},
c0j(d,e){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,w,e)},
a5_(d){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,w)},
c0O(d,e,f){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w,w,w,w,w,e,f,w,w,w,w,w,w,w,w,w,w,w)},
c0T(d,e,f){var w=null
return this.lx(w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,d,e,f)},
c_f(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var w=null
return this.lx(w,d,w,w,w,w,w,w,w,w,e,f,g,h,i,j,w,w,w,k,w,w,w,w,l,w,m,n,w,w,o,p,q,w)},
c_e(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return this.lx(w,d,w,w,w,w,w,w,w,e,f,g,h,i,j,k,w,w,w,l,w,w,m,w,n,w,w,w,w,w,o,p,w,w)},
c_d(d,e,f,g,h,i,j,k,l,m,n,o){var w=null
return this.lx(d,w,e,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,g,w,w,h,w,i,j,k,l,m,n,o,w,w,w,w)},
gb1(){var w=this
return[w.a,C.a0,w.as,w.at,w.ax,w.b,w.c,w.ch,w.cy,w.cx,w.db,w.fx,w.dy,w.fr,w.k4,w.dx,w.fy,w.go,w.id,w.k1,w.k2,w.k3,w.r,w.d,w.e,w.f,w.CW,w.p4,w.p1,w.x,w.w,w.y,w.z,w.Q,w.ok,w.p2,w.p3]}}
B.axV.prototype={
u(d){var w,v,u=null,t=A.o(d).ax,s=A.o(d).ok,r=A.a0(C.pm,t.b,u,u,u),q=A.dB()?"Scribble Notes DEV":"Scribble Notes"
q=A.h0(!1,C.F,u,u,!0,u,u,u,u,!0,u,r,u,u,u,u,u,!1,u,u,u,u,u,D.c2V,u,u,A.v(q,u,u,u,u,u,s.r,u,u,u,u),u,u,u,u)
r=Date.now()
w=s.ax
if(w==null)w=u
else{v=t.rx
w=w.X((v==null?t.k3:v).E(0.6))}return A.uV(A.d9(A.a_(A.a([q,C.a2,D.aCe,C.bj,A.aY(A.v("NI Studio \xa9 "+A.bF(new A.aC(r,0,!1))+" \xb7 All Rights Reserved",u,u,u,u,u,w,u,u,u,u),u,u),C.a2],x.p),C.w,C.f,C.l,0,C.m),u,C.v,u,C.aO,u,u,u,!1,C.N))}}
B.a8M.prototype={
T(){return new B.amY()}}
B.amY.prototype={
a5(){this.af()
this.Jq()},
Jq(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jq=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=$.mL().a
if(n==null){r.v(new B.cgQ(r))
w=1
break}r.v(new B.cgR(r))
t=4
w=7
return A.c(n.GT(),$async$Jq)
case 7:q=e
if(r.c==null){w=1
break}r.v(new B.cgS(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a2(m)
A.au("[BackupManager]","failed to list Drive backups: "+A.r(p))
if(r.c==null){w=1
break}r.v(new B.cgT(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jq,v)},
By(d){return this.bEk(d)},
bEk(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$By=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o={}
n=$.mL().a
if(n==null){w=1
break}w=d.e===C.wg?3:4
break
case 3:w=5
return A.c(B.qX(n),$async$By)
case 5:s=f
w=s!=null&&t.c!=null?6:7
break
case 6:o=t.c
o.toString
w=8
return A.c(B.dIS(o,n,s),$async$By)
case 8:t.Jq()
w=1
break
case 7:case 4:r=t.c
r.toString
w=9
return A.c(A.dO(null,null,!0,null,new B.cgY(),r,null,!0,!0,x.y),$async$By)
case 9:if(f!==!0||t.c==null){w=1
break}q=t.c.aF(x.q).f
o.a=null
r=t.c
r.toString
w=10
return A.c(E.GR(r,new B.cgZ(o,t,n,d),"Restoring backup",x.H),$async$By)
case 10:if(t.c==null){w=1
break}o=o.a
r=o==null
p=r?null:o.d==null
if(p===!0)A.mP(q,"Backup restored: "+o.b+" items across "+o.c+" table(s).",null,null,null,null,C.aq)
else{o=r?null:o.d
A.mP(q,"Restore failed: "+(o==null?"unknown error":o),null,null,null,null,C.bo)}case 1:return A.j(u,v)}})
return A.k($async$By,v)},
QW(){return this.bAH()},
bAH(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$QW=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k={}
j=q.c
j.toString
p=A.ab(j,!1,x.W)
k.a=null
t=4
o=q.c.aF(x.q).f
j=q.c
j.toString
w=7
return A.c(E.GR(j,new B.cgU(k,p),"Creating safety export",x.H),$async$QW)
case 7:if(q.c==null){r=[1]
w=5
break}j=k.a
j=(j==null?null:j.c)!=null?"Safety export saved to Downloads ("+A.r(j.c)+").":"Safety export created."
A.mP(o,j,null,null,null,null,C.aq)
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
n=A.a2(i)
A.au("[BackupManager]","local safety export failed: "+A.r(n))
j=q.c
if(j==null){r=[1]
w=5
break}A.cf(j,"Safety export failed. Nothing was changed.",null,null,null,null,C.bo)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
k=k.a
j=k==null
l=j?null:k.a
w=8
return A.c(E.AU(l,j?null:k.b),$async$QW)
case 8:w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$QW,v)},
u(d){var w,v,u=this,t=null,s=A.o(d).ax,r=A.o(d).ok,q=u.gbxE(),p=x.p,o=A.fD(A.a([A.bk(t,t,t,F.VI,t,t,t,t,q,t,t,t,"Refresh",t)],p),t,t,!0,!0,t,t,1,t,t,t,!1,t,!1,t,t,t,t,!0,t,t,t,t,t,D.c1m,t,t,t,1,t,!0),n=r.x,m=n==null,l=A.a([new A.M(F.mJ,A.v("Google Drive backups",t,t,t,t,t,m?t:n.aW(s.b,C.L),t,t,t,t),t)],p)
if(u.e)l.push(D.bLr)
else{w=u.f
if(w!=null){v=r.z
l.push(new A.M(C.bO,A.a_(A.a([A.v(w,t,t,t,t,t,v==null?t:v.X(s.fy),t,t,t,t),C.T,A.aS(!1,!1,C.J,!0,t,t,F.xD,!1,t,"Retry",t,!1,t,C.B,t,t,t,q,C.C,C.A,!1,t,t,t,C.G,t,C.a1)],p),C.w,C.f,C.l,0,C.m),t))}else{q=u.d
if(q==null||J.ee(q)){q=A.dB()?"notes_dev.db":"notes.db"
w=r.z
if(w==null)w=t
else{v=s.rx
w=w.X(v==null?s.k3:v)}l.push(new A.M(C.bO,A.v("No Drive backups found yet. The current database and its rolling copies ("+q+".bak1/.bak2) will appear here after the next sync.",t,t,t,t,t,w,t,t,t,t),t))}else{q=u.d
q.toString
C.b.B(l,J.cl(q,new B.ch_(u),x.k))}}}l.push(D.avU)
l.push(new A.M(F.mJ,A.v("Local safety export",t,t,t,t,t,m?t:n.aW(s.b,C.L),t,t,t,t),t))
q=s.b
l.push(A.h0(!1,C.mK,t,t,!0,t,t,t,t,!0,t,A.a0(D.aFF,q,t,t,t),t,t,t,t,u.gbAG(),!1,t,t,t,t,t,D.c2e,t,t,D.c1C,t,t,t,t))
n=s.d
n=(n==null?q:n).E(0.45)
m=A.V(12)
q=A.a0(D.aGo,q,t,t,20)
w=r.z
l.push(new A.M(C.RQ,A.Y(t,A.X(A.a([q,C.aG,A.as(A.v("A safety export can be restored later from Settings > Storage > Data > Import data.",t,t,t,t,t,w==null?t:w.X(s.k3),t,t,t,t),1,t)],p),C.w,t,C.f,C.l,0,t),C.j,t,t,new A.Z(n,t,t,m,t,t,C.o),t,t,t,t,C.dZ,t,t,1/0),t))
return A.wH(o,A.uV(A.ho(l,t,t,C.wu,t,t,C.N,!1)))},
be4(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=this.c
j.toString
w=A.o(j).ax
v=d.e
A:{if(C.R5===v){j=D.bPm
break A}if(C.R6===v||C.R7===v){j=new A.ak(C.t6,w.b)
break A}if(C.wg===v){j=w.CW
j=new A.ak(F.Fw,j==null?w.y:j)
break A}if(C.Dp===v){j=w.ry
if(j==null){j=w.C
if(j==null)j=w.k3}j=new A.ak(C.eF,j)
break A}throw A.n(A.aKv("None of the patterns in the switch expression the matched input value. See https://github.com/dart-lang/language/issues/3488 for details."))}u=j.a
t=k
s=j.b
t=s
r=u
j=d.d
q=j!=null?E.aBh(k).jd("jm").cF(j):"unknown time"
j=d.c
p=j>0?B.elJ(j):"size unknown"
j=A.a0(r,t,k,k,k)
o=A.v(d.gxf(0),k,k,k,k,k,k,k,k,k,k)
n=A.v(d.b+" \xb7 "+p+" \xb7 "+q,k,k,k,k,k,k,k,k,k,k)
m=v===C.Dp
if(m)l=k
else{l=v===C.wg?"Import":"Restore"
l=A.aS(!1,!1,C.J,!0,k,k,k,!1,k,l,k,!1,k,C.B,k,k,k,new B.cgO(this,d),C.C,C.A,!1,k,k,k,C.j0,k,C.a1)}return A.h0(!1,C.mK,k,k,!0,k,k,k,k,!0,k,j,k,k,k,k,m?k:new B.cgP(this,d),!1,k,k,k,k,k,n,k,k,o,k,k,l,k)}}
B.aGH.prototype={}
B.aav.prototype={
T(){return new B.aof(A.a([],x.mT),A.a([],x.o3))}}
B.aof.prototype={
a5(){this.af()
this.Js()},
l(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.C)(w),++u)w[u].e.l()
this.aa()},
Js(){var w=0,v=A.l(x.H),u,t=this
var $async$Js=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.drL(),$async$Js)
case 3:if(t.c==null){w=1
break}t.v(new B.cnw(t))
case 1:return A.j(u,v)}})
return A.k($async$Js,v)},
avv(d){var w,v,u,t
if(d.length===0)return
w=C.b.bW(d,new B.cns())
v=A.U(d)
u=new A.P(d,new B.cnt(),v.h("P<1,e>")).b_(0," ")
if(C.e.n(u,"crdtsync")||C.e.n(u,"googledrivesynchandler")){if(C.e.n(u,"foreground"))t="FGS: Google Sync"
else t=C.e.n(u,"background")?"BGS: Google Sync":"Google Drive Sync"
if(C.e.n(u,"manual"))t+=" (Manual)"
else if(C.e.n(u,"smart pull"))t+=" (Smart Pull)"
else if(C.e.n(u,"fcm")||C.e.n(u,"pinging"))t+=" (FCM)"}else if(C.e.n(u,"orphan scan")||C.e.n(u,"orphan_scan"))t="FGS: Orphan Scan"
else if(C.e.n(u,"backgroundsyncdispatcher"))t=C.e.n(u,"fcm")?"BGS: Background Task (FCM Ping)":"BGS: Background Task"
else t=C.e.n(u,"fcm")?"FCM Ping Received":"Diagnostic Session"
C.b.A(this.d,new B.aGH(t,C.b.gP(d).a,A.cx(new A.cj(d,v.h("cj<1>")),!0,x.bC),w,A.js(0,null,null)))},
Zi(){var w=0,v=A.l(x.H),u=this
var $async$Zi=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.c(B.bbA(),$async$Zi)
case 2:u.Js()
return A.j(null,v)}})
return A.k($async$Zi,v)},
PN(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$PN=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.c(A.bbB(),$async$PN)
case 3:o=e
if(J.aD(o)===0){q=r.c
q.toString
A.cf(q,"No logs to export",null,null,null,null,C.aq)
w=1
break}t=5
w=8
return A.c(B.dw8(o,"Scribble Notes - Diagnostic Logs"),$async$PN)
case 8:t=2
w=7
break
case 5:t=4
n=s.pop()
A.Au(new A.vK(o))
q=r.c
q.toString
A.cf(q,"Logs copied to clipboard (Share failed)",null,null,null,null,C.bo)
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$PN,v)},
J4(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$J4=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=A.dB()?"/web_storage_dev":"/web_storage"
m=A.dB()?"notes_dev.db":"notes.db"
q=A.k_(r,".restore",m,null)
p=new A.jq(new A.jp())
w=9
return A.c(p.hf(q),$async$J4)
case 9:w=e?6:8
break
case 6:w=10
return A.c(p.vJ(q),$async$J4)
case 10:m=e
o=E.amu(m,null,A.dB()?"notes_dev.db":"notes.db")
w=11
return A.c(B.dw9(A.a([o],x.gr),"Recovered Google Drive DB"),$async$J4)
case 11:w=7
break
case 8:m=s.c
m.toString
A.cf(m,"No downloaded Google Drive backup found.",null,null,null,null,C.aq)
case 7:u=1
w=5
break
case 3:u=2
k=t.pop()
n=A.a2(k)
m=s.c
m.toString
A.cf(m,"DB Export failed: "+A.r(n),null,null,null,null,C.bo)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$J4,v)},
aAX(d){var w,v,u,t,s,r,q
try{w=A.ks(d)
v=C.e.bY(C.c.k(A.c2(w)),2,"0")
u=C.e.bY(C.c.k(A.d7(w)),2,"0")
t=C.e.bY(C.c.k(A.KF(w)),2,"0")
s=C.e.bY(C.c.k(A.Ta(w)),2,"0")
r=C.e.bY(C.c.k(A.aJT(w)),2,"0")
return""+A.bF(w)+"-"+v+"-"+u+" "+t+":"+s+":"+r}catch(q){return d}},
bof(d){var w,v=C.e.R(d)
if(C.e.aM(v,"["))v=C.e.bq(v,1)
if(C.e.c3(v,"]"))v=C.e.a8(v,0,v.length-1)
w=C.e.pc(v,A.aO("\\]\\s*\\[",!0,!1,!1))
if(w.length>2)return A.e7(w,0,A.he(2,"count",x.S),A.U(w).c).b_(0," > ")+"..."
return C.b.b_(w," > ")},
u(d){var w=this,v=null,u=A.o(d),t=A.dB()?F.lp:C.j_,s=A.V(12),r=x.p
s=A.X(A.a([D.c3h,C.R,A.Y(v,A.v(A.dB()?"DEV":"PROD",v,v,v,v,v,F.Lt,v,v,v,v),C.j,v,v,new A.Z(t,v,v,s,v,v,C.o),v,v,v,v,C.oJ,v,v,v)],r),C.k,v,C.f,C.q,0,v)
return A.wH(A.fD(A.a([A.bk(v,v,v,F.xH,v,v,v,v,w.gbxI(),v,v,v,"Refresh Logs",v),A.bk(v,v,v,D.aHk,v,v,v,v,w.gbmX(),v,v,v,"Export Logs",v),A.bk(v,v,v,D.aH6,v,v,v,v,w.gbmV(),v,v,v,"Export Downloaded DB",v),A.bk(v,v,v,F.VL,v,v,v,v,w.gbgR(),v,v,v,"Clear Logs",v)],r),v,v,!0,!0,v,v,1,v,v,v,!1,v,!1,v,v,v,v,!0,v,v,v,v,v,s,v,v,v,1,v,!0),A.uV(w.bfe(u.ax)))},
bfe(d){var w,v=this
if(v.d.length===0)return D.aoi
w=v.c
w.toString
w=A.ax(w,C.cr,x.w).w
return A.we(null,new B.cnv(v,d),v.d.length,new A.a4(16,16,16,16+w.r.d),null,C.N,!1)}}
B.acw.prototype={
u(d){return A.p1(new B.acx(this.c,null),A.a([A.dX(null,null,new B.byQ(),new B.byR(),x.g,x.d)],x.oJ))}}
B.acx.prototype={
T(){return new B.aWl()}}
B.aWl.prototype={
a5(){this.af()
$.at.dA$.push(this)
$.at.x1$.push(new B.cDD(this))},
IO(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$IO=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=$.mL().a
if(m==null){w=1
break}t=4
w=7
return A.c(m.guA(),$async$IO)
case 7:q=e
if(!q||r.c==null){w=1
break}w=8
return A.c(B.qX(m),$async$IO)
case 8:p=e
w=p!=null&&r.c!=null?9:10
break
case 9:o=r.c
o.toString
w=11
return A.c(B.dIS(o,m,p),$async$IO)
case 11:case 10:t=2
w=6
break
case 4:t=3
l=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$IO,v)},
l(){var w=this.e
if(w!=null)w.am(0)
$.at.kA(this)
this.aa()},
aCq(){var w,v=this,u=null
if(!v.d){v.d=!0
w=v.c
w.toString
A.cf(w,y.b,u,A.cR(0,0,0,0,0,2),u,u,C.aq)
w=v.e
if(w!=null)w.am(0)
v.e=A.dF(C.eR,new B.cCY(v))}else{w=v.e
if(w!=null)w.am(0)
w=v.c
w.toString
A.cf(w,y.k,u,A.cR(0,0,0,0,0,3),u,u,C.aq)
w=v.c
w.toString
A.ae(w,!1).rK(A.fQ(new B.cCZ(),!1,u,x.H),new B.cD_())}},
qo(d){var w
if(d===C.ew){w=this.c
if(w!=null)J.ar(A.ab(w,!1,x.g),D.oY)}},
u(d){var w,v=null,u=x.g,t=A.ab(d,!0,u).c,s=t.a,r=s===D.dB||s===D.iK
s=x.d
w=A.a([A.dX(v,v,new B.cDd(),new B.cDe(),u,s),A.dX(v,v,new B.cDf(),new B.cDq(),u,s),A.dX(v,v,new B.cDw(),new B.cDx(),u,s),A.dX(v,v,new B.cDy(),new B.cDz(),u,s),A.dX(v,v,new B.cDA(),new B.cDB(),u,s),A.dX(v,v,new B.cDC(),new B.cDg(),u,s),A.dX(v,v,new B.cDh(),new B.cDi(),u,s),A.dX(v,v,new B.cDj(),new B.cDk(),u,s),A.dX(v,v,new B.cDl(),new B.cDm(),u,s),A.dX(v,v,new B.cDn(),new B.cDo(),u,s),A.dX(v,v,new B.cDp(),new B.cDr(),u,s),A.dX(v,v,new B.cDs(),new B.cDt(),u,s)],x.oJ)
return A.n6(!1,A.p1(A.hh(v,v,new B.cDu(this,r),u,s),w),new B.cDv(this,r,t,d),x.K)}}
B.b7o.prototype={}
B.aUF.prototype={
u(d){var w,v,u,t,s,r,q,p,o=null,n=A.o(d).ax,m=n.id
if(m==null)m=n.fy
w=A.V(12)
v=n.fy
u=v.E(0.4)
t=n.k1
s=t==null
r=A.a0(C.FE,s?n.go:t,o,o,22)
q=A.o(d).ok.z
if(q==null)q=o
else q=q.aW(s?n.go:t,C.D)
q=A.v("Drive Access Revoked",o,o,o,o,o,q,o,o,o,o)
p=A.o(d).ok.Q
if(p==null)t=o
else t=p.X((s?n.go:t).E(0.85))
s=x.p
return A.jx(new A.M(C.RM,A.X(A.a([r,C.aG,A.as(A.a_(A.a([q,A.v("Your Google Drive access was disconnected. Reconnect to resume syncing.",o,o,o,o,o,t,o,o,o,o)],s),C.w,C.f,C.l,0,C.m),1,o),C.R,A.oL(D.c1L,new B.cpf(d),A.ku(v,o,n.go,o,F.RI,o,o,C.f2,o))],s),C.k,o,C.f,C.l,0,o),o),o,m,0,C.F,new A.cq(w,new A.aZ(u,1,C.O,-1)),o)}}
B.b3s.prototype={
u(d){return A.hh(null,new B.dah(),new B.dai(A.o(d).ax),x.g,x.d)}}
B.b3d.prototype={
u(d){return A.le(!1,D.aDD,"Sync app settings",this.d,null,this.c)}}
B.aQU.prototype={
u(d){return A.hh(null,null,new B.cdR(),x.g,x.d)}}
B.ZN.prototype={
T(){return new B.aWw()}}
B.aWw.prototype={
a5(){this.af()
$.at.dA$.push(this)},
l(){var w=this.e
if(w!=null)w.am(0)
$.at.kA(this)
this.aa()},
bpX(){var w,v=this,u=null
if(!v.d){v.d=!0
w=v.c
w.toString
A.cf(w,y.b,u,A.cR(0,0,0,0,0,2),u,u,C.aq)
w=v.e
if(w!=null)w.am(0)
v.e=A.dF(C.eR,new B.cDU(v))}else{w=v.e
if(w!=null)w.am(0)
w=v.c
w.toString
A.cf(w,y.k,u,A.cR(0,0,0,0,0,3),u,u,C.aq)
w=v.c
w.toString
A.ae(w,!1).rK(A.fQ(new B.cDV(),!1,u,x.H),new B.cDW())}},
qo(d){var w
if(d===C.ew){w=this.c
if(w!=null)J.ar(A.ab(w,!1,x.g),D.oY)}},
u(d){var w=A.ab(d,!1,x.b)
return E.ds0(new B.cE9(this,A.o(d).ax,w),new B.cEa(),new B.cEb(this),x.g,x.d)},
bOS(d){var w=null
A.dO(w,w,!1,w,new B.cE_(A.o(d).ax,d),d,w,!0,!0,x.H)}}
B.b7r.prototype={}
B.aO7.prototype={
u(d){var w=null
return A.eP(A.fD(w,w,w,!0,!0,C.r,w,1,w,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.c1Q,w,w,w,1,w,!0),C.r,A.d9(new B.akk(this.c,w),w,C.v,w,C.aO,w,w,w,!1,C.N),w,!1,!1,w,w,w)}}
B.akk.prototype={
T(){return new B.atJ()}}
B.atJ.prototype={
a5(){this.af()
this.a0C()},
a0C(){var w=0,v=A.l(x.H),u,t=this,s
var $async$a0C=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.c(A.eQ(),$async$a0C)
case 3:s=e
if(t.c==null){w=1
break}t.v(new B.dbp(t,s))
t.Jr()
case 1:return A.j(u,v)}})
return A.k($async$a0C,v)},
b0(d){this.bd(d)
this.a.toString},
Jr(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$Jr=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t.v(new B.dbq(t))
s=$.mL()
r=B.du5(s)
q=B.du4(s)
w=3
return A.c(r,$async$Jr)
case 3:p=e
w=4
return A.c(q,$async$Jr)
case 4:o=e
if(t.c==null){w=1
break}t.v(new B.dbr(t,p,o))
case 1:return A.j(u,v)}})
return A.k($async$Jr,v)},
yR(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$yR=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.w||t.x){w=1
break}t.Jr()
w=t.a.c?3:4
break
case 3:t.v(new B.dbs(t))
s=$.mL()
r=B.ZO(s)
q=B.acH(s)
w=5
return A.c(r,$async$yR)
case 5:p=e
w=6
return A.c(q,$async$yR)
case 6:o=e
if(t.c==null){w=1
break}t.v(new B.dbt(t,p,o))
w=7
return A.c(A.eQ(),$async$yR)
case 7:n=e
m=E.aBh(null).jd("jm").cF(new A.aC(Date.now(),0,!1))
s=n.a
w=8
return A.c(s.w0(n.bJ(0,"last_storage_breakdown_check"),m),$async$yR)
case 8:l=C.V.nC(p)
w=9
return A.c(s.w0(n.bJ(0,"sb_remote"),l),$async$yR)
case 9:l=C.V.nC(o)
w=10
return A.c(s.w0(n.bJ(0,"sb_remote_docs"),l),$async$yR)
case 10:if(t.c!=null)t.v(new B.dbu(t,m))
case 4:case 1:return A.j(u,v)}})
return A.k($async$yR,v)},
u(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="Thumbnails",h="thumbnails",g="Database",f="database",e=A.o(a1).ax,d=A.o(a1).ok,a0=e.p3
if(a0==null)a0=e.k2
w=A.V(12)
v=e.to
if(v==null){v=e.C
if(v==null)v=e.k3}u=A.V(12)
t=A.a([D.bIj],x.hf)
if(k.a.c)t.push(D.bIo)
s=k.z&&k.a.c
s=A.as(A.Bx(C.q5,!1,j,new B.dbw(k),t,s,C.j4,x.y),1,j)
t=x.p
s=A.a([A.X(A.a([s,A.bk(j,j,j,F.xH,j,j,j,j,k.w||k.x?j:k.gbPO(),j,j,j,"Refresh",j)],t),C.k,j,C.f,C.l,0,j)],t)
r=k.y
if(r!=null){q=d.Q
if(q==null)q=j
else{p=e.rx
q=q.Ll(p==null?e.k3:p,C.cD)}C.b.B(s,A.a([C.aC,A.v("Last checked: "+r,j,j,j,j,j,q,j,j,j,j)],t))}s.push(C.a2)
if(!k.z||!k.a.c){r=A.a([],t)
if(k.w)r.push(D.ahU)
else{q=k.d
q=q==null?j:J.G(q,"images")
if(q==null)q=0
p=k.d
p=p==null?j:J.G(p,h)
if(p==null)p=0
o=k.d
o=o==null?j:J.G(o,"audio")
if(o==null)o=0
n=k.d
n=n==null?j:J.G(n,"docs")
if(n==null)n=0
m=k.f
l=k.d
l=l==null?j:J.G(l,f)
if(l==null)l=0
C.b.B(r,A.a([new B.zR(C.e3,"Images",q,e,d,j),new B.zR(D.UB,i,p,e,d,j),new B.zR(D.Uy,"Audio",o,e,d,j),new B.a4Z(n,m,e,d,j),new B.zR(D.Ft,g,l,e,d,j)],t))}C.b.B(s,r)}if(k.z&&k.a.c){r=A.a([],t)
if(k.x)r.push(D.ahU)
else{q=k.e
if(q==null){t=d.Q
if(t==null)t=j
else{q=e.rx
t=t.X(q==null?e.k3:q)}r.push(new A.M(C.fL,A.v("Tap refresh to check remote storage usage.",j,j,j,j,j,t,j,j,j,j),j))}else{q=J.G(q,"images")
if(q==null)q=0
p=k.e
p.toString
p=J.G(p,h)
if(p==null)p=0
o=k.e
o.toString
o=J.G(o,"audio")
if(o==null)o=0
n=k.e
n.toString
n=J.G(n,"docs")
if(n==null)n=0
m=k.r
l=k.e
l.toString
l=J.G(l,f)
if(l==null)l=0
C.b.B(r,A.a([new B.zR(C.e3,"Images",q,e,d,j),new B.zR(D.UB,i,p,e,d,j),new B.zR(D.Uy,"Audio",o,e,d,j),new B.a4Z(n,m,e,d,j),new B.zR(D.Ft,g,l,e,d,j)],t))}}C.b.B(s,r)}return A.jx(A.cg(!1,u,!0,new A.M(C.bg,A.a_(s,C.w,C.f,C.l,0,C.m),j),j,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,a0,0,C.F,new A.cq(w,new A.aZ(v,1,C.O,-1)),j)}}
B.zR.prototype={
gbog(){var w=this.e
if(w===0)return"\u2014"
if(w<1048576)return C.d.aL(w/1024,1)+" KB"
return C.d.aL(w/1024/1024,2)+" MB"},
u(d){var w,v,u,t,s=this,r=null,q=s.f,p=q.rx,o=p==null,n=o?q.k3:p
n=A.a0(s.c,n,r,r,16)
w=s.r.z
v=w==null
u=v?r:w.X(q.k3)
u=A.as(A.v(s.d,r,r,r,r,r,u,r,r,r,r),1,r)
t=s.gbog()
if(v)q=r
else{v=s.e===0
if(v)q=o?q.k3:p
else q=q.k3
q=w.aW(q,v?C.ah:C.ai)}return new A.M(C.fL,A.X(A.a([n,C.bz,u,A.v(t,r,r,r,r,r,q,r,r,r,r)],x.p),C.k,r,C.f,C.l,0,r),r)}}
B.aYh.prototype={
u(d){return D.bLq}}
B.a4Z.prototype={
T(){return new B.aVJ()}}
B.aVJ.prototype={
aJ1(d){if(d===0)return"\u2014"
if(d<1048576)return C.d.aL(d/1024,1)+" KB"
return C.d.aL(d/1024/1024,2)+" MB"},
u(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a.d,k=l!=null&&J.cF(l)
if(k){l=n.a.d
l.toString
l=J.nU(l)
l=l.dN(l)
C.b.cK(l,new B.cyj())
w=A.e7(l,0,A.he(5,"count",x.S),A.U(l).c).dN(0)}else w=A.a([],x.kg)
l=k?new B.cyk(n):m
v=A.V(4)
u=n.a
t=u.e
s=t.rx
s=A.a0(C.fk,s==null?t.k3:s,m,m,16)
u=u.f.z
u=A.as(A.v("Files",m,m,m,m,m,u==null?m:u.X(t.k3),m,m,m,m),1,m)
t=n.aJ1(n.a.c)
r=n.a
q=r.f.z
if(q==null)r=m
else{p=r.c===0
r=r.e
if(p){o=r.rx
r=o==null?r.k3:o}else r=r.k3
r=q.aW(r,p?C.ah:C.ai)}q=x.p
r=A.a([s,C.bz,u,A.v(t,m,m,m,m,m,r,m,m,m,m)],q)
if(k){u=n.d?D.aCQ:C.TZ
t=n.a.e
s=t.rx
C.b.B(r,A.a([C.b2,A.a0(u,s==null?t.k3:s,m,m,16)],q))}l=A.a([A.cg(!1,v,!0,new A.M(C.fL,A.X(r,C.k,m,C.f,C.l,0,m),m),m,!0,!1,m,m,m,m,m,m,m,m,m,m,m,l,m,m,m,m,m,m,m)],q)
if(n.d)C.b.B(l,new A.P(w,new B.cyl(n),A.U(w).h("P<1,f>")))
return A.a_(l,C.w,C.f,C.l,0,C.m)}}
B.VH.prototype={
T(){return new B.aWd()}}
B.aWd.prototype={
a5(){var w=this
w.af()
w.d=""
w.e=w.a.c},
gbo0(){var w,v=this.d
v===$&&A.b()
if(v.length===0)return D.WV
w=x.bV
v=A.z(new A.al(D.WV,new B.cBL(v.toLowerCase()),w),w.h("D.E"))
return v},
u(d){var w,v,u,t,s,r=A.o(d),q=A.o(d),p=A.x(x.m7,x.oy)
for(w=this.gbo0(),v=w.length,u=0;u<w.length;w.length===v||(0,A.C)(w),++u){t=w[u]
J.ar(p.c4(0,t.b,new B.cBT()),t)}w=x.ap
s=A.z(new A.al(D.aQy,new B.cBU(p),w),w.h("D.E"))
return A.DO(new B.cBV(this,r.ax,q.ok,s,p),!1,0.75,0.92,0.4)}}
B.aSq.prototype={
u(d){var w=null,v=this.e.ax
v=v==null?w:v.Ci(this.d.b,C.D,1.1)
return new A.M(D.ay4,A.v(this.c,w,w,w,w,w,v,w,w,w,w),w)}}
B.apu.prototype={
aAQ(d,e){var w,v=this.c
if(v.length===0||v.toLowerCase()==="roboto")return e
try{v=A.b9j(v,e)
return v}catch(w){return e}},
u(d){var w,v,u,t=this,s=null,r=t.c,q=r.length===0
if(q)r="Default"
w=t.r
v=w.z
v=A.v(r,s,s,s,s,s,t.aAQ(0,v==null?s:v.bR(C.ai)),s,s,s,s)
w=w.Q
if(q){if(w==null)q=s
else{q=t.f
u=q.rx
q=w.X(u==null?q.k3:u)}q=A.v("Use the app-wide font",s,s,s,s,s,q,s,s,s,s)}else{if(w==null)q=s
else{q=t.f
u=q.rx
q=w.X(u==null?q.k3:u)}q=A.v("The quick brown fox jumps over the lazy dog",s,1,C.K,s,s,t.aAQ(0,q),s,s,s,s)}w=t.d?A.a0(C.e4,t.f.b,s,s,s):s
return A.h0(!1,F.RU,s,s,!0,s,s,s,s,!0,s,s,s,s,s,s,t.e,!1,s,s,s,s,s,q,s,s,v,s,s,w,s)}}
B.aDR.prototype={
u(d){var w=A.aG(d,C.P,x.J)
w.toString
return A.hh(null,null,new B.byk(this,A.o(d).ax,w),x.g,x.d)}}
B.am8.prototype={
T(){return new B.b6t()}}
B.b6t.prototype={
a5(){this.af()
if($.mL().as)$.at.x1$.push(new B.dh7(this))},
Ja(d,e){return this.bnh(d,e)},
bnh(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ja=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=e&&u.c!=null?2:4
break
case 2:w=d.c.a!==D.kT?5:6
break
case 5:t=u.c
t.toString
A.cf(t,"Backup successful!",null,A.cR(0,0,0,0,0,3),null,null,C.qu)
w=7
return A.c(A.hH(C.mC,null,x.H),$async$Ja)
case 7:case 6:w=3
break
case 4:if(!e&&u.c!=null&&d.c.a!==D.kT){t=u.c
t.toString
A.cf(t,"Backup failed or was interrupted.",null,A.cR(0,0,0,0,0,4),null,null,C.bo)}case 3:w=d.c.a===D.kT&&u.c!=null?8:9
break
case 8:d.A(0,new B.pU(D.dB))
w=10
return A.c(B.uh($.mL()),$async$Ja)
case 10:s=g
if(!((d.e.c&4)!==0||A.es.prototype.gjH.call(d))){d.A(0,new B.pU(s?D.iJ:D.kT))
d.A(0,D.oY)}if(!s&&u.c!=null){t=u.c
t.toString
A.cf(t,"Could not reconnect to Google Drive. Please try again.",null,null,null,null,C.bo)}case 9:return A.j(null,v)}})
return A.k($async$Ja,v)},
El(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$El=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=A.ab(r,!1,x.g)
r=$.mL()
if(!r.as){A.au("[SyncUI.BackupStatus]","No sync running, nothing to attach to")
w=1
break}A.au("[SyncUI.BackupStatus]","Re-attaching to in-progress sync")
s.A(0,new B.pU(D.dB))
s.A(0,new B.J3(r.Q))
q=s
w=4
return A.c(r.Dk(!1),$async$El)
case 4:w=3
return A.c(t.Ja(q,e),$async$El)
case 3:case 1:return A.j(u,v)}})
return A.k($async$El,v)},
Kq(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$Kq=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.c
q.toString
s=A.ab(q,!1,x.g)
q=$.mL()
w=q.as?3:4
break
case 3:w=5
return A.c(t.El(),$async$Kq)
case 5:w=1
break
case 4:A.au("[SyncUI.BackupStatus]","Starting fresh sync from user tap")
s.A(0,new B.pU(D.dB))
r=t.c
if(r!=null)A.cf(r,"Syncing with Google Drive\u2026",null,A.cR(0,0,0,0,0,2),D.Vo,null,C.aq)
p=s
w=7
return A.c(q.Dk(!1),$async$Kq)
case 7:w=6
return A.c(t.Ja(p,e),$async$Kq)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Kq,v)},
u(d){return A.hh(null,null,new B.dh6(this,A.o(d).ax,A.o(d).ok),x.g,x.d)},
P8(d,e,f,g,h){var w,v=null,u=g.z,t=u==null
if(t)w=v
else{w=d.rx
w=u.X(w==null?d.k3:w)}w=A.v(f,v,v,v,v,v,w,v,v,v,v)
return A.X(A.a([w,A.v(h,v,v,v,v,v,t?v:u.aW(d.k3,C.ai),v,v,v,v)],x.p),C.k,v,C.d8,C.l,0,v)},
ael(d){if(d<1024)return""+d+" B"
if(d<1048576)return C.d.aL(d/1024,1)+" KB"
return C.d.aL(d/1048576,1)+" MB"}}
B.aDZ.prototype={
u(d){var w,v,u,t,s=null,r=A.o(d).ax,q=r.p3
r=q==null?r.k2:q
q=A.a([D.azA],x.p)
for(w=[D.bPT,D.bPH,D.bPD,D.bPS],v=w.length,u=0;u<v;++u){t=w[u]
q.push(new A.n_(A.a0(t.a,s,s,s,s),A.v(t.b,s,s,s,s,s,s,s,s,s,s),s,D.aGB,s,s,s,s,s,s,s,s,!0,new B.bzM(d,t),s,!1,s,s,s,s,!1,s,s,s,s,s,s,s,s,!0,s,s))}return B.p4(q,r,C.F,s)}}
B.aK2.prototype={
awP(d,e,f,g){var w,v,u,t=null,s=d.length!==0?d:e,r=s.length!==0?C.e.a8(s,0,1).toUpperCase():"?",q=f.d
if(q==null)q=f.b
w=r.length!==0?r:"?"
v=g.e
if(v==null)v=t
else{u=f.e
v=v.aW(u==null?f.c:u,C.D)}return A.rK(q,t,A.v(w,t,t,t,t,t,v,t,t,t,t),t,t,t,t,t,38)},
u(d){return A.hh(null,null,new B.bTC(this),x.g,x.d)}}
B.acJ.prototype={
T(){return new B.aWx(A.a([],x.R))}}
B.aWx.prototype={
a5(){var w,v,u,t=this
t.af()
w=t.c
w.toString
w=A.ab(w,!1,x.g).c
v=w.a
u=v===D.dB||v===D.iK
t.e=u
if(u)t.r=w.p2},
l(){var w=this.f
if(w!=null)w.am(0)
this.aa()},
u(d){return E.ds0(new B.cEj(this),new B.cEk(),new B.cEl(this),x.g,x.d)}}
B.a6S.prototype={
u(d){var w,v,u,t,s,r,q=this,p=null,o=q.c,n=o.b
switch(n.a){case 2:w=q.d
v=A.a0(C.eX,w.b,p,p,16)
u=w.rx
if(u==null)u=w.k3
t=C.ah
break
case 1:w=q.d
v=new A.aq(16,16,new A.mO(16,w.b,p),p)
u=w.k3
t=C.D
break
case 0:w=q.d
s=w.rx
r=s==null
v=A.a0(F.FW,(r?w.k3:s).E(0.4),p,p,16)
u=(r?w.k3:s).E(0.5)
t=C.ah
break
default:t=p
u=t
v=u}w=q.e
s=w.Q
s=s==null?p:s.aW(u,t)
s=A.a([v,C.bz,A.as(A.v(o.a,p,p,p,p,p,s,p,p,p,p),1,p)],x.p)
o=o.c
if(o!=null&&n===C.jd){n=w.ax
s.push(A.v(o,p,p,p,p,p,n==null?p:n.a54(q.d.b,C.fm,C.D),p,p,p,p))}return new A.M(C.RB,A.X(s,C.k,p,C.f,C.l,0,p),p)}}
B.aJX.prototype={
aFf(d){var w=x.g
return this.c.n_(A.jj(new B.ZN(this.d,null),A.ab(d,!1,w),w),"Google Drive")},
u(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.ab(a1,!0,x.g).c,h=B.eDc(i),g=A.o(a1).ax,f=A.o(a1).ok,e=i.p4!==D.eW&&i.a!==D.fj,d=e&&i.a===D.dB,a0=d||i.a===D.fj
if(i.a===D.fj)w="Connecting to Google\u2026"
else if(d)w="Syncing your notes\u2026"
else{v=e?"Sync & backup enabled":"Sign in on the Google Drive page to sync and back up"
w=v}v=g.d
u=v==null
t=(u?g.b:v).E(0.3)
s=A.V(16)
r=g.b
q=r.E(0.2)
p=A.b7(r.E(0.4),2)
if(u)v=r
if(h==null){u=i.ch
if(!(u.length!==0)){u=i.CW
u=u.length!==0?u:"U"}u=C.e.a8(u,0,1)
o=g.e
u=A.v(u.toUpperCase(),j,j,j,j,j,A.bK(j,j,o==null?g.c:o,j,j,j,j,j,j,j,j,16,j,j,C.L,j,j,!0,j,j,j,j,j,j,j,j),j,j,j,j)}else u=j
p=A.Y(j,A.rK(v,h,u,j,j,j,j,j,24),C.j,j,j,new A.Z(j,j,p,j,j,j,C.ab),j,j,j,j,j,j,j,j)
if(e){v=i.ch
v=v.length!==0?v:"Google Drive Account"}else v="Not signed in"
u=f.x
v=A.v(v,j,2,C.K,j,j,u==null?j:u.bR(C.L),j,j,j,j)
u=e&&i.CW.length!==0?i.CW:w
o=f.Q
n=o==null
if(n)m=j
else{m=g.rx
m=o.X(m==null?g.k3:m)}l=x.p
m=A.a([v,C.dj,A.v(u,j,2,C.K,j,j,m,j,j,j,j)],l)
if(d&&i.CW.length!==0)m.push(A.v(w,j,j,j,j,j,n?j:o.X(r),j,j,j,j))
v=A.a([A.X(A.a([p,C.kc,A.as(A.a_(m,C.w,C.f,C.l,0,C.m),1,j)],l),C.k,j,C.f,C.l,0,j)],l)
if(a0)C.b.B(v,A.a([C.a2,A.duC(j,A.V(2),j,j,w,j,j)],l))
else if(!e)C.b.B(v,A.a([C.a2,new A.aq(1/0,j,A.aS(!1,!1,C.J,!0,j,j,D.xq,!1,j,"Set up Google Drive",j,!1,j,C.B,j,j,j,new B.bTi(k,a1),C.C,C.A,!1,j,j,j,C.G,j,C.aK),j)],l))
v=A.jx(new A.M(C.aO,A.a_(v,C.w,C.f,C.l,0,C.m),j),j,t,0,j,new A.cq(s,new A.aZ(q,1,C.O,-1)),j)
u=A.o(a1).ax
t=u.p3
u=t==null?u.k2:t
t=k.c
s=t.x
r=t.gmg()
q=t.x
p=t.gmg()
o=t.x
return A.ho(A.a([new A.M(C.mI,v,j),C.aw,B.p4(A.a([new B.mH(D.xq,"Google Drive",new B.bTj(k,a1),r==="Google Drive",s,j),new B.mH(C.t6,"Backups",new B.bTk(k),p==="Backups",q,j),new B.mH(D.aFz,"Storage usage",new B.bTl(k,e),t.gmg()==="Storage usage",o,j)],l),u,C.F,j)],l),j,j,C.bV,j,j,C.N,!1)}}
B.aJY.prototype={
u(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.o(d).ax,l=m.p3
m=l==null?m.k2:l
l=o.d
w=l.x
v=l.gmg()
u=l.x
t=l.gmg()
s=l.x
r=l.gmg()
q=l.x
p=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(C.pb,"Theme",new B.bTm(o,d),v==="Theme",w,n),new B.mH(D.aF1,"Fonts",new B.bTn(o),t==="Fonts",u,n),new B.mH(F.kZ,"Content",new B.bTo(o),r==="Content",s,n),new B.mH(D.aE5,"Thumbnails",new B.bTp(o),l.gmg()==="Thumbnails",q,n)],p),m,C.F,n)],p),n,n,C.bV,n,n,C.N,!1)}}
B.aK_.prototype={
u(d){var w,v,u,t,s=null,r=A.o(d).ax,q=r.p3
r=q==null?r.k2:q
q=this.d
w=q.x
v=q.gmg()
u=q.x
t=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(C.Fm,"Tags",new B.bTs(this),v==="Tags",w,s),new B.mH(C.xu,"Reminders",new B.bTt(this),q.gmg()==="Reminders",u,s)],t),r,C.F,s)],t),s,s,C.bV,s,s,C.N,!1)}}
B.mH.prototype={
u(d){var w,v,u,t=this,s=null,r=A.o(d).ax,q=A.o(d),p=t.f&&t.r
if(p){w=r.d
w=(w==null?r.b:w).E(0.4)}else{w=r.p3
if(w==null)w=r.k2}if(p)v=r.b
else{v=r.rx
if(v==null)v=r.k3}v=A.a0(t.c,v,s,s,22)
q=q.ok.z
if(q==null)q=s
else{u=p?C.L:C.D
q=q.aW(p?r.b:r.k3,u)}u=x.p
u=A.a([v,C.kc,A.as(A.a_(A.a([A.v(t.d,s,s,s,s,s,q,s,s,s,s)],u),C.w,C.f,C.q,0,C.m),1,s)],u)
if(p)u.push(A.a0(F.UH,r.b,s,s,14))
else if(!t.r){q=r.rx
u.push(A.a0(C.fl,(q==null?r.k3:q).E(0.5),s,s,20))}return new A.M(C.F,A.cd(!1,C.z,!0,C.bw,A.cg(!1,C.bw,!0,new A.M(C.kN,A.X(u,C.k,s,C.f,C.l,0,s),s),s,!0,!1,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,s),C.j,w,0,s,s,s,s,s,C.am),s)}}
B.aK0.prototype={
u(d){var w,v,u,t,s,r,q=this,p=null,o=A.o(d).ax,n=o.p3
o=n==null?o.k2:n
n=q.d
w=n.x
v=n.gmg()
u=n.x
t=n.gmg()
s=n.x
r=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(C.n1,"App lock",new B.bTu(q,d),v==="App lock",w,p),new B.mH(C.jO,"Recording",new B.bTv(q),t==="Recording",u,p),new B.mH(F.iM,"Sharing",new B.bTw(q),n.gmg()==="Sharing",s,p)],r),o,C.F,p)],r),p,p,C.bV,p,p,C.N,!1)}}
B.aK1.prototype={
u(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.o(d).ax,l=m.p3
m=l==null?m.k2:l
l=o.d
w=l.x
v=l.gmg()
u=l.x
t=l.gmg()
s=l.x
r=l.gmg()
q=l.x
p=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(D.UP,"Cleanup",new B.bTx(o),v==="Cleanup",w,n),new B.mH(D.aEz,"Data",new B.bTy(o,d),t==="Data",u,n),new B.mH(C.t6,"History",new B.bTz(o,d),r==="History",s,n),new B.mH(D.aDx,"Diagnostics",new B.bTA(o),l.gmg()==="Diagnostics",q,n)],p),m,C.F,n)],p),n,n,C.bV,n,n,C.N,!1)}}
B.aJW.prototype={
u(d){return D.aip}}
B.aMW.prototype={
u(d){var w
A.o(d)
w=A.V(12)
return A.jx(new A.M(C.aO,this.c,null),null,this.d,0,C.F,new A.cq(w,new A.aZ(this.e,1,C.O,-1)),null)}}
B.a8D.prototype={
T(){return new B.aRN()}}
B.aRN.prototype={
a5(){var w,v=this
v.af()
w=v.c
w.toString
w=A.ab(w,!1,x.b).a
v.d=w.fy
v.e=w.go},
u(d){var w,v,u,t,s=this,r=null,q=A.ab(d,!1,x.b),p=A.o(d)
A.aG(d,C.P,x.J).toString
w=A.fD(r,r,r,!0,!0,r,r,1,r,r,r,!1,r,!1,r,r,r,r,!0,r,r,r,r,r,A.v("Recording",r,r,r,r,r,r,r,r,r,r),r,r,r,1,r,!0)
v=A.o(d).ax
u=v.p3
v=u==null?v.k2:u
u=x.p
t=A.a([A.le(!1,F.FV,"Record in background",new B.cgu(s,q),r,s.d)],u)
if(s.d){p=p.ok.w
C.b.B(t,A.a([new A.M(D.axu,A.a_(A.a([A.v("Stop after",r,r,r,r,r,p==null?r:p.bR(C.D),r,r,r,r),C.a2,A.Bx(C.tZ,!0,r,new B.cgv(s,q),D.aPv,s.e,C.j4,x.S)],u),C.w,C.f,C.l,0,C.m),r)],u))}return A.wH(w,A.uV(A.ho(A.a([B.p4(t,v,C.F,r)],u),r,r,C.aO,r,r,C.N,!1)))}}
B.a9W.prototype={
T(){return new B.aST()}}
B.aST.prototype={
a5(){var w,v=this
v.af()
w=v.c
w.toString
w=A.ab(w,!1,x.b).a
v.d=w.id
v.e=w.k1
v.f=w.k2
v.r=w.k3
v.w=w.k4},
u(d){var w,v,u,t,s,r=this,q=null,p=A.o(d)
A.aG(d,C.P,x.J).toString
w=A.fD(q,q,q,!0,!0,q,q,1,q,q,q,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,A.v("Content",q,q,q,q,q,q,q,q,q,q),q,q,q,1,q,!0)
v=x.p
u=A.q_(A.a([A.le(!1,D.TM,"Full creation menu",new B.ckt(r,d),q,r.w)],v),q)
t=A.a([],v)
s=r.e
if(s)t.push(A.le(!1,D.aCS,"Allow entry color override",new B.cku(r,d),q,r.f))
t.push(A.le(!1,F.Un,"Inherit diary color",new B.ckv(r,d),q,r.e))
t.push(A.le(!1,D.aDj,"Newest first",new B.ckw(r,d),q,r.r))
p=p.ok.w
p=A.v("Page transition",q,q,q,q,q,p==null?q:p.bR(C.D),q,q,q,q)
s=x.aJ
s=A.z(new A.P(D.aSU,new B.ckx(),s),s.h("ad.E"))
t.push(new A.M(D.DT,A.a_(A.a([p,C.a2,A.Bx(C.q5,!1,q,new B.cky(r,d),s,r.d,C.j4,x.N)],v),C.w,C.f,C.l,0,C.m),q))
return A.wH(w,A.uV(A.ho(A.a([u,C.a2,A.q_(t,"Diary")],v),q,q,C.aO,q,q,C.N,!1)))}}
B.aB7.prototype={
ET(d){return this.bBx(d)},
bBx(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ET=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g={}
f=A.ab(d,!1,x.W)
g.a=null
t=4
k={}
w=7
return A.c(B.abK(f),$async$ET)
case 7:q=a1
if(d.e==null){r=[1]
w=5
break}j=q.a
w=8
return A.c(E.bsF(d,E.bsZ(q.b,j),"Export all data"),$async$ET)
case 8:p=a1
if(p==null||d.e==null){r=[1]
w=5
break}o=d.aF(x.q).f
A.mP(o,"Export started...",null,null,null,null,C.aq)
k.a=k.b=null
w=9
return A.c(E.GR(d,new B.blp(k,g,o,q,p),"Exporting all data",x.H),$async$ET)
case 9:j=k.a
if(j==null||j.b===C.qq){j=g.a
j=(j==null?null:j.c)==null}else j=!1
if(j){r=[1]
w=5
break}if(d.e==null){r=[1]
w=5
break}k=k.b
n=k.e.length
j=g.a
m=(j==null?null:j.c)!=null?" Saved to Downloads folder ("+A.r(j.c)+").":""
k=k.d
j=A.r(m)
i=n>0?" Missing media files: "+A.r(n)+".":""
A.mP(o,"Export ready: "+k.a+" notes, "+k.b+" diaries, "+k.c+" events, "+k.d+" habits."+j+i,null,null,null,null,C.aq)
r.push(6)
w=5
break
case 4:t=3
e=s.pop()
l=A.a2(e)
if(d.e==null){r=[1]
w=5
break}A.cf(d,"Export failed: "+A.r(l),null,null,null,null,C.bo)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
g=g.a
k=g==null
j=k?null:g.a
w=10
return A.c(E.AU(j,k?null:g.b),$async$ET)
case 10:w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ET,v)},
md(d){return this.bCz(d)},
bCz(c2){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$md=A.h(function(c3,c4){if(c3===1){s.push(c4)
w=t}for(;;)switch(w){case 0:b7={}
b8=x.N
w=3
return A.c(A.e2(null,new B.blr(),null,null,c2,!0,!0,!1,null,null,!1,!1,b8),$async$md)
case 3:b9=c4
if(b9==null||c2.e==null){w=1
break}A.au("[AppSettings]","import source selected: "+b9)
p=null
o=A.a([],x.cW)
b7.a=null
w=b9==="zip"?4:5
break
case 4:$.rI=$.lP=!0
n=null
t=6
w=9
return A.c($.aD6.co().VX(!1,A.a(["zip"],x.s),C.Te,!0,!0),$async$md)
case 9:n=c4
r.push(8)
w=7
break
case 6:r=[2]
case 7:t=2
$.rI=!1
w=r.pop()
break
case 8:a5=n
a6=a5==null?null:J.Xb(a5.a)
a5=a6==null
a7=a5?null:a6.a
a8=a5?null:a6.c
a9=a5?null:a6.d
A.au("[AppSettings]","zip picker completed \u2014 hasPath:"+(a7!=null)+" hasBytes:"+(a8!=null)+" hasStream:"+(a9!=null))
a5=!a5
if(a5&&c2.e!=null)b7.a=q.aIt(c2,"Loading zip file...")
w=a5?10:11
break
case 10:b0=a6.c
w=b0!=null&&!C.p.gab(b0)?12:14
break
case 12:p=b0
w=13
break
case 14:m=a6.d
w=m!=null?15:16
break
case 15:l=A.a([],x.t)
a5=new A.ve(A.he(m,"stream",x.K),x.lj)
t=17
case 20:w=22
return A.c(a5.p(),$async$md)
case 22:if(!c4){w=21
break}k=a5.gH(0)
J.me(l,k)
w=20
break
case 21:r.push(19)
w=18
break
case 17:r=[2]
case 18:t=2
w=23
return A.c(a5.am(0),$async$md)
case 23:w=r.pop()
break
case 19:if(J.aD(l)!==0)p=new Uint8Array(A.br(l))
case 16:case 13:w=p==null||p.length===0?24:25
break
case 24:if(c2.e!=null)A.cf(c2,"Unable to read the selected zip file on web. Please try again.",null,null,null,null,C.bo)
b8=b7.a
w=b8!=null?26:27
break
case 26:w=28
return A.c(b8.c.$0(),$async$md)
case 28:case 27:w=1
break
case 25:A.au("[AppSettings]","web: zip loaded into memory \u2014 "+p.length+" bytes")
case 11:case 5:A.au("[AppSettings]","picker result \u2014 selectedPath: null, hasWebBytes: "+(p!=null))
w=!(p!=null&&!C.p.gab(p))||c2.e==null?29:30
break
case 29:if(c2.e!=null)A.cf(c2,"No valid import source selected. Please pick an export zip or folder.",null,null,null,null,C.aq)
b8=b7.a
w=b8!=null?31:32
break
case 31:w=33
return A.c(b8.c.$0(),$async$md)
case 33:case 32:w=1
break
case 30:if(c2.e==null){w=1
break}a5=x.W
j=A.ab(c2,!1,a5)
t=35
i=c2.aF(x.q).f
a7=b7.a
if(a7!=null)a7.a.$2("Scanning import package...",null)
else b7.a=q.aIt(c2,"Scanning import package...")
a7=p
a7.toString
w=38
return A.c(B.dun(j,a7),$async$md)
case 38:h=c4
w=39
return A.c(b7.a.c.$0(),$async$md)
case 39:b7.a=null
a7=x.H
w=40
return A.c(A.hH(C.z,null,a7),$async$md)
case 40:if(c2.e==null){r=[1]
w=36
break}if(!h.a){g=h.f.length!==0?C.b.gP(h.f):"Unknown import source issue."
A.mP(i,"Import preview failed: "+A.r(g),null,null,null,null,C.bo)
r=[1]
w=36
break}w=41
return A.c(q.aiI(c2,h),$async$md)
case 41:f=c4
if(f==null||c2.e==null){r=[1]
w=36
break}w=42
return A.c(A.hH(C.z,null,a7),$async$md)
case 42:if(c2.e==null){r=[1]
w=36
break}b7.a=q.aIu(c2,"Importing data...",0,h.b)
e=h.b.gaWd(0)
A.au("[AppSettings]","calling ImportService on web-bytes, strategy: "+f.a.k(0))
a7=p
a7.toString
w=43
return A.c(B.bDs(f.a,f.b,f.d,j,new B.bls(b7,e),f.c,a7),$async$md)
case 43:d=c4
a7=d.a
a8=d.a
a9=d.a
b1=d.a
b2=d.b
b3=d.d.length
b4=d.d.length!==0?" first: "+C.b.gP(d.d):""
A.au("[AppSettings]","ImportService returned \u2014 notes:"+a7.a+" diaries:"+a8.b+" events:"+a9.c+" habits:"+b1.d+" skipped:"+b2+" errors:"+b3+b4)
b7.a.a.$2("Refreshing imported data...",1)
if(c2.e==null){r=[1]
w=36
break}w=44
return A.c(A.ab(c2,!1,a5).a.pM(),$async$md)
case 44:b7.a.b.$1(d)
b7.a=null
r.push(37)
w=36
break
case 35:t=34
c0=s.pop()
a0=A.a2(c0)
a1=A.ba(c0)
A.au("[AppSettings]","import EXCEPTION: "+A.r(a0)+"\n"+A.r(a1))
a5=b7.a
w=a5!=null?45:46
break
case 45:w=47
return A.c(a5.c.$0(),$async$md)
case 47:case 46:if(c2.e==null){r=[1]
w=36
break}A.cf(c2,"Import failed: "+A.r(a0),null,null,null,null,C.bo)
r.push(37)
w=36
break
case 34:r=[2]
case 36:t=2
a2=A.aI(b8)
b8=o,a5=b8.length,b6=0
case 48:if(!(b6<b8.length)){w=50
break}a3=b8[b6]
if(!J.ar(a2,a3.a)){w=49
break}w=51
return A.c(a3.i4(),$async$md)
case 51:if(!c4){w=49
break}t=53
w=56
return A.c(J.X9(a3),$async$md)
case 56:t=2
w=55
break
case 53:t=52
c1=s.pop()
a4=A.a2(c1)
A.au("[AppSettings]","cleanup warning: failed to delete temp import file "+a3.a+" \u2014 "+A.r(a4))
w=55
break
case 52:w=2
break
case 55:case 49:b8.length===a5||(0,A.C)(b8),++b6
w=48
break
case 50:w=r.pop()
break
case 37:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$md,v)},
aiI(d,e){return this.bOO(d,e)},
bOO(d,e){var w=0,v=A.l(x.jf),u
var $async$aiI=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=A.e2(null,new B.blu(e),null,null,d,!0,!0,!0,null,null,!1,!0,x.lN)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aiI,v)},
aIu(d,e,f,g){var w=null,v={},u=$.aJ(),t=new A.ck(e,u,x.di),s=x.n,r=new A.ck(w,u,s),q=new A.ck(w,u,s),p=new A.ck(f,u,x.lF),o=new A.ck(w,u,x.eU),n=new A.ck(w,u,x.h9)
v.a=!0
A.e2(w,new B.blv(t,r,q,p,o,n,g),w,w,d,!1,!1,!1,w,w,!0,!1,x.H).f9(new B.blw(v,t,r,q,p,o,n))
return new B.bDj(new B.blx(v,t,r,q,p,o),new B.bly(v,n),new B.blz(v,d))},
aIt(d,e){return this.aIu(d,e,null,null)},
JJ(d){return this.bAp(d)},
bAp(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$JJ=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=5
return A.c(A.dO(null,null,!0,null,new B.bln(),d,null,!0,!0,x.y),$async$JJ)
case 5:w=a0===!0&&d.e!=null?3:4
break
case 3:t=7
r=!0
m=$.hS()
w=10
return A.c(m.D1(),$async$JJ)
case 10:q=a0
l=J.cG(q,new B.blo())
k=A.z(l,l.$ti.h("D.E"))
p=k
r=J.aD(p)===0
l=p,j=l.length,i=0
case 11:if(!(i<l.length)){w=13
break}o=l[i]
w=14
return A.c(m.hn(o),$async$JJ)
case 14:case 12:l.length===j||(0,A.C)(l),++i
w=11
break
case 13:if(d.e==null){w=1
break}if(r){A.cf(d,"Thumbnails cache is already empty",null,null,null,null,C.aq)
w=1
break}m=$.ke.dy$
m===$&&A.b()
m.a_(0)
m=$.ke.dy$
m===$&&A.b()
m.aNF()
A.cf(d,"Thumbnails cache cleared",null,null,null,null,C.aq)
try{J.ar(A.ab(d,!1,x.g),D.F1)}catch(f){}t=2
w=9
break
case 7:t=6
g=s.pop()
n=A.a2(g)
if(d.e!=null)A.cf(d,"Failed to clear cache: "+A.r(n),null,null,null,null,C.bo)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$JJ,v)},
u(d){var w,v,u,t,s=null,r=A.o(d),q=x.J
A.aG(d,C.P,q).toString
w=A.fD(s,s,s,!0,!0,s,s,1,s,s,s,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,A.v("Data",s,s,s,s,s,s,s,s,s,s),s,s,s,1,s,!0)
v=A.o(d).ax
u=v.p3
v=u==null?v.k2:u
r=r.ax.b
u=A.a0(C.xx,r,s,s,s)
A.aG(d,C.P,q).toString
u=A.h0(!1,D.oF,s,s,!0,s,s,s,s,!0,s,u,s,s,s,s,new B.blA(this,d),!1,s,s,s,s,s,s,s,s,A.v("Import",s,s,s,s,s,s,s,s,s,s),s,s,s,s)
t=A.a0(F.G3,r,s,s,s)
A.aG(d,C.P,q).toString
q=x.p
return A.wH(w,A.uV(A.ho(A.a([B.p4(A.a([u,A.h0(!1,D.oF,s,s,!0,s,s,s,s,!0,s,t,s,s,s,s,new B.blB(this,d),!1,s,s,s,s,s,s,s,s,A.v("Export all",s,s,s,s,s,s,s,s,s,s),s,s,s,s),A.h0(!1,D.oF,s,s,!0,s,s,s,s,!0,s,A.a0(F.pc,r,s,s,s),s,s,s,s,new B.blC(d),!1,s,s,s,s,s,s,s,s,D.c26,s,s,s,s),A.h0(!1,D.oF,s,s,!0,s,s,s,s,!0,s,A.a0(D.UP,r,s,s,s),s,s,s,s,new B.blD(this,d),!1,s,s,s,s,s,s,s,s,D.c2w,s,s,s,s)],q),v,C.F,s)],q),s,s,C.aO,s,s,C.N,!1)))}}
B.Zs.prototype={
u(d){var w,v,u,t,s,r=null,q=A.fD(r,r,r,!0,!0,r,r,1,r,r,r,!1,r,!1,r,r,r,r,!0,r,r,r,r,r,D.c1j,r,r,r,1,r,!0),p=x.p,o=A.a([],p)
for(w=D.a2A.gfC(D.a2A),w=w.gY(w);w.p();){v=w.gH(w)
u=v.a
t=A.a([],p)
for(v=J.am(v.b);v.p();){s=v.gH(v)
t.push(new A.n1(new A.n_(r,A.v(s.b,r,r,r,r,r,r,r,r,r,r),r,D.aI7,r,r,r,r,r,r,r,r,!0,new B.btu(d,s),r,!1,r,r,r,r,!1,r,r,r,r,r,r,r,r,!0,r,r),C.cL,!1,0,r,r,r,r,r,!0,C.j,C.z,r,r))}C.b.B(o,A.a([A.q_(t,u),C.a2],p))}return A.eP(q,r,A.dJ(!0,A.uV(A.ho(o,r,r,C.aO,r,r,C.N,!1)),!0,!1,C.F,!0,!0),r,!1,!1,r,r,r)}}
B.acl.prototype={
T(){return new B.aWe()}}
B.aWe.prototype={
a5(){var w,v,u=this
u.af()
w=u.c
w.toString
w=A.ab(w,!1,x.b).a
u.d=w.p3
u.e=w.p4
u.f=w.R8
u.r=w.RG
u.w=w.rx
v=u.x=w.e
if(v<=0||v>3){u.x=1
w.X5(1)}},
Q_(d,e,f,g,h){var w,v,u,t,s,r=null,q=A.o(d).ok,p=A.o(d).ax,o=e.length===0
if(!o)w=e
else w=f!=null&&f.length!==0?f+" (App-wide)":"Default"
v=A.v(g,r,r,r,r,r,r,r,r,r,r)
u=q.z
if(u==null)o=r
else{o=o?r:e
o=u.am7(p.b,o)}o=A.v(w,r,r,r,r,r,o,r,r,r,r)
u=p.d
u=(u==null?p.b:u).E(0.5)
t=A.V(16)
s=q.at
return A.h0(!1,D.oF,r,r,!0,r,r,r,r,!0,r,r,r,r,r,r,new B.cBX(this,d,e,g,h),!1,r,r,r,r,r,o,r,r,v,r,r,A.Y(r,A.v("Change",r,r,r,r,r,s==null?r:s.aW(p.b,C.L),r,r,r,r),C.j,r,r,new A.Z(u,r,r,t,r,r,C.o),r,r,r,r,C.kM,r,r,r),r)},
u(d){var w,v,u,t=this,s=null,r=A.ab(d,!1,x.b),q=A.o(d)
A.aG(d,C.P,x.J).toString
w=A.v("Fonts",s,s,s,s,s,s,s,s,s,s)
v=x.p
w=A.fD(A.a([A.bk(s,s,s,A.a0(F.xD,q.ax.fy,s,s,s),s,s,s,s,new B.cC_(t,r),s,s,s,"Reset all fonts",s)],v),s,s,!0,!0,s,s,1,s,s,s,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,w,s,s,s,1,s,!0)
q=A.o(d).ax
u=q.p3
q=u==null?q.k2:u
return A.wH(w,A.uV(A.ho(A.a([B.p4(A.a([D.aJP,new A.M(D.wB,A.duJ(A.Bx(C.q5,!1,s,new B.cC0(t,r),D.aK9,t.x,C.j4,x.i)),s),t.Q_(d,t.d,s,"Default font",new B.cC1(t,r)),t.Q_(d,t.e,t.d,"Diary",new B.cC2(t,r)),t.Q_(d,t.f,t.d,"Event",new B.cC3(t,r)),t.Q_(d,t.r,t.d,"Habit",new B.cC4(t,r)),t.Q_(d,t.w,t.d,"Notes",new B.cC5(t,r))],v),q,C.F,s)],v),s,s,C.aO,s,s,C.N,!1)))}}
B.aEh.prototype={
u(d){var w=null,v=A.o(d),u=A.o(d)
A.aG(d,C.P,x.J).toString
return A.wH(A.fD(w,w,w,!0,!0,w,w,1,w,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,A.v("History",w,w,w,w,w,w,w,w,w,w),w,w,w,1,w,!0),A.uV(A.hh(w,w,new B.bBo(this,v.ax,u.ok),x.g,x.d)))},
t9(d,e,f,g){var w,v,u,t,s,r=null,q=f.RG
q=(q==null?f.k2:q).E(0.2)
w=A.V(8)
v=g.y
if(v==null)v=r
else{u=f.rx
v=v.X(u==null?f.k3:u)}v=A.v(d,r,r,r,r,r,v,r,r,r,r)
u=f.d
u=(u==null?f.b:u).E(0.5)
t=A.V(12)
s=g.z
return A.Y(r,A.X(A.a([v,A.Y(r,A.v(e,r,r,r,r,r,s==null?r:s.aW(f.b,C.D),r,r,r,r),C.j,r,r,new A.Z(u,r,r,t,r,r,C.o),r,r,r,r,C.mI,r,r,r)],x.p),C.k,r,C.d8,C.l,0,r),C.j,r,r,new A.Z(q,r,r,w,r,r,C.o),r,r,r,r,C.dZ,r,r,r)}}
B.adn.prototype={}
B.QT.prototype={
T(){return new B.aXh(D.W2)}}
B.aXh.prototype={
a5(){var w,v,u,t,s=this
s.af()
A.AV(s,D.Ta)
w=A.aI(x.N)
for(v=s.a.c.e,u=v.length,t=0;t<v.length;v.length===u||(0,A.C)(v),++t)w.A(0,v[t].b)
s.r=w},
u(d){var w=A.o(d),v=A.o(d),u=this.a.c
return A.dp(new B.cJP(this,w.ax,v.ok,u,u.d>0,A.ax(d,C.cr,x.w).w.r.d))},
aiW(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=A.o(d).ax,n=A.o(d).ok,m=this.d===h
if(m){w=o.d
w=(w==null?o.b:w).E(0.6)}else w=o.k2
v=A.V(8)
if(m)u=o.b
else{u=o.to
if(u==null){u=o.C
if(u==null)u=o.k3}}u=A.b7(u,m?1.5:1)
if(m)t=o.b
else{t=o.rx
if(t==null)t=o.k3}t=A.a0(e,t,p,p,18)
s=n.z
if(s==null)s=p
else{r=m?C.L:C.ah
s=s.aW(m?o.b:o.k3,r)}s=A.v(f,p,p,p,p,p,s,p,p,p,p)
r=n.Q
if(r==null)r=p
else{q=o.rx
r=r.X(q==null?o.k3:q)}q=x.p
q=A.a([t,C.bz,A.as(A.a_(A.a([s,A.v(g,p,p,p,p,p,r,p,p,p,p)],q),C.w,C.f,C.l,0,C.m),1,p)],q)
if(m)q.push(A.a0(C.eX,o.b,p,p,18))
return A.cc(p,A.er(p,A.X(q,C.k,p,C.f,C.l,0,p),C.j,p,p,C.Y,new A.Z(w,p,u,v,p,p,C.o),C.cM,p,p,C.oB,C.iF,p),C.v,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new B.cJG(this,h),p,p,p,p,p,p,!1,C.a9)}}
B.bDj.prototype={}
B.QU.prototype={
T(){return new B.aXi(null,null)}}
B.aXi.prototype={
a5(){var w,v=this
v.af()
w=A.bQ(null,C.Rm,0,null,1,null,v)
A.ahE(w,!1)
v.d!==$&&A.aP()
v.d=w},
l(){var w=this.d
w===$&&A.b()
w.l()
this.b9v()},
u(d){var w=null,v=A.o(d),u=A.o(d)
return new A.aq(1/0,w,A.dJ(!0,A.d9(new A.fp(this.a.w,new B.cJY(this,v.ok,u.ax),w,w,x.mb),w,C.v,w,D.ayl,w,w,w,!1,C.N),!0,!1,C.F,!0,!0),w)},
bfk(d,e,f,g){var w,v,u,t,s,r,q,p,o=null,n=e.d,m=n.length!==0||e.b>0,l=m?C.jP:F.kW
l=A.a0(l,m?g.fy:g.b,o,o,48)
w=m?"Import Completed with Issues":"Import Successful"
v=f.r
w=A.v(w,o,o,o,o,o,v==null?o:v.bR(C.L),C.ak,o,o,o)
v=e.a
u=g.RG
if(u==null)u=g.k2
u=B.xl(d,"Notes",v.a,u,g.k3,o)
t=g.cy
if(t==null){t=g.CW
if(t==null)t=g.y}s=g.db
if(s==null){s=g.cx
if(s==null)s=g.z}s=B.xl(d,"Diaries",v.b,t,s,o)
t=g.Q
if(t==null)t=g.y
r=g.as
if(r==null)r=g.z
r=B.xl(d,"Events",v.c,t,r,o)
t=g.d
if(t==null)t=g.b
q=g.e
if(q==null)q=g.c
p=x.p
q=A.a([l,C.a2,w,C.bj,A.ia(C.qT,A.a([u,s,r,B.xl(d,"Habits",v.d,t,q,o)],p),C.bC,C.a5,8,8)],p)
if(m){l=g.id
if(l==null)l=g.fy
w=A.V(12)
v=A.a([],p)
u=e.b
t=u>0
if(t){s=f.Q
if(s==null)s=o
else{r=g.k1
s=s.aW(r==null?g.go:r,C.D)}v.push(A.v(""+u+" items skipped (conflicts).",o,o,o,o,o,s,o,o,o,o))}if(n.length!==0){u=A.a([],p)
if(t)u.push(C.T)
t=f.Q
if(t==null)t=o
else{s=g.k1
t=t.aW(s==null?g.go:s,C.D)}u.push(A.v("Errors encountered:",o,o,o,o,o,t,o,o,o,o))
u.push(C.aC)
C.b.B(u,new A.P(n,new B.cJQ(f,g),A.U(n).h("P<1,f>")))
C.b.B(v,u)}C.b.B(q,A.a([C.bj,A.Y(o,A.d9(A.a_(v,C.w,C.f,C.l,0,C.m),o,C.v,o,o,o,o,o,!1,C.N),C.j,o,D.al_,new A.Z(l,o,o,w,o,o,C.o),o,o,o,o,C.bV,o,o,o)],p))}q.push(C.hF)
q.push(A.dGw(D.c31,new B.cJR(d),A.aCi(o,o,g.b,o,o,o,o,o,o,g.c,o,C.Ag,o,o,o,o,o,o,o,o)))
return A.a_(q,C.al,C.f,C.q,0,C.m)}}
B.a6D.prototype={
u(d){return A.dp(new B.da5(this))}}
B.avJ.prototype={
l(){var w=this,v=w.av$
if(v!=null)v.U(0,w.gd7())
w.av$=null
w.aa()},
bI(){this.c6()
this.c2()
this.d8()}}
B.adp.prototype={
bvE(d){var w,v,u,t=x.N
if(d===!0){t=A.aI(t)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.C)(w),++u)t.A(0,w[u].b)
this.e.$1(t)}else this.e.$1(A.aI(t))},
af1(d,e,f){var w,v,u,t,s,r,q,p,o,n={}
if(f)d.A(0,e)
else d.L(0,e)
w=this.c
v=A.U(w)
u=v.h("eV<1,jS?>")
t=new A.eV(w,u)
s=t.eu(t,new B.bDk(e),new B.bDl())
if(s==null)return
if(s.a==="folder"){v=v.h("al<1>")
r=A.z(new A.al(w,new B.bDm(e),v),v.h("D.E"))
for(v=r.length,q=0;q<r.length;r.length===v||(0,A.C)(r),++q){t=r[q].b
if(f?!d.n(0,t):d.n(0,t))this.af1(d,t,f)}}v=n.a=s.x
for(;v!=null;v=o){v=new A.eV(w,u)
p=v.eu(v,new B.bDn(n),new B.bDo())
if(p==null)break
if(f)d.A(0,p.b)
else if(!C.b.bW(w,new B.bDp(p,d)))d.L(0,p.b)
o=p.x
n.a=o}},
bvF(d,e){var w,v=this,u=A.i4(v.d,x.N),t=v.c,s=e===!0
for(w=C.b.gY(t),t=new A.hL(w,new B.bDq(d),A.U(t).h("hL<1>"));t.p();)v.af1(u,w.gH(0).b,s)
v.e.$1(u)},
bvH(d,e){var w=A.i4(this.d,x.N)
this.af1(w,d,e===!0)
this.e.$1(w)},
u(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.o(a0).ax,g=A.o(a0).ok,f=j.c,e=f.length,d=e!==0&&j.d.a===e
e=j.d
w=e.a===0
v=x.U
u=A.ac(["note",A.a([],v),"diary",A.a([],v),"event",A.a([],v),"habit",A.a([],v),"folder",A.a([],v)],x.N,x.d4)
for(v=f.length,t=0;t<f.length;f.length===v||(0,A.C)(f),++t){s=f[t]
r=u.i(0,s.a)
if(r!=null)J.ar(r,s)}v=h.d
v=(v==null?h.b:v).E(0.4)
r=A.V(12)
q=A.b7(h.b.E(0.3),1)
if(d)p=!0
else p=w?!1:i
p=A.O6(i,!1,i,i,i,!1,i,i,j.gbvD(),i,i,i,i,i,!0,p,i)
o=e.a
f=f.length
n=g.x
if(n==null)n=i
else{m=h.e
n=n.aW(m==null?h.c:m,C.L)}m=x.p
n=A.a([p,C.R,A.as(A.v("Select All ("+o+" / "+f+" selected)",i,i,i,i,i,n,i,i,i,i),1,i)],m)
if(w){f=h.id
if(f==null)f=h.fy
p=A.V(6)
o=g.ax
if(o==null)o=i
else{l=h.k1
o=o.aW(l==null?h.go:l,C.D)}n.push(A.Y(i,A.v("Select items",i,i,i,i,i,o,i,i,i,i),C.j,i,i,new A.Z(f,i,i,p,i,i,C.o),i,i,i,i,C.dL,i,i,i))}f=A.a([A.Y(i,A.X(n,C.k,i,C.f,C.l,0,i),C.j,i,i,new A.Z(v,i,q,r,i,i,C.o),i,i,i,i,C.iF,i,i,i),C.aw],m)
for(v=new A.d6(u,A.A(u).h("d6<1,2>")).gY(0),r=j.gbvG();v.p();){k=v.d
q=k.b
if(J.cF(q))f.push(new B.aSr(k.a,q,e,new B.bDr(j,k),r,i))}return A.a_(f,C.w,C.f,C.l,0,C.m)}}
B.aSr.prototype={
gbvB(){var w=this.c
switch(w){case"note":return"Notes"
case"diary":return"Diaries"
case"event":return"Events"
case"habit":return"Habits"
case"folder":return"Folders"
default:return w.toUpperCase()}},
gbvA(){switch(this.c){case"note":return F.FR
case"diary":return C.iL
case"event":return C.jM
case"habit":return F.V9
case"folder":return C.hk
default:return D.aFf}},
bvC(){var w,v,u,t,s,r,q,p,o=this
if(o.c!=="folder"){w=J.cl(o.d,new B.cjk(),x.jw)
w=A.z(w,w.$ti.h("ad.E"))
return w}v=A.a([],x.mC)
w=x.N
u=A.aI(w)
t=o.d
s=J.cD(t)
r=new B.cjo(o,u,v)
w=s.i_(t,new B.cjl(s.eX(t,new B.cjm(),w).hG(0)))
q=A.z(w,w.$ti.h("D.E"))
C.b.cK(q,new B.cjn())
for(w=q.length,p=0;p<q.length;q.length===w||(0,A.C)(q),++p)r.$2(q[p],0)
for(w=s.gY(t);w.p();){t=w.gH(w)
if(!u.n(0,t.b))r.$2(t,0)}return v},
u(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.o(a0).ax,d=A.o(a0).ok
for(w=g.d,v=J.cD(w),u=v.gY(w),t=g.e,s=0;u.p();)if(t.n(0,u.gH(u).b))++s
u=v.gt(w)
r=e.p3
if(r==null)r=e.k2
q=A.V(12)
p=e.to
if(p==null){p=e.C
if(p==null)p=e.k3}p=A.b7(p.E(0.6),1)
o=A.o(a0).Tr(C.r)
if(s===u)u=!0
else u=s===0?!1:f
u=A.O6(f,!1,f,f,f,!1,f,f,g.f,f,f,f,f,f,!0,u,f)
n=A.a0(g.gbvA(),e.b,f,f,18)
m=g.gbvB()
l=d.w
m=A.v(m,f,f,f,f,f,l==null?f:l.bR(C.D),f,f,f,f)
l=e.Q
if(l==null)l=e.y
k=A.V(10)
w=v.gt(w)
v=d.ax
if(v==null)v=f
else{j=e.as
v=v.aW(j==null?e.z:j,C.L)}j=x.p
k=A.X(A.a([n,C.R,m,C.cI,A.Y(f,A.v(""+s+" / "+w,f,f,f,f,f,v,f,f,f,f),C.j,f,f,new A.Z(l,f,f,k,f,f,C.o),f,f,f,f,C.oJ,f,f,f)],j),C.k,f,C.f,C.l,0,f)
j=A.a([C.eB,C.aC],j)
for(w=g.bvC(),v=w.length,i=0;i<w.length;w.length===v||(0,A.C)(w),++i){h=w[i]
n=h.b
j.push(new B.aXH(n,h.a,t.n(0,n.b),new B.cjr(g,h),f))}return A.Y(f,new A.fM(o,A.II(f,j,C.wG,f,f,!0,u,f,f,f,C.bP,k),f),C.j,f,f,new A.Z(r,f,p,q,f,f,C.o),f,f,f,C.rI,f,f,f,f)}}
B.aXH.prototype={
u(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.o(d).ax,l=A.o(d).ok,k=A.V(8),j=x.p,i=A.a([],j),h=o.d
if(h>0){w=m.to
if(w==null){w=m.C
if(w==null)w=m.k3}C.b.B(i,A.a([new A.aq(h*16,n,n,n),A.a0(F.G_,w,n,n,16),C.b2],j))}h=o.e
i.push(A.O6(n,!1,n,n,n,!1,C.f2,n,o.f,n,n,n,n,n,!1,h,n))
i.push(C.R)
w=o.c
v=w.c
if(v.length===0)v="(Untitled)"
u=l.z
if(u==null)h=n
else{t=h?n:C.ed
if(h)h=m.k3
else{h=m.rx
if(h==null)h=m.k3}t=u.amj(h,t,C.D)
h=t}h=A.a([A.as(A.v(v,n,1,C.K,n,n,h,n,n,n,n),1,n)],j)
if(w.f){v=m.id
if(v==null)v=m.fy
u=A.V(4)
t=B.dR9(l)
if(t==null)t=n
else{s=m.k1
t=t.ro(s==null?m.go:s,9,C.L)}C.b.B(h,A.a([C.aL,A.Y(n,A.v("Exists",n,n,n,n,n,t,n,n,n,n),C.j,n,n,new A.Z(v,n,n,u,n,n,C.o),n,n,n,n,C.eT,n,n,n)],j))}v=w.e
if(v>0){u=m.cy
if(u==null){u=m.CW
if(u==null)u=m.y}t=A.V(4)
s=m.db
r=s==null
if(r){q=m.cx
if(q==null)q=m.z}else q=s
q=A.a0(F.UI,q,n,n,10)
p=B.dR9(l)
if(p==null)s=n
else{if(r){s=m.cx
if(s==null)s=m.z}s=p.ro(s,9,C.L)}C.b.B(h,A.a([C.aL,A.Y(n,A.X(A.a([q,C.f9,A.v(""+v,n,n,n,n,n,s,n,n,n,n)],j),C.k,n,C.f,C.q,0,n),C.j,n,n,new A.Z(u,n,n,t,n,n,C.o),n,n,n,n,C.eT,n,n,n)],j))}j=A.a([A.X(h,C.k,n,C.f,C.l,0,n)],j)
h=w.d
if(h.length!==0){w=l.Q
if(w==null)w=n
else{v=m.rx
w=w.wS((v==null?m.k3:v).E(0.8),11)}j.push(A.v(h,n,1,C.K,n,n,w,n,n,n,n))}i.push(A.as(A.a_(j,C.w,C.f,C.l,0,C.m),1,n))
return A.cg(!1,k,!0,new A.M(F.E0,A.X(i,C.k,n,C.f,C.l,0,n),n),n,!0,!1,n,n,n,n,n,n,n,n,n,n,n,new B.cLB(o),n,n,n,n,n,n,n)}}
B.agI.prototype={
T(){return new B.b_8()}}
B.b_8.prototype={
a5(){this.af()
var w=this.c
w.toString
this.d=A.ab(w,!1,x.b).a.dy},
u(d){var w=null,v=A.o(d),u=A.o(d),t=A.ab(d,!1,x.b),s=A.ab(d,!1,x.e)
A.aG(d,C.P,x.J).toString
return A.wH(A.fD(w,w,w,!0,!0,w,w,1,w,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,A.v("App lock",w,w,w,w,w,w,w,w,w,w),w,w,w,1,w,!0),A.uV(A.hh(w,w,new B.cYM(this,t,v.ax,s,u.ok),x.g,x.d)))}}
B.ajD.prototype={
T(){return new B.b3j(F.oL)}}
B.b3j.prototype={
a5(){var w,v=this
v.af()
w=v.c
w.toString
w=A.ab(w,!1,x.b).a
v.d=w.ry
v.e=w.to
v.f=w.x1
v.r=w.x2
v.w=w.xr
v.x=B.ere(w.y1)},
u(d){var w,v,u,t,s,r=this,q=null,p=A.ab(d,!1,x.b)
A.aG(d,C.P,x.J).toString
w=A.fD(q,q,q,!0,!0,q,q,1,q,q,q,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,A.v("Sharing",q,q,q,q,q,q,q,q,q,q),q,q,q,1,q,!0)
v=A.o(d).ax
u=v.p3
v=u==null?v.k2:u
u=x.p
t=A.a([A.le(!1,C.eF,"Include text file",new B.da_(r,p),"Turns off inline text.",r.w),A.le(!1,C.Vg,"Include inline text",new B.da0(r,p),q,r.r),A.le(!1,C.e3,"Attach images",new B.da1(r,p),q,r.f),A.uF(!1,!0,C.aDO,q,"Canvas quality",q,q,q,q,q,q,q),new A.M(D.DT,new E.ajx(r.x,new B.da2(r,p),q),q),A.uF(!1,!0,D.aDW,q,"Share format",q,q,q,q,q,q,q),new A.M(D.DT,new E.aju(r.d,new B.da3(r,p),!0,q),q)],u)
s=r.d
if(s==="screenshotMedia"||s==="screenshotOnly")C.b.B(t,A.a([D.bGF,new A.M(D.wB,A.Bx(C.q5,!1,q,new B.da4(r,p),D.aQF,r.e,C.j4,x.N),q)],u))
return A.wH(w,A.uV(A.ho(A.a([B.p4(t,v,C.F,q)],u),q,q,C.aO,q,q,C.N,!1)))}}
B.a34.prototype={
u(d){var w,v,u,t=null
A.aG(d,C.P,x.J).toString
w=A.fD(t,t,t,!0,!0,t,t,1,t,t,t,!1,t,!1,t,t,t,t,!0,t,t,t,t,t,A.v("Templates",t,t,t,t,t,t,t,t,t,t),t,t,t,1,t,!0)
v=A.o(d).ax
u=v.p3
return A.wH(w,A.uV(A.ho(A.a([B.p4(D.aR2,u==null?v.k2:u,C.F,t)],x.p),t,t,C.aO,t,t,C.N,!1)))}}
B.al5.prototype={
T(){return new B.au4()}}
B.au4.prototype={
gaj4(){var w,v=this,u=v.d
if(u===$){v.a.toString
w=E.dMd()
v.d!==$&&A.aX()
v.d=w
u=w}return u},
a5(){this.af()
this.EX()},
EX(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$EX=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.gaj4()
w=2
return A.c(t.Vj(),$async$EX)
case 2:s=e
w=3
return A.c(t.T8(),$async$EX)
case 3:r=e
if(u.c!=null)u.v(new B.de7(u,s,r))
return A.j(null,v)}})
return A.k($async$EX,v)},
Sk(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Sk=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.w){w=1
break}n=q.c
n.toString
n=A.aG(n,C.P,x.J)
n.toString
p=n
o=q.c.aF(x.q).f
q.v(new B.de8(q))
t=4
w=7
return A.c(q.gaj4().Dq(0),$async$Sk)
case 7:w=8
return A.c(q.EX(),$async$Sk)
case 8:r.push(6)
w=5
break
case 4:t=3
l=s.pop()
A.mP(o,"Couldn't get templates. Check your connection and try again.",null,null,null,null,C.bo)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.v(new B.de9(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Sk,v)},
Sj(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Sj=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
A.aG(s,C.P,x.J).toString
t=u.c.aF(x.q).f
w=2
return A.c(u.gaj4().b.a_(0),$async$Sj)
case 2:w=3
return A.c(u.EX(),$async$Sj)
case 3:A.mP(t,"Downloaded templates removed",null,null,null,null,C.qu)
return A.j(null,v)}})
return A.k($async$Sj,v)},
u(d){var w,v,u,t,s,r,q=this,p=null,o=A.aG(d,C.P,x.J)
o.toString
w=A.o(d)
v=A.o(d).ok.w
u=v==null?p:v.bR(C.D)
if(q.e==null)t=q.r?"Not downloaded yet":""
else{v=E.bm2()
s=q.e
s.toString
t="Updated "+v.cF(s)+" from Firebase"}w=w.ax.b
v=A.a0(F.xr,w,p,p,p)
s=A.v("Browse templates",p,p,p,p,p,u,p,p,p,p)
if(q.r){r=q.f
r=A.v(A.bEj(r,o.a,"1 template on this device",""+r+" templates on this device","No templates on this device"),p,p,p,p,p,p,p,p,p,p)
o=r}else o=p
s=A.h0(!1,p,p,p,!0,p,p,p,p,!0,p,v,p,p,p,p,new B.dea(d),!1,p,p,p,p,p,o,p,p,s,p,p,p,p)
o=q.w
v=o?D.bV5:A.a0(C.G0,w,p,p,p)
r=A.v(o?"Updating\u2026":"Update templates",p,p,p,p,p,u,p,p,p,p)
o=t.length===0?p:A.v(t,p,p,p,p,p,p,p,p,p,p)
r=A.h0(!1,p,p,p,!0,p,p,p,p,!0,p,v,p,p,p,p,q.gbQm(q),!1,p,p,p,p,p,o,p,p,r,p,p,p,p)
w=A.a0(C.ek,w,p,p,p)
o=A.v("Remove downloaded templates",p,p,p,p,p,u,p,p,p,p)
return A.a_(A.a([s,r,A.h0(!1,p,p,p,!0,p,p,p,p,!0,p,w,p,p,p,p,q.gbQl(q),!1,p,p,p,p,p,A.v("Your notes made from templates are kept.",p,p,p,p,p,p,p,p,p,p),p,p,o,p,p,p,p)],x.p),C.k,C.f,C.l,0,C.m)}}
B.aP4.prototype={
u(d){var w=null
return A.wH(A.fD(w,w,w,!0,!0,w,w,1,w,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.c2m,w,w,w,1,w,!0),A.ho(A.a([B.p4(D.aVE,w,C.aO,w)],x.p),w,w,C.aO,w,w,C.N,!1))}}
B.alu.prototype={
T(){return new B.b5s()}}
B.b5s.prototype={
a5(){var w,v=this
v.af()
w=v.c
w.toString
w=A.ab(w,!1,x.b).a
v.d=w.bb
v.e=w.bf},
u(d){var w,v,u,t,s=this,r=null,q=A.o(d),p=A.ab(d,!1,x.b),o=A.fD(r,r,r,!0,!0,r,r,1,r,r,r,!1,r,!1,r,r,r,r,!0,r,r,r,r,r,D.c2o,r,r,r,1,r,!0),n=A.o(d).ax,m=n.p3
n=m==null?n.k2:m
m=s.d
m===$&&A.b()
w=""+m+"%"
v=q.ok.x
u=x.p
w=A.h0(!1,r,r,r,!0,r,r,r,r,!0,r,r,r,r,r,r,r,!1,r,r,r,r,r,A.X(A.a([D.aHo,C.dd,A.as(A.wK(90,w,100,10,new B.dfd(p),new B.dfe(s),new B.dff(),m),1,r),new A.aq(48,r,A.v(w,r,r,r,r,r,v,C.qx,r,r,r),r)],u),C.k,r,C.f,C.l,0,r),r,r,D.c2p,r,r,r,r)
m=s.e
m===$&&A.b()
t=""+m+"px"
return A.wH(o,A.ho(A.a([B.p4(A.a([w,A.h0(!1,r,r,r,!0,r,r,r,r,!0,r,r,r,r,r,r,r,!1,r,r,r,r,r,A.X(A.a([D.aH3,C.dd,A.as(A.wK(150,t,2000,500,new B.dfg(p),new B.dfh(s),new B.dfi(),m),1,r),new A.aq(64,r,A.v(t,r,r,r,r,r,v,C.qx,r,r,r),r)],u),C.k,r,C.f,C.l,0,r),r,r,D.c39,r,r,r,r),A.aY(A.aS(!1,!1,C.J,!0,r,r,D.aDc,!1,r,"Reset",r,!1,r,C.B,r,r,r,new B.dfj(s,p),C.C,C.A,!1,r,r,r,C.G,r,C.a1),r,r)],u),n,C.F,r)],u),r,r,C.aO,r,r,C.N,!1))}}
B.aPJ.prototype={
bOH(d,e){var w=null
A.e2(C.r,new B.cah(d,e),w,w,d,!0,!0,!0,w,w,!1,!0,x.H)},
u(d){return A.hh(null,null,new B.caj(this),x.g,x.d)}}
B.aoE.prototype={
T(){return new B.aoF()}}
B.aoF.prototype={
a5(){this.af()
var w=this.a.c
this.d=new A.e9(new A.dV(w,C.c3,C.b4),$.aJ())},
l(){var w=this.d
w===$&&A.b()
w.a4$=$.aJ()
w.a0$=0
this.aa()},
aHk(){var w,v=this,u=null,t=v.c
t.toString
A.aG(t,C.P,x.J).toString
t=v.d
t===$&&A.b()
w=C.e.R(t.a.a)
if(w.length===0){t=v.c
t.toString
A.cf(t,"Username cannot be empty",u,u,u,u,C.aq)
return}t=v.c
t.toString
J.ar(A.ab(t,!1,x.g),new B.UW(w,v.e))
t=v.c
t.toString
A.ae(t,!1).aG(u)
t=v.c
t.toString
A.cf(t,'Username updated to "'+w+'"',u,u,u,u,C.aq)},
u(d){return A.hh(null,null,new B.cpE(this),x.g,x.d)}}
B.Ai.prototype={}
B.a6W.prototype={
gci3(){var w,v,u,t,s,r,q=this,p=", ",o=q.c,n=o.length,m=J.eN(n,x.N)
for(w=0;w<n;w=v){v=w+1
m[w]="?"+v}u=C.b.b_(m,p)
t=A.U(o)
s=new A.ev(new A.al(o,new B.dd0(q),t.h("al<1>")),new B.dd1(),t.h("ev<1,e>")).b_(0,p)
o=C.b.b_(o,p)
t=C.b.b_(q.b,p)
r=s.length===0?"DO NOTHING":"DO UPDATE SET "+s
return"INSERT INTO "+q.a+" ("+o+") VALUES ("+u+") ON CONFLICT ("+t+") "+r}}
B.aCU.prototype={}
B.aFf.prototype={
gaWd(d){var w=this
return w.a+w.b+w.c+w.d+w.e},
zk(d,e,f,g,h){var w=this,v=h==null?w.a:h,u=d==null?w.b:d,t=e==null?w.c:e,s=g==null?w.d:g
return new B.aFf(v,u,t,s,f==null?w.e:f)},
Lj(d){var w=null
return this.zk(w,w,w,w,d)},
alW(d){var w=null
return this.zk(w,w,d,w,w)},
c0I(d,e,f){return this.zk(d,e,null,f,null)}}
B.jS.prototype={}
B.QS.prototype={}
B.a6o.prototype={}
B.adm.prototype={
J(){return"ImportConflictDecision."+this.b}}
B.w7.prototype={
zk(d,e,f,g,h){var w=this,v=h==null?w.a:h,u=d==null?w.b:d,t=e==null?w.c:e,s=g==null?w.d:g
return new B.w7(v,u,t,s,f==null?w.e:f)},
Lj(d){var w=null
return this.zk(w,w,w,w,d)},
alW(d){var w=null
return this.zk(w,w,d,w,w)},
bYR(d){var w=null
return this.zk(d,w,w,w,w)},
bZ0(d){var w=null
return this.zk(w,d,w,w,w)},
bZ9(d){var w=null
return this.zk(w,w,w,d,w)},
aX(){var w=this
return A.ac(["notes",w.a,"diaries",w.b,"events",w.c,"habits",w.d,"folders",w.e],x.N,x.B)}}
B.aFe.prototype={}
B.ur.prototype={}
B.Jk.prototype={}
B.aeg.prototype={}
B.aGq.prototype={}
B.a_H.prototype={}
B.AZ.prototype={
J(){return"FontCategory."+this.b}}
B.k8.prototype={}
B.Ud.prototype={
T(){var w=x.m
return new B.b4g(A.a([],w),A.a([],w),D.aeY)}}
B.C8.prototype={
J(){return"SortOption."+this.b}}
B.vY.prototype={
J(){return"FileCategory."+this.b}}
B.b4g.prototype={
a5(){this.af()
this.RL()},
RL(){return this.bMI()},
bMI(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$RL=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k={}
u.v(new B.dbA(u))
k.a=null
w=2
return A.c($.hS().D1(),$async$RL)
case 2:t=e
k.a=A.a([],x.m)
s=J.am(t)
case 3:if(!s.p()){w=4
break}r=s.gH(s)
q=B.eu6(r)
if(q==null){w=3
break}w=5
return A.c($.hS().jP(r),$async$RL)
case 5:p=e
o=k.a
n=p==null?null:p.length
o.push(new B.CN(r,n==null?0:n,q,!1))
w=3
break
case 4:k.b=0
for(s=k.a,r=s.length,m=0,o=0;m<r;++m,o=l){l=o+s[m].b
k.b=l}u.v(new B.dbB(k,u))
return A.j(null,v)}})
return A.k($async$RL,v)},
abx(){var w,v=this,u={},t=u.a=v.e
if(v.x!=null){w=A.U(t).h("al<1>")
t=A.z(new A.al(t,new B.dbx(v),w),w.h("D.E"))
u.a=t
w=t}else w=t
C.b.cK(w,new B.dby(v))
v.v(new B.dbz(u,v))},
a2g(d,e){return this.bKU(d,e)},
bKU(d,e){var w=0,v=A.l(x.H),u,t=this,s
var $async$a2g=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.c
if(s!=null)A.cf(s,"Image compression is not supported on the Web.",null,null,null,null,C.aq)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a2g,v)},
u(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.o(d).ax,m=A.o(d).ok,l=n.k2,k=A.fD(o,o,o,!0,!0,o,o,1,o,o,o,!1,o,!1,o,o,o,o,!0,o,o,o,C.r,o,D.c2g,o,o,o,1,o,!0)
if(p.d)w=C.fJ
else if(p.e.length===0){w=n.rx
w=A.aY(A.a_(A.a([A.a0(C.Vt,w==null?n.k3:w,o,o,64),C.a2,A.v("No media found.",o,o,o,o,o,m.r,o,o,o,o)],x.p),C.k,C.aM,C.l,0,C.m),o,o)}else{w=n.p4
if(w==null)w=l
v=n.b
u=A.a0(D.aEc,v,o,o,48)
t=A.v("Oversized Media Found",o,o,o,o,o,m.w,o,o,o,o)
s=B.dRc(p.r)
r=m.c
q=x.p
q=A.a_(A.a([A.Y(o,A.a_(A.a([u,C.a2,t,C.T,A.v(s,o,o,o,o,o,r==null?o:r.aW(v,C.L),o,o,o,o)],q),C.k,C.f,C.l,0,C.m),C.j,w,o,o,o,o,o,o,C.eC,o,o,1/0),A.Y(o,A.X(A.a([A.as(E.a0q(!0,"Category",new B.dbH(p),D.aVn,"All Categories",p.x,x.ge),1,o),C.dd,A.as(E.a0q(!1,"Sort by",new B.dbI(p),D.aNq,o,p.w,x.mI),1,o)],q),C.k,o,C.f,C.l,0,o),C.j,o,o,o,o,o,o,o,C.cS,o,o,o),A.as(A.qZ(o,new B.dbJ(p,n,m),p.f.length,o,!1,C.N,new B.dbK(),!1),1,o)],q),C.k,C.f,C.l,0,C.m)
w=q}return A.Y(o,A.aY(new A.bT(F.Oy,A.eP(k,C.r,w,o,!1,!1,o,o,o),o),o,o),C.j,l,o,o,o,o,o,o,o,o,o,o)}}
B.CN.prototype={}
B.Ns.prototype={
T(){return new B.amL()}}
B.amL.prototype={
cd(){var w,v=this
v.dz()
if(!v.e){w=v.c
w.toString
v.d=A.ab(w,!1,x.b).a.y2
v.e=!0}},
bhm(){var w,v=this.c
v.toString
v=A.ab(v,!1,x.b)
w=this.d
w===$&&A.b()
w=C.d.F(w)
v.a.WV(w)
w=this.c
w.toString
A.ae(w,!1).bM()},
u(d){var w,v,u,t,s,r=this,q=null,p=A.o(d).ax,o=A.o(d).ok,n=p.b,m=A.a0(D.aCJ,n,q,q,28),l=o.r,k=x.p
l=A.X(A.a([m,C.aG,A.as(A.v("Image Compression Quality",q,q,q,q,q,l==null?q:l.bR(C.L),q,q,q,q),1,q)],k),C.k,q,C.f,C.l,0,q)
m=o.z
w=m==null
if(w)v=q
else{v=p.rx
v=m.X(v==null?p.k3:v)}v=A.v("Adjust the default quality used when compressing large images. Lower values save more storage space but reduce image clarity.",q,q,q,q,q,v,q,q,q,q)
u=r.d
u===$&&A.b()
u=C.d.F(u)
t=o.b
t=t==null?q:t.aW(n,C.D)
t=A.aY(A.v(""+u+"%",q,q,q,q,q,t,q,q,q,q),q,q)
u=p.RG
if(u==null)u=p.k2
s=n.E(0.12)
n=A.dwe(q,n,q,q,q,q,q,q,q,q,u,q,q,q,s,q,q,q,q,q,q,q,q,n,q,q,q,q,q,q,q,n,q,q,w?q:m.X(p.c),q)
m=r.d
return A.dJ(!0,new A.M(D.RX,A.a_(A.a([l,C.a2,v,C.hF,t,C.a2,A.aNk(A.wK(90,""+C.d.F(m)+"%",100,10,q,new B.ce0(r),q,m),n),C.hF,A.X(A.a([A.aS(!1,!1,C.J,!0,q,q,q,!1,q,"Cancel",q,!1,q,C.B,q,q,q,new B.ce1(d),C.C,C.A,!1,q,q,q,C.G,q,C.a1),C.R,A.aS(!1,!1,C.J,!0,q,q,q,!1,q,"Save",q,!1,q,C.B,q,q,q,r.gbhl(),C.C,C.A,!1,q,q,q,C.G,q,C.aK)],k),C.k,q,C.eo,C.l,0,q)],k),C.w,C.f,C.q,0,C.m),q),!0,!1,C.F,!0,!0)}}
B.aNm.prototype={
u(d){var w,v,u,t=null,s=A.o(d),r=A.o(d).p3
s=A.v(this.e,t,t,t,t,t,A.bK(t,t,s.ax.b,t,t,t,t,t,t,t,t,22,t,t,C.D,t,t,!0,t,t,t,t,t,t,t,t),t,t,t,t)
w=r.gc9(r)
v=r.gf5()
u=r.ghD()
return A.c3N(this.f,r.gvd(),!0,w,t,r.y,r.c,t,!0,v,u,t,!1,!0,!1,t,t,s,t,56)}}
B.ayj.prototype={
u(d){var w=null,v=A.bk(w,w,w,this.d,w,w,w,w,this.e,w,w,w,this.f,w)
return v}}
B.aE3.prototype={
u(d){var w=this.bpY(d)
return w},
bpY(d){var w=null,v=A.a([],x.p),u=this.d
if(u.length!==0)v.push(new A.M(C.hZ,A.v(u,w,w,w,w,!0,A.o(d).ok.ax,C.ak,w,w,w),w))
A.aG(d,C.P,x.J).toString
v.push(A.dJK(50,"Sign in with Google",w,"Sync is disabled in Demo Mode. Please use the Desktop or Android app."))
return A.a_(v,C.k,C.aM,C.q,0,C.m)}}
B.R9.prototype={
T(){return new B.aqj()}}
B.aqj.prototype={
a_Z(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$a_Z=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.v(new B.cMv(s))
u=3
o=s.c
o.toString
r=A.ab(o,!1,x.W)
o=s.a
n=o.c
w=6
return A.c(B.Ex(o.d,n,r),$async$a_Z)
case 6:q=e
if(!q.a){o=q.f
o=A.eR(o==null?"Import failed":o)
throw A.n(o)}o=s.c
if(o!=null){A.ae(o,!1).bM()
o=s.c
o.toString
A.cf(o,"Successfully imported "+q.b+" notes from legacy backup.",null,null,null,null,C.qu)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.a2(l)
if(s.c!=null){s.v(new B.cMw(s))
o=s.c
o.toString
A.cf(o,"Failed to import legacy notes: "+A.r(p),null,null,null,null,C.bo)}w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a_Z,v)},
Qb(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Qb=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=r.c
n.toString
w=3
return A.c(A.dO(null,null,!0,null,new B.cMs(),n,null,!0,!0,x.y),$async$Qb)
case 3:if(e!==!0){w=1
break}r.v(new B.cMt(r))
t=5
n=r.a
p=n.c
w=8
return A.c(B.a_I(n.d,p),$async$Qb)
case 8:n=r.c
if(n!=null){A.ae(n,!1).bM()
n=r.c
n.toString
A.cf(n,"Legacy backup discarded and removed from Drive.",null,null,null,null,C.aq)}t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a2(m)
if(r.c!=null){r.v(new B.cMu(r))
n=r.c
n.toString
A.cf(n,"Failed to discard legacy backup: "+A.r(q),null,null,null,null,C.bo)}w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qb,v)},
u(d){var w,v,u,t,s,r=this,q=null,p=A.o(d).ax,o=A.o(d).ok,n=r.a.c.c,m=A.ax(d,q,x.w).w,l=p.rx,k=l==null,j=A.aY(A.Y(q,q,C.j,q,q,new A.Z((k?p.k3:l).E(0.35),q,q,A.V(2),q,q,C.o),q,4,q,C.DH,q,q,q,36),q,q),i=p.cy
if(i==null){i=p.CW
if(i==null)i=p.y}w=p.db
if(w==null){w=p.cx
if(w==null)w=p.z}i=A.Y(q,A.a0(D.aFd,w,q,q,24),C.j,q,q,new A.Z(i,q,q,q,q,q,C.ab),q,q,q,q,C.hd,q,q,q)
w=o.w
w=A.v("Legacy Backup Found",q,q,q,q,q,w==null?q:w.bR(C.L),q,q,q,q)
v=n.length
u=v===1?"note":"notes"
t=o.Q
if(t==null)t=q
else t=t.X(k?p.k3:l)
s=x.p
t=A.X(A.a([i,C.kc,A.as(A.a_(A.a([w,A.v("notes_v2.db \xb7 "+v+" "+u,q,q,q,q,q,t,q,q,q,q)],s),C.w,C.f,C.l,0,C.m),1,q)],s),C.k,q,C.f,C.l,0,q)
u=o.z
i=u==null
if(i)w=q
else w=u.X(k?p.k3:l)
w=A.v("An earlier database was found on your Google Drive. Review the notes below. You can import them into your current notes or discard the legacy backup.",q,q,q,q,q,w,q,q,q,q)
if(r.d){v=r.e
if(v==null)v="Processing\u2026"
if(i)l=q
else l=u.X(k?p.k3:l)
l=A.aY(A.a_(A.a([C.o7,C.a2,A.v(v,q,q,q,q,q,l,q,q,q,q)],s),C.k,C.f,C.q,0,C.m),q,q)}else{v=n.length
if(v===0){if(i)l=q
else l=u.X(k?p.k3:l)
l=A.aY(A.v("No active notes found in this backup.",q,q,q,q,q,l,q,q,q,q),q,q)}else l=A.qZ(q,new B.cMx(n,p,o),v,C.cS,!1,C.N,new B.cMy(),!1)}l=A.a([j,new A.M(D.ayc,t,q),new A.M(D.oF,w,q),C.T,C.eB,A.as(l,1,q),C.eB],s)
if(!r.d){k=p.fy
l.push(new A.M(C.aO,A.X(A.a([A.as(E.dKc(F.xG,F.As,r.gbqX(),A.agy(q,q,q,q,q,q,q,q,q,k,q,q,C.eS,q,q,new A.aZ(k,1,C.O,-1),q,q,q,q)),1,q),C.aG,A.as(A.PI(D.aHr,D.c2a,r.gbs8(),A.ku(q,q,q,q,C.eS,q,q,q,q)),2,q)],s),C.k,q,C.f,C.l,0,q),q))}return A.Y(q,A.dJ(!0,A.a_(l,C.al,C.f,C.q,0,C.m),!0,!1,C.F,!0,!1),C.j,q,new A.az(0,1/0,0,m.a.b*0.85),new A.Z(p.k2,q,q,C.rc,q,q,C.o),q,q,q,q,q,q,q,q)}}
var z=a.updateTypes(["K(dj,dj)","~(y,dj)","H<~>()","f(y,tb)","K(q3)","K(jS)","j1<w_>(y)","~()","j1<w_>(y,tb)","K(CN)","~(mr)","W(W)","m(jS,jS)","w_(y)","H<~>(y,dj)","Hv(y,dj)","pY(y,tb)","K(jS?)","H<~>(du2,ag<dj>)","H<~>(JL,ag<dj>)","H<~>(dwH,ag<dj>)","H<~>(dsF,ag<dj>)","H<~>(UW,ag<dj>)","H<~>(duF,ag<dj>)","H<~>(Rm,ag<dj>)","H<~>(dwJ,ag<dj>)","H<~>(Qp,ag<dj>)","H<~>(B2,ag<dj>)","H<~>(Tm,ag<dj>)","mr?()","~(pU,ag<dj>)","~(J3,ag<dj>)","MG(y,az)","MG(y)","~(N?)","~(m,m,Eu,m,m)","pW(h7,mp)","RT(y,dj)","f(y)","a0o(y,dj)","q6<N>(y,dj)","VH(y)","K(k8)","J<k8>()","K(AZ)","M(y,dj)","kK(y,dj)","De(y,dj)","a6S(hc)","K(mr)","K(mr?)","FO(y,tb)","H<~>(J2,ag<dj>)","a34(y,tb)","Ud(y,tb)","Zs(y,tb)","~(Jk)","~(@)","QU(y)","~(e[W?,w7?,e?,e?])","~(ur)","pY(y,dj)","f(y,ur?,f?)","fp<w7?>(y,e?,f?)","kK(y,w7?,f?)","a6D(y,f?)","~(K?)","~(e,K?)","H<~>(Qo,ag<dj>)","H<~>(Qn,ag<dj>)","+depth,item(m,jS)(jS)","e(jS)","~(jS,m)","QT(y,m6)","f(y,dj)","H<~>(kO)","n_(y,dj)","lU(y,dj)","K(a6W)","H<~>(LU,ag<dj>)","m(CN,CN)","~(vY?)","~(C8?)","Ns(y)","R9(y)","K(N?)","ul(F<e,@>)","c9(F<e,@>)"])
B.by5.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(d===0){w=A.a([],p.c.h("E<0>"))
for(v=p.b,u=v.length,t=0;t<v.length;v.length===u||(0,A.C)(v),++t){s=v[t]
r=s.b
if(r==null)s.$ti.c.a(r)
w.push(r)}p.a.dF(0,w)}else{w=A.a([],x.b9)
for(v=p.b,u=v.length,t=0;t<v.length;v.length===u||(0,A.C)(v),++t)w.push(v[t].c)
u=p.c
r=A.a([],u.h("E<0?>"))
for(q=v.length,t=0;t<v.length;v.length===q||(0,A.C)(v),++t)r.push(v[t].b)
p.a.lu(new B.agD(C.b.im(w,B.exU()),d,u.h("agD<J<0?>,J<h3?>>")))}},
$S:7}
B.cCE.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.h("bt(1)")}}
B.cCF.prototype={
$2(d,e){this.a.c=new A.h3(d,e)
this.b.$1(1)},
$S:26}
B.cCD.prototype={
$1(d){var w=this.a,v=w.a+=d
if(++w.b===this.b.length)this.c.$1(v)},
$S:7}
B.bcY.prototype={
$1(d){var w=this,v=w.b
return E.a7y("bzip2",v,w.c,new B.bcX(w.a,w.d,d,v))},
$S:z+4}
B.bcX.prototype={
$0(){var w=this
return w.a.bjC(w.b,w.c,w.d)},
$S:27}
B.cc8.prototype={
$1(d){var w=this
return w.a.bjB(w.b,d,w.c,w.d)},
$S:z+4}
B.cc7.prototype={
$0(){var w,v,u=this
try{if(u.a.Ly(0,u.b,u.c))return!0}catch(v){w=A.a2(v)
E.dUi(w)
if(!E.b9D(w))throw v
throw A.n(E.eB("Invalid XZ archive: "+A.r(w)))}throw A.n(B.el5(u.a.r,u.d))},
$S:27}
B.ccR.prototype={
$0(){var w=this.a
return w.bxT(new B.ccQ(w,this.b))},
$S:27}
B.ccQ.prototype={
$0(){var w=this.a,v=w.w
return E.ax3(this.b,v,new B.ccP(w))},
$S:27}
B.ccP.prototype={
$1(d){var w,v,u,t=this.a
if(!t.Q){w=d.gt(d)
t.aza(d)
if(t.as)t.ac4(d.gt(d)-w)
return!0}v=new B.ckE(d)
u=new E.Lu(v,new Uint8Array(65536),F.aS)
t.aza(u)
u.yt()
t.ac4(u.c)
t.axv(v.b)
return!0},
$S:z+4}
B.ccJ.prototype={
$1(d){var w,v,u,t,s,r
for(w=0,u=d.length,t=this.a,s=d.$flags|0;w<u;++w){v=d[w]^t.acS()
t.a3u(v)
r=w
s&2&&A.q(d)
d[r]=v}},
$S:557}
B.ccK.prototype={
$0(){},
$S:0}
B.ccL.prototype={
$1(d){return this.a.aUM(d,0,d.length)},
$S:557}
B.ccM.prototype={
$0(){var w,v=this.b
v.aQN()
w=this.c.c0()
v=v.f
v===$&&A.b()
this.a.db=!B.c9P(w,v)},
$S:0}
B.ccS.prototype={
$0(){var w=this.b,v=this.c,u=w.bpD(v),t=this.a
t.a=u
if((w.Q||w.as)&&v)w.ac4(u.gt(u))
if(w.Q&&v){v=t.a
if(!(v instanceof E.lz)&&v.gt(v)<=1048576)t.a=E.la(t.a.c0(),F.aS,null,null)
w.axv(B.el8(t.a))}return!0},
$S:27}
B.ccO.prototype={
$1(d){this.a.az9(d)
return!0},
$S:z+4}
B.ccI.prototype={
$0(){var w,v=this,u=v.c,t=u.c,s=v.b
u.c=s.as
try{w=new B.aQA(F.eQ,s,D.kp,A.a([0,0,0],x.t))
w.ce7(0,u,v.f,v.d,v.e)
s.ch=w}finally{u.c=t}u=v.a.a
if(u!=null)s.ch.x=u},
$S:0}
B.ccC.prototype={
$0(){var w=this
w.a.bUy(w.b,w.c,w.d,w.e,w.f,w.r)
return!0},
$S:27}
B.cd5.prototype={
$1(d){var w=this,v=w.b
return E.a7y("zstd",v,w.c,new B.cd4(w.a,w.d,d,v))},
$S:z+4}
B.cd4.prototype={
$0(){var w=this
w.a.bPQ(w.b,w.c,w.d)
return!0},
$S:27}
B.dqw.prototype={
$1(d){return d<128?d:"\xc7\xfc\xe9\xe2\xe4\xe0\xe5\xe7\xea\xeb\xe8\xef\xee\xec\xc4\xc5\xc9\xe6\xc6\xf4\xf6\xf2\xfb\xf9\xff\xd6\xdc\xa2\xa3\xa5\u20a7\u0192\xe1\xed\xf3\xfa\xf1\xd1\xaa\xba\xbf\u2310\xac\xbd\xbc\xa1\xab\xbb\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255d\u255c\u255b\u2510\u2514\u2534\u252c\u251c\u2500\u253c\u255e\u255f\u255a\u2554\u2569\u2566\u2560\u2550\u256c\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256b\u256a\u2518\u250c\u2588\u2584\u258c\u2590\u2580\u03b1\xdf\u0393\u03c0\u03a3\u03c3\xb5\u03c4\u03a6\u0398\u03a9\u03b4\u221e\u03c6\u03b5\u2229\u2261\xb1\u2265\u2264\u2320\u2321\xf7\u2248\xb0\u2219\xb7\u221a\u207f\xb2\u25a0\xa0".charCodeAt(d-128)},
$S:47}
B.bkw.prototype={
$2(d,e){return B.edy(d,e)},
$S:1638}
B.cUA.prototype={
$1(d){var w=this.a
if(!w.a.f)w.e=d.gez()},
$S:41}
B.cUz.prototype={
$2(d,e){var w=this.b.dl(A.fu(d,this.c),e)
return w},
$S:1639}
B.cRE.prototype={
$1(d){return this.a.bJX(this.b,d)},
$S:z+10}
B.cRF.prototype={
$1(d){this.a.a4F()},
$S:558}
B.cRG.prototype={
$2(d,e){if(!d)this.a.a4F()},
$S:81}
B.cRH.prototype={
$1(d){if(!J.u(d.c,D.ah0))this.a.a4F()},
$S:558}
B.cRJ.prototype={
$1(d){return this.a.asX(d.a)},
$S:z+10}
B.cRN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p),i=A.a([],x.mq)
for(w=this.a,v=w.c,u=x.ne,t=x.l_,s=x.bQ,r=0;r<1;++r){q=v[r]
p=A.a([],s)
for(o=q.b,n=o.length,m=0;m<o.length;o.length===n||(0,A.C)(o),++m){l=o[m]
p.push(new A.n3(l.a,l.b,l.c,k,k,k,t))}i.push(new B.a0h(k,p,u))}v=w.x?new B.cRL(w):k
u=w.r
if(u==null)u=e.b
t=w.Q
j.push(A.as(new A.aq(1/0,k,new B.a0s(i,v,w.d,new B.cRM(w,this.b),!w.e,t,!t,k,w.f,u,k,x.k9),k),1,k))
return A.a_(j,C.k,C.f,C.l,0,C.m)},
$S:162}
B.cRM.prototype={
$1(d){var w=this.b.i(0,d)
w.toString
return this.a.z.$1(w)},
$S:5}
B.cRL.prototype={
$1(d){return this.a.y.$0()},
$S:10}
B.cRr.prototype={
$1(d){var w=this.a.d
w===$&&A.b()
return d.a===w},
$S:z+49}
B.cRs.prototype={
$0(){var w=this.a
w.d=w.a.gAS().length!==0?C.b.gP(w.a.gAS()).a:""
w.f=w.e=null},
$S:0}
B.cRv.prototype={
$0(){var w=this.a
w.d=this.b
w.f=w.e=null},
$S:0}
B.cRt.prototype={
$1(d){return this.a},
$S:17}
B.cRu.prototype={
$0(){var w=this.a
w.e=this.b
w.f=this.c},
$S:0}
B.cRq.prototype={
$0(){var w=this.a
w.f=w.e=null},
$S:0}
B.cRg.prototype={
$1(d){var w=d==null?null:d.a,v=this.a.d
v===$&&A.b()
return w===v},
$S:z+50}
B.cRh.prototype={
$0(){var w=this.a
return w.a.gAS().length!==0?C.b.gP(w.a.gAS()):null},
$S:z+29}
B.cRp.prototype={
$2(d,e){var w=e.b,v=this.a
switch(v.gbm8().a){case 2:v.r=!0
v.x=v.w=!1
break
case 3:if(w<500){v.r=!0
v.x=v.w=!1}else{v.r=!1
v.w=!0
v.x=!1}break
case 1:v.a.toString
if(w<700){v.r=!0
v.x=v.w=!1}else{v.r=!1
v.w=!0
v.x=!1}break
case 0:v.a.toString
v.r=w<700
v.w=w>=700&&w<=1100
v.x=w>1100
break}if(!v.r&&v.Q.length!==0)$.at.x1$.push(new B.cRn(v))
return B.dOQ(new A.ej(new B.cRo(v,this.b),null),v)},
$S:z+32}
B.cRn.prototype={
$1(d){return this.a.bMc()},
$S:2}
B.cRo.prototype={
$1(d){var w=null,v=this.a
v.a.toString
if(v.r)v=B.eoW(v,d)
else v=v.w?B.eoX(v,d):B.eoY(v,d)
return A.Y(w,A.aY(new A.bT(new A.az(0,2560,0,1/0),new A.cw(C.bm,w,w,v,w),w),w,w),C.j,this.b.k2,w,w,w,w,w,w,w,w,w,w)},
$S:247}
B.cRk.prototype={
$1(d){return B.dOQ(new B.W2(!1,this.b.$1(d),null),this.a)},
$S:z+33}
B.cRl.prototype={
$1(d){return C.b.eL(this.a.Q,new B.cRj(this.b))},
$S:253}
B.cRj.prototype={
$1(d){return d.b===this.a},
$S:1642}
B.cRm.prototype={
$0(){var w=this.a,v=this.b
w.e=v.a
w.f=v.c},
$S:0}
B.cRi.prototype={
$1(d){var w=this,v=null
return A.eP(A.fD(v,v,v,!0,!0,v,v,1,v,v,v,!1,v,!1,v,v,v,v,!0,v,v,v,v,v,A.v(w.b.b,v,v,v,v,v,v,v,v,v,v),v,B.cRK(w.a,A.o(w.c)),v,1,v,!0),v,new A.cw(C.c7,v,v,new A.bT(new A.az(0,w.d,0,1/0),w.e,v),v),v,!1,!1,v,v,v)},
$S:274}
B.cUk.prototype={
$1(d){return d.b},
$S(){return this.a.$ti.h("J<n3<1>>(a0h<1>)")}}
B.cUn.prototype={
$1(d){return d.a===this.a.a.r},
$S(){return this.a.$ti.h("K(n3<1>)")}}
B.cUl.prototype={
$0(){var w=this.a,v=w.d
if(v==null)v=w.d=A.aI(w.$ti.c)
w=this.b
if(!v.L(0,w))v.A(0,w)},
$S:0}
B.cUm.prototype={
$2(d,e){var w=this.a,v=w.a
return w.bzr(0,d,v.x&&e.b>=Math.min(v.ay+60,v.ch))},
$S:109}
B.cUh.prototype={
$6$first$isChild$joinsNext$last$open(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=this,o=p.a,n=o.a,m=n.r
if(m!=null)w=d.a===m
else w=!1
v=n.as
if(v!=null)return new A.lb(v.$4(p.c,d,w,new B.cUi(o,d)),new A.b0(d.a,o.$ti.h("b0<1>")))
m=d.a
u=o.$ti
n=n.z
t=p.b
s=C.aeg.n(0,m)
r=o.a
q=r.ay
return new B.a5O(d,w,t,e,h,f,g,s,p.d,q,!0,n,!1,i,new B.cUj(o,d,t,!1),null,null,o.gbzu(),r.r,new A.b0(m,u.h("b0<1>")),u.h("a5O<1>"))},
$5$first$joinsNext$last$open(d,e,f,g,h){return this.$6$first$isChild$joinsNext$last$open(d,e,!1,f,g,h)},
$S(){return this.a.$ti.h("f(n3<1>{first!K,isChild:K,joinsNext:K,last!K,open!K})")}}
B.cUi.prototype={
$0(){return this.a.ag4(this.b.a)},
$S:0}
B.cUj.prototype={
$0(){var w=this,v=w.a,u=w.b.a
v.ag4(u)
if(w.c&&w.d)v.bR8(u)},
$S:0}
B.cUf.prototype={
$0(){var w=this.a.a,v=w.f
v.toString
return v.$1(!w.x)},
$S:0}
B.cUe.prototype={
$1(d){var w=null
return new A.cw(C.dT,w,1,new A.aq(this.b?w:this.a.a.ay,w,d,w),w)},
$S:293}
B.cUg.prototype={
$1(d){var w,v=d.a.c
v.toString
w=v>0.5
if(d.kw$===0&&w!==this.a.e){v=this.a
v.v(new B.cUd(v,w))}return!1},
$S:244}
B.cUd.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cU2.prototype={
$0(){var w=this.a
if(w.c!=null&&!w.d&&!w.r&&!w.x&&w.y.gaoN())w.y.l9()},
$S:0}
B.cU1.prototype={
$1(d){var w,v=this.b
if(v.c==null||!v.y.gaoN())return
v=v.as
w=A.ahC().a_n(v,!1)
if(w!==v)w.dw()
else if(++this.a.a<4)$.at.x1$.push(this)},
$S:2}
B.cU_.prototype={
$1(d){return this.a.r=!0},
$S:112}
B.cU0.prototype={
$1(d){var w=this.a
w.r=!1
w.air()},
$S:101}
B.cTY.prototype={
$1(d){var w=this.a
w.x=d
if(!d)w.air()},
$S:10}
B.cTZ.prototype={
$2(d,e){var w
if(e instanceof A.jE){w=e.b
w=w.m(0,C.iT)||w.m(0,C.dN)||w.m(0,C.dO)}else w=!1
if(w){w=this.a
w.y.l9()
w.Q.dw()
return C.bA}return C.bu},
$S:54}
B.cTX.prototype={
$0(){var w=this.a
w.y.l9()
w.a.cy.$1(this.b.a)},
$S:0}
B.cU7.prototype={
$1(d){this.a.a.apU()
return null},
$S:282}
B.cU8.prototype={
$1(d){var w=this.a
return w.v(new B.cU6(w,d))},
$S:10}
B.cU6.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cU9.prototype={
$1(d){var w=this.a
w.v(new B.cU5(w,d))
if(d)w.aFd()
else w.air()},
$S:10}
B.cU5.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cUa.prototype={
$1(d){var w=this.a
return w.v(new B.cU4(w))},
$S:112}
B.cU4.prototype={
$0(){return this.a.e=!0},
$S:0}
B.cUb.prototype={
$1(d){var w=this.a
return w.v(new B.cU3(w))},
$S:101}
B.cU3.prototype={
$0(){return this.a.e=!1},
$S:0}
B.cUc.prototype={
$1(d){var w,v,u=null
this.a.a.toString
w=this.b.ax
if(w.a===C.bs){v=w.p4
w=v==null?w.k2:v}else{v=w.p3
w=v==null?w.k2:v}return A.cd(!1,C.z,!0,this.c,d,C.W,w,0,u,u,u,u,u,C.am)},
$S:293}
B.cXs.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
B.bQo.prototype={
$0(){},
$S:0}
B.c65.prototype={
$1(d){return d.b===J.G(this.a,"status")},
$S:1644}
B.c66.prototype={
$0(){return C.fY},
$S:1645}
B.byl.prototype={
$1(d){var w=this.a
if(!((w.e.c&4)!==0||A.es.prototype.gjH.call(w)))w.A(0,new B.J3(d))},
$S:1646}
B.bym.prototype={
$0(){var w=this.a
if(!((w.e.c&4)!==0||A.es.prototype.gjH.call(w))){w.A(0,new B.pU(D.iJ))
w.A(0,D.oY)}},
$S:0}
B.byn.prototype={
$0(){var w=this.a
if(!((w.e.c&4)!==0||A.es.prototype.gjH.call(w)))w.A(0,D.aC9)},
$S:0}
B.byo.prototype={
$0(){var w=this.a
if(!((w.e.c&4)!==0||A.es.prototype.gjH.call(w)))w.A(0,D.aCa)},
$S:0}
B.byp.prototype={
$1(d){var w=this.a
if(!((w.e.c&4)!==0||A.es.prototype.gjH.call(w))&&d!=null)w.A(0,D.oY)},
$S:1647}
B.byt.prototype={
aYP(d,e){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o
var $async$$2=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(e.$0(),$async$$2)
case 6:A.au("[GDriveProfileBloc]","Logout step success: "+d)
u=1
w=5
break
case 3:u=2
p=t.pop()
s=A.a2(p)
A.au("[GDriveProfileBloc]","Logout step failed (attempt 1): "+d+". Error: "+A.r(s))
u=8
w=11
return A.c(e.$0(),$async$$2)
case 11:A.au("[GDriveProfileBloc]","Logout step success (attempt 2): "+d)
u=2
w=10
break
case 8:u=7
o=t.pop()
r=A.a2(o)
A.au("[GDriveProfileBloc]","Logout step failed (attempt 2): "+d+". Error: "+A.r(r))
w=10
break
case 7:w=2
break
case 10:w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$2,v)},
$2(d,e){return this.aYP(d,e)},
$S:1648}
B.byq.prototype={
$0(){return $.axo().ari()},
$S:3}
B.byr.prototype={
$0(){var w=$.oM,v=(w==null?$.oM=$.GT():w).wB("[DEFAULT]")
A.iU(v,$.D5(),!0)
return A.buK(new A.uc(v)).iT()},
$S:3}
B.bys.prototype={
$0(){return this.a.at.a.GV()},
$S:3}
B.byO.prototype={
$2(d,e){var w,v,u="[GDriveProfileBloc]"
A.au(u,"Error saving user: "+A.r(d))
A.au(u,e.k(0))
w=this.b
v=this.a.c.br(D.eV)
if(!w.d)w.a.$1(v)},
$S:559}
B.byP.prototype={
$0(){return this.a},
$S:126}
B.byA.prototype={
$1(d){return A.cL(d,$.dA().a).gep().toLowerCase()},
$S:15}
B.byN.prototype={
$0(){return A.a([this.a],x.r)},
$S:126}
B.byw.prototype={
$1(d){this.a.gaN_()
return!1},
$S:6}
B.byx.prototype={
$1(d){return d===this.a.a},
$S:6}
B.byy.prototype={
$1(d){return d===this.a.a},
$S:6}
B.byz.prototype={
$1(d){return d===this.a.a},
$S:6}
B.byB.prototype={
$1(d){var w=J.a6(d),v=w.gcf(d)?w.gP(d):C.rw
this.a.aB7(v,this.b)},
$S:1650}
B.byC.prototype={
$1(d){return C.b.n(A.a(["note","diary","event","habit"],x.s),d.b)},
$S:132}
B.byD.prototype={
$1(d){return d.b==="image"},
$S:132}
B.byE.prototype={
$0(){return this.a.c},
$S:126}
B.byF.prototype={
$0(){return this.a.c},
$S:126}
B.byG.prototype={
$1(d){return B.eiU(x.P.a(d))},
$S:1652}
B.byJ.prototype={
$0(){return this.a.a},
$S:57}
B.byH.prototype={
$0(){return this.a.b},
$S:88}
B.byI.prototype={
$0(){return this.a.d},
$S:1653}
B.byK.prototype={
$2(d,e){A.au("[GDriveProfile]","Failed to save user after sign-in")},
$S:559}
B.byL.prototype={
$0(){return A.a([this.a],x.r)},
$S:126}
B.byM.prototype={
$0(){return A.a([this.a],x.r)},
$S:126}
B.byv.prototype={
$1(d){return d.a+":"+d.b.b},
$S:560}
B.byu.prototype={
$1(d){return d.a+":"+d.b.b},
$S:560}
B.djB.prototype={
$2(d,e){var w=this.a
return B.e3I(d,e,w,w)},
$S(){return this.a.h("bW<0>(bW<0>,bW<0>(0))")}}
B.cgQ.prototype={
$0(){var w=this.a
w.e=!1
w.f="Google Drive is not available on this device."},
$S:0}
B.cgR.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
B.cgS.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
B.cgT.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b instanceof A.m9?"Sign in to Google Drive to see your backups.":"Could not load backups from Google Drive. Check your connection and try again."},
$S:0}
B.cgY.prototype={
$1(d){var w=null
return A.eA(A.a([A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Cancel",w,!1,w,C.B,w,w,w,new B.cgW(d),C.C,C.A,!1,w,w,w,C.G,w,C.a1),A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Restore",w,!1,w,C.B,w,w,w,new B.cgX(d),C.C,C.A,!1,w,w,w,C.G,w,C.aK)],x.p),D.c1K,w,w,w,!1,D.c3i,w)},
$S:18}
B.cgW.prototype={
$0(){A.ae(this.a,!1).aG(!1)
return null},
$S:0}
B.cgX.prototype={
$0(){A.ae(this.a,!1).aG(!0)
return null},
$S:0}
B.cgZ.prototype={
$1(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=u.a
w=2
return A.c(B.ayU(u.d,u.c,new B.cgV(d)),$async$$1)
case 2:s.a=f
d.$2(0.9,"Refreshing data\u2026")
t=u.b.c
t.toString
w=3
return A.c(A.ab(t,!1,x.W).a.pM(),$async$$1)
case 3:d.$2(1,"Done")
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:116}
B.cgV.prototype={
$1(d){return this.a.$2(0.3,d)},
$S:5}
B.cgU.prototype={
$1(d){return this.aZs(d)},
aZs(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:d.$2(0.2,"Reading notes\u2026")
w=2
return A.c(B.abJ(F.rQ,u.b),$async$$1)
case 2:t=f
d.$2(0.7,"Packaging zip\u2026")
s=u.a
w=3
return A.c(E.IK(t),$async$$1)
case 3:s.a=f
d.$2(1,"Saved to Downloads")
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:116}
B.ch_.prototype={
$1(d){return this.a.be4(d)},
$S:1656}
B.cgO.prototype={
$0(){return this.a.By(this.b)},
$S:0}
B.cgP.prototype={
$0(){return this.a.By(this.b)},
$S:0}
B.cnw.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k
for(u=this.a,t=u.d,s=t.length,r=0;r<t.length;t.length===s||(0,A.C)(t),++r)t[r].e.l()
u.e=A.pZ($.Xo,x.bC)
C.b.a_(u.d)
if(u.e.length===0)return
t=x.o3
q=A.a([],t)
for(s=u.e,p=s.length,o=null,r=0;r<s.length;s.length===p||(0,A.C)(s),++r){w=s[r]
v=null
try{v=A.ks(w.a)}catch(n){}if(v!=null)if(o==null){q.push(w)
o=v}else{m=v
l=m.a
k=o.gdE()
if(C.c.a3(m.b-o.ghE()+1000*(l-k),1e6)>120){u.avv(q)
q=A.a([w],t)}else q.push(w)
o=v}else q.push(w)}if(q.length!==0)u.avv(q)
t=u.d
s=A.U(t).h("cj<1>")
t=A.z(new A.cj(t,s),s.h("ad.E"))
u.d=t},
$S:0}
B.cns.prototype={
$1(d){var w
if(!C.e.n(d.b.toLowerCase(),"error")){w=d.c
w=C.e.n(w.toLowerCase(),"error")||C.e.n(w.toLowerCase(),"fail")}else w=!0
return w},
$S:1657}
B.cnt.prototype={
$1(d){return d.c.toLowerCase()+d.b.toLowerCase()},
$S:1658}
B.cnv.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.d[a2],d=e.d,a0=this.b
if(d){w=a0.id
v=(w==null?a0.fy:w).E(0.2)}else{w=a0.RG
v=(w==null?a0.k2:w).E(0.3)}u=d?a0.fy:a0.k3
w=A.o(a1).Tr(C.r)
t=A.V(12)
s=A.V(12)
r=a0.ry
if(r==null){r=a0.C
if(r==null)r=a0.k3}r=r.E(0.5)
q=A.v(e.a,g,g,g,g,g,A.bK(g,g,u,g,g,g,g,g,g,g,g,15,g,g,C.D,g,g,!0,g,g,g,g,g,g,g,g),g,g,g,g)
p=d?a0.fy:a0.b
o=A.V(12)
n=f.aAX(e.b)
p=A.Y(g,A.v(n,g,g,g,g,g,A.bK(g,g,d?a0.go:a0.c,g,g,g,g,g,g,g,g,11,g,g,C.ai,g,g,!0,g,g,g,g,g,g,g,g),g,g,g,g),C.j,g,g,new A.Z(p,g,g,o,g,g,C.o),g,g,g,g,C.oJ,g,g,g)
o=e.c
n=o.length
m=a0.rx
d=m==null
l=x.p
n=A.X(A.a([p,C.R,A.as(A.v(""+n+" log entries",g,g,g,g,g,A.bK(g,g,d?a0.k3:m,g,g,g,g,g,g,g,g,12,g,g,C.ai,g,g,!0,g,g,g,g,g,g,g,g),g,g,g,g),1,g)],l),C.k,g,C.f,C.l,0,g)
p=a0.RG
p=(p==null?a0.k2:p).E(0.5)
k=A.V(8)
j=a0.to
if(j==null){j=a0.C
if(j==null)j=a0.k3}j=A.b7(j.E(0.5),1)
i=e.e
m=(d?a0.k3:m).E(0.5)
h=A.U(o).h("P<1,hd>")
f=A.z(new A.P(o,new B.cnu(f,a0),h),h.h("ad.E"))
return new A.M(C.jA,new A.fM(w,A.II(v,A.a([A.Y(g,new A.bT(D.akG,A.dvN(A.d9(A.d9(new E.a2a(g,A.ed(f,g,g,g,g,g,g,g,g,g,g),D.c_s,g),g,C.v,g,g,g,g,g,!1,C.a5),i,C.v,g,C.bV,g,g,g,!1,C.N),i,C.aR,g,g,0,A.Ne(),C.a6,C.j8,g,4,m,!0,C.iE,g),g),C.j,g,g,new A.Z(p,g,j,k,g,g,C.o),g,g,g,C.kO,g,g,g,1/0)],l),g,v,new A.cq(t,C.y),!1,g,g,new A.cq(s,new A.aZ(r,1,C.O,-1)),n,C.cS,new A.M(C.jA,q,g)),g),g)},
$S:86}
B.cnu.prototype={
$1(d){var w,v=null,u=this.a,t=u.aAX(d.a).split(" "),s=t.length>1?t[1]:t[0],r=d.c,q=C.e.n(r.toLowerCase(),"error")||C.e.n(r.toLowerCase(),"fail")
u=u.bof(d.b)
w=this.b
return A.ed(v,v,v,v,v,v,v,v,v,A.bK(v,v,q?w.fy:w.k3,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),"["+s+"] ["+u+"] "+r+"\n")},
$S:1659}
B.byT.prototype={
$1(d){return A.l6(new B.acw(this.a,null),new B.byS(),x.g)},
$S:z+6}
B.byS.prototype={
$1(d){var w=A.ab(d,!1,x.o),v=A.ab(d,!1,x.e)
v=B.dHw(w,A.ab(d,!1,x.W),A.ab(d,!1,x.b),v)
v.A(0,D.F1)
v.A(0,D.OR)
return v},
$S:z+13}
B.byV.prototype={
$1(d){return A.l6(D.aC8,new B.byU(),x.g)},
$S:z+6}
B.byU.prototype={
$1(d){var w=A.ab(d,!1,x.o),v=A.ab(d,!1,x.e)
v=B.dHw(w,A.ab(d,!1,x.W),A.ab(d,!1,x.b),v)
v.A(0,D.F1)
v.A(0,D.OR)
return v},
$S:z+13}
B.byQ.prototype={
$2(d,e){var w=e.a
return d.a!==w&&w===D.rV},
$S:z+0}
B.byR.prototype={
$2(d,e){},
$S:z+1}
B.cDD.prototype={
$1(d){this.a.IO()},
$S:2}
B.cCY.prototype={
$0(){this.a.d=!1},
$S:0}
B.cCZ.prototype={
$1(d){return C.fr},
$S:63}
B.cD_.prototype={
$1(d){return!1},
$S:55}
B.cDv.prototype={
$2(d,e){var w,v,u=this
if(d)return
if(u.b)u.a.aCq()
else{w=u.a.a.c&&u.c.a===D.x4
v=u.d
if(w)A.ae(v,!1).rK(A.fQ(new B.cD5(),!1,null,x.H),new B.cD6())
else A.ae(v,!1).bM()}},
$S:81}
B.cD5.prototype={
$1(d){return C.fr},
$S:63}
B.cD6.prototype={
$1(d){return!1},
$S:55}
B.cDd.prototype={
$2(d,e){return d.a!==e.a},
$S:z+0}
B.cDe.prototype={
$2(d,e){var w=null
if(e.a===D.eV)if(e.p4===D.eW)A.e2(w,new B.cDb(d),w,w,d,!0,!0,!0,w,w,!1,!1,x.H).bs(0,new B.cDc(),x.h)
else A.cf(d,"Error syncing data",w,w,w,w,C.bo)},
$S:z+1}
B.cDb.prototype={
$1(d){var w=null,v=this.a,u=A.a0(C.xl,A.o(v).ax.fy,w,w,w),t=A.o(v).ok.r,s=x.p
return A.dJ(!0,new A.M(C.eC,A.a_(A.a([A.X(A.a([u,C.R,A.v("Sign-in Error",w,w,w,w,w,t==null?w:t.X(A.o(v).ax.fy),w,w,w,w)],s),C.k,w,C.f,C.l,0,w),C.a2,A.v("Could not complete Google Sign-in. The application will be locked for security purposes, but you can safely unlock it to continue.",w,w,w,w,w,A.o(v).ok.y,w,w,w,w),C.bj,new A.aq(1/0,w,A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Close & Lock App",w,!1,w,C.B,w,w,w,new B.cD4(d),C.C,C.A,!1,w,w,w,C.G,w,C.aK),w)],s),C.w,C.f,C.q,0,C.m),w),!0,!1,C.F,!0,!0)},
$S:164}
B.cD4.prototype={
$0(){A.ae(this.a,!1).aG(null)},
$S:0}
B.cDc.prototype={
$1(d){B.dDO()},
$S:20}
B.cDf.prototype={
$2(d,e){var w=d.b,v=e.b
if(w!==v)w=v!==D.EY||w===D.Tx
else w=!1
return w},
$S:z+0}
B.cDq.prototype={
$2(d,e){var w,v=e.b
switch(v.a){case 1:w=D.bOl
break
case 0:w=D.bO4
break
default:w=D.bOk
break}v=v===D.Tx?C.bo:C.aq
A.cf(d,w.a,null,null,w.b,null,v)},
$S:z+1}
B.cDw.prototype={
$2(d,e){return d.a!==e.a},
$S:z+0}
B.cDx.prototype={
$2(d,e){var w=null
if(e.a===D.aC6)A.cf(d,"Already up to date !",w,w,w,w,C.aq)},
$S:z+1}
B.cDy.prototype={
$2(d,e){var w=d.a
return w===D.F_&&w!==e.a},
$S:z+0}
B.cDz.prototype={
$2(d,e){return A.ae(d,!1).bM()},
$S:z+1}
B.cDA.prototype={
$2(d,e){return d.a===D.dB&&e.a===D.x4},
$S:z+0}
B.cDB.prototype={
$2(d,e){return this.aZW(d,e)},
aZW(d,e){var w=0,v=A.l(x.H)
var $async$$2=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:A.ae(d,!1).bM()
w=e.p4!==D.eW?2:3
break
case 2:A.cf(d,"Sync completed, locking for security...",null,A.cR(0,0,0,0,0,3),null,null,C.aq)
w=4
return A.c(A.hH(C.eR,null,x.H),$async$$2)
case 4:B.dDO()
case 3:return A.j(null,v)}})
return A.k($async$$2,v)},
$S:z+14}
B.cDC.prototype={
$2(d,e){return d.a===D.fj&&e.a===D.dB},
$S:z+0}
B.cDg.prototype={
$2(d,e){var w=e.CW
return A.cf(d,w.length===0?"Signed in. Syncing your notes\u2026":"Signed in as "+w+". Syncing your notes\u2026",null,C.jz,D.G6,null,C.aq)},
$S:z+1}
B.cDh.prototype={
$2(d,e){return d.a===D.fj&&e.a===D.aC7},
$S:z+0}
B.cDi.prototype={
$2(d,e){return this.aZV(d,e)},
aZV(d,e){var w=0,v=A.l(x.H)
var $async$$2=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(d.e!=null)A.cf(d,'Signed in successfully! Tap "Sync now" to backup your data',null,A.cR(0,0,0,0,0,4),null,null,C.aq)
return A.j(null,v)}})
return A.k($async$$2,v)},
$S:z+14}
B.cDj.prototype={
$2(d,e){var w=e.a
return d.a!==w&&w===D.Tz},
$S:z+0}
B.cDk.prototype={
$2(d,e){var w=null
A.e2(w,new B.cDa(d),w,w,d,!0,!0,!0,w,w,!1,!0,x.H)},
$S:z+1}
B.cDa.prototype={
$1(d){var w=this.a,v=x.g
return A.jj(new B.aDR(new B.cD2(w),new B.cD3(w),"Are you sure want to logout ?","Confirm",D.c71),A.ab(w,!1,v),v)},
$S:z+6}
B.cD2.prototype={
$0(){var w=this.a
A.ae(w,!1).aG(null)
J.ar(A.ab(w,!1,x.g),new B.Qo())},
$S:0}
B.cD3.prototype={
$0(){var w=this.a
A.ae(w,!1).aG(null)
J.ar(A.ab(w,!1,x.g),new B.Qn())},
$S:0}
B.cDl.prototype={
$2(d,e){var w=e.a
return d.a!==w&&w===D.TA},
$S:z+0}
B.cDm.prototype={
$2(d,e){J.ar(A.ab(d,!1,x.g),new B.B2(!1))
A.ae(d,!1).bM()},
$S:z+1}
B.cDn.prototype={
$2(d,e){return d.p4!==e.p4&&J.ee(e.e)},
$S:z+0}
B.cDo.prototype={
$2(d,e){if(e.p4===D.TC){A.ae(d,!1).bM()
A.ae(d,!1).cS(A.fQ(new B.cD9(),!1,null,x.H))}},
$S:z+1}
B.cD9.prototype={
$1(d){return new A.Tl(null)},
$S:533}
B.cDp.prototype={
$2(d,e){var w=e.c
return d.c!==w&&w===D.TD&&J.cF(e.e)},
$S:z+0}
B.cDr.prototype={
$2(d,e){A.ae(d,!1).bM()},
$S:z+1}
B.cDs.prototype={
$2(d,e){var w=e.a
return d.a!==w&&w===D.F_},
$S:z+0}
B.cDt.prototype={
$2(d,e){var w=null
if(e.a===D.F_)A.dO(w,w,!1,w,new B.cD8(),d,w,!0,!0,x.H)},
$S:z+1}
B.cD8.prototype={
$1(d){var w=null
return A.aY(A.jx(A.Y(w,A.aY(A.X(A.a([A.v("Please wait, while we gather your data",w,w,C.An,w,!0,A.o(d).ok.at,w,w,w,w),new A.aq(20,w,w,w),new A.mO(40,w,w)],x.p),C.k,w,C.aM,C.q,0,w),w,w),C.j,w,w,w,w,100,w,w,w,w,w,w),w,w,w,w,w,w),w,w)},
$S:264}
B.cDu.prototype={
$2(d,e){var w,v,u=null
A.aG(d,C.av,x.aD).toString
w=this.a
v=A.bk(u,u,u,F.VB,u,u,u,u,new B.cD7(w,this.b,e,d),u,u,u,"Back",u)
return new B.RT("Settings",B.eyo(d,w.a.c,e),v,u)},
$S:z+37}
B.cD7.prototype={
$0(){var w,v,u=this
if(u.b)u.a.aCq()
else{w=u.a.a.c&&u.c.a===D.x4
v=u.d
if(w)A.ae(v,!1).rK(A.fQ(new B.cD0(),!1,null,x.H),new B.cD1())
else A.ae(v,!1).bM()}},
$S:0}
B.cD0.prototype={
$1(d){return C.fr},
$S:63}
B.cD1.prototype={
$1(d){return!1},
$S:55}
B.cpf.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:$.lP=!0
t=u.a
s=A.ab(t,!1,x.g)
s.A(0,new B.pU(D.dB))
w=2
return A.c(B.uh($.mL()),$async$$0)
case 2:r=e
if(!((s.e.c&4)!==0||A.es.prototype.gjH.call(s))){s.A(0,new B.pU(r?D.iJ:D.kT))
s.A(0,new B.B2(!0))}if(t.e!=null){q=r?"Reconnected and synced successfully!":"Reconnect failed. Please try again."
A.cf(t,q,null,null,null,null,r?C.qu:C.bo)}return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.dah.prototype={
$2(d,e){return d.a!==e.a||d.p4!==e.p4},
$S:z+0}
B.dai.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=e.a
if(n!==D.fj)w=n===D.dB&&e.p4===D.eW
else w=!0
n=this.a
v=n.d
v=(v==null?n.b:v).E(0.3)
u=A.V(12)
n=n.b
t=n.E(0.2)
s=A.a0(F.Uo,n,o,o,48)
r=A.o(d).ok.w
q=x.p
r=A.a([s,C.a2,A.v("Sign in to Google Drive",o,o,o,o,o,r==null?o:r.bR(C.D),C.ak,o,o,o),C.T,A.v("Sign in to back up and sync your notes.",o,o,o,o,o,A.o(d).ok.z,C.ak,o,o,o),C.de],q)
if(w){s=A.V(2)
s=A.JF(n.E(0.15),s,n,o,o,o)
p=A.o(d).ok.Q
C.b.B(r,A.a([new A.aq(o,4,s,o),C.aw,A.v("Signing in...",o,o,o,o,o,p==null?o:p.aW(n,C.ai),o,o,o,o)],q))}else r.push(new B.aE3(new B.dag(d),"",!1,o))
return A.jx(new A.M(C.bg,A.a_(r,C.k,C.f,C.l,0,C.m),o),o,v,0,C.F,new A.cq(u,new A.aZ(t,1,C.O,-1)),o)},
$S:z+15}
B.dag.prototype={
$0(){$.lP=!0
J.ar(A.ab(this.a,!1,x.g),new B.Tm())},
$S:0}
B.cdR.prototype={
$2(d,e){var w=A.o(d).ax,v=w.p3
w=v==null?w.k2:v
v=A.a([new B.aK2(null)],x.p)
if(J.cF(e.e))v.push(D.c6t)
return B.p4(v,w,C.dY,null)},
$S:z+39}
B.cDU.prototype={
$0(){this.a.d=!1},
$S:0}
B.cDV.prototype={
$1(d){return C.fr},
$S:63}
B.cDW.prototype={
$1(d){return!1},
$S:55}
B.cEa.prototype={
$2(d,e){return e.a===D.EZ&&d.a!==D.EZ},
$S:z+0}
B.cEb.prototype={
$2(d,e){this.a.bOS(d)},
$S:z+1}
B.cE9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.p4===D.eW,l=!m,k=l&&e.a!==D.fj,j=e.a,i=j!==D.dB,h=!i||j===D.iK,g=this.a
if(g.a.c&&k){A.aG(d,C.P,x.J).toString
w=A.bva(n,n,n,C.ms,D.aIc,A.v("Open Notes",n,n,n,n,n,n,n,n,n,n),new B.cE5(d))}else w=n
A.aG(d,C.P,x.J).toString
v=x.p
u=k?A.a([new B.ayj(!0,D.aHe,new B.cE6(d),"Sign out",n)],v):A.a([],v)
t=A.a([],v)
s=!k
if(s)C.b.B(t,A.a([new B.b3s(n),C.a2],v))
else{r=A.a([],v)
if(j===D.kT)C.b.B(r,A.a([new B.aUF(n),C.a2],v))
r.push(new B.aQU(n))
r.push(C.a2)
r.push(new B.am8(n))
if(!i||j===D.iK)r.push(C.a2)
r.push(new B.acJ(n))
r.push(C.a2)
C.b.B(t,r)}i=k?1:0.5
r=this.b
q=r.p3
if(q==null)q=r.k2
p=A.a([],v)
p.push(D.aJS)
o=this.c
p.push(new B.b3d(o.a.C,new B.cE7(g,o),n))
t.push(A.ik(new A.e8(s,B.p4(p,q,C.F,"Sync"),n),i))
t.push(C.a2)
if(k)C.b.B(t,A.a([new B.aIE(n),C.a2],v))
t.push(D.bVe)
i=A.a([A.oI(0,n,C.x,n,C.v,n,n,n,n,n,!1,n,C.N,!1,A.a([new B.aNm(!1,"Google Drive",u,n),new A.lh(C.aO,A.c3R(A.U7(t,!0,!0,!0)),n)],v))],v)
if(j===D.fj&&l){l=A.o(d).ax.x2
l=(l==null?C.E:l).E(0.54)
j=A.ax(d,n,x.w).w
u=A.V(16)
t=m?"Signing in to Google...":"Signing out..."
s=A.o(d).ok.w
t=A.v(t,n,n,n,n,n,s==null?n:s.bR(C.D),C.ak,n,n,n)
m=m?"Please wait while we connect your account":"Please wait while we disconnect your account"
s=A.o(d).ok.Q
if(s==null)s=n
else{q=r.rx
s=s.X(q==null?r.k3:q)}i.push(A.fS(0,A.Y(n,A.aY(new A.bT(new A.az(0,j.a.a*0.75,0,1/0),A.jx(new A.M(F.S_,A.a_(A.a([new A.aq(40,40,new A.mO(40,r.b,n),n),C.de,t,C.T,A.v(m,n,n,n,n,n,s,C.ak,n,n,n)],v),C.k,C.f,C.q,0,C.m),n),n,n,8,n,new A.cq(u,C.y),n),n),n,n),C.j,l,n,n,n,n,n,n,n,n,n,n),n,0,0))}return A.n6(!1,A.eP(n,n,A.uV(new A.bm(C.a7,n,C.ag,C.x,i,n)),n,!1,!1,w,n,n),new B.cE8(g,h,e,d),x.K)},
$S:z+40}
B.cE8.prototype={
$2(d,e){var w,v,u=this
if(d)return
if(u.b)u.a.bpX()
else{w=u.a.a.c&&u.c.a===D.x4
v=u.d
if(w)A.ae(v,!1).rK(A.fQ(new B.cE0(),!1,null,x.H),new B.cE1())
else A.ae(v,!1).bM()}},
$S:81}
B.cE0.prototype={
$1(d){return C.fr},
$S:63}
B.cE1.prototype={
$1(d){return!1},
$S:55}
B.cE5.prototype={
$0(){A.ae(this.a,!1).rK(A.fQ(new B.cE3(),!1,null,x.H),new B.cE4())},
$S:0}
B.cE3.prototype={
$1(d){return C.fr},
$S:63}
B.cE4.prototype={
$1(d){return!1},
$S:55}
B.cE6.prototype={
$0(){J.ar(A.ab(this.a,!1,x.g),new B.J2())},
$S:0}
B.cE7.prototype={
$1(d){return this.aZX(d)},
aZX(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.X3(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
if(t.c!=null)t.v(new B.cE2())
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.cE2.prototype={
$0(){},
$S:0}
B.cE_.prototype={
$1(d){var w=null,v=this.a.fy,u=A.a0(C.FE,v,w,w,40),t=this.b,s=A.v("Your Google Drive backup was not found, but this device has synced before. This usually means the backup was deleted manually from Drive.\n\nWhat would you like to do?",w,w,w,w,w,A.o(t).ok.z,w,w,w,w)
return A.eA(A.a([A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Dismiss",w,!1,w,C.B,w,w,w,new B.cDX(d),C.C,C.A,!1,w,w,w,C.G,w,C.a1),A.nc(A.v("Sign Out & Start Fresh",w,w,w,w,w,A.bK(w,w,v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w,w),w,w,new B.cDY(d,t),w,w),A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Upload Local Backup",w,!1,w,C.B,w,w,w,new B.cDZ(d,t),C.C,C.A,!1,w,w,w,C.G,w,C.aK)],x.p),s,w,u,w,!1,D.c1T,w)},
$S:18}
B.cDX.prototype={
$0(){return A.ae(this.a,!1).bM()},
$S:0}
B.cDY.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ae(u.a,!1).bM()
t=u.b
if(t.e!=null)J.ar(A.ab(t,!1,x.g),new B.J2())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.cDZ.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ae(u.a,!1).bM()
t=u.b
w=t.e!=null?2:3
break
case 2:s=A.ab(t,!1,x.g)
s.A(0,new B.pU(D.dB))
w=4
return A.c($.mL().Dk(!1),$async$$0)
case 4:if(!((s.e.c&4)!==0||A.es.prototype.gjH.call(s)))s.A(0,D.oY)
case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.dbp.prototype={
$0(){var w,v,u=this.a,t=this.b,s=t.a
u.y=s.kr(0,t.bJ(0,"last_storage_breakdown_check"))
w=s.kr(0,t.bJ(0,"sb_remote"))
v=s.kr(0,t.bJ(0,"sb_remote_docs"))
if(w!=null)u.e=A.eu(x.G.a(C.V.es(0,w)),x.N,x.S)
if(v!=null)u.r=A.eu(x.G.a(C.V.es(0,v)),x.N,x.S)},
$S:0}
B.dbq.prototype={
$0(){this.a.w=!0},
$S:0}
B.dbr.prototype={
$0(){var w=this.a
w.d=this.b
w.f=this.c
w.w=!1},
$S:0}
B.dbs.prototype={
$0(){this.a.x=!0},
$S:0}
B.dbt.prototype={
$0(){var w=this.a
w.e=this.b
w.r=this.c
w.x=!1},
$S:0}
B.dbu.prototype={
$0(){this.a.y=this.b},
$S:0}
B.dbw.prototype={
$1(d){var w=this.a
return w.v(new B.dbv(w,d))},
$S:10}
B.dbv.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.cyj.prototype={
$2(d,e){return C.c.aS(e.b,d.b)},
$S:1660}
B.cyk.prototype={
$0(){var w=this.a
return w.v(new B.cyi(w))},
$S:0}
B.cyi.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.cyl.prototype={
$1(d){var w,v,u=null,t=this.a,s=A.Y(u,u,C.j,u,u,new A.Z(t.a.e.b.E(0.5),u,u,u,u,u,C.ab),u,5,u,u,u,u,u,5),r=t.a,q=r.f.Q
if(q==null)r=u
else{r=r.e
w=r.rx
r=q.X(w==null?r.k3:w)}r=A.as(A.v("."+d.a,u,u,u,u,u,r,u,u,u,u),1,u)
q=t.aJ1(d.b)
t=t.a
w=t.f.Q
if(w==null)t=u
else{t=t.e
v=t.rx
t=w.X(v==null?t.k3:v)}return new A.M(D.ayq,A.X(A.a([s,C.R,r,A.v(q,u,u,u,u,u,t,u,u,u,u)],x.p),C.k,u,C.f,C.l,0,u),u)},
$S:1661}
B.dpQ.prototype={
$1(d){return new B.VH(this.a,this.b,null)},
$S:z+41}
B.cBL.prototype={
$1(d){return C.e.n(d.a.toLowerCase(),this.a)},
$S:z+42}
B.cBT.prototype={
$0(){return A.a([],x.gD)},
$S:z+43}
B.cBU.prototype={
$1(d){return this.a.al(0,d)},
$S:z+44}
B.cBV.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.p3
if(e==null)e=f.k2
w=h.a
v=w.a.d
u=h.c
t=u.w
s=x.p
t=A.X(A.a([A.as(A.v(v,g,g,g,g,g,t==null?g:t.bR(C.D),g,g,g,g),1,g),A.aS(!1,!1,C.J,!0,g,g,g,!1,g,"Done",g,!1,g,C.B,g,g,g,new B.cBP(w,d),C.C,C.A,!1,g,g,g,C.G,g,C.a1)],s),C.k,g,C.f,C.l,0,g)
A.aG(d,C.P,x.J).toString
v=f.RG
if(v==null)v=f.k2
v=A.lE(g,C.a0,!1,g,!0,C.x,g,A.nT(),g,g,g,g,g,g,2,A.kS(g,new A.i5(4,A.V(12),C.y),g,C.RJ,g,g,g,g,!0,g,g,g,g,g,g,v,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,"Search fonts\u2026",g,g,g,g,g,g,g,g,g,!0,!0,!1,g,D.aHN,g,g,g,g,g,g,g,g,g,g,g,g),C.v,!0,g,!0,g,!1,g,C.cp,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,new B.cBQ(w),g,g,g,!1,g,g,!1,g,!0,g,C.bg,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.aE,g,C.bt,g,g,g,g)
r=w.e
r===$&&A.b()
r=A.a([new B.apu("",r.length===0,new B.cBR(w),f,u,g)],s)
for(q=h.d,p=q.length,o=h.e,n=0;n<q.length;q.length===p||(0,A.C)(q),++n){m=q[n]
l=A.a([new B.aSq(B.eb9(m),f,u,g)],s)
k=o.i(0,m)
k.toString
k=J.am(k)
while(k.p()){j=k.gH(k)
i=j.a
l.push(new B.apu(i,w.e===i,new B.cBS(w,j),f,u,g))}C.b.B(r,l)}r.push(C.bj)
return A.Y(g,A.a_(A.a([C.fH,new A.M(D.wB,t,g),new A.M(C.mK,v,g),C.aC,C.eB,A.as(A.ho(r,a0,g,g,g,g,C.N,!1),1,g)],s),C.k,C.f,C.l,0,C.m),C.j,g,g,new A.Z(e,g,g,new A.dC(new A.bq(20,20),new A.bq(20,20),C.ad,C.ad),g,g,C.o),g,g,g,g,g,g,g,g)},
$S:130}
B.cBP.prototype={
$0(){var w=A.ae(this.b,!1),v=this.a.e
v===$&&A.b()
return w.aG(v)},
$S:0}
B.cBQ.prototype={
$1(d){var w=this.a
return w.v(new B.cBO(w,d))},
$S:5}
B.cBO.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cBR.prototype={
$0(){var w=this.a
return w.v(new B.cBN(w))},
$S:0}
B.cBN.prototype={
$0(){return this.a.e=""},
$S:0}
B.cBS.prototype={
$0(){var w=this.a
return w.v(new B.cBM(w,this.b))},
$S:0}
B.cBM.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.byk.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=x.w,m=A.ax(d,o,n).w,l=this.b,k=l.p3
if(k==null)k=l.k2
n=A.ax(d,o,n).w
w=l.Q
if(w==null)w=l.y
v=A.V(12)
u=l.as
t=u==null
s=A.a0(D.aDQ,t?l.z:u,o,o,24)
r=this.a
q=A.o(d).ok.y
if(q==null)q=o
else q=q.aW(t?l.z:u,C.ai)
q=A.v(r.f,D.c72,o,o,o,o,q,o,o,o,o)
p=A.o(d).ok.z
if(p==null)l=o
else l=p.X((t?l.z:u).E(0.8))
u=x.p
return new A.M(new A.a4(0,0,0,m.f.d),A.Y(o,A.a_(A.a([C.fH,new A.M(new A.a4(24,16,24,24+n.w.d),A.a_(A.a([A.Y(o,A.X(A.a([s,C.dd,A.as(A.a_(A.a([q,C.T,A.v("This action will not revoke Google Drive access",D.c73,o,o,o,o,l,o,o,o,o)],u),C.w,C.f,C.l,0,C.m),1,o)],u),C.w,o,C.f,C.l,0,o),C.j,o,o,new A.Z(w,o,o,v,o,o,C.o),o,o,o,o,C.aO,o,o,o),C.bj,A.X(A.a([A.aS(!1,!1,C.J,!0,o,o,o,!1,o,"Cancel",o,!1,o,C.B,o,o,o,r.e,C.C,C.A,!1,o,o,o,C.G,o,C.eK),C.R,A.aS(!1,!1,C.J,!0,o,o,o,!1,o,r.r,o,!1,o,C.B,o,o,o,r.d,C.C,C.A,!1,o,o,o,C.G,o,C.aK)],u),C.k,o,C.eo,C.l,0,o)],u),C.w,C.f,C.q,0,C.m),o)],u),C.k,C.f,C.q,0,C.m),C.j,o,o,new A.Z(k,o,o,new A.dC(new A.bq(20,20),new A.bq(20,20),C.ad,C.ad),o,o,C.o),o,o,o,o,o,o,o,o),o)},
$S:z+45}
B.dh7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.El()},
$S:2}
B.dh6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=m===D.dB||m===D.iK
m=this.b
w=m.p3
if(w==null)w=m.k2
v=A.V(12)
u=m.to
if(u==null){u=m.C
if(u==null)u=m.k3}t=A.a0(D.xq,m.b,n,n,20)
s=this.c
r=s.w
q=x.p
r=A.X(A.a([t,C.R,A.v("Backup Status",n,n,n,n,n,r==null?n:r.aW(m.k3,C.D),n,n,n,n)],q),C.k,n,C.f,C.l,0,n)
t=this.a
p=e.fy
o=p==null
r=A.a([r,C.a2,t.P8(m,d,"Last Sync",s,o?"Never":p)],q)
p=e.id
if(p!=null&&!o)C.b.B(r,A.a([C.T,t.P8(m,d,"Sync Duration",s,C.d.aL(p/1000,1)+"s")],q))
p=e.k2
if(p!=null&&e.k3!=null&&!o){p=t.P8(m,d,"\u2191 Upload",s,t.ael(p))
o=e.k3
o.toString
C.b.B(r,A.a([C.T,p,C.T,t.P8(m,d,"\u2193 Download",s,t.ael(o))],q))}else{p=e.k1
if(p!=null&&!o)C.b.B(r,A.a([C.T,t.P8(m,d,"Network Usage",s,t.ael(p))],q))}r.push(C.aw)
if(!l)C.b.B(r,A.a([C.a2,new A.aq(1/0,n,A.PI(D.aGw,D.c2X,new B.dh5(t,e,d),A.ku(n,n,n,n,C.eS,n,n,n,n)),n)],q))
return A.jx(new A.M(C.bg,A.a_(r,C.w,C.f,C.l,0,C.m),n),n,w,0,C.F,new A.cq(v,new A.aZ(u,1,C.O,-1)),n)},
$S:z+15}
B.dh5.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.b.b
if(!(s===D.Tw||s===D.EY)){A.cf(t.c,"No internet connection",null,null,null,null,C.aq)
w=1
break}s=t.a
w=$.mL().as?3:5
break
case 3:w=6
return A.c(s.El(),$async$$0)
case 6:w=4
break
case 5:w=7
return A.c(s.Kq(),$async$$0)
case 7:case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
B.bzM.prototype={
$0(){return B.dp1(this.a,this.b.c)},
$S:0}
B.bTC.prototype={
$2(d,e){var w,v,u,t,s=null,r="http",q=A.o(d).ax,p=A.o(d).ok,o=e.cx
o=o.length!==0&&C.e.aM(o,r)
if(o)w=new A.yI(e.cx,1,s,C.qR)
else{o=e.cy
if(o.length!==0)w=new A.kJ(o,1)
else{o=e.cx
w=o.length!==0&&C.e.aM(o,r)?new A.yI(o,1,s,C.qR):s}}v=!0
if(e.p4===D.eW)if(e.CW.length===0){o=e.cx
o=o.length!==0&&C.e.aM(o,r)
v=o}if(v)o=q.b
else{o=q.to
if(o==null){o=q.C
if(o==null)o=q.k3}}o=A.b7(o,2.5)
u=q.p3
if(u==null)u=q.k2
if(!v){t=q.rx
t=A.a0(D.aE4,t==null?q.k3:t,s,s,38)}else{t=this.a
t=w!=null?A.eG(A.V(38),A.uo(new B.bTB(t,e,q,p),C.br,s,!1,76,w,s,s,s,76),C.W):t.awP(e.ch,e.CW,q,p)}o=A.Y(s,A.rK(u,s,t,s,s,s,s,s,38),C.j,s,s,new A.Z(s,s,o,s,s,s,C.ab),s,s,s,s,s,s,s,s)
u=e.ch
u=u.length!==0?u:"Not signed in"
t=p.w
o=A.a([o,C.aw,A.v(u,s,s,s,s,s,t==null?s:t.aW(q.k3,C.D),C.ak,s,s,s),F.KW],x.p)
if(v&&e.CW.length!==0){u=p.Q
if(u==null)u=s
else{t=q.rx
u=u.X(t==null?q.k3:t)}o.push(A.v(e.CW,s,s,s,s,s,u,C.ak,s,s,s))}return A.a_(o,C.k,C.f,C.l,0,C.m)},
$S:z+46}
B.bTB.prototype={
$3(d,e,f){var w=this,v=w.b
return w.a.awP(v.ch,v.CW,w.c,w.d)},
$S:113}
B.cEk.prototype={
$2(d,e){return d.a!==e.a},
$S:z+0}
B.cEl.prototype={
$2(d,e){var w,v,u=e.a
if(u===D.dB||u===D.iK){u=this.a
w=u.f
if(w!=null)w.am(0)
if(u.d||!u.e)u.v(new B.cEd(u))}else{w=this.a
if(w.e){v=w.e=!1
if(u!==D.eV?u!==D.kT:v){w.v(new B.cEe(w))
u=w.f
if(u!=null)u.am(0)
w.f=A.dF(C.kK,new B.cEf(w))}}}},
$S:z+1}
B.cEd.prototype={
$0(){var w=this.a
w.d=!1
w.e=!0},
$S:0}
B.cEe.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cEf.prototype={
$0(){var w=this.a
if(w.c!=null)w.v(new B.cEc(w))},
$S:0}
B.cEc.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cEj.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.a,i=j===D.dB||j===D.iK,h=i||this.a.d
if(i){w=this.a
w.r=e.p2}else{w=this.a
v=w.r
if(v.length!==0){u=A.U(v).h("P<1,hc>")
v=A.z(new A.P(v,new B.cEg(),u),u.h("ad.E"))
w.r=v}}if(!h)t=D.bV4
else{s=A.o(d).ax
r=A.o(d).ok
q=i?e.p2:w.r
v=w.d
if(v)p="Sync Completed"
else p=j===D.iK?"Processing":"Syncing"
j=v?"Sync completed successfully":p+" in progress"
u=s.p3
if(u==null)u=s.k2
if(v)v=s.b.E(0.5)
else{v=s.to
if(v==null){v=s.C
if(v==null)v=s.k3}}o=w.d
n=o?C.eX:D.Vo
if(o)m=s.b
else{m=s.rx
if(m==null)m=s.k3}m=A.a0(n,m,k,k,20)
n=r.w
if(n==null)o=k
else{n=n.aW(o?s.b:s.k3,C.D)
o=n}n=x.p
o=A.X(A.a([m,C.R,A.v(p,k,k,k,k,k,o,k,k,k,k)],n),C.k,k,C.f,C.l,0,k)
m=A.V(4)
l=s.RG
if(w.d){if(l==null)l=s.k2
l=A.JF(l,k,s.b,3,1,k)}else{if(l==null)l=s.k2
l=A.JF(l,k,s.b,3,k,k)}l=A.a([o,C.dG,A.eG(m,l,C.W)],n)
if(q.length!==0){o=A.a([C.aw],n)
C.b.B(o,new A.P(q,new B.cEh(w,s,r),A.U(q).h("P<1,f>")))
C.b.B(l,o)}t=A.bh(k,k,k,new B.aMW(A.a_(l,C.w,C.f,C.l,0,C.m),u,v,k),!1,k,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,D.c7v,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,C.Q,k)}return A.pG(t,C.hc,A.rv(),C.aW,C.rx,new B.cEi())},
$S:z+47}
B.cEg.prototype={
$1(d){if(d.b===C.jd)return new A.hc(d.a,C.fY,d.c)
return d},
$S:1662}
B.cEh.prototype={
$1(d){var w=this.a.d?new A.hc(d.a,C.Aj,null):d
return new B.a6S(w,this.b,this.c,null)},
$S:z+48}
B.cEi.prototype={
$2(d,e){return new A.el(e,!1,A.aNd(new A.mN(-1,-1),C.N,d,e),null)},
$S:280}
B.bTi.prototype={
$0(){return this.a.aFf(this.b)},
$S:0}
B.bTj.prototype={
$0(){return this.a.aFf(this.b)},
$S:0}
B.bTk.prototype={
$0(){this.a.c.n_(D.aji,"Backups")},
$S:0}
B.bTl.prototype={
$0(){this.a.c.n_(new B.aO7(this.b,null),"Storage usage")},
$S:0}
B.bTm.prototype={
$0(){var w=x.g
this.a.d.n_(A.jj(D.ag0,A.ab(this.b,!1,w),w),"Theme")},
$S:0}
B.bTn.prototype={
$0(){this.a.d.n_(D.aBU,"Fonts")},
$S:0}
B.bTo.prototype={
$0(){this.a.d.n_(D.auo,"Content")},
$S:0}
B.bTp.prototype={
$0(){this.a.d.n_(D.c3w,"Thumbnails")},
$S:0}
B.bTs.prototype={
$0(){this.a.d.n_(C.Lm,"Tags")},
$S:0}
B.bTt.prototype={
$0(){this.a.d.n_(F.ad9,"Reminders")},
$S:0}
B.dmU.prototype={
$1(d){return A.jj(d,this.a,x.g)},
$S:293}
B.dmG.prototype={
$2(d,e){return this.a.$1(new B.aJX(e,this.b,null))},
$S:z+3}
B.dmF.prototype={
$2(d,e){var w=x.g
return A.jj(new B.ZN(this.a,null),A.ab(d,!1,w),w)},
$S:z+8}
B.dmH.prototype={
$2(d,e){return this.a.$1(new B.aJY(this.b,e,null))},
$S:z+3}
B.dmM.prototype={
$2(d,e){var w=x.g
return A.jj(D.ag0,A.ab(d,!1,w),w)},
$S:z+8}
B.dmN.prototype={
$2(d,e){return this.a.$1(new B.aK_(this.b,e,null))},
$S:z+3}
B.dmO.prototype={
$2(d,e){return C.Lm},
$S:z+51}
B.dmP.prototype={
$2(d,e){var w,v=null,u=A.o(d).ax,t=u.p3
u=t==null?u.k2:t
t=e.x
w=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(F.xr,"Template gallery",new B.dmE(e),e.gmg()==="Templates",t,v)],w),u,C.F,v)],w),v,v,C.bV,v,v,C.N,!1)},
$S:z+16}
B.dmE.prototype={
$0(){return this.a.n_(D.afr,"Templates")},
$S:0}
B.dmQ.prototype={
$2(d,e){return D.afr},
$S:z+53}
B.dmR.prototype={
$2(d,e){return this.a.$1(new B.aK0(this.b,e,null))},
$S:z+3}
B.dmS.prototype={
$2(d,e){var w=x.g
return A.jj(D.a8K,A.ab(d,!1,w),w)},
$S:z+8}
B.dmT.prototype={
$2(d,e){return this.a.$1(new B.aK1(this.b,e,null))},
$S:z+3}
B.dmI.prototype={
$2(d,e){return D.af3},
$S:z+54}
B.dmJ.prototype={
$2(d,e){var w,v=null,u=A.o(d).ax,t=u.p3
u=t==null?u.k2:t
t=e.x
w=x.p
return A.ho(A.a([B.p4(A.a([new B.mH(C.Ff,"Feature Guides",new B.dmD(e),e.gmg()==="Feature Guides",t,v)],w),u,C.F,v)],w),v,v,C.bV,v,v,C.N,!1)},
$S:z+16}
B.dmD.prototype={
$0(){return this.a.n_(D.Tb,"Feature Guides")},
$S:0}
B.dmK.prototype={
$2(d,e){return D.Tb},
$S:z+55}
B.dmL.prototype={
$2(d,e){return this.a.$1(new B.aJW(null))},
$S:z+3}
B.bTu.prototype={
$0(){var w=x.g
this.a.d.n_(A.jj(D.a8K,A.ab(this.b,!1,w),w),"App lock")},
$S:0}
B.bTv.prototype={
$0(){this.a.d.n_(D.ajd,"Recording")},
$S:0}
B.bTw.prototype={
$0(){this.a.d.n_(D.bTv,"Sharing")},
$S:0}
B.bTx.prototype={
$0(){this.a.d.n_(D.af3,"Cleanup")},
$S:0}
B.bTy.prototype={
$0(){var w=x.g
this.a.d.n_(A.jj(D.av9,A.ab(this.b,!1,w),w),"Data")},
$S:0}
B.bTz.prototype={
$0(){var w=x.g
this.a.d.n_(A.jj(D.aCs,A.ab(this.b,!1,w),w),"History")},
$S:0}
B.bTA.prototype={
$0(){this.a.d.n_(D.avx,"Diagnostics")},
$S:0}
B.cgu.prototype={
$1(d){return this.aZr(d)},
aZr(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.WU(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.cgt(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.cgt.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cgv.prototype={
$1(d){return this.aZq(d)},
aZq(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.WY(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.cgs(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:561}
B.cgs.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.ckt.prototype={
$1(d){return this.aZx(d)},
aZx(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=A.ab(u.b,!1,x.b).a.a9j(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.cks(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.cks.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cku.prototype={
$1(d){return this.aZw(d)},
aZw(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=A.ab(u.b,!1,x.b).a.a9d(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.ckr(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.ckr.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.ckv.prototype={
$1(d){return this.aZv(d)},
aZv(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=A.ab(u.b,!1,x.b).a.a9e(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.ckq(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.ckq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.ckw.prototype={
$1(d){return this.aZu(d)},
aZu(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=A.ab(u.b,!1,x.b).a.a9g(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.ckp(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.ckp.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.ckx.prototype={
$1(d){return new A.eI(d.a,d.b,d.c,x.C)},
$S:1664}
B.cky.prototype={
$1(d){return this.aZt(d)},
aZt(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=A.ab(u.b,!1,x.b).a.a9f(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.cko(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.cko.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.blp.prototype={
$1(d){return this.aYF(d)},
aYF(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:A.mP(u.c,"Export in progress...",null,null,null,null,C.aq)
d.$2(0.2,"Preparing export files...")
t=u.d
s=u.e
r=u.a
q=r
w=2
return A.c(E.Zp("dev",t.b,F.rQ,t.a,s.a,s.b),$async$$1)
case 2:q.b=f
d.$2(0.65,"Packaging zip archive...")
s=r.b
s.toString
t=u.b
q=t
w=3
return A.c(E.IK(s),$async$$1)
case 3:q.a=f
d.$2(0.9,"Opening share sheet...")
q=r
w=4
return A.c($.nl().hL(0,A.nJ(!0,null,A.a([A.ps(t.a.b.a,null,null,null,null)],x.gr),null,null,"Scribble Notes export")),$async$$1)
case 4:q.a=f
d.$2(1,"Done")
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:116}
B.blr.prototype={
$1(d){var w,v,u=null,t=A.o(d).ax,s=A.a0(F.Fw,t.b,u,u,48),r=A.o(d).ok.r
r=A.v("Import from Zip",u,u,u,u,u,r==null?u:r.bR(C.L),u,u,u,u)
w=A.o(d).ok.z
if(w==null)w=u
else{v=t.rx
w=w.X(v==null?t.k3:v)}return A.dJ(!0,new A.M(D.aym,A.a_(A.a([s,C.bj,r,C.a2,A.v("Choose a ZIP exported from Scribble Notes.",u,u,u,u,u,w,C.ak,u,u,u),C.hF,new A.aq(1/0,54,A.aS(!1,!1,C.J,!0,u,u,F.G3,!1,u,"Import Zip",u,!1,u,C.B,u,u,u,new B.blq(d),C.C,C.A,!1,u,u,u,C.G,u,C.aK),u)],x.p),C.k,C.aM,C.q,0,C.m),u),!0,!1,C.F,!0,!0)},
$S:164}
B.blq.prototype={
$0(){return A.ae(this.a,!1).aG("zip")},
$S:0}
B.bls.prototype={
$1(d){var w,v,u,t,s,r,q=this.a.a
if(q!=null){w=null
t=d.b
s=d.e
if(t==="archive")w=(s==null?0:s)*0.05
else{r=d.d
if(s==null)s=0
v=r.e+r.a+r.b+r.c+r.d+s
s=this.b
u=s>0?C.d.G(v/s,0,1):1
w=0.05+u*0.95}s=C.d.G(w,0,1)
q.a.$5(d.a,s,d.d,d.c,t)}},
$S:z+56}
B.blu.prototype={
$1(d){return A.DO(new B.blt(this.a),!1,0.88,0.9,0.5)},
$S:562}
B.blt.prototype={
$2(d,e){return new B.QT(this.a,null)},
$S:z+73}
B.blv.prototype={
$1(d){var w=this
return new B.QU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+58}
B.blw.prototype={
$0(){var w,v,u=this
u.a.a=!1
w=u.b
v=w.a4$=$.aJ()
w.a0$=0
w=u.c
w.a4$=v
w.a0$=0
w=u.d
w.a4$=v
w.a0$=0
w=u.e
w.a4$=v
w.a0$=0
w=u.f
w.a4$=v
w.a0$=0
w=u.r
w.a4$=v
w.a0$=0},
$S:11}
B.blx.prototype={
$5(d,e,f,g,h){var w=this
if(w.a.a){w.b.sq(0,d)
if(g!=null)w.c.sq(0,g)
if(h!=null)w.d.sq(0,h)
if(e!=null)w.e.sq(0,e)
if(f!=null)w.f.sq(0,f)}},
$1(d){var w=null
return this.$5(d,w,w,w,w)},
$2(d,e){return this.$5(d,e,null,null,null)},
$4(d,e,f,g){return this.$5(d,e,f,g,null)},
$3(d,e,f){return this.$5(d,e,f,null,null)},
$S:z+59}
B.bly.prototype={
$1(d){if(this.a.a)this.b.sq(0,d)},
$S:z+60}
B.blz.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(!t.a.a||t.b.e==null){w=1
break}A.ae(t.b,!0).bM()
w=3
return A.c(A.hH(C.a6,null,x.H),$async$$0)
case 3:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
B.bln.prototype={
$1(d){var w=null
return A.eA(A.a([A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Cancel",w,!1,w,C.B,w,w,w,new B.bll(d),C.C,C.A,!1,w,w,w,C.G,w,C.a1),A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Clear Cache",w,!1,w,C.B,w,w,w,new B.blm(d),C.C,C.A,!1,w,w,w,C.G,w,C.aK)],x.p),D.c1y,w,w,w,!1,D.c1x,w)},
$S:18}
B.bll.prototype={
$0(){A.ae(this.a,!1).aG(!1)
return null},
$S:0}
B.blm.prototype={
$0(){A.ae(this.a,!1).aG(!0)
return null},
$S:0}
B.blo.prototype={
$1(d){return C.e.n(d,"/thumbnails/")||C.e.c3(d,"_thumb.jpg")},
$S:6}
B.blA.prototype={
$0(){return this.a.md(this.b)},
$S:0}
B.blB.prototype={
$0(){return this.a.ET(this.b)},
$S:0}
B.blC.prototype={
$0(){return B.e3l(this.a)},
$S:0}
B.blD.prototype={
$0(){return this.a.JJ(this.b)},
$S:0}
B.btu.prototype={
$0(){return A.dH6(this.a,this.b)},
$S:0}
B.cBX.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.c(B.eE3(u.b,u.c,u.d),$async$$0)
case 2:t=e
w=t!=null?3:4
break
case 3:w=5
return A.c(u.e.$1(t),$async$$0)
case 5:u.a.v(new B.cBW())
case 4:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.cBW.prototype={
$0(){},
$S:0}
B.cC_.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.b.a
s=t.WW("")
w=2
return A.c(s,$async$$0)
case 2:s=t.Nt("")
w=3
return A.c(s,$async$$0)
case 3:s=t.Nu("")
w=4
return A.c(s,$async$$0)
case 4:s=t.Nv("")
w=5
return A.c(s,$async$$0)
case 5:t=t.Nw("")
w=6
return A.c(t,$async$$0)
case 6:t=u.a
t.v(new B.cBZ(t))
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.cBZ.prototype={
$0(){var w=this.a
w.w=w.r=w.f=w.e=w.d=""},
$S:0}
B.cC0.prototype={
$1(d){return this.aZT(d)},
aZT(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.X5(d)
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:t=u.a
t.v(new B.cBY(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:296}
B.cBY.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cC1.prototype={
$1(d){return this.aZS(d)},
aZS(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a
s=t.WW(d)
w=2
return A.c(s,$async$$1)
case 2:s=t.Nt("")
w=3
return A.c(s,$async$$1)
case 3:s=t.Nu("")
w=4
return A.c(s,$async$$1)
case 4:s=t.Nv("")
w=5
return A.c(s,$async$$1)
case 5:t=t.Nw("")
w=6
return A.c(t,$async$$1)
case 6:t=u.a
t.d=d
t.w=t.r=t.f=t.e=""
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.cC2.prototype={
$1(d){return this.aZR(d)},
aZR(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.Nt(d)
w=2
return A.c(t,$async$$1)
case 2:u.a.e=d
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.cC3.prototype={
$1(d){return this.aZQ(d)},
aZQ(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.Nu(d)
w=2
return A.c(t,$async$$1)
case 2:u.a.f=d
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.cC4.prototype={
$1(d){return this.aZP(d)},
aZP(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.Nv(d)
w=2
return A.c(t,$async$$1)
case 2:u.a.r=d
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.cC5.prototype={
$1(d){return this.aZO(d)},
aZO(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.Nw(d)
w=2
return A.c(t,$async$$1)
case 2:u.a.w=d
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.bBo.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a4.r,e=J.cD(f),d=e.i_(f,new B.bBd()).gt(0),a0=e.i_(f,new B.bBe()).gt(0),a1=e.i_(f,new B.bBf()).gt(0),a2=e.i_(f,new B.bBg()).gt(0)
f=a4.d
e=J.cD(f)
w=e.i_(f,new B.bBh()).gt(0)
v=e.i_(f,new B.bBi()).gt(0)
u=e.i_(f,new B.bBj()).gt(0)
t=e.i_(f,new B.bBk()).gt(0)
f=this.b
e=A.a0(C.Um,f.y,g,g,20)
s=this.c
r=s.w
q=r==null
p=x.p
e=A.X(A.a([e,C.R,A.v("Files cleaned",g,g,g,g,g,q?g:r.bR(C.D),g,g,g,g)],p),C.k,g,C.f,C.l,0,g)
o=this.a
n=o.t9("Notes",""+d,f,s)
m=o.t9("Diary",""+a0,f,s)
l=o.t9("Event",""+a1,f,s)
k=o.t9("Habit",""+a2,f,s)
j=o.t9("Images",""+a4.x,f,s)
i=f.b
h=A.a0(D.aDB,i,g,g,20)
e=A.a([e,C.a2,n,C.aw,m,C.aw,l,C.aw,k,C.aw,j,C.bj,C.rD,C.bj,A.X(A.a([h,C.R,A.v("Files created",g,g,g,g,g,q?g:r.bR(C.D),g,g,g,g)],p),C.k,g,C.f,C.l,0,g),C.a2,o.t9("Notes",""+w,f,s),C.aw,o.t9("Diary",""+v,f,s),C.aw,o.t9("Event",""+u,f,s),C.aw,o.t9("Habit",""+t,f,s),C.aw,o.t9("Images",""+a4.y,f,s),C.aw,o.t9("Thumbnails",""+a4.z,f,s),C.aw,o.t9("Folders",""+J.aD(a4.f),f,s),C.bj,C.rD,C.bj],p)
if(!a4.ok){r=a4.a===D.iK
q=r?g:new B.bBl(a3)
o=A.V(8)
f=f.d
f=(f==null?i:f).E(0.3)
n=A.V(8)
s=s.z
if(r)s=A.X(A.a([new A.aq(20,20,new A.mO(20,i,g),g),C.aG,A.v("Checking...",g,g,g,g,g,s==null?g:s.aW(i,C.D),g,g,g,g)],p),C.k,g,C.aM,C.l,0,g)
else{r=A.a0(D.aD7,i,g,g,20)
s=A.X(A.a([r,C.R,A.v("View pending actions",g,g,g,g,g,s==null?g:s.aW(i,C.D),g,g,g,g)],p),C.k,g,C.aM,C.l,0,g)}e.push(A.cg(!1,o,!0,A.Y(g,s,C.j,g,g,new A.Z(f,g,g,n,g,g,C.o),g,g,g,g,C.aO,g,g,g),g,!0,!1,g,g,g,g,g,g,g,g,g,g,g,q,g,g,g,g,g,g,g))}else e.push(A.cg(!1,A.V(8),!0,new A.ej(new B.bBm(a4,f,s),g),g,!0,!1,g,g,g,g,g,g,g,g,g,g,g,new B.bBn(a3,a4),g,g,g,g,g,g,g))
e.push(C.bj)
return A.ho(e,g,g,D.wB,g,g,C.N,!1)},
$S:z+61}
B.bBd.prototype={
$1(d){return d.b==="note"},
$S:132}
B.bBe.prototype={
$1(d){return d.b==="diary"},
$S:132}
B.bBf.prototype={
$1(d){return d.b==="event"},
$S:132}
B.bBg.prototype={
$1(d){return d.b==="habit"},
$S:132}
B.bBh.prototype={
$1(d){return!C.cH.n(0,d.d)},
$S:4}
B.bBi.prototype={
$1(d){return d.d==="diary"},
$S:4}
B.bBj.prototype={
$1(d){return d.d==="event"},
$S:4}
B.bBk.prototype={
$1(d){return d.d==="habit"},
$S:4}
B.bBl.prototype={
$0(){J.ar(A.ab(this.a,!1,x.g),new B.JL())},
$S:0}
B.bBn.prototype={
$0(){var w=null,v=this.a
A.dO(w,w,!0,w,new B.bBb(v,this.b),v,w,!0,!0,x.H).bs(0,new B.bBc(v),x.h)},
$S:0}
B.bBb.prototype={
$1(d){var w=this.a,v=this.b
return A.dKo(v.p3===0,new A.agd(A.ab(w,!1,x.W)),new B.bBa(w),v.at,v.ax,v.as,C.HX)},
$S:504}
B.bBa.prototype={
$2(d,e){J.ar(A.ab(this.a,!1,x.g),new B.Rm(d,e))},
$S:67}
B.bBc.prototype={
$1(d){var w=this.a
if(w.e!=null)J.ar(A.ab(w,!1,x.g),new B.JL())},
$S:20}
B.bBm.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.a,o=p.as.length+p.at.length+p.ax.length
p=o<=0
w=this.b
if(p){v=w.RG
v=(v==null?w.k2:v).E(0.3)}else{v=w.id
v=(v==null?w.fy:v).E(0.3)}u=A.V(8)
t=p?C.p8:F.Fn
if(p){s=w.CW
if(s==null)s=w.y}else s=w.fy
s=A.a0(t,s,q,q,20)
t=p?"View pending actions":"View pending actions ("+o+")"
r=this.c.z
if(r==null)p=q
else{if(p){p=w.rx
if(p==null)p=w.k3}else p=w.fy
p=r.aW(p,C.D)}return A.Y(q,A.X(A.a([s,C.R,A.v(t,q,q,q,q,q,p,q,q,q,q)],x.p),C.k,q,C.aM,C.l,0,q),C.j,q,q,new A.Z(v,q,q,u,q,q,C.o),q,q,q,q,C.aO,q,q,q)},
$S:247}
B.cJP.prototype={
$2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.to,a3=a2==null
if(a3){w=a1.C
if(w==null)w=a1.k3}else w=a2
w=A.aY(A.Y(a0,a0,C.j,a0,a0,new A.Z(w,a0,a0,A.V(2),a0,a0,C.o),a0,4,a0,D.awS,a0,a0,a0,40),a0,a0)
v=d.c
u=v.r
u=A.v("Import Preview",a0,a0,a0,a0,a0,u==null?a0:u.bR(C.L),a0,a0,a0,a0)
t=d.d
s=t.b
r=s.gaWd(0)
q=v.z
p=q==null
if(p)o=a0
else{o=a1.rx
o=q.X(o==null?a1.k3:o)}o=A.v(""+r+" items \u2022 "+t.c+" media files",a0,a0,a0,a0,a0,o,a0,a0,a0,a0)
r=a1.RG
n=r==null
m=n?a1.k2:r
l=a1.k3
m=B.xl(a4,"Notes",s.a,m,l,a0)
k=a1.cy
if(k==null){k=a1.CW
if(k==null)k=a1.y}j=a1.db
if(j==null){j=a1.cx
if(j==null)j=a1.z}j=B.xl(a4,"Diaries",s.b,k,j,a0)
k=a1.Q
if(k==null)k=a1.y
i=a1.as
if(i==null)i=a1.z
i=B.xl(a4,"Events",s.c,k,i,a0)
k=a1.d
if(k==null)k=a1.b
h=a1.e
if(h==null)h=a1.c
g=x.p
h=A.a_(A.a([u,C.cA,o,C.dG,A.ia(C.bM,A.a([m,j,i,B.xl(a4,"Habits",s.d,k,h,a0)],g),C.bC,C.a5,8,8),C.cA],g),C.w,C.f,C.q,0,C.m)
k=A.a([],g)
if(d.e){u=n?a1.k2:r
s=A.V(12)
o=A.a0(D.aFU,a1.fy,a0,a0,16)
m=t.d
j=m===1?"":"s"
i=v.at
i=i==null?a0:i.aW(l,C.L)
i=A.X(A.a([o,C.aL,A.as(A.v(""+m+" item"+j+" already exist on this device",a0,a0,a0,a0,a0,i,a0,a0,a0,a0),1,a0)],g),C.k,a0,C.f,C.l,0,a0)
j=v.Q
if(j==null)o=a0
else{o=a1.rx
o=j.X(o==null?l:o)}m=d.a
C.b.B(k,A.a([A.Y(a0,A.a_(A.a([i,C.dG,A.v("What should happen to conflicting items?",a0,a0,a0,a0,a0,o,a0,a0,a0,a0),C.T,m.aiW(a4,D.aFT,"Overwrite existing","Replace local items with imported versions",D.W2),m.aiW(a4,F.Vh,"Skip duplicates","Keep existing items, skip incoming duplicates",D.aIJ),m.aiW(a4,F.pf,"Import as copies","Create a new copy alongside existing items",D.aIK)],g),C.w,C.f,C.l,0,C.m),C.j,a0,a0,new A.Z(u,a0,a0,s,a0,a0,C.o),a0,a0,a0,a0,F.wA,a0,a0,1/0),C.fz],g))}u=(n?a1.k2:r).E(0.4)
s=A.V(12)
if(a3){o=a1.C
if(o==null)o=l}else o=a2
o=A.b7(o.E(0.5),1)
m=d.a
j=m.e
i=A.v("Permanently delete matching items currently in Trash",a0,a0,a0,a0,a0,p?a0:q.bR(C.D),a0,a0,a0,a0)
v=v.Q
f=v==null
if(f)e=a0
else{e=a1.rx
e=v.X(e==null?l:e)}k.push(A.Y(a0,A.Hy(C.mI,C.n6,!0,new B.cJK(m),a0,A.v("Deletes matching trashed items and their media permanently before importing fresh active copies",a0,a0,a0,a0,a0,e,a0,a0,a0,a0),i,j),C.j,a0,a0,new A.Z(u,a0,o,s,a0,a0,C.o),a0,a0,a0,C.DF,a0,a0,a0,1/0))
u=(n?a1.k2:r).E(0.4)
s=A.V(12)
if(a3){a2=a1.C
if(a2==null)a2=l}a2=A.b7(a2.E(0.5),1)
a3=m.f
r=A.v("Generate fresh IDs for imported items",a0,a0,a0,a0,a0,p?a0:q.bR(C.D),a0,a0,a0,a0)
if(f)a1=a0
else{a1=a1.rx
a1=v.X(a1==null?l:a1)}k.push(A.Y(a0,A.Hy(C.mI,C.n6,!0,new B.cJL(m),a0,A.v("Detaches imported items from cloud sync history, preventing them from being deleted if they were previously removed on another device.",a0,a0,a0,a0,a0,a1,a0,a0,a0,a0),r,a3),C.j,a0,a0,new A.Z(u,a0,a2,s,a0,a0,C.o),a0,a0,a0,C.DF,a0,a0,a0,1/0))
a1=m.r
a1===$&&A.b()
k.push(new B.adp(t.e,a1,new B.cJM(m),a0))
k.push(C.fz)
k=A.d9(A.a_(k,C.w,C.f,C.q,0,C.m),a0,C.v,a0,D.ay3,a0,a0,a0,!1,C.N)
a1=A.as(A.aS(!1,!1,C.J,!0,a0,a0,a0,!1,a0,"Cancel",a0,!1,a0,C.B,a0,a0,a0,new B.cJN(a4),C.C,C.A,!1,a0,a0,a0,C.G,a0,C.ig),2,a0)
return A.a_(A.a([w,new A.M(D.ayb,h,a0),C.eB,new A.dh(1,C.aA,k,a0),C.eB,new A.M(new A.a4(20,12,20,12+d.f),A.X(A.a([a1,C.aG,A.as(A.aS(!1,!1,C.J,!0,a0,a0,C.xx,!1,a0,"Import Now",a0,!1,a0,C.B,a0,a0,a0,m.r.a===0?a0:new B.cJO(m,a4),C.C,C.A,!1,a0,a0,a0,C.G,a0,C.aK),3,a0)],g),C.k,a0,C.f,C.l,0,a0),a0)],g),C.k,C.f,C.q,0,C.m)},
$S:162}
B.cJK.prototype={
$1(d){var w=this.a
return w.v(new B.cJJ(w,d))},
$S:52}
B.cJJ.prototype={
$0(){return this.a.e=this.b!==!1},
$S:0}
B.cJL.prototype={
$1(d){var w=this.a
return w.v(new B.cJI(w,d))},
$S:52}
B.cJI.prototype={
$0(){return this.a.f=this.b===!0},
$S:0}
B.cJM.prototype={
$1(d){var w=this.a
return w.v(new B.cJH(w,d))},
$S:297}
B.cJH.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cJN.prototype={
$0(){return A.ae(this.a,!1).aG(null)},
$S:0}
B.cJO.prototype={
$0(){var w=A.ae(this.b,!1),v=this.a,u=v.d,t=v.e,s=v.f
v=v.r
v===$&&A.b()
return w.aG(new B.adn(u,t,v,s))},
$S:0}
B.cJG.prototype={
$0(){var w=this.a
return w.v(new B.cJF(w,this.b))},
$S:0}
B.cJF.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cJY.prototype={
$3(d,e,f){var w,v=this
if(e!=null)return v.a.bfk(d,e,v.b,v.c)
w=v.a
return new A.fp(w.a.f,new B.cJX(w,v.c,v.b),null,null,x.or)},
$S:z+62}
B.cJX.prototype={
$3(d,e,f){var w=this.a
return new A.fp(w.a.c,new B.cJW(w,e,this.b,this.c),null,null,x.cQ)},
$S:1668}
B.cJW.prototype={
$3(d,e,f){var w=this,v=w.a
return new A.fp(v.a.d,new B.cJV(v,w.b,w.c,w.d,e),null,null,x.dy)},
$S:1669}
B.cJV.prototype={
$3(d,e,f){var w=this,v=w.a
return new A.fp(v.a.e,new B.cJU(v,w.b,w.c,w.d,e,w.e),null,null,x.dy)},
$S:1670}
B.cJU.prototype={
$3(d,e,f){var w=this,v=w.a
return new A.fp(v.a.r,new B.cJT(v,w.b,w.c,w.d,w.e,w.f,e),null,null,x.ks)},
$S:z+63}
B.cJT.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=x.p,j=A.a([],k),i=m.b
if(i==null)j.push(C.o7)
else{w=m.a
v=w.d
v===$&&A.b()
u=m.c
w=A.e5(v,new B.cJS(w,i,u),l)
i=C.d.aL(i*100,2)
v=m.d.as
v=v==null?l:v.aW(u.b,C.L)
C.b.B(j,A.a([w,C.aw,A.v(i+"%",l,l,l,l,l,v,l,l,l,l)],k))}j.push(C.KU)
i=A.a([],k)
w=m.e
v=m.f
u=m.d
t=u.w
if(w==null)i.push(A.as(A.v(v,l,l,l,l,l,t==null?l:t.bR(C.D),C.fB,l,l,l),1,l))
else{s=t==null
v=A.a([new A.aq(108,l,A.v(v,l,l,l,l,l,s?l:t.bR(C.D),C.fB,l,l,l),l)],k)
r=m.r
if(r!=null){q=m.c
p=q.d
if(p==null)p=q.b
o=A.V(6)
u=u.ax
if(u==null)u=l
else{n=q.e
u=u.aW(n==null?q.c:n,C.L)}C.b.B(v,A.a([C.R,new A.aq(68,l,A.Y(C.M,A.v(r,l,1,C.K,l,l,u,C.ak,l,l,l),C.j,l,l,new A.Z(p,l,l,o,l,l,C.o),l,l,l,l,C.kQ,l,l,l),l)],k))}v.push(C.aG)
v.push(A.as(A.v(w,l,1,C.K,l,l,s?l:t.aW(m.c.b,C.D),l,l,l,l),1,l))
C.b.B(i,v)}j.push(A.X(i,C.k,l,C.f,C.l,0,l))
i=m.a
if(i.a.x!=null){w=A.a([],k)
v=i.a.x.e
if(v>0){u=e==null?l:e.e
if(u==null)u=0
t=m.c
s=t.R8
if(s==null)s=t.k2
w.push(B.xl(d,"Folders",u,s,t.k3,v))}v=e==null
u=v?l:e.a
if(u==null)u=0
t=i.a.x.a
s=m.c
r=s.RG
if(r==null)r=s.k2
w.push(B.xl(d,"Notes",u,r,s.k3,t))
u=v?l:e.b
if(u==null)u=0
t=i.a.x.b
r=s.cy
if(r==null){r=s.CW
if(r==null)r=s.y}q=s.db
if(q==null){q=s.cx
if(q==null)q=s.z}w.push(B.xl(d,"Diaries",u,r,q,t))
u=v?l:e.c
if(u==null)u=0
t=i.a.x.c
r=s.Q
if(r==null)r=s.y
q=s.as
w.push(B.xl(d,"Events",u,r,q==null?s.z:q,t))
v=v?l:e.d
if(v==null)v=0
i=i.a.x.d
u=s.d
if(u==null)u=s.b
t=s.e
w.push(B.xl(d,"Habits",v,u,t==null?s.c:t,i))
C.b.B(j,A.a([C.bj,A.ia(C.qT,w,C.bC,C.a5,8,8)],k))}return A.a_(j,C.k,C.f,C.q,0,C.m)},
$S:z+64}
B.cJS.prototype={
$2(d,e){var w=this.a.d
w===$&&A.b()
w=w.x
w===$&&A.b()
return new B.a6D(this.b,w,this.c,null)},
$S:z+65}
B.cJQ.prototype={
$1(d){var w,v,u=null,t=this.a.Q
if(t==null)t=u
else{w=this.b
v=w.k1
t=t.X(v==null?w.go:v)}return A.v("\u2022 "+d,u,u,u,u,u,t,u,u,u,u)},
$S:1671}
B.cJR.prototype={
$0(){return A.ae(this.a,!0).bM()},
$S:0}
B.da5.prototype={
$2(d,e){var w=null,v=e.b,u=this.a,t=v*C.d.G(u.c,0,1),s=A.V(6),r=u.e,q=r.RG
q=A.a([A.Y(w,w,C.j,q==null?r.k2:q,w,w,w,w,w,w,w,w,w,w),A.Y(w,w,C.j,r.b,w,w,w,w,w,w,w,w,w,t)],x.p)
if(t>1){u=C.d.G((t+56)*u.d-56,0,t-1)
q.push(A.db(w,A.Y(w,w,C.j,w,w,new A.Z(w,w,w,w,w,new A.hP(C.b7,C.cC,C.bc,A.a([C.r,r.c.E(0.35),C.r],x.bk),w,w),C.o),w,10,w,w,w,w,w,56),w,w,u,w,w,w))}return A.eG(s,new A.aq(v,10,new A.bm(C.a7,w,C.ag,C.x,q,w),w),C.W)},
$S:459}
B.bDk.prototype={
$1(d){var w=d==null?null:d.b
return w===this.a},
$S:z+17}
B.bDl.prototype={
$0(){return null},
$S:11}
B.bDm.prototype={
$1(d){return d.x===this.a},
$S:z+5}
B.bDn.prototype={
$1(d){var w=d==null?null:d.b
return w==this.a.a},
$S:z+17}
B.bDo.prototype={
$0(){return null},
$S:11}
B.bDp.prototype={
$1(d){return d.x===this.a.b&&this.b.n(0,d.b)},
$S:z+5}
B.bDq.prototype={
$1(d){return d.a===this.a},
$S:z+5}
B.bDr.prototype={
$1(d){return this.a.bvF(this.b.a,d)},
$S:52}
B.cjk.prototype={
$1(d){return new A.Wf(0,d)},
$S:z+70}
B.cjm.prototype={
$1(d){return d.b},
$S:z+71}
B.cjo.prototype={
$2(d,e){var w,v,u=this,t=u.b,s=d.b
if(t.n(0,s))return
t.A(0,s)
u.c.push(new A.Wf(e,d))
t=J.cG(u.a.d,new B.cjp(d))
w=A.z(t,t.$ti.h("D.E"))
C.b.cK(w,new B.cjq())
for(t=w.length,s=e+1,v=0;v<w.length;w.length===t||(0,A.C)(w),++v)u.$2(w[v],s)},
$S:z+72}
B.cjp.prototype={
$1(d){return d.x===this.a.b},
$S:z+5}
B.cjq.prototype={
$2(d,e){return C.e.aS(d.c.toLowerCase(),e.c.toLowerCase())},
$S:z+12}
B.cjl.prototype={
$1(d){var w=d.x
return w==null||!this.a.n(0,w)},
$S:z+5}
B.cjn.prototype={
$2(d,e){return C.e.aS(d.c.toLowerCase(),e.c.toLowerCase())},
$S:z+12}
B.cjr.prototype={
$1(d){return this.a.r.$2(this.b.b.b,d)},
$S:52}
B.cLB.prototype={
$0(){var w=this.a
return w.f.$1(!w.e)},
$S:0}
B.cYM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="passcode",j=e.e,i=J.a6(j)
if(i.gab(j))return C.a8
w=i.gP(j)
v=w.r.length!==0
u=w.x==="true"
if(v&&m.a.d==="none"){m.a.d=k
m.b.a.Ae(k)}j=m.a
t=j.d==="biometric"
s=v&&!u
i=A.o(d).ax
r=i.p3
i=r==null?i.k2:r
r=x.J
if(v){A.aG(d,C.P,r).toString
q="Change Passcode"}else{A.aG(d,C.P,r).toString
q="Create Passcode"}p=v?D.aE6:D.TM
q=A.uF(!1,!0,p,l,q,l,l,new B.cYJ(d,w,e,v),l,l,l,l)
A.aG(d,C.P,r).toString
if(!s)p=v&&u?"Enable passcode first.":"Create a passcode first."
else if(t){A.aG(d,C.P,r).toString
p="Active on this device"}else{A.aG(d,C.P,r).toString
p="Off"}o=s&&t
n=x.p
o=A.a([q,A.le(!1,C.p9,"Use biometrics",s?new B.cYK(j,d,w,m.b,m.c,m.d):l,p,o)],n)
if(!u&&v){A.aG(d,C.P,r).toString
o.push(A.le(!1,C.Us,"Skip Passcode",new B.cYL(j,d,m.c,m.e,w,m.b),l,u))}return A.ho(A.a([B.p4(o,i,C.F,l)],n),l,l,C.aO,l,l,C.N,!1)},
$S:z+74}
B.cYJ.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
r=t.b
w=3
return A.c(B.aex(s,r),$async$$0)
case 3:if(!e||s.e==null){w=1
break}A.ae(s,!1).cS(A.aKH(t.c.p1,!t.d,r))
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
B.cYK.prototype={
$1(d){return this.b_5(d)},
b_5(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=!d?3:4
break
case 3:m=r.b
w=5
return A.c(B.aex(m,r.c),$async$$1)
case 5:if(!f){w=1
break}l=r.d.a.Ae("passcode")
w=6
return A.c(x.X.b(l)?l:A.b9(l,x.y),$async$$1)
case 6:if(m.e==null){w=1
break}m=r.a
m.v(new B.cYG(m))
w=1
break
case 4:m=r.b
l=x.y
w=9
return A.c(A.dO(null,null,!0,null,new B.cYH(r.e,m),m,null,!0,!0,l),$async$$1)
case 9:w=f===!0?7:8
break
case 7:t=11
q=new A.aGB()
w=14
return A.c(A.ayq(),$async$$1)
case 14:p=f
if(!p){if(m.e!=null)A.cf(m,"Biometrics are not available or not set up on this device.",null,null,null,null,C.aq)
w=1
break}w=15
return A.c(q.bWi("Please authenticate to enable biometric override",!0,!0),$async$$1)
case 15:o=f
w=o?16:17
break
case 16:k=r.d.a.Ae("biometric")
w=18
return A.c(x.X.b(k)?k:A.b9(k,l),$async$$1)
case 18:l=r.a
l.v(new B.cYI(l))
w=19
return A.c(r.f.a.q_(r.c.alU(0)),$async$$1)
case 19:case 17:t=2
w=13
break
case 11:t=10
i=s.pop()
l=A.a2(i)
if(l instanceof A.pa){n=l
if(m.e!=null)A.cf(m,"Biometrics failed: "+A.r(n.b),null,null,null,null,C.bo)}else throw i
w=13
break
case 10:w=2
break
case 13:case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$S:61}
B.cYG.prototype={
$0(){return this.a.d="passcode"},
$S:0}
B.cYH.prototype={
$1(d){var w,v,u,t=null,s=A.a0(C.p9,this.a.b,t,t,t),r=this.b,q=x.J
A.aG(r,C.P,q).toString
w=x.p
s=A.X(A.a([s,C.R,A.as(A.v("Enable Biometrics?",t,t,t,t,t,t,t,t,t,t),1,t)],w),C.k,t,C.f,C.l,0,t)
A.aG(r,C.P,q).toString
v=A.v("Your synced Passcode is currently securing this device.\n\nEnabling biometrics will override the passcode prompt on this specific device, allowing you to use Fingerprint or Face ID instead.\n\nDo you want to proceed?",t,t,t,t,t,t,t,t,t,t)
A.aG(r,C.P,q).toString
u=A.aS(!1,!1,C.J,!0,t,t,t,!1,t,"Cancel",t,!1,t,C.B,t,t,t,new B.cYD(d),C.C,C.A,!1,t,t,t,C.G,t,C.a1)
A.aG(r,C.P,q).toString
return A.eA(A.a([u,A.aS(!1,!1,C.J,!0,t,t,t,!1,t,"Yes, Enable",t,!1,t,C.B,t,t,t,new B.cYE(d),C.C,C.A,!1,t,t,t,C.G,t,C.aK)],w),v,t,t,t,!1,s,t)},
$S:18}
B.cYD.prototype={
$0(){return A.ae(this.a,!1).aG(!1)},
$S:0}
B.cYE.prototype={
$0(){return A.ae(this.a,!1).aG(!0)},
$S:0}
B.cYI.prototype={
$0(){return this.a.d="biometric"},
$S:0}
B.cYL.prototype={
$1(d){var w=this,v=null,u=w.b
if(d)A.e2(v,new B.cYF(w.a,w.c,u,w.d,w.e,w.f),v,v,u,!0,!0,!1,v,v,!1,!1,x.H)
else J.ar(A.ab(u,!1,x.g),new B.LU(!1))},
$S:10}
B.cYF.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=r.fy,p=A.a0(C.kX,q,s,s,48),o=t.c,n=x.J
A.aG(o,C.P,n).toString
w=t.d
v=A.v("Disable passcode protection?",s,s,s,s,s,w.r,C.ak,s,s,s)
A.aG(o,C.P,n).toString
w=w.z
if(w==null)w=s
else{u=r.rx
w=w.X(u==null?r.k3:u)}w=A.v("Your notes will no longer be protected by a passcode or biometrics. Anyone with access to this device can open the app.",s,s,s,s,s,w,C.ak,s,s,s)
r=A.ku(q,s,r.go,C.Ag,s,s,s,s,s)
A.aG(o,C.P,n).toString
return A.dJ(!0,new A.M(D.RX,A.a_(A.a([p,C.a2,v,C.T,w,C.bj,A.oL(A.v("Yes, disable protection",s,s,s,s,s,s,s,s,s,s),new B.cYB(t.a,d,o,t.e,t.f),r),C.T,A.nc(F.afT,s,s,new B.cYC(d),s,A.lj(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,C.Ag,s,s,s,s,s,s,s,s,s,s))],x.p),C.k,C.f,C.q,0,C.m),s),!0,!1,C.F,!0,!0)},
$S:164}
B.cYB.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ae(t.b,!1).bM()
s=t.c
w=3
return A.c(B.aex(s,t.d),$async$$0)
case 3:if(!e||s.e==null){w=1
break}J.ar(A.ab(s,!1,x.g),new B.LU(!0))
t.e.a.Ae("none")
s=t.a
s.v(new B.cYA(s))
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
B.cYA.prototype={
$0(){return this.a.d="none"},
$S:0}
B.cYC.prototype={
$0(){return A.ae(this.a,!1).bM()},
$S:0}
B.da_.prototype={
$1(d){return this.b_i(d)},
b_i(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.b.a
r=s.HH(d)
w=3
return A.c(r,$async$$1)
case 3:w=d?4:5
break
case 4:s=s.HI(!1)
w=6
return A.c(s,$async$$1)
case 6:case 5:s=t.a
if(s.c==null){w=1
break}s.v(new B.d9Z(s,d))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:61}
B.d9Z.prototype={
$0(){var w=this.a,v=this.b
w.w=v
if(v)w.r=!1},
$S:0}
B.da0.prototype={
$1(d){return this.b_h(d)},
b_h(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.b.a
r=s.HI(d)
w=3
return A.c(r,$async$$1)
case 3:w=d?4:5
break
case 4:s=s.HH(!1)
w=6
return A.c(s,$async$$1)
case 6:case 5:s=t.a
if(s.c==null){w=1
break}s.v(new B.d9Y(s,d))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:61}
B.d9Y.prototype={
$0(){var w=this.a,v=this.b
w.r=v
if(v)w.w=!1},
$S:0}
B.da1.prototype={
$1(d){return this.b_g(d)},
b_g(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.WX(d)
w=2
return A.c(t,$async$$1)
case 2:t=u.a
t.v(new B.d9X(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:61}
B.d9X.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.da2.prototype={
$1(d){return this.b_f(d)},
b_f(d){var w=0,v=A.l(x.H),u,t=this,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.b.a.X1(d.b)
w=3
return A.c(s,$async$$1)
case 3:s=t.a
if(s.c==null){w=1
break}s.v(new B.d9W(s,d))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:z+75}
B.d9W.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.da3.prototype={
$1(d){return this.b_e(d)},
b_e(d){var w=0,v=A.l(x.H),u,t=this,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.b.a.X0(d)
w=3
return A.c(s,$async$$1)
case 3:s=t.a
if(s.c==null){w=1
break}s.v(new B.d9V(s,d))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:84}
B.d9V.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.da4.prototype={
$1(d){return this.b_d(d)},
b_d(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.b.a.WZ(d)
w=2
return A.c(t,$async$$1)
case 2:t=u.a
t.v(new B.d9U(t,d))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:84}
B.d9U.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.de7.prototype={
$0(){var w=this.a
w.e=this.b
w.f=J.aD(this.c)
w.r=!0},
$S:0}
B.de8.prototype={
$0(){return this.a.w=!0},
$S:0}
B.de9.prototype={
$0(){return this.a.w=!1},
$S:0}
B.dea.prototype={
$0(){return A.ae(this.a,!1).cS(E.dMc(""))},
$S:0}
B.dff.prototype={
$1(d){return"Quality "+C.d.ah(d)+" percent"},
$S:220}
B.dfe.prototype={
$1(d){var w=this.a
w.v(new B.dfc(w,d))},
$S:34}
B.dfc.prototype={
$0(){return this.a.d=C.d.ah(this.b)},
$S:0}
B.dfd.prototype={
$1(d){return this.b_o(d)},
b_o(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a.a.X8(C.d.ah(d))
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:return A.j(null,v)}})
return A.k($async$$1,v)},
$S:296}
B.dfi.prototype={
$1(d){return"Maximum size "+C.d.ah(d)+" pixels"},
$S:220}
B.dfh.prototype={
$1(d){var w=this.a
w.v(new B.dfb(w,d))},
$S:34}
B.dfb.prototype={
$0(){return this.a.e=C.d.ah(this.b)},
$S:0}
B.dfg.prototype={
$1(d){return this.b_n(d)},
b_n(d){var w=0,v=A.l(x.H),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a.a.X7(C.d.ah(d))
w=2
return A.c(x.X.b(t)?t:A.b9(t,x.y),$async$$1)
case 2:return A.j(null,v)}})
return A.k($async$$1,v)},
$S:296}
B.dfj.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=u.a
p.v(new B.dfa(p))
t=p.d
t===$&&A.b()
s=u.b.a
t=s.X8(t)
r=x.y
q=x.X
w=2
return A.c(q.b(t)?t:A.b9(t,r),$async$$0)
case 2:p=p.e
p===$&&A.b()
p=s.X7(p)
w=3
return A.c(q.b(p)?p:A.b9(p,r),$async$$0)
case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.dfa.prototype={
$0(){var w=this.a
w.d=100
w.e=600},
$S:0}
B.cah.prototype={
$1(d){var w=x.g
return A.jj(new B.aoE(this.b,null),A.ab(this.a,!1,w),w)},
$S:z+6}
B.caj.prototype={
$2(d,e){var w=null
A.aG(d,C.P,x.J).toString
return A.h0(!1,w,w,w,!0,w,w,w,w,!0,w,F.tb,w,w,w,w,new B.cai(this.a,d,e),!1,w,w,w,w,w,w,w,w,A.v("Edit name",w,w,w,w,w,w,w,w,w,w),w,w,F.VJ,w)},
$S:z+76}
B.cai.prototype={
$0(){return this.a.bOH(this.b,this.c.ch)},
$S:0}
B.cpE.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=A.o(d).ax,m=A.o(d).ok,l=e.p4===D.eW,k=!l,j=A.ax(d,o,x.w).w,i=n.rx,h=i==null,g=A.aY(A.Y(o,o,C.j,o,o,new A.Z((h?n.k3:i).E(0.4),o,o,A.V(2),o,o,C.o),o,4,o,o,o,o,o,32),o,o),f=x.J
A.aG(d,C.P,f).toString
w=m.f
w=A.v("Edit name",o,o,o,o,o,w==null?o:w.bR(C.D),o,o,o,o)
v=this.a
u=v.d
u===$&&A.b()
A.aG(d,C.P,f).toString
A.aG(d,C.P,f).toString
t=x.p
u=A.a([g,C.bj,w,C.bj,A.lE(o,C.a0,!0,o,!0,C.x,o,A.nT(),u,o,o,o,o,o,2,A.kS(o,new A.i5(4,A.V(12),C.hO),o,C.dZ,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"Enter your name",o,o,o,o,o,o,o,o,"Username",!0,!0,!1,o,D.aHQ,o,o,o,o,o,o,o,o,o,o,o,o),C.v,!0,o,!0,o,!1,o,C.cp,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new B.cpB(v),o,!1,o,o,!1,o,!0,o,C.bg,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.aE,o,C.Ak,o,o,o,o),C.a2],t)
if(k){g=n.d
g=(g==null?n.b:g).E(0.3)
w=A.V(8)
s=n.b
r=A.b7(s.E(0.2),1)
s=A.a0(D.G6,s,o,o,20)
A.aG(d,C.P,f).toString
q=m.z
q=A.a([A.v("Use Google Account Name",o,o,o,o,o,q==null?o:q.bR(C.ai),o,o,o,o)],t)
if(v.e){A.aG(d,C.P,f).toString
p=m.Q
if(p==null)i=o
else i=p.X(h?n.k3:i)
q.push(A.v("Will sync from Google account",o,o,o,o,o,i,o,o,o,o))}u.push(A.Y(o,A.X(A.a([s,C.aG,A.as(A.a_(q,C.w,C.f,C.l,0,C.m),1,o),A.dM2(o,o,o,o,!1,C.v,o,o,o,o,o,o,new B.cpC(v),o,o,o,o,o,o,o,o,v.e)],t),C.k,o,C.f,C.l,0,o),C.j,o,o,new A.Z(g,o,r,w,o,o,C.o),o,o,o,o,C.bV,o,o,o))}if(k)u.push(C.bj)
if(l)u.push(C.bj)
l=A.agy(o,o,o,o,o,o,o,o,o,o,o,o,C.eS,o,o,o,o,o,o,o)
A.aG(d,C.P,f).toString
l=A.as(E.dKb(A.v("Cancel",o,o,o,o,o,o,o,o,o,o),new B.cpD(d),l),1,o)
A.aG(d,C.P,f).toString
u.push(A.X(A.a([l,C.aG,A.as(A.PI(D.aHc,A.v("Save",o,o,o,o,o,o,o,o,o,o),v.gbMF(),A.ku(o,o,o,o,C.eS,o,o,o,o)),2,o)],t),C.k,o,C.f,C.l,0,o))
u.push(C.T)
return A.Y(o,A.d9(new A.M(C.eC,A.a_(u,C.w,C.f,C.q,0,C.m),o),o,C.v,o,o,o,o,o,!1,C.N),C.j,o,o,new A.Z(n.k2,o,o,C.kx,o,o,C.o),o,o,o,o,new A.a4(0,0,0,j.f.d),o,o,o)},
$S:z+77}
B.cpB.prototype={
$1(d){return this.a.aHk()},
$S:5}
B.cpC.prototype={
$1(d){var w=this.a
w.v(new B.cpA(w,d))},
$S:10}
B.cpA.prototype={
$0(){this.a.e=this.b},
$S:0}
B.cpD.prototype={
$0(){A.ae(this.a,!1).aG(null)
return null},
$S:0}
B.bHm.prototype={
$1(d){return A.l6(new A.JI(!1,new B.bHk(d),!0,null),new B.bHl(this.a),x.ct)},
$S:1672}
B.bHl.prototype={
$1(d){var w=A.ab(d,!1,x.e)
w=A.dJ4(null,A.ab(d,!1,x.b),this.a,w)
w.A(0,new A.JJ())
return w},
$S:480}
B.bHk.prototype={
$0(){return A.ae(this.a,!1).aG(!0)},
$S:0}
B.bdv.prototype={
$1(d){return this.a.n(0,d)&&!D.bTq.n(0,d)},
$S:6}
B.bdw.prototype={
$1(d){return d.a==="notesTable"},
$S:z+78}
B.bdx.prototype={
$1(d){return this.aYA(d)},
aYA(a0){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$1=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:l=J.am(J.A6(u.b)),k=u.a,j=a0.a.a
case 2:if(!l.p()){w=3
break}t=l.gH(l)
i=A.zg("SELECT COUNT(*) AS c FROM "+A.r(t)+" WHERE is_deleted != 1")
A.xo(null)
if(j.ge6(j).jk$)A.aa(A.l2("error database_closed",null,null,null))
w=4
return A.c(j.ge6(j).xR(j.gjq(),i,null),$async$$1)
case 4:s=a2
h=A.e1(J.G(J.ir(s),"c"))
r=h==null?0:h
if(J.u(r,0)){w=2
break}w=5
return A.c(a0.h2("DELETE FROM "+A.r(t)+" WHERE is_deleted != 1"),$async$$1)
case 5:k.c=k.c+r
w=2
break
case 3:l=u.c,j=l.length,g=0
case 6:if(!(g<l.length)){w=8
break}q=l[g]
p=q.gci3()
i=J.am(q.d)
case 9:if(!i.p()){w=10
break}o=i.gH(i)
n=[]
for(f=q.c,e=f.length,d=0;d<f.length;f.length===e||(0,A.C)(f),++d){m=f[d]
J.ar(n,J.G(o,m))}w=11
return A.c(a0.ho(p,n),$async$$1)
case 11:++k.b
w=9
break
case 10:++k.a
case 7:l.length===j||(0,A.C)(l),++g
w=6
break
case 8:return A.j(null,v)}})
return A.k($async$$1,v)},
$S:191}
B.dd0.prototype={
$1(d){return!C.b.n(this.a.b,d)},
$S:6}
B.dd1.prototype={
$1(d){return d+" = excluded."+d},
$S:15}
B.bDb.prototype={
$1(d){var w,v,u,t=this.a,s=t.i(0,d)
if(s==null){v=A.A(t).h("d6<1,2>")
s=A.hO(new A.ev(new A.al(new A.d6(t,v),new B.bDf(d),v.h("al<D.E>")),new B.bDg(),v.h("ev<D.E,cA>")))}w=s
if(w==null)return null
try{t=x.P.a(C.V.e1(0,C.at.es(0,w),null))
return t}catch(u){return null}},
$S:1673}
B.bDf.prototype={
$1(d){var w=d.a,v=this.a
return C.e.c3(w,"/"+v)||w===v},
$S:298}
B.bDg.prototype={
$1(d){return d.b},
$S:564}
B.bDc.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=r.i(0,d)
if(q==null){u=A.A(r).h("d6<1,2>")
q=A.hO(new A.ev(new A.al(new A.d6(r,u),new B.bDd(d),u.h("al<D.E>")),new B.bDe(),u.h("ev<D.E,cA>")))}w=q
if(w==null)return s
try{v=C.V.e1(0,C.at.es(0,w),s)
if(x.j.b(v)){r=J.jh(v,x.P)
return r}return s}catch(t){return s}},
$S:1676}
B.bDd.prototype={
$1(d){var w=d.a,v=this.a
return C.e.c3(w,"/"+v)||w===v},
$S:298}
B.bDe.prototype={
$1(d){return d.b},
$S:564}
B.bDh.prototype={
$1(d){return C.e.c3(d.a,"/note.json")},
$S:298}
B.bDa.prototype={
$1(d){return C.e.R(d).length!==0},
$S:6}
B.bDt.prototype={
$1(d){return C.e.c3(d,"manifest.json")},
$S:6}
B.bDu.prototype={
$2(d,e){return C.c.aS(d.length,e.length)},
$S:565}
B.bDw.prototype={
$1(d){return d.a},
$S:215}
B.bDv.prototype={
$1(d){var w,v,u=this,t=C.e.R(d.d),s=t.length!==0
if(s&&t!==u.a)if(!u.b.al(0,t)&&!u.c.n(0,t))return d.a4X(u.a)
if(u.d){w=C.a_.by()
v=u.e
v.j(0,d.a,w)
if(s&&t!==u.a&&v.al(0,t)){s=v.i(0,t)
s.toString}else s=t
return d.c00(w,s)}return d},
$S:269}
B.bDx.prototype={
$1(d){return C.e.aM(d,this.a)&&C.e.c3(d,"note.json")},
$S:6}
B.dlU.prototype={
$1(d){var w,v=this.a
if(C.e.aM(d,v)){w=A.aO("(^|/)(media|images|audio|docs)/",!0,!1,!1)
v=C.e.bq(d,v.length)
v=w.b.test(v)}else v=!1
return v},
$S:6}
B.dlY.prototype={
b_r(b4,b5){var w=0,v=A.l(x.Y),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$$2=A.h(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:b1=x.N
b2=A.x(b1,b1)
n=E.dUy(b4),n=A.dx(n,n.r,A.A(n).c),m=r.e,l=r.w,k=r.b,j=r.a,i=n.$ti.c,h=r.c,g=r.d,f=A.U(g).h("al<1>"),e=r.x,d=r.f,a0=r.r.b
case 3:if(!n.p()){w=4
break}a1=n.d
if(a1==null)a1=i.a(a1)
q=J.G(j.a,a1)==null?null:k+A.r(J.G(j.a,a1))
if(q==null||!h.al(0,q)){a2=A.cL(a1,$.a7X().a).gep()
a3=B.eoQ(a2)
a4=A.z(new A.al(g,new B.dlZ(k,b5),f),b1)
C.b.B(a4,g)
a5=A.U(a4).h("al<1>")
a6=new A.al(a4,new B.dm1(a2,a3),a5)
a7=A.hO(new A.al(a6,new B.dm_(m),a5.h("al<D.E>")))
q=a7==null?A.hO(a6):a7}if(q==null){d.push("Attachment not in backup: "+A.cL(a1,$.a7X().a).gep()+" ("+a0+")")
w=3
break}m.A(0,q)
p=l.i(0,q)
w=p==null?5:6
break
case 5:a4=A.dB()?"/web_storage_dev":"/web_storage"
a5=C.a_.by()
a8=$.a7X()
p=a4+"/imp_"+a5+A.cL(q,a8.a).jc(1)[1]
t=8
a4=p
a5=h.i(0,q)
if(a5.ax==null)a5.TU()
a5=a5.ax
if(a5==null)a9=null
else{a5=a5.a
if(a5==null)a5=new Uint8Array(0)
a9=new E.lz(F.aS)
a9.w8(a5,F.aS,null,null)}a5=a9==null?null:a9.c0()
w=11
return A.c(e.$2(a4,new Uint8Array(A.br(a5==null?$.a7M():a5))),$async$$2)
case 11:t=2
w=10
break
case 8:t=7
b3=s.pop()
o=A.a2(b3)
a1=$.a7X()
a4=q
d.push("Failed storing "+A.cL(a4,a1.a).gep()+": "+A.r(o))
w=3
break
w=10
break
case 7:w=2
break
case 10:l.j(0,q,p)
case 6:b2.j(0,a1,p)
w=3
break
case 4:u=E.dox(b4,new B.dm0(b2),null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$2,v)},
$2(d,e){return this.b_r(d,e)},
$S:1678}
B.dm1.prototype={
$1(d){var w=A.cL(d,$.a7X().a).gep()
return w===this.a||w===this.b},
$S:6}
B.dlZ.prototype={
$1(d){return C.e.aM(d,this.a+this.b)},
$S:6}
B.dm_.prototype={
$1(d){return!this.a.n(0,d)},
$S:6}
B.dm0.prototype={
$1(d){var w=this.a.i(0,d)
return w==null?d:w},
$S:15}
B.dlV.prototype={
$1(d){return A.a(C.e.bq(d,this.a.length).split("/"),x.s)},
$S:1679}
B.dlW.prototype={
$1(d){var w=J.a6(d)
return w.gt(d)>2&&J.A5(w.gP(d),"_"+A.r(this.a.a))},
$S:1680}
B.dlX.prototype={
$1(d){return A.r(J.ir(d))+"/"},
$S:1681}
B.djs.prototype={
$1(d){var w
if(d!=null&&C.e.R(d).length!==0){w=C.e.R(d)
if(C.e.aM(w,"file://"))w=C.e.bq(w,7)
this.a.A(0,$.dA().xo(0,w))}},
$S:77}
B.dmi.prototype={
$0(){return A.a([],x.s)},
$S:169}
B.dmj.prototype={
$1(d){return d.a===this.a.a},
$S:14}
B.bFH.prototype={
$1(d){return this.aYU(d)},
aYU(b3){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$$1=A.h(function(b4,b5){if(b4===1)return A.i(b5,v)
for(;;)switch(w){case 0:g=D.It.gfC(D.It),g=g.gY(g),f=b3.a.a,e=x.N,d=x.Y,a0=x.G,a1=u.a,a2=u.c,a3=x.j,a4=u.b.d,a5=J.a6(a4)
case 2:if(!g.p()){w=3
break}t=g.gH(g)
s=t.a
r=a5.i(a4,s)
if(r==null){w=2
break}if(!a3.b(r))throw A.n(A.ei("Invalid legacy changeset for "+A.r(s),null,null))
a6=J.am(r)
case 4:if(!a6.p()){w=5
break}q=a6.gH(a6)
if(!a0.b(q))throw A.n(A.ei("Invalid legacy row in "+A.r(s),null,null))
p=A.eu(q,e,d)
a7=J.G(p,"id")
a8=a7==null?null:J.cO(a7)
o=a8==null?"":a8
if(J.aD(o)===0)throw A.n(A.ei("Legacy row in "+A.r(s)+" has no ID",null,null))
a7=[o]
a9=A.zg("SELECT id FROM "+A.r(s)+" WHERE id = ?")
A.xo(a7)
if(f.ge6(f).jk$)A.aa(A.l2("error database_closed",null,null,null))
w=6
return A.c(f.ge6(f).xR(f.gjq(),a9,a7),$async$$1)
case 6:n=b5
w=J.ee(n)?7:9
break
case 7:a7=B.edp(s,p)
a7.toString
m=a7
if(J.G(m,"id")==null)throw A.n(A.ei("Legacy row in "+A.r(s)+" lost its ID",null,null))
a7=m
l=new A.bC(a7,A.A(a7).h("bC<1>")).b_(0,",")
k=C.b.b_(A.bg(m.a,"?",!1,e),",")
a7=A.r(s)
a9=A.r(l)
b0=A.r(k)
b1=m
b2=A.A(b1).h("be<2>")
b1=A.z(new A.be(b1,b2),b2.h("D.E"))
w=10
return A.c(b3.ho("INSERT INTO "+a7+" ("+a9+") VALUES ("+b0+")",b1),$async$$1)
case 10:a2.c4(0,s,new B.bFG()).A(0,o)
if(J.u(s,"notesTable"))++a1.b
w=8
break
case 9:if(J.u(s,"notesTable"))++a1.a
case 8:w=4
break
case 5:w=2
break
case 3:g=new A.d6(a2,A.A(a2).h("d6<1,2>")).gY(0)
case 11:if(!g.p()){w=12
break}e=g.d
e.toString
j=e
e=j.b,e=e.gY(e)
case 13:if(!e.p()){w=14
break}i=e.gH(e)
d=[i]
a0=A.zg("SELECT id FROM "+j.a+" WHERE id = ?")
A.xo(d)
if(f.ge6(f).jk$)A.aa(A.l2("error database_closed",null,null,null))
w=15
return A.c(f.ge6(f).xR(f.gjq(),a0,d),$async$$1)
case 15:h=b5
if(J.aD(h)!==1)throw A.n(A.ao("Legacy import verification failed for "+j.a+"/"+A.r(i)))
w=13
break
case 14:w=11
break
case 12:return A.j(null,v)}})
return A.k($async$$1,v)},
$S:191}
B.bFG.prototype={
$0(){return A.aI(x.N)},
$S:239}
B.dbA.prototype={
$0(){this.a.d=!0},
$S:0}
B.dbB.prototype={
$0(){var w=this.b,v=this.a
w.e=v.a
w.r=v.b
w.d=!1
w.abx()},
$S:0}
B.dbx.prototype={
$1(d){return d.c===this.a.x},
$S:z+9}
B.dby.prototype={
$2(d,e){switch(this.a.w.a){case 0:return C.c.aS(e.b,d.b)
case 1:return C.c.aS(d.b,e.b)
case 2:return C.c.aS(d.c.a,e.c.a)}},
$S:z+80}
B.dbz.prototype={
$0(){this.b.f=this.a.a},
$S:0}
B.dbH.prototype={
$1(d){var w=this.a
w.v(new B.dbG(w,d))
w.abx()},
$S:z+81}
B.dbG.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dbI.prototype={
$1(d){var w
if(d!=null){w=this.a
w.v(new B.dbF(w,d))
w.abx()}},
$S:z+82}
B.dbF.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dbK.prototype={
$2(d,e){return C.eB},
$S:198}
B.dbJ.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f[e],p=q.c,o=p===D.wX,n=C.b.hV(r.e,new B.dbC(q)),m=o?new B.dbD(r,q,n):s,l=this.b,k=l.RG
if(k==null)k=l.k2
w=A.V(8)
if(o||p===D.EM)p=A.eG(A.V(8),A.uo(s,C.br,s,!1,s,new A.kJ(q.a,1),s,s,s,s),C.W)
else{p=l.rx
p=A.a0(D.aCV,p==null?l.k3:p,s,s,s)}w=A.Y(s,p,C.j,s,s,new A.Z(k,s,s,w,s,s,C.o),s,60,s,s,s,s,s,60)
k=q.a
p=B.exq(C.b.gW(k.split("/")))
v=this.c
u=v.z
p=A.v(p,s,1,C.K,s,s,u==null?s:u.bR(C.ai),s,s,s,s)
u=B.dRc(q.b)
v=v.Q
t=v==null
u=A.v(u,s,s,s,s,s,t?s:v.X(l.fy),s,s,s,s)
k=B.eug(k)
if(t)l=s
else{t=l.rx
l=v.X(t==null?l.k3:t)}l=A.a_(A.a([u,C.dj,A.v(k,s,1,C.K,s,s,l,s,s,s,s)],x.p),C.w,C.f,C.l,0,C.m)
r=o?A.aS(!1,!1,C.J,!0,s,s,F.xk,!1,s,"Edit",s,!1,s,C.B,s,s,s,new B.dbE(r,q,n),C.C,C.A,!1,s,s,s,C.G,s,C.ig):s
return A.h0(!1,C.cS,s,s,!0,s,s,s,s,!0,s,w,s,s,s,s,m,!1,s,s,s,s,s,l,s,s,p,s,s,r,s)},
$S:188}
B.dbC.prototype={
$1(d){return d.a===this.a.a},
$S:z+9}
B.dbD.prototype={
$0(){return this.a.a2g(this.b,this.c)},
$S:0}
B.dbE.prototype={
$0(){return this.a.a2g(this.b,this.c)},
$S:0}
B.bb2.prototype={
$1(d){return D.aiD},
$S:z+83}
B.ce0.prototype={
$1(d){var w=this.a
w.v(new B.ce_(w,d))},
$S:34}
B.ce_.prototype={
$0(){this.a.d=this.b},
$S:0}
B.ce1.prototype={
$0(){return A.ae(this.a,!1).bM()},
$S:0}
B.bFI.prototype={
$1(d){return new B.R9(this.a,this.b,null)},
$S:z+84}
B.cMv.prototype={
$0(){var w=this.a
w.d=!0
w.e="Importing legacy notes\u2026"},
$S:0}
B.cMw.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cMs.prototype={
$1(d){var w=null,v=A.o(d).ax
return A.eA(A.a([A.aS(!1,!1,C.J,!0,w,w,w,!1,w,"Cancel",w,!1,w,C.B,w,w,w,new B.cMq(d),C.C,C.A,!1,w,w,w,C.G,w,C.a1),A.oL(D.c2P,new B.cMr(d),A.ku(v.fy,w,v.go,w,w,w,w,w,w))],x.p),D.c38,w,w,w,!1,D.c2F,w)},
$S:18}
B.cMq.prototype={
$0(){return A.ae(this.a,!1).aG(!1)},
$S:0}
B.cMr.prototype={
$0(){return A.ae(this.a,!1).aG(!0)},
$S:0}
B.cMt.prototype={
$0(){var w=this.a
w.d=!0
w.e="Deleting legacy backup\u2026"},
$S:0}
B.cMu.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cMy.prototype={
$2(d,e){return D.avS},
$S:198}
B.cMx.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a[e],o=this.b,n=o.RG
if(n==null)n=o.k2
w=p.e
v=w?C.n1:C.xs
if(w){u=o.CW
if(u==null)u=o.y}else u=o.b
u=A.rK(n,q,A.a0(v,u,q,q,18),q,q,q,q,q,18)
n=w?"Locked note":p.b
v=this.c
t=v.x
n=A.v(n,q,1,C.K,q,q,t==null?q:t.bR(C.D),q,q,q,q)
if(w)o=q
else{w=A.a([],x.p)
t=p.c
if(t.length!==0){s=v.Q
if(s==null)s=q
else{r=o.rx
s=s.X(r==null?o.k3:r)}w.push(A.v(t,q,2,C.K,q,q,s,q,q,q,q))}t=p.d
if(t!=null){v=v.ax
if(v==null)o=q
else{s=o.ry
if(s==null){s=o.C
o=s==null?o.k3:s}else o=s
o=v.X(o)}w.push(new A.M(C.DI,A.v(t,q,q,q,q,q,o,q,q,q,q),q))}o=A.a_(w,C.w,C.f,C.l,0,C.m)}return A.h0(!1,C.wD,q,q,!0,q,q,q,q,!0,q,u,q,q,q,q,q,!1,q,q,q,q,q,o,q,q,n,q,q,q,q)},
$S:188}
B.bc6.prototype={
$0(){var w=this,v=A.a([],x.dw),u=w.a,t=w.d,s=w.c,r=new A.hu(w.b,u,u.$ti.h("@<bW.T>").bx(t.h("bW<0>")).h("hu<1,2>")).jI(new B.bc1(u,s,v,t),s.gwz())
r.c=A.a4c(r.d,new B.bc2(v,r,s))
v.push(r)
if(!u.a.gkO()){s.sapO(0,new B.bc3(v))
s.sVP(0,new B.bc4(v))}s.sVF(0,new B.bc5(v))},
$S:0}
B.bc1.prototype={
$1(d){var w,v,u
if(this.a.a.gkO()&&!d.gkO())d=d.akM()
w=this.b
v=d.jI(w.gmh(w),w.gwz())
u=this.c
v.Dc(new B.bc0(u,v,w))
u.push(v)},
$S(){return this.d.h("~(bW<0>)")}}
B.bc0.prototype={
$0(){var w=this.a
C.b.L(w,this.b)
if(w.length===0)this.c.aI(0)},
$S:0}
B.bc2.prototype={
$0(){var w=this.a
C.b.L(w,this.b)
if(w.length===0)this.c.aI(0)},
$S:0}
B.bc3.prototype={
$0(){var w,v,u
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.C)(w),++u)w[u].hp(0)},
$S:0}
B.bc4.prototype={
$0(){var w,v,u
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.C)(w),++u)w[u].h7(0)},
$S:0}
B.bc5.prototype={
$0(){var w,v,u,t=this.a
if(t.length===0)return null
w=A.a([],x.iw)
for(v=t.length,u=0;u<t.length;t.length===v||(0,A.C)(t),++u)w.push(t[u].am(0))
t=x.H
return B.ebj(w,t).bs(0,B.eyF(),t)},
$S:190};(function aliases(){var w=B.aw3.prototype
w.b9P=w.l
w=B.avJ.prototype
w.b9v=w.l})();(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u,s=a._instance_2u,r=a._instance_0i
w(B,"exU","evC",85)
v(B.aQM.prototype,"gbWV",0,5,null,["$5"],["al4"],35,0,0)
u(B.aqZ.prototype,"gcgk","cgl",7)
t(B.a5Q.prototype,"gbzu","ag4",34)
var q
t(q=B.asj.prototype,"gcP","cp",11)
t(q,"gcI","ct",11)
s(q=B.a5P.prototype,"gbzs","bzt",36)
t(q,"gbez","beA",38)
u(B.arf.prototype,"gbHh","a1X",2)
t(q=B.w_.prototype,"gbMl","bMm",87)
s(q,"gbC9","agB",52)
s(q,"gbC7","tg",68)
s(q,"gbC5","agA",69)
s(q,"gbGN","a1P",79)
s(q,"gbD6","JK",19)
s(q,"gbFN","a1L",20)
s(q,"gbAI","agp",21)
s(q,"gbGF","Rb",22)
s(q,"gbCQ","QY",23)
s(q,"gbCT","Bw",24)
s(q,"gbFP","a1M",25)
s(q,"gbDd","a1r",26)
s(q,"gbop","og",27)
s(q,"gbGB","nn",28)
s(q,"gbCb","a1n",18)
s(q,"gbCf","bCg",30)
s(q,"gbCd","bCe",31)
u(q=B.amY.prototype,"gbxE","Jq",2)
u(q,"gbAG","QW",2)
u(q=B.aof.prototype,"gbxI","Js",2)
u(q,"gbgR","Zi",2)
u(q,"gbmX","PN",2)
u(q,"gbmV","J4",2)
u(B.atJ.prototype,"gbPO","yR",2)
t(q=B.adp.prototype,"gbvD","bvE",66)
s(q,"gbvG","bvH",67)
r(q=B.au4.prototype,"gbQm","Sk",2)
r(q,"gbQl","Sj",2)
u(B.aoF.prototype,"gbMF","aHk",7)
u(B.amL.prototype,"gbhl","bhm",7)
u(q=B.aqj.prototype,"gbs8","a_Z",2)
u(q,"gbqX","Qb",2)
w(B,"eAB","ec_",86)
w(B,"eyF","eAG",57)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.xO,[B.by5,B.cCE,B.cCD,B.bcY,B.cc8,B.ccP,B.ccJ,B.ccL,B.ccO,B.cd5,B.dqw,B.cUA,B.cRE,B.cRF,B.cRH,B.cRJ,B.cRM,B.cRL,B.cRr,B.cRt,B.cRg,B.cRn,B.cRo,B.cRk,B.cRl,B.cRj,B.cRi,B.cUk,B.cUn,B.cUh,B.cUe,B.cUg,B.cU1,B.cU_,B.cU0,B.cTY,B.cU7,B.cU8,B.cU9,B.cUa,B.cUb,B.cUc,B.c65,B.byl,B.byp,B.byA,B.byw,B.byx,B.byy,B.byz,B.byB,B.byC,B.byD,B.byG,B.byv,B.byu,B.cgY,B.cgZ,B.cgV,B.cgU,B.ch_,B.cns,B.cnt,B.cnu,B.byT,B.byS,B.byV,B.byU,B.cDD,B.cCZ,B.cD_,B.cD5,B.cD6,B.cDb,B.cDc,B.cDa,B.cD9,B.cD8,B.cD0,B.cD1,B.cDV,B.cDW,B.cE0,B.cE1,B.cE3,B.cE4,B.cE7,B.cE_,B.dbw,B.cyl,B.dpQ,B.cBL,B.cBU,B.cBQ,B.dh7,B.bTB,B.cEg,B.cEh,B.dmU,B.cgu,B.cgv,B.ckt,B.cku,B.ckv,B.ckw,B.ckx,B.cky,B.blp,B.blr,B.bls,B.blu,B.blv,B.blx,B.bly,B.bln,B.blo,B.cC0,B.cC1,B.cC2,B.cC3,B.cC4,B.cC5,B.bBd,B.bBe,B.bBf,B.bBg,B.bBh,B.bBi,B.bBj,B.bBk,B.bBb,B.bBc,B.bBm,B.cJK,B.cJL,B.cJM,B.cJY,B.cJX,B.cJW,B.cJV,B.cJU,B.cJT,B.cJQ,B.bDk,B.bDm,B.bDn,B.bDp,B.bDq,B.bDr,B.cjk,B.cjm,B.cjp,B.cjl,B.cjr,B.cYK,B.cYH,B.cYL,B.cYF,B.da_,B.da0,B.da1,B.da2,B.da3,B.da4,B.dff,B.dfe,B.dfd,B.dfi,B.dfh,B.dfg,B.cah,B.cpB,B.cpC,B.bHm,B.bHl,B.bdv,B.bdw,B.bdx,B.dd0,B.dd1,B.bDb,B.bDf,B.bDg,B.bDc,B.bDd,B.bDe,B.bDh,B.bDa,B.bDt,B.bDw,B.bDv,B.bDx,B.dlU,B.dm1,B.dlZ,B.dm_,B.dm0,B.dlV,B.dlW,B.dlX,B.djs,B.dmj,B.bFH,B.dbx,B.dbH,B.dbI,B.dbC,B.bb2,B.ce0,B.bFI,B.cMs,B.bc1])
t(B.agD,A.fm)
u(A.N,[B.apB,B.be0,B.bhn,B.bcW,B.bHx,B.aY1,B.cok,B.a1r,B.bU5,B.cc9,B.b6V,B.cc6,B.ccD,B.ccB,B.aTU,B.ckE,B.amB,B.aQz,B.cdr,B.cd0,B.cd8,B.cd6,B.cdi,B.cdt,B.cd3,B.bkt,B.mr,B.aHV,B.a0h,B.b3c,B.c64,B.aGH,B.adn,B.bDj,B.Ai,B.a6W,B.aCU,B.aFf,B.jS,B.QS,B.a6o,B.w7,B.aFe,B.ur,B.Jk,B.aeg,B.aGq,B.a_H,B.k8,B.CN])
u(A.Od,[B.cCF,B.bkw,B.cUz,B.cRG,B.cRN,B.cRp,B.cUm,B.cTZ,B.byt,B.byO,B.byK,B.djB,B.cnv,B.byQ,B.byR,B.cDv,B.cDd,B.cDe,B.cDf,B.cDq,B.cDw,B.cDx,B.cDy,B.cDz,B.cDA,B.cDB,B.cDC,B.cDg,B.cDh,B.cDi,B.cDj,B.cDk,B.cDl,B.cDm,B.cDn,B.cDo,B.cDp,B.cDr,B.cDs,B.cDt,B.cDu,B.dah,B.dai,B.cdR,B.cEa,B.cEb,B.cE9,B.cE8,B.cyj,B.cBV,B.byk,B.dh6,B.bTC,B.cEk,B.cEl,B.cEj,B.cEi,B.dmG,B.dmF,B.dmH,B.dmM,B.dmN,B.dmO,B.dmP,B.dmQ,B.dmR,B.dmS,B.dmT,B.dmI,B.dmJ,B.dmK,B.dmL,B.blt,B.bBo,B.bBa,B.cJP,B.cJS,B.da5,B.cjo,B.cjq,B.cjn,B.cYM,B.caj,B.cpE,B.bDu,B.dlY,B.dby,B.dbK,B.dbJ,B.cMy,B.cMx])
u(E.q3,[B.azg,B.ccx])
u(A.Oc,[B.bcX,B.cc7,B.ccR,B.ccQ,B.ccK,B.ccM,B.ccS,B.ccI,B.ccC,B.cd4,B.cRs,B.cRv,B.cRu,B.cRq,B.cRh,B.cRm,B.cUl,B.cUi,B.cUj,B.cUf,B.cUd,B.cU2,B.cTX,B.cU6,B.cU5,B.cU4,B.cU3,B.cXs,B.bQo,B.c66,B.bym,B.byn,B.byo,B.byq,B.byr,B.bys,B.byP,B.byN,B.byE,B.byF,B.byJ,B.byH,B.byI,B.byL,B.byM,B.cgQ,B.cgR,B.cgS,B.cgT,B.cgW,B.cgX,B.cgO,B.cgP,B.cnw,B.cCY,B.cD4,B.cD2,B.cD3,B.cD7,B.cpf,B.dag,B.cDU,B.cE5,B.cE6,B.cE2,B.cDX,B.cDY,B.cDZ,B.dbp,B.dbq,B.dbr,B.dbs,B.dbt,B.dbu,B.dbv,B.cyk,B.cyi,B.cBT,B.cBP,B.cBO,B.cBR,B.cBN,B.cBS,B.cBM,B.dh5,B.bzM,B.cEd,B.cEe,B.cEf,B.cEc,B.bTi,B.bTj,B.bTk,B.bTl,B.bTm,B.bTn,B.bTo,B.bTp,B.bTs,B.bTt,B.dmE,B.dmD,B.bTu,B.bTv,B.bTw,B.bTx,B.bTy,B.bTz,B.bTA,B.cgt,B.cgs,B.cks,B.ckr,B.ckq,B.ckp,B.cko,B.blq,B.blw,B.blz,B.bll,B.blm,B.blA,B.blB,B.blC,B.blD,B.btu,B.cBX,B.cBW,B.cC_,B.cBZ,B.cBY,B.bBl,B.bBn,B.cJJ,B.cJI,B.cJH,B.cJN,B.cJO,B.cJG,B.cJF,B.cJR,B.bDl,B.bDo,B.cLB,B.cYJ,B.cYG,B.cYD,B.cYE,B.cYI,B.cYB,B.cYA,B.cYC,B.d9Z,B.d9Y,B.d9X,B.d9W,B.d9V,B.d9U,B.de7,B.de8,B.de9,B.dea,B.dfc,B.dfb,B.dfj,B.dfa,B.cai,B.cpA,B.cpD,B.bHk,B.dmi,B.bFG,B.dbA,B.dbB,B.dbz,B.dbG,B.dbF,B.dbD,B.dbE,B.ce_,B.ce1,B.cMv,B.cMw,B.cMq,B.cMr,B.cMt,B.cMu,B.bc6,B.bc0,B.bc2,B.bc3,B.bc4,B.bc5])
u(A.a4S,[B.rr,B.amA,B.bMY,B.aOm,B.Ql,B.acv,B.Qm,B.pT,B.adm,B.AZ,B.C8,B.vY])
t(B.aQA,E.aD2)
t(B.aQM,B.cdr)
u(E.qD,[B.aQC,B.aQF,B.aQL,B.aQO,B.Xs])
t(B.Xr,E.H8)
t(B.EA,A.oa)
u(A.nE,[B.awc,B.b7G])
t(B.arl,B.awc)
u(A.a5,[B.afT,B.RT,B.a0s,B.a5O,B.agi,B.a8M,B.aav,B.acx,B.ZN,B.akk,B.a4Z,B.VH,B.am8,B.acJ,B.a8D,B.a9W,B.acl,B.QT,B.QU,B.agI,B.ajD,B.al5,B.alu,B.aoE,B.Ud,B.Ns,B.R9])
u(A.a7,[B.aw3,B.aqZ,B.a5Q,B.a5P,B.b7J,B.amY,B.aof,B.b7o,B.b7r,B.atJ,B.aVJ,B.aWd,B.b6t,B.aWx,B.aRN,B.aST,B.aWe,B.aXh,B.avJ,B.b_8,B.b3j,B.au4,B.b5s,B.aoF,B.b4g,B.amL,B.aqj])
t(B.aZy,B.aw3)
t(B.aZx,A.YJ)
u(A.T,[B.aZn,B.aZm,B.W2,B.aZv,B.a0o,B.aIE,B.axV,B.acw,B.aUF,B.b3s,B.b3d,B.aQU,B.aO7,B.zR,B.aYh,B.aSq,B.apu,B.aDR,B.aDZ,B.aK2,B.a6S,B.aJX,B.aJY,B.aK_,B.mH,B.aK0,B.aK1,B.aJW,B.aMW,B.aB7,B.Zs,B.aEh,B.a6D,B.adp,B.aSr,B.aXH,B.a34,B.aP4,B.aPJ,B.aNm,B.ayj,B.aE3])
t(B.aZo,B.b7G)
t(B.MG,A.cr)
t(B.aZs,A.ch)
t(B.asj,A.BX)
t(B.arf,B.b7J)
t(B.w_,A.fl)
u(A.DW,[B.lw,B.dj])
u(B.lw,[B.B2,B.J2,B.Qo,B.Qn,B.LU,B.Rm,B.JL,B.Qp,B.Tm,B.UW,B.pU,B.J3])
t(B.aWl,B.b7o)
t(B.aWw,B.b7r)
t(B.aXi,B.avJ)
w(B.awc,A.r_)
w(B.aw3,A.dr)
w(B.b7G,A.r_)
v(B.b7J,A.fq)
v(B.b7o,A.fq)
v(B.b7r,A.fq)
w(B.avJ,A.dr)})()
A.dgX(b.typeUniverse,JSON.parse('{"agD":{"fm":[]},"azg":{"q3":[]},"ccx":{"q3":[]},"aQC":{"fK":[],"by":[]},"aQF":{"fK":[],"by":[]},"aQL":{"fK":[],"by":[]},"aQO":{"fK":[],"by":[]},"Xr":{"fK":[],"by":[]},"Xs":{"fK":[],"by":[]},"EA":{"oa":["1"],"pf":[]},"arl":{"r_":["1"],"nE":["1"],"fW":["1"],"jt":["1"],"e0":["1"],"e0.T":"1","fW.T":"1","r_.T":"1"},"afT":{"a5":[],"f":[]},"aZy":{"a7":["afT"]},"aZx":{"aW":[]},"RT":{"a5":[],"f":[]},"MG":{"cr":[],"ca":[],"f":[]},"aZn":{"T":[],"f":[]},"aZm":{"T":[],"f":[]},"aqZ":{"a7":["RT"],"tb":[]},"aZo":{"r_":["~"],"nE":["~"],"fW":["~"],"jt":["~"],"e0":["~"],"e0.T":"~","fW.T":"~","r_.T":"~"},"W2":{"T":[],"f":[]},"a0s":{"a5":[],"f":[]},"a5O":{"a5":[],"f":[]},"a5Q":{"a7":["a0s<1>"]},"aZs":{"ch":[],"bl":[],"f":[]},"asj":{"ai":[],"bR":["ai"],"a8":[],"bi":[]},"a5P":{"a7":["a5O<1>"]},"aZv":{"T":[],"f":[]},"a0o":{"T":[],"f":[]},"b3c":{"ajq":[]},"agi":{"a5":[],"f":[]},"arf":{"a7":["agi"],"fq":[]},"aIE":{"T":[],"f":[]},"w_":{"fl":["lw","dj"],"es":["dj"],"nK":["dj"],"es.0":"dj","fl.0":"lw","fl.1":"dj"},"dwH":{"lw":[]},"dwJ":{"lw":[]},"B2":{"lw":[]},"J2":{"lw":[]},"Qo":{"lw":[]},"Qn":{"lw":[]},"LU":{"lw":[]},"duF":{"lw":[]},"Rm":{"lw":[]},"JL":{"lw":[]},"Qp":{"lw":[]},"Tm":{"lw":[]},"dsF":{"lw":[]},"UW":{"lw":[]},"pU":{"lw":[]},"J3":{"lw":[]},"du2":{"lw":[]},"axV":{"T":[],"f":[]},"a8M":{"a5":[],"f":[]},"amY":{"a7":["a8M"]},"aav":{"a5":[],"f":[]},"aof":{"a7":["aav"]},"acx":{"a5":[],"f":[]},"acw":{"T":[],"f":[]},"aWl":{"a7":["acx"],"fq":[]},"ZN":{"a5":[],"f":[]},"aUF":{"T":[],"f":[]},"b3s":{"T":[],"f":[]},"b3d":{"T":[],"f":[]},"aQU":{"T":[],"f":[]},"aWw":{"a7":["ZN"],"fq":[]},"akk":{"a5":[],"f":[]},"a4Z":{"a5":[],"f":[]},"aO7":{"T":[],"f":[]},"atJ":{"a7":["akk"]},"zR":{"T":[],"f":[]},"aYh":{"T":[],"f":[]},"aVJ":{"a7":["a4Z"]},"VH":{"a5":[],"f":[]},"aWd":{"a7":["VH"]},"aSq":{"T":[],"f":[]},"apu":{"T":[],"f":[]},"aDR":{"T":[],"f":[]},"am8":{"a5":[],"f":[]},"b6t":{"a7":["am8"]},"aDZ":{"T":[],"f":[]},"aK2":{"T":[],"f":[]},"acJ":{"a5":[],"f":[]},"a6S":{"T":[],"f":[]},"aWx":{"a7":["acJ"]},"aJX":{"T":[],"f":[]},"aJY":{"T":[],"f":[]},"aK_":{"T":[],"f":[]},"mH":{"T":[],"f":[]},"aK0":{"T":[],"f":[]},"aK1":{"T":[],"f":[]},"aJW":{"T":[],"f":[]},"aMW":{"T":[],"f":[]},"a8D":{"a5":[],"f":[]},"aRN":{"a7":["a8D"]},"a9W":{"a5":[],"f":[]},"aST":{"a7":["a9W"]},"aB7":{"T":[],"f":[]},"Zs":{"T":[],"f":[]},"acl":{"a5":[],"f":[]},"aWe":{"a7":["acl"]},"aEh":{"T":[],"f":[]},"QT":{"a5":[],"f":[]},"QU":{"a5":[],"f":[]},"a6D":{"T":[],"f":[]},"aXh":{"a7":["QT"]},"aXi":{"a7":["QU"]},"adp":{"T":[],"f":[]},"aSr":{"T":[],"f":[]},"aXH":{"T":[],"f":[]},"agI":{"a5":[],"f":[]},"b_8":{"a7":["agI"]},"ajD":{"a5":[],"f":[]},"b3j":{"a7":["ajD"]},"a34":{"T":[],"f":[]},"al5":{"a5":[],"f":[]},"au4":{"a7":["al5"]},"aP4":{"T":[],"f":[]},"alu":{"a5":[],"f":[]},"b5s":{"a7":["alu"]},"aoE":{"a5":[],"f":[]},"aPJ":{"T":[],"f":[]},"aoF":{"a7":["aoE"]},"Ud":{"a5":[],"f":[]},"b4g":{"a7":["Ud"]},"Ns":{"a5":[],"f":[]},"amL":{"a7":["Ns"]},"aNm":{"T":[],"f":[]},"ayj":{"T":[],"f":[]},"aE3":{"T":[],"f":[]},"R9":{"a5":[],"f":[]},"aqj":{"a7":["R9"]}}'))
A.dyv(b.typeUniverse,JSON.parse('{"awc":1}'))
var y={b:"Sync in progress. Press back again to leave.",k:"Syncing your notes... They'll appear here shortly.",f:"https://www.googleapis.com/auth/drive.appdata",n:"https://www.googleapis.com/auth/drive.file"}
var x=(function rtii(){var w=A.aj
return{nT:w("dm<dk>"),J:w("vx"),b5:w("xG"),o:w("NF"),u:w("Ai"),v:w("az"),fd:w("lS"),k4:w("fF<tV>"),M:w("dn<e>"),g8:w("lV"),nP:w("dsF"),E:w("pM"),i1:w("y_"),mA:w("by"),o0:w("abF"),jO:w("aCU"),ge:w("vY"),I:w("du"),m7:w("AZ"),lW:w("fK"),z:w("H<J<F<e,e>>>"),mm:w("H<e>"),X:w("H<K>"),gt:w("H<W>"),fG:w("H<K?>"),p8:w("H<~>"),iQ:w("Qn"),jk:w("Qo"),oG:w("J2"),g:w("w_"),h7:w("Qp"),d:w("dj"),bI:w("B2"),es:w("du2"),kK:w("J3"),lb:w("pU"),ck:w("ul"),lN:w("adn"),Z:w("QS"),fm:w("ur"),jJ:w("adH"),mV:w("E<xG>"),bk:w("E<R>"),L:w("E<pP>"),cW:w("E<yc>"),T:w("E<du>"),gD:w("E<k8>"),iw:w("E<H<~>>"),mx:w("E<ul>"),oE:w("E<aFe>"),U:w("E<jS>"),nN:w("E<aeg>"),o3:w("E<wg>"),mT:w("E<aGH>"),kg:w("E<bf<e,m>>"),fc:w("E<mr>"),fT:w("E<aHV>"),mq:w("E<a0h<e>>"),bQ:w("E<n3<e>>"),hf:w("E<eI<K>>"),ea:w("E<c9>"),f:w("E<N>"),ow:w("E<BH>"),iO:w("E<oa<@>>"),i9:w("E<a1r>"),mC:w("E<+depth,item(m,jS)>"),ho:w("E<+detail,route,title(f?,e0<~>,e?)>"),oJ:w("E<n8>"),dw:w("E<li<@>>"),s:w("E<e>"),R:w("E<hc>"),a:w("E<cA>"),r:w("E<ng>"),p:w("E<f>"),gr:w("E<iC>"),kZ:w("E<amB>"),hx:w("E<x4<@>>"),aE:w("E<dxQ>"),m:w("E<CN>"),bo:w("E<a6W>"),iy:w("E<b6V>"),t:w("E<m>"),b9:w("E<h3?>"),e5:w("E<cA?>"),mo:w("E<H<K>()>"),gy:w("E<~(dm<dk>)>"),ft:w("bB<a7<a5>>"),dh:w("bB<nO<~>>"),d9:w("a_H"),nZ:w("J<du>"),oy:w("J<k8>"),d4:w("J<jS>"),x:w("J<F<e,e>>"),m8:w("J<c9>"),bF:w("J<e>"),j:w("J<@>"),jp:w("duF"),aG:w("Rm"),bC:w("wg"),ct:w("yA"),aj:w("JL"),P:w("F<e,@>"),c:w("F<e,m>"),G:w("F<@,@>"),jX:w("F<e,cz<e>>"),aJ:w("P<+(e,e,O),eI<e>>"),aD:w("Ez"),w:w("p0"),kp:w("mr"),ne:w("a0h<e>"),l_:w("n3<e>"),V:w("eY<vY>"),F:w("eY<C8>"),k9:w("a0s<e>"),C:w("eI<e>"),fr:w("eI<K>"),Q:w("eI<W>"),l:w("eI<m>"),A:w("c9"),W:w("yR"),jR:w("fR<nH>"),h:w("bt"),K:w("N"),aM:w("d_<~(dm<dk>)>"),lZ:w("aJL<N?>"),b0:w("BT"),jw:w("+depth,item(m,jS)"),ai:w("+detail,route,title(f?,e0<~>,e?)"),jv:w("Tm"),mO:w("r6"),gi:w("cz<e>"),b:w("Fy"),_:w("Lm"),mI:w("C8"),N:w("e"),gX:w("hc"),jo:w("dwH"),lE:w("dwJ"),ha:w("mA"),ev:w("cA"),bW:w("LR<xG>"),l2:w("ng"),fw:w("UW"),gA:w("LU"),e:w("LV"),O:w("b0<e>"),aX:w("b0<iH?>"),cQ:w("fp<e>"),ks:w("fp<w7?>"),mb:w("fp<ur?>"),dy:w("fp<e?>"),or:w("fp<W?>"),di:w("ck<e>"),eU:w("ck<w7?>"),h9:w("ck<ur?>"),n:w("ck<e?>"),lF:w("ck<W?>"),ap:w("al<AZ>"),bV:w("al<k8>"),cF:w("al<e>"),k:w("f"),h1:w("cU<lw>"),ou:w("b6<~>"),D:w("ay<~>"),q:w("Wm"),lj:w("ve<J<m>>"),kw:w("jv<amB>"),y:w("K"),i:w("W"),B:w("@"),S:w("m"),jf:w("adn?"),hV:w("aGq?"),ms:w("F<e,m>?"),eO:w("F<@,@>?"),e6:w("c9?"),Y:w("N?"),fU:w("K?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aip=new B.axV(null)
D.aiD=new B.Ns(null)
D.ajd=new B.a8D(null)
D.aji=new B.a8M(null)
D.ajj=new B.Ai(0,0,"The backup could not be applied. Your current notes were not changed.")
D.ajk=new B.Ai(0,0,"The backup contains no notes \u2014 restore aborted.")
D.ajl=new B.Ai(0,0,"The backup contains no data \u2014 restore aborted.")
D.akG=new A.az(0,1/0,0,350)
D.al_=new A.az(0,1/0,0,150)
D.OR=new B.Qp()
D.anZ=new B.b3c()
D.c1F=new A.bn("No diagnostic logs available.",null,null,null,null,null,null,null,null,null,null,null)
D.aoi=new A.iN(C.M,null,null,D.c1F,null)
D.auo=new B.a9W(null)
D.av9=new B.aB7(null)
D.avx=new B.aav(null)
D.avS=new A.o2(1,null,48,null,null,null)
D.avU=new A.o2(32,null,null,null,null,null)
D.awS=new A.a4(0,10,0,6)
D.axa=new A.a4(10,6,10,4)
D.axd=new A.a4(10,9,10,9)
D.axu=new A.a4(14,14,14,16)
D.DT=new A.a4(20,0,20,16)
D.ay3=new A.a4(20,14,20,0)
D.ay4=new A.a4(20,16,20,4)
D.oF=new A.a4(20,4,20,4)
D.ayb=new A.a4(20,8,20,0)
D.ayc=new A.a4(20,8,20,12)
D.wB=new A.a4(20,8,20,8)
D.RX=new A.a4(24,24,24,16)
D.ayl=new A.a4(24,28,24,24)
D.aym=new A.a4(24,32,24,32)
D.ayq=new A.a4(26,1,0,3)
D.xq=new A.O(61282,"MaterialIcons",!1)
D.aGv=new A.bj(D.xq,null,null,null,null)
D.c1g=new A.bn("Drive disclosure",null,null,null,null,null,null,null,null,null,null,null)
D.c2S=new A.bn("Your notes are securely stored in your personal Google Drive account.\n\nWe collect and use your data exclusively for syncing with Google Drive. Your privacy is our priority\u2014we never share your information with third parties or business partners.",null,null,null,null,null,null,null,null,null,null,null)
D.aX9=w([D.c2S],x.p)
D.azA=new A.Zn(D.aGv,D.c1g,null,null,D.aX9,null,null,!1,null,C.kO,null,null,null)
D.aAg=new A.jP("Tap to choose items",C.azU,C.i7,"Import Now")
D.aPh=w([D.aAg],A.aj("E<jP>"))
D.Ta=new A.pP("import_preview","Import Preview",D.aPh)
D.Tb=new B.Zs(null)
D.wX=new B.vY(0,"images")
D.Tc=new B.vY(1,"videos")
D.EK=new B.vY(2,"audio")
D.EL=new B.vY(3,"docs")
D.EM=new B.vY(4,"thumbnails")
D.aAn=new A.ye("incomplete download","",null)
D.aBU=new B.acl(null)
D.EY=new B.Ql(0,"wifi")
D.Tw=new B.Ql(1,"mobile")
D.Tx=new B.Ql(2,"none")
D.Ty=new B.Ql(3,"error")
D.aC5=new B.Ql(4,"initial")
D.iJ=new B.pT(0,"initial")
D.aC6=new B.pT(1,"alreadyUpToDate")
D.Tz=new B.pT(10,"logoutRequested")
D.TA=new B.pT(12,"logoutRefreshRequired")
D.kT=new B.pT(13,"authError")
D.EZ=new B.pT(14,"orphanedRemote")
D.dB=new B.pT(2,"syncInProgress")
D.iK=new B.pT(3,"processingTask")
D.x4=new B.pT(4,"syncComplete")
D.F_=new B.pT(5,"uploadDataFetchingInProgress")
D.fj=new B.pT(6,"loading")
D.aC7=new B.pT(7,"signInComplete")
D.eV=new B.pT(8,"failure")
D.rV=new B.pT(9,"success")
D.eW=new B.Qm(0,"GDPSNeverSignedUp")
D.TB=new B.Qm(1,"gDriveNewUser")
D.TC=new B.Qm(2,"overallNewUser")
D.x5=new B.Qm(3,"overallNewUserRequested")
D.F0=new B.Qm(4,"gDriveExistingUser")
D.oX=new B.acv(0,"initial")
D.x6=new B.acv(1,"themeChanged")
D.TD=new B.acv(3,"passwordSkipConfirmed")
D.F1=new B.B2(!1)
D.oY=new B.B2(!0)
D.aC8=new B.acw(!1,null)
D.aC9=new B.pU(D.kT)
D.aCa=new B.pU(D.EZ)
D.aCe=new B.aDZ(null)
D.aCs=new B.aEh(null)
D.TM=new A.O(57424,"MaterialIcons",!1)
D.aCJ=new A.O(57732,"MaterialIcons",!1)
D.aCQ=new A.O(57925,"MaterialIcons",!1)
D.aCS=new A.O(58033,"MaterialIcons",!1)
D.aCV=new A.O(58178,"MaterialIcons",!1)
D.aD7=new A.O(58501,"MaterialIcons",!1)
D.aDc=new A.O(58676,"MaterialIcons",!1)
D.aDj=new A.O(58834,"MaterialIcons",!0)
D.aDx=new A.O(61188,"MaterialIcons",!1)
D.aDB=new A.O(61325,"MaterialIcons",!1)
D.aDD=new A.O(61371,"MaterialIcons",!1)
D.aDQ=new A.O(61736,"MaterialIcons",!1)
D.aDW=new A.O(61893,"MaterialIcons",!1)
D.Uy=new A.O(61897,"MaterialIcons",!1)
D.aE0=new A.O(62006,"MaterialIcons",!1)
D.aE4=new A.O(62075,"MaterialIcons",!1)
D.aE5=new A.O(62111,"MaterialIcons",!1)
D.UB=new A.O(62113,"MaterialIcons",!1)
D.aE6=new A.O(62122,"MaterialIcons",!1)
D.aEc=new A.O(62281,"MaterialIcons",!1)
D.Ft=new A.O(62444,"MaterialIcons",!1)
D.aEz=new A.O(62883,"MaterialIcons",!1)
D.UP=new A.O(63043,"MaterialIcons",!1)
D.aF1=new A.O(63384,"MaterialIcons",!1)
D.aFd=new A.O(63470,"MaterialIcons",!1)
D.aFf=new A.O(63515,"MaterialIcons",!1)
D.aFz=new A.O(983193,"MaterialIcons",!1)
D.aFF=new A.O(983333,"MaterialIcons",!1)
D.aFT=new A.O(983546,"MaterialIcons",!1)
D.aFU=new A.O(983558,"MaterialIcons",!1)
D.Vo=new A.O(983784,"MaterialIcons",!1)
D.G6=new A.O(984521,"MaterialIcons",!1)
D.aGo=new A.O(984705,"MaterialIcons",!1)
D.aDn=new A.O(58927,"MaterialIcons",!1)
D.aGw=new A.bj(D.aDn,null,null,null,null)
D.aGB=new A.bj(F.U8,null,null,null,null)
D.aDg=new A.O(58751,"MaterialIcons",!1)
D.aGX=new A.bj(D.aDg,null,null,null,null)
D.aCC=new A.O(57507,"MaterialIcons",!1)
D.aH3=new A.bj(D.aCC,null,null,null,null)
D.aCD=new A.O(57543,"MaterialIcons",!1)
D.aH6=new A.bj(D.aCD,null,null,null,null)
D.aHc=new A.bj(C.hi,18,null,null,null)
D.aD1=new A.O(58291,"MaterialIcons",!1)
D.aHe=new A.bj(D.aD1,null,null,null,null)
D.aCW=new A.O(58189,"MaterialIcons",!1)
D.aHk=new A.bj(D.aCW,null,null,null,null)
D.aHo=new A.bj(F.Fc,null,null,null,null)
D.aEP=new A.O(63197,"MaterialIcons",!1)
D.aHr=new A.bj(D.aEP,null,null,null,null)
D.aHN=new A.bj(C.pk,null,null,null,null)
D.aD8=new A.O(58519,"MaterialIcons",!1)
D.aHQ=new A.bj(D.aD8,null,null,null,null)
D.aI7=new A.bj(C.Ff,null,null,null,null)
D.aDP=new A.O(61703,"MaterialIcons",!1)
D.aIc=new A.bj(D.aDP,null,null,null,null)
D.aIJ=new B.adm(0,"skip")
D.W2=new B.adm(1,"overwrite")
D.aIK=new B.adm(2,"copy")
D.xN=new B.w7(0,0,0,0,0)
D.Gc=new B.aFf(0,0,0,0,0)
D.XI=w([],x.U)
D.WB=w(["manifest.json not found in zip. Ensure this is a Scribble Notes export."],x.s)
D.aIL=new B.QS(!1,D.Gc,0,0,D.XI,D.WB,C.a0)
D.aIM=new B.Jk("Extracting","archive","Decoding zip in memory...",D.xN,null)
D.ccd=w([],x.oE)
D.aIN=new B.ur(D.xN,0,D.WB)
D.aWK=w(["Unsupported export manifest version."],x.s)
D.aIO=new B.ur(D.xN,0,D.aWK)
D.aJG=new B.a_H(!1,0,"Migration operation already in progress")
D.c1z=new A.bn("Text size",null,null,null,null,null,null,null,null,null,null,null)
D.aJP=new A.n_(null,D.c1z,null,null,null,null,null,null,null,null,null,C.kP,!0,null,null,!1,null,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.aI9=new A.bj(C.Fi,null,null,null,null)
D.c34=new A.bn("Automatic sync",null,null,null,null,null,null,null,null,null,null,null)
D.c1k=new A.bn("While the app is open",null,null,null,null,null,null,null,null,null,null,null)
D.aJS=new A.n_(D.aI9,D.c34,D.c1k,null,null,null,null,null,null,null,null,null,!0,null,null,!1,null,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.Gn=w([0,512,768],x.t)
D.bIp=new A.eI(0.8,"Small",null,x.Q)
D.bIa=new A.eI(1,"Default",null,x.Q)
D.bIi=new A.eI(1.2,"Medium",null,x.Q)
D.bIm=new A.eI(1.4,"Large",null,x.Q)
D.aK9=w([D.bIp,D.bIa,D.bIi,D.bIm],A.aj("E<eI<W>>"))
D.aKd=w([1280,1344,1376],x.t)
D.aLf=w([4294967295,16777215,65535,255],x.t)
D.aMt=w([0,1,2,2,3,3,3,3],x.t)
D.aMz=w([6,5,6],x.t)
D.bWx=new A.hc("Connecting to Drive",C.jd,null)
D.bWt=new A.hc("Downloading backup",C.fY,null)
D.bWv=new A.hc("Merging changes",C.fY,null)
D.bWy=new A.hc("Uploading",C.fY,null)
D.bWw=new A.hc("Syncing files",C.fY,null)
D.bWu=new A.hc("Finalizing",C.fY,null)
D.WQ=w([D.bWx,D.bWt,D.bWv,D.bWy,D.bWw,D.bWu],x.R)
D.aeY=new B.C8(0,"sizeDesc")
D.bHn=new E.eY(D.aeY,"Size (Desc)",null,null,x.F)
D.bVB=new B.C8(1,"sizeAsc")
D.bHr=new E.eY(D.bVB,"Size (Asc)",null,null,x.F)
D.bVC=new B.C8(2,"type")
D.bHb=new E.eY(D.bVC,"Type",null,null,x.F)
D.aNq=w([D.bHn,D.bHr,D.bHb],A.aj("E<eY<C8>>"))
D.kR=new B.AZ(0,"modern")
D.aBF=new B.k8("Roboto",D.kR)
D.aBD=new B.k8("Poppins",D.kR)
D.aBx=new B.k8("Inter",D.kR)
D.aBB=new B.k8("Nunito",D.kR)
D.aBE=new B.k8("Quicksand",D.kR)
D.aBz=new B.k8("Lato",D.kR)
D.aBA=new B.k8("Montserrat",D.kR)
D.mQ=new B.AZ(1,"handwriting")
D.aBw=new B.k8("Dancing Script",D.mQ)
D.aBu=new B.k8("Caveat",D.mQ)
D.aBy=new B.k8("Kalam",D.mQ)
D.aBI=new B.k8("Indie Flower",D.mQ)
D.aBv=new B.k8("Patrick Hand",D.mQ)
D.aBH=new B.k8("Satisfy",D.mQ)
D.oS=new B.AZ(2,"cursive")
D.aBC=new B.k8("Pacifico",D.oS)
D.aBs=new B.k8("Great Vibes",D.oS)
D.aBG=new B.k8("Sacramento",D.oS)
D.aBt=new B.k8("Allura",D.oS)
D.aBJ=new B.k8("Alex Brush",D.oS)
D.WV=w([D.aBF,D.aBD,D.aBx,D.aBB,D.aBE,D.aBz,D.aBA,D.aBw,D.aBu,D.aBy,D.aBI,D.aBv,D.aBH,D.aBC,D.aBs,D.aBG,D.aBt,D.aBJ],x.gD)
D.aO3=w([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,22,24,28,32,40,48,64,128,256,512,1024,2048,4096,8192,16384,32768,65536],x.t)
D.aOO=w([0,0,0,0,1,2,3,4,5,6,4,5],x.t)
D.bIe=new A.eI(5,"5 min",null,x.l)
D.bId=new A.eI(10,"10 min",null,x.l)
D.bIl=new A.eI(15,"15 min",null,x.l)
D.bIn=new A.eI(20,"20 min",null,x.l)
D.bIc=new A.eI(25,"25 min",null,x.l)
D.bIk=new A.eI(30,"30 min",null,x.l)
D.aPv=w([D.bIe,D.bId,D.bIl,D.bIn,D.bIc,D.bIk],A.aj("E<eI<m>>"))
D.Nl=new B.rr(0,"litLit")
D.c9r=new B.rr(1,"matchLitLit")
D.c9s=new B.rr(2,"repLitLit")
D.c9t=new B.rr(3,"shortRepLitLit")
D.c9u=new B.rr(4,"matchLit")
D.c9v=new B.rr(5,"repLit")
D.c9w=new B.rr(6,"shortRepLit")
D.ahW=new B.rr(7,"litMatch")
D.ahX=new B.rr(8,"litLongRep")
D.ahY=new B.rr(9,"litShortRep")
D.ahV=new B.rr(10,"nonLitMatch")
D.Nm=new B.rr(11,"nonLitRep")
D.aQp=w([D.Nl,D.c9r,D.c9s,D.c9t,D.c9u,D.c9v,D.c9w,D.ahW,D.ahX,D.ahY,D.ahV,D.Nm],A.aj("E<rr>"))
D.aQy=w([D.kR,D.mQ,D.oS],A.aj("E<AZ>"))
D.bIg=new A.eI("longScreenshot","Long",F.UT,x.C)
D.bIh=new A.eI("viewportScreenshot","Viewport",C.xw,x.C)
D.aQF=w([D.bIg,D.bIh],A.aj("E<eI<e>>"))
D.aQK=w([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,39,41,43,47,51,59,67,83,99,131,259,515,1027,2051,4099,8195,16387,32771,65539],x.t)
D.bXd=new B.al5(null)
D.aR2=w([D.bXd],x.p)
D.th=w([619,720,127,481,931,816,813,233,566,247,985,724,205,454,863,491,741,242,949,214,733,859,335,708,621,574,73,654,730,472,419,436,278,496,867,210,399,680,480,51,878,465,811,169,869,675,611,697,867,561,862,687,507,283,482,129,807,591,733,623,150,238,59,379,684,877,625,169,643,105,170,607,520,932,727,476,693,425,174,647,73,122,335,530,442,853,695,249,445,515,909,545,703,919,874,474,882,500,594,612,641,801,220,162,819,984,589,513,495,799,161,604,958,533,221,400,386,867,600,782,382,596,414,171,516,375,682,485,911,276,98,553,163,354,666,933,424,341,533,870,227,730,475,186,263,647,537,686,600,224,469,68,770,919,190,373,294,822,808,206,184,943,795,384,383,461,404,758,839,887,715,67,618,276,204,918,873,777,604,560,951,160,578,722,79,804,96,409,713,940,652,934,970,447,318,353,859,672,112,785,645,863,803,350,139,93,354,99,820,908,609,772,154,274,580,184,79,626,630,742,653,282,762,623,680,81,927,626,789,125,411,521,938,300,821,78,343,175,128,250,170,774,972,275,999,639,495,78,352,126,857,956,358,619,580,124,737,594,701,612,669,112,134,694,363,992,809,743,168,974,944,375,748,52,600,747,642,182,862,81,344,805,988,739,511,655,814,334,249,515,897,955,664,981,649,113,974,459,893,228,433,837,553,268,926,240,102,654,459,51,686,754,806,760,493,403,415,394,687,700,946,670,656,610,738,392,760,799,887,653,978,321,576,617,626,502,894,679,243,440,680,879,194,572,640,724,926,56,204,700,707,151,457,449,797,195,791,558,945,679,297,59,87,824,713,663,412,693,342,606,134,108,571,364,631,212,174,643,304,329,343,97,430,751,497,314,983,374,822,928,140,206,73,263,980,736,876,478,430,305,170,514,364,692,829,82,855,953,676,246,369,970,294,750,807,827,150,790,288,923,804,378,215,828,592,281,565,555,710,82,896,831,547,261,524,462,293,465,502,56,661,821,976,991,658,869,905,758,745,193,768,550,608,933,378,286,215,979,792,961,61,688,793,644,986,403,106,366,905,644,372,567,466,434,645,210,389,550,919,135,780,773,635,389,707,100,626,958,165,504,920,176,193,713,857,265,203,50,668,108,645,990,626,197,510,357,358,850,858,364,936,638],x.t)
D.bPW=new A.de("peelOff","Peel Off",F.V7)
D.bPO=new A.de("flip","Flip",F.V0)
D.aEO=new A.O(63131,"MaterialIcons",!1)
D.bPQ=new A.de("slide","Slide",D.aEO)
D.aSU=w([D.bPW,D.bPO,D.bPQ],A.aj("E<+(e,e,O)>"))
D.aTW=w([],x.mx)
D.cce=w([],A.aj("E<eKR>"))
D.aTX=w([],x.R)
D.bHj=new E.eY(D.wX,"Images",null,null,x.V)
D.bHh=new E.eY(D.EM,"Thumbnails",null,null,x.V)
D.bHq=new E.eY(D.Tc,"Videos",null,null,x.V)
D.bHx=new E.eY(D.EK,"Audio",null,null,x.V)
D.bHo=new E.eY(D.EL,"Documents",null,null,x.V)
D.aVn=w([D.bHj,D.bHh,D.bHq,D.bHx,D.bHo],A.aj("E<eY<vY>>"))
D.c2_=new A.bn("Mode",null,null,null,null,null,null,null,null,null,null,null)
D.aWO=w([D.c2_,C.aw,C.ag_],x.p)
D.aua=new A.kK(C.N,C.f,C.l,C.w,null,C.m,null,0,D.aWO,null)
D.c3c=new A.bn("Color palette",null,null,null,null,null,null,null,null,null,null,null)
D.aOg=w([D.c3c,C.aw,C.adC],x.p)
D.au9=new A.kK(C.N,C.f,C.l,C.w,null,C.m,null,0,D.aOg,null)
D.aVE=w([D.aua,C.a7o,D.au9],x.p)
D.aWQ=w([0,2,4,8,12,20,28,44,60,92],x.t)
D.aWW=w([C.fY,C.jd,C.Aj],A.aj("E<Cc>"))
D.bK4={"Notes & folders":0,"Diaries & events":1,Habits:2,Data:3}
D.aPR=w([C.T5,C.T7,C.T4,F.EJ,F.T3],x.L)
D.aXm=w([F.T2,F.T6,F.T1,F.T9],x.L)
D.aT4=w([F.T8],x.L)
D.aXd=w([F.T0,D.Ta],x.L)
D.a2A=new A.t(D.bK4,[D.aPR,D.aXm,D.aT4,D.aXd],A.aj("t<e,J<pP>>"))
D.HH=new A.d([0,F.eQ,8,F.hV,12,F.oq,14,F.my,93,F.ju,95,F.mz],A.aj("d<m,Dy>"))
D.bJZ={folderTable:0,historyTable:1,notesTable:2,blocksTable:3,eventLogsTable:4}
D.bJq={id:0,folderName:1,date:2,parentId:3,properties:4,updatedAtMs:5,is_deleted:6}
D.bSG=new A.dn(D.bJq,7,x.M)
D.bJ2={id:0,fileType:1,date:2,is_deleted:3}
D.bTb=new A.dn(D.bJ2,4,x.M)
D.bJx={id:0,title:1,content:2,data:3,properties:4,contentType:5,updatedAtMs:6,is_deleted:7}
D.bSV=new A.dn(D.bJx,8,x.M)
D.bJt={id:0,note_id:1,type:2,data:3,position:4,is_deleted:5}
D.bSw=new A.dn(D.bJt,6,x.M)
D.bKb={id:0,note_id:1,data:2,is_deleted:3}
D.bSY=new A.dn(D.bKb,4,x.M)
D.It=new A.t(D.bJZ,[D.bSG,D.bTb,D.bSV,D.bSw,D.bSY],A.aj("t<e,cz<e>>"))
D.bGF=new A.JY("Screenshot capture",null,null,null,null,null,null,!0,!1,null,null,null)
D.bHG=new B.bMY(0,"auto")
D.bIj=new A.eI(!1,"Device",null,x.fr)
D.bIo=new A.eI(!0,"Google Drive",null,x.fr)
D.bKI=new A.w(6,-8)
D.bVg=new A.aq(null,2,F.Gj,null)
D.bLq=new A.M(C.dY,D.bVg,null)
D.ax0=new A.a4(0,48,0,48)
D.bLr=new A.M(D.ax0,C.fJ,null)
D.a8K=new B.agI(null)
D.aEs=new A.O(62668,"MaterialIcons",!1)
D.bO4=new A.ak("Connected via Wi-Fi",D.aEs)
D.aEr=new A.O(62667,"MaterialIcons",!1)
D.bOk=new A.ak("No network connection",D.aEr)
D.aEg=new A.O(62346,"MaterialIcons",!1)
D.bOl=new A.ak("Using mobile data for sync",D.aEg)
D.bPm=new A.ak(C.eX,C.j_)
D.aE8=new A.O(62164,"MaterialIcons",!1)
D.bPD=new A.de(D.aE8,"Website","https://nistudious.github.io/home/#/app/scribble_notes")
D.bPH=new A.de(C.eF,"Terms","https://nistudious.github.io/home/#/app/scribble_notes/terms")
D.aEf=new A.O(62331,"MaterialIcons",!1)
D.bPS=new A.de(D.aEf,"Play Store","https://play.google.com/store/apps/details?id=com.ni.studio.scribble_notes")
D.aE7=new A.O(62140,"MaterialIcons",!1)
D.bPT=new A.de(D.aE7,"Privacy policy","https://nistudious.github.io/home/#/app/scribble_notes/privacy")
D.bJU={"CRC32 check failed":0,"CRC64 check failed":1,"SHA-256 check failed":2,"Block check failed":3}
D.bSM=new A.dn(D.bJU,4,x.M)
D.bJY={folderBased:0,folderStructure:1}
D.bSX=new A.dn(D.bJY,2,x.M)
D.bJQ={hlc:0,node_id:1,modified:2}
D.bTq=new A.dn(D.bJQ,3,x.M)
D.bTv=new B.ajD(null)
D.bV2=new A.aq(36,null,null,null)
D.c7a=new A.b0("hidden",x.O)
D.bV4=new A.aq(0,0,null,D.c7a)
D.aiR=new A.mO(24,null,null)
D.bV5=new A.aq(24,24,D.aiR,null)
D.bVe=new A.aq(null,88,null,null)
D.af3=new B.Ud(null)
D.bWr=new B.aOm(0,"manual")
D.bWs=new B.aOm(2,"daily")
D.afr=new B.a34(null)
D.c_s=new A.an(!0,null,null,"monospace",null,null,13,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c1j=new A.bn("Feature Guides",null,null,null,null,null,null,null,null,null,null,null)
D.c1m=new A.bn("Backups",null,null,null,null,null,null,null,null,null,null,null)
D.c1x=new A.bn("Clear Thumbnails Cache?",null,null,null,null,null,null,null,null,null,null,null)
D.c1y=new A.bn("This will delete all generated thumbnails. They will be recreated automatically the next time you view the corresponding notes.",null,null,null,null,null,null,null,null,null,null,null)
D.c1C=new A.bn("Create a safety export",null,null,null,null,null,null,null,null,null,null,null)
D.c1K=new A.bn("Restoring replaces ALL current data on this device with the selected backup. Your Google sign-in and passcode are preserved.\n\nIf you have unsaved changes on this device, create a local safety export first.",null,null,null,null,null,null,null,null,null,null,null)
D.c1L=new A.bn("Reconnect",null,null,null,null,null,null,null,null,null,null,null)
D.c1Q=new A.bn("Storage usage",null,null,null,null,null,null,null,null,null,null,null)
D.c1T=new A.bn("Backup Not Found",null,null,null,null,null,null,null,null,null,null,null)
D.c26=new A.bn("Media import quality",null,null,null,null,null,null,null,null,null,null,null)
D.c2a=new A.bn("Import All Notes",null,null,null,null,null,null,null,null,null,null,null)
D.c2e=new A.bn("Saves a full copy of your data as a zip in Downloads.",null,null,null,null,null,null,null,null,null,null,null)
D.c2g=new A.bn("Cleanup",null,null,null,null,null,null,null,null,null,null,null)
D.c2m=new A.bn("Theme",null,null,null,null,null,null,null,null,null,null,null)
D.c2o=new A.bn("Thumbnails",null,null,null,null,null,null,null,null,null,null,null)
D.c2p=new A.bn("Quality",null,null,null,null,null,null,null,null,null,null,null)
D.c2w=new A.bn("Clear thumbnail cache",null,null,null,null,null,null,null,null,null,null,null)
D.c2F=new A.bn("Discard Legacy Backup?",null,null,null,null,null,null,null,null,null,null,null)
D.c2P=new A.bn("Discard & Delete",null,null,null,null,null,null,null,null,null,null,null)
D.c2V=new A.bn("NI Studio",null,null,null,null,null,null,null,null,null,null,null)
D.c2X=new A.bn("Sync Now",null,null,null,null,null,null,null,null,null,null,null)
D.c31=new A.bn("Done",null,null,null,null,null,null,null,null,null,null,null)
D.c38=new A.bn('This will permanently delete "notes_v2.db" from your Google Drive without importing its notes. This action cannot be undone.',null,null,null,null,null,null,null,null,null,null,null)
D.c39=new A.bn("Maximum size",null,null,null,null,null,null,null,null,null,null,null)
D.c3h=new A.bn("Logs",null,null,null,null,null,null,null,null,null,null,null)
D.c3i=new A.bn("Restore this backup?",null,null,null,null,null,null,null,null,null,null,null)
D.ag0=new B.aP4(null)
D.c3w=new B.alu(null)
D.c6t=new B.aPJ(null)
D.ah0=new A.b0("base",x.O)
D.c71=new A.b0("g_drive_bottom_sheet_logout",x.O)
D.c72=new A.b0("g_drive_bottom_sheet_text",x.O)
D.c73=new A.b0("g_drive_bottom_sheet_text_info",x.O)
D.c7v=new A.b0("visible",x.O)
D.kp=new B.amA(0,"none")
D.Na=new B.amA(1,"zipCrypto")
D.Nb=new B.amA(2,"aes")
D.ahU=new B.aYh(null)
D.caj=new B.a6o("Home",null)})();(function staticFields(){$.dFp=null
$.JC=!1})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eTw","e2s",()=>A.bLZ(D.aO3))
w($,"eTz","e2t",()=>A.bLZ(D.aQK))
w($,"eTC","e2u",()=>{var v,u=A.a([],x.t)
for(v=0;v<=31;++v)u.push(C.c.bC(1,v))
return A.bLZ(u)})
w($,"eTD","e2v",()=>{var v,u=A.a([],x.t)
for(v=0;v<=31;++v)u.push(v)
return A.mq(u)})
w($,"eTH","dDc",()=>A.a([$.e2s(),$.e2u(),$.e2t()],A.aj("E<ty>")))
w($,"eTI","dDd",()=>A.a([$.bah(),$.e2v(),$.axJ()],x.a))
w($,"eMM","dBL",()=>new B.c64())})()};
(a=>{a["NLU7pQD+NEBfQvSGfqI59rdxWWE="]=a.current})($__dart_deferred_initializers__);