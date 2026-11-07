/* Procedural space rendering: realistic planets + galaxy/nebula background (WebGL1). */
window.SpaceGL = (function () {
  const VS = "attribute vec2 a; varying vec2 vUv; void main(){ vUv=a; gl_Position=vec4(a,0.,1.); }";

  function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  function build(gl, fs) {
    const v = compile(gl, gl.VERTEX_SHADER, VS), f = compile(gl, gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    const p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return null; }
    gl.useProgram(p);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const cache = {};
    p.u = (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n)));
    return p;
  }
  const ctx = (c, o) => c.getContext("webgl", o) || c.getContext("experimental-webgl", o);

  /* ---------------- planets ---------------- */
  const PLANET_FS = `
precision highp float;
varying vec2 vUv;
uniform float uSphereR, uTime, uSeed, uSpin, uType, uSea, uClouds, uCity;
uniform vec3 uC1, uC2, uC3, uC4, uAtm, uL, uRingC1, uRingC2;
uniform vec4 uRing;

float hash(vec3 p){ p=fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
vec3 rotY(vec3 v,float a){ float c=cos(a),s=sin(a); return vec3(c*v.x+s*v.z, v.y, -s*v.x+c*v.z); }
vec4 over(vec4 src, vec4 dst){ return src + dst*(1.-src.a); }

void main(){
  vec2 p = vUv/uSphereR;
  float r2 = dot(p,p), rr = sqrt(r2);
  vec3 L = normalize(uL);
  vec4 acc = vec4(0.);

  /* ring: ray / tilted-plane intersection */
  vec4 ringC = vec4(0.); float ringT = 0.; bool ringOn = false;
  if (uRing.y > 0.) {
    float tilt=uRing.z, rot=uRing.w;
    vec3 N = vec3(sin(rot)*sin(tilt), cos(rot)*sin(tilt), cos(tilt));
    float t = -(N.x*p.x + N.y*p.y)/N.z;
    vec3 P = vec3(p, t);
    float u = (length(P)-uRing.x)/(uRing.y-uRing.x);
    if (u>0. && u<1.) {
      float b = noise(vec3(u*60.,uSeed,0.))*.55 + noise(vec3(u*230.,uSeed*2.,1.))*.45;
      float gap = smoothstep(0.,.02,abs(u-.64)-.03) * smoothstep(0.,.02,abs(u-.3)-.012);
      float dens = (0.3+0.7*b)*gap*smoothstep(0.,.05,u)*smoothstep(1.,.92,u);
      float s = dot(P,L);
      float shade = (s<0. && length(P-L*s)<1.) ? 0.08 : 1.;
      vec3 rc = mix(uRingC1,uRingC2,b)*(0.14+0.9*shade);
      float al = dens*0.93;
      ringC = vec4(rc*al, al); ringT = t; ringOn = true;
    }
  }
  if (ringOn && ringT<0.) acc = ringC;

  /* atmosphere glow outside the limb */
  if (rr>1.) {
    float g = exp(-(rr-1.)*11.);
    float lit = clamp(dot(p/rr,L.xy)*.8+.45,0.,1.);
    float a = g*lit*.55;
    acc = vec4(uAtm*a, a) + acc*(1.-a);
  }

  /* the sphere */
  if (r2<1.) {
    float z = sqrt(1.-r2);
    vec3 n = vec3(p,z);
    vec3 q = rotY(n, uTime*uSpin);
    float ndl = dot(n,L);
    float day = smoothstep(-0.1,0.28,ndl);
    vec3 lit;

    if (uType<0.5) {                       /* terran */
      float h = fbm(q*2.2+uSeed)*.84 + fbm(q*14.+uSeed*3.)*.16;
      float land = smoothstep(uSea,uSea+.012,h);
      float e = (h-uSea)/(1.-uSea);
      float detail = fbm(q*30.+uSeed);
      vec3 ocean = mix(uC1,uC2,smoothstep(uSea-.22,uSea,h));
      vec3 lc = mix(uC3,uC4,smoothstep(.12,.8,e+detail*.35));
      lc *= .75+.5*detail;
      float ice = smoothstep(.8,.92,abs(q.y)+(fbm(q*5.+4.)-.5)*.25);
      vec3 alb = mix(ocean,lc,land); alb = mix(alb,vec3(.93,.96,1.),ice);
      float cl = smoothstep(.5,.78,fbm(rotY(n,uTime*uSpin*.6)*3.3+vec3(uSeed*1.7)))*uClouds;
      lit = alb*(0.035+day*1.08);
      lit = mix(lit, vec3(1.)*(0.04+day*1.05), cl*.9);
      vec3 H = normalize(L+vec3(0.,0.,1.));
      lit += pow(max(dot(n,H),0.),70.)*(1.-land)*(1.-ice)*(1.-cl)*.7;
      float night = 1.-smoothstep(-.2,.08,ndl);
      float clump = smoothstep(.4,.58,fbm(q*7.+uSeed*2.));
      float city = smoothstep(.77,.9,noise(q*70.+uSeed))*clump*land*(1.-ice);
      lit += vec3(1.,.66,.32)*city*night*uCity*(1.-cl*.85)*1.6;
    } else if (uType<1.5) {                /* gas giant */
      float lat = q.y;
      float turb = fbm(vec3(q.x*2.,lat*9.,q.z*2.)+uSeed);
      float bands = .5+.26*sin((lat+turb*.22)*24.+fbm(vec3(q.x*6.,lat*3.,q.z*6.))*2.8)+.14*sin((lat+turb*.1)*61.+turb*5.)+.1*(turb-.5);
      float b2 = noise(vec3(lat*42.+turb*2.5,uSeed,1.));
      vec3 alb = mix(uC1,uC2,smoothstep(.1,.65,bands));
      alb = mix(alb,uC3,smoothstep(.45,.9,bands*.7+b2*.45));
      alb = mix(alb,uC4,smoothstep(.72,1.,b2*bands*1.2)*.55);
      alb = mix(alb, vec3(dot(alb,vec3(.33))), .18);
      alb *= .84+.32*fbm(q*vec3(4.,34.,4.)+uSeed);
      float lon = atan(q.x,q.z);
      float sd = length(vec2((lon-.9)*.9,(lat+.25)*2.6));
      alb = mix(alb, uC4*vec3(1.1,.85,.75), smoothstep(.36,.08,sd)*.65);
      lit = alb*(0.03+day*1.08);
    } else if (uType<2.5) {                /* marbled / swirled (mars, ice, violet, desert) */
      vec3 w = q*2.0+uSeed;
      w += .85*vec3(fbm(w+3.1),fbm(w+7.7),fbm(w+1.3));
      float m = fbm(w*1.6);
      float streak = smoothstep(.55,.66,fbm(w*3.+vec3(5.)))*smoothstep(.35,.7,m);
      vec3 alb = mix(mix(uC1,uC2,smoothstep(.2,.55,m)),uC3,smoothstep(.5,.85,m));
      alb = mix(alb,uC4,streak*.92);
      float crater = smoothstep(.86,.9,noise(q*22.+uSeed))*.35;
      alb *= 1.-crater;
      alb *= .82+.36*fbm(q*40.+uSeed);
      lit = alb*(0.035+day*1.08);
    } else {                               /* volcanic */
      float v = abs(fbm(q*3.6+uSeed)-.5);
      vec3 crust = mix(uC1,uC2,fbm(q*6.+uSeed));
      crust *= .7+.6*fbm(q*34.+uSeed);
      float crack = smoothstep(.05,.0,v);
      lit = crust*(0.03+day*.9);
      lit += uC3*crack*1.5 + uC4*smoothstep(.018,0.,v)*1.3;
    }

    float fres = pow(1.-z,2.7);
    lit += uAtm*fres*(0.12+0.95*smoothstep(-.3,.6,ndl))*.9;
    lit = lit/(1.+lit*.12);
    float cover = smoothstep(1.,.992,rr);
    acc = vec4(lit*cover, cover) + acc*(1.-cover);
  }

  if (ringOn && ringT>0.) acc = ringC + acc*(1.-ringC.a);
  gl_FragColor = acc;
}`;

  function createPlanets() {
    const c = document.createElement("canvas");
    const gl = ctx(c, { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const prog = build(gl, PLANET_FS);
    if (!prog) return null;
    gl.clearColor(0, 0, 0, 0);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    const f1 = (n, v) => gl.uniform1f(prog.u(n), v);
    const f3 = (n, v) => gl.uniform3fv(prog.u(n), v);
    return {
      draw(spec, px, t, dest) {
        if (c.width !== px) { c.width = px; c.height = px; }
        gl.viewport(0, 0, px, px);
        gl.clear(gl.COLOR_BUFFER_BIT);
        f1("uSphereR", spec.sphereR); f1("uTime", t); f1("uSeed", spec.seed); f1("uSpin", spec.spin);
        f1("uType", spec.type); f1("uSea", spec.sea ?? 0.5); f1("uClouds", spec.clouds ?? 0); f1("uCity", spec.city ?? 0);
        f3("uC1", spec.c[0]); f3("uC2", spec.c[1]); f3("uC3", spec.c[2]); f3("uC4", spec.c[3]);
        f3("uAtm", spec.atm); f3("uL", [-0.62, 0.42, 0.66]);
        const r = spec.ring;
        gl.uniform4f(prog.u("uRing"), r ? r.in : 0, r ? r.out : 0, r ? r.tilt : 0, r ? r.rot : 0);
        f3("uRingC1", r ? r.c1 : [0, 0, 0]); f3("uRingC2", r ? r.c2 : [0, 0, 0]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        dest.clearRect(0, 0, dest.canvas.width, dest.canvas.height);
        dest.drawImage(c, 0, 0, dest.canvas.width, dest.canvas.height);
      }
    };
  }

  /* ---------------- background: galaxy + nebula + milky way ---------------- */
  const BG_FS = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes, uCam;
uniform float uTime;

float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
float fbm2(vec2 p){ float a=.5,s=0.; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<6;i++){ s+=a*n2(p); p=m*p; a*=.5; } return s; }

void main(){
  vec2 uv = (gl_FragCoord.xy-.5*uRes)/uRes.y; uv.y = -uv.y;
  vec2 pf = uv + uCam*0.025;
  vec2 pm = uv + uCam*0.07;

  vec2 bd = normalize(vec2(.55,.83));
  float bc = dot(pf+vec2(.1,-.05), vec2(bd.y,-bd.x));
  float wob = (fbm2(pf*1.4+3.)-.5)*.55;
  float band = exp(-pow((bc+wob)/.36,2.));
  float neb  = fbm2(pf*2.2+vec2(5.,2.)+fbm2(pf*1.7)*1.3);
  float neb2 = fbm2(pm*3.0+vec2(1.,9.)+fbm2(pm*2.2+7.)*1.1);

  vec3 col = vec3(.004,.006,.016);
  col += vec3(.10,.17,.42)*neb*.55*(.3+band);
  col += vec3(.30,.16,.52)*smoothstep(.35,.85,neb2)*.5*(.25+band);
  col += vec3(.50,.17,.38)*smoothstep(.55,.9,neb)*band*.35;
  float glow = band*smoothstep(.25,.8,neb);
  col += vec3(.85,.52,.28)*pow(glow,3.)*.5;

  float dust = smoothstep(.42,.72,fbm2(pm*2.6+vec2(11.,4.)+fbm2(pm*4.)*.8));
  col *= 1.-dust*(.22+.68*band);
  float fil = pow(fbm2(pm*9.+fbm2(pm*5.)*1.5),3.);
  col += vec3(.12,.2,.5)*fil*.3*band;

  /* spiral galaxy */
  vec2 g = uv - vec2(.62,-.2) + uCam*0.018;
  g = mat2(.8,-.6,.6,.8)*g; g.y *= 2.3;
  float r = length(g)/.46, a = atan(g.y,g.x);
  float sp = .5+.5*cos(2.*a - 6.5*log(r+.05) + 2.2*fbm2(g*5.));
  float arms = pow(sp,2.2)*exp(-r*2.0)*smoothstep(0.,.08,r);
  float core = exp(-r*r*55.)*1.7 + exp(-r*6.)*.35;
  float clumps = smoothstep(.62,.86,n2(g*42.))*arms;
  vec3 gcol = mix(vec3(.55,.62,1.), vec3(.95,.62,.45), exp(-r*3.));
  col += gcol*arms*.9 + vec3(1.,.82,.58)*core + vec3(1.,.5,.8)*clumps*.9;
  col *= 1.-pow(1.-sp,6.)*exp(-r*1.5)*smoothstep(.05,.4,r)*.5;

  col = 1.-exp(-col*1.5);
  col *= 1.-.32*dot(uv,uv);
  col += (h2(gl_FragCoord.xy+uTime)-.5)/255.;
  gl_FragColor = vec4(col,1.);
}`;

  function createBackground(canvas) {
    const gl = ctx(canvas, { alpha: false, antialias: false });
    if (!gl) return null;
    const prog = build(gl, BG_FS);
    if (!prog) return null;
    return {
      render(cx, cy, t) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(prog.u("uRes"), canvas.width, canvas.height);
        gl.uniform2f(prog.u("uCam"), cx / 700, cy / 700);
        gl.uniform1f(prog.u("uTime"), t % 100);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }

  return { createPlanets, createBackground };
})();
