((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,D,A={anA:function anA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},anB:function anB(){},anC:function anC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},anz:function anz(){},EQ:function EQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},x7:function x7(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.qE$=d
_.cd$=e
_.an$=f
_.a=null},Rm:function Rm(d,e,f,g,h,i,j){var _=this
_.ed=d
_.y1=e
_.y2=f
_.ds$=g
_.a8$=h
_.cn$=i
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
aHj(d,e,f,g,h){var x=null
return new A.vC(d,new D.Sz(e,f,!0,!0,!0,x),x,C.a4,!1,x,x,g,x,!0,x,0,x,x,f,C.ms,C.G,x,x,C.M,C.aw,x)},
vC:function vC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
SB:function SB(d,e,f){this.f=d
this.d=e
this.a=f}}
B=c[0]
C=c[2]
D=c[13]
A=a.updateHolder(c[9],A)
A.anA.prototype={
a1c(d){var x=this.c
return d.z4(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.b.b3(B.a(["scrollOffset: "+B.m(x.a),"crossAxisOffset: "+B.m(x.b),"mainAxisExtent: "+B.m(x.c),"crossAxisExtent: "+B.m(x.d)],y.x),", ")+")"}}
A.anB.prototype={}
A.anC.prototype={
a1m(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.e.iD(d/x)-1)
return 0},
ac4(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
Ci(d){var x=this,w=x.a,v=C.k.be(d,w)
return new A.anA(C.k.jh(d,w)*x.b,x.ac4(v*x.c),x.d,x.e)},
WV(d){var x
if(d===0)return 0
x=this.b
return x*(C.k.jh(d-1,this.a)+1)-(x-this.d)}}
A.anz.prototype={}
A.EQ.prototype={
Lq(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.anC(v,t+x.b,u+w,t,u,B.ze(d.x))}}
A.x7.prototype={
k(d){return"crossAxisOffset="+B.m(this.w)+"; "+this.a4T(0)}}
A.Rm.prototype={
dO(d){if(!(d.b instanceof A.x7))d.b=new A.x7(!1,null,null)},
sa1B(d){var x,w,v=this
if(v.ed===d)return
x=!0
if(B.t(d)===B.t(v.ed)){w=v.ed
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.W()
v.ed=d},
qe(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bk(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.v.prototype.gY.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.ed.Lq(a8)
t=u.b
s=t>1e-10?u.a*C.e.jh(w,t):0
r=isFinite(v)?u.a1m(v):a7
if(a6.a8$!=null){q=a6.anT(s)
a6.uz(q,r!=null?a6.anW(r):0)}else a6.uz(0,0)
p=u.Ci(s)
if(a6.a8$==null)if(!a6.VR(s,p.a)){o=u.WV(a9.gux())
a6.dy=B.lb(a7,!1,a7,a7,o,0,0,o,a7)
a9.uV()
return}n=p.a
m=n+p.c
t=a6.a8$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.Ci(k)
h=i.c
g=a6.asz(a8.z4(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.a8$
h.toString
h.eH(p.a1c(a8))
j=a6.a8$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.k(a6).i("aj.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.Ci(k)
e=i.c
a0=a8.z4(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).an$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.asy(a0,j)
if(g==null){d=!0
break}}else g.eH(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cn$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.Y2(a8,s,t,n,m)
a4=a6.uu(a8,Math.min(x,n),m)
a5=a6.zk(a8,n,m)
a6.dy=B.lb(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.uV()}}
A.vC.prototype={
Wu(d){return new A.SB(this.to,this.x1,null)}}
A.SB.prototype={
aB(d){var x=new A.Rm(this.f,y.v.a(d),B.n(y.e,y.g),0,null,null,B.ag(y.d))
x.aA()
return x},
aG(d,e){e.sa1B(this.f)},
Iz(d,e,f,g,h){var x
this.a4U(d,e,f,g,h)
x=this.f.Lq(d).WV(this.d.b)
return x}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.y,[A.anA,A.anB,A.anz])
w(A.anC,A.anB)
w(A.EQ,A.anz)
w(A.x7,D.fD)
w(A.Rm,D.oD)
w(A.vC,D.zZ)
w(A.SB,D.mP)})()
B.lw(b.typeUniverse,JSON.parse('{"x7":{"fD":[],"lc":[],"dR":["z"],"jX":[],"cG":[]},"Rm":{"oD":[],"cU":[],"aj":["z","fD"],"v":[],"ak":[],"aj.1":"fD","aj.0":"z"},"vC":{"a1":[],"e":[]},"SB":{"mP":[],"al":[],"e":[]}}'))
var y={d:B.a_("e3"),x:B.a_("o<i>"),g:B.a_("z"),z:B.a_("jm"),t:B.a_("x7"),v:B.a_("tp"),c:B.a_("fD"),e:B.a_("l")}};
(a=>{a["OQu4cMPTucEOAo/x4VKslCiTmwY="]=a.current})($__dart_deferred_initializers__);