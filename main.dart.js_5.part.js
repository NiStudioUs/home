((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,D,A={amO:function amO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},amP:function amP(){},amQ:function amQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},amN:function amN(){},Ez:function Ez(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},wV:function wV(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.qt$=d
_.ce$=e
_.ar$=f
_.a=null},QZ:function QZ(d,e,f,g,h,i,j){var _=this
_.ec=d
_.y1=e
_.y2=f
_.dD$=g
_.ad$=h
_.cz$=i
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=j
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aGo(d,e,f,g,h){var x=null
return new A.vt(d,new D.Sb(e,f,!0,!0,!0,x),x,C.ab,!1,x,x,g,x,!0,x,0,x,x,f,C.mr,C.G,x,x,C.L,C.au,x)},
vt:function vt(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.to=d
_.x1=e
_.dx=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t
_.ch=u
_.CW=v
_.cx=w
_.cy=x
_.a=a0},
Sd:function Sd(d,e,f){this.f=d
this.d=e
this.a=f}}
B=c[0]
C=c[2]
D=c[13]
A=a.updateHolder(c[9],A)
A.amO.prototype={
a0X(d){var x=this.c
return d.yO(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.b.b1(B.a(["scrollOffset: "+B.m(x.a),"crossAxisOffset: "+B.m(x.b),"mainAxisExtent: "+B.m(x.c),"crossAxisExtent: "+B.m(x.d)],y.x),", ")+")"}}
A.amP.prototype={}
A.amQ.prototype={
a16(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.e.jk(d/x)-1)
return 0},
abD(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
C5(d){var x=this,w=x.a,v=C.k.bd(d,w)
return new A.amO(C.k.jc(d,w)*x.b,x.abD(v*x.c),x.d,x.e)},
WG(d){var x
if(d===0)return 0
x=this.b
return x*(C.k.jc(d-1,this.a)+1)-(x-this.d)}}
A.amN.prototype={}
A.Ez.prototype={
Li(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.amQ(v,t+x.b,u+w,t,u,B.z_(d.x))}}
A.wV.prototype={
k(d){return"crossAxisOffset="+B.m(this.w)+"; "+this.a4v(0)}}
A.QZ.prototype={
e_(d){if(!(d.b instanceof A.wV))d.b=new A.wV(!1,null,null)},
sa1l(d){var x,w,v=this
if(v.ec===d)return
x=!0
if(B.r(d)===B.r(v.ec)){w=v.ec
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.X()
v.ec=d},
q3(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bp(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.x.prototype.ga_.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.ec.Li(a8)
t=u.b
s=t>1e-10?u.a*C.e.jc(w,t):0
r=isFinite(v)?u.a16(v):a7
if(a6.ad$!=null){q=a6.ann(s)
a6.um(q,r!=null?a6.anq(r):0)}else a6.um(0,0)
p=u.C5(s)
if(a6.ad$==null)if(!a6.VF(s,p.a)){o=u.WG(a9.guk())
a6.dy=B.l7(a7,!1,a7,a7,o,0,0,o,a7)
a9.uH()
return}n=p.a
m=n+p.c
t=a6.ad$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.C5(k)
h=i.c
g=a6.as7(a8.yO(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ad$
h.toString
h.eB(p.a0X(a8))
j=a6.ad$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.k(a6).i("an.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.C5(k)
e=i.c
a0=a8.yO(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).ar$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.as6(a0,j)
if(g==null){d=!0
break}}else g.eB(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cz$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.XN(a8,s,t,n,m)
a4=a6.ug(a8,Math.min(x,n),m)
a5=a6.z4(a8,n,m)
a6.dy=B.l7(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.uH()}}
A.vt.prototype={
Wg(d){return new A.Sd(this.to,this.x1,null)}}
A.Sd.prototype={
aB(d){var x=new A.QZ(this.f,y.v.a(d),B.n(y.e,y.g),0,null,null,B.ai(y.d))
x.aA()
return x},
aK(d,e){e.sa1l(this.f)},
Im(d,e,f,g,h){var x
this.a4w(d,e,f,g,h)
x=this.f.Li(d).WG(this.d.b)
return x}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.w,[A.amO,A.amP,A.amN])
w(A.amQ,A.amP)
w(A.Ez,A.amN)
w(A.wV,D.fy)
w(A.QZ,D.ov)
w(A.vt,D.zL)
w(A.Sd,D.mH)})()
B.ls(b.typeUniverse,JSON.parse('{"wV":{"fy":[],"l8":[],"dY":["C"],"jU":[],"cK":[]},"QZ":{"ov":[],"cQ":[],"an":["C","fy"],"x":[],"ao":[],"an.1":"fy","an.0":"C"},"vt":{"a1":[],"e":[]},"Sd":{"mH":[],"ap":[],"e":[]}}'))
var y={d:B.a_("dX"),x:B.a_("o<i>"),g:B.a_("C"),z:B.a_("ji"),t:B.a_("wV"),v:B.a_("tf"),c:B.a_("fy"),e:B.a_("l")}};
(a=>{a["ojzuMHDujXiuXPxpe2yO0XGahpE="]=a.current})($__dart_deferred_initializers__);