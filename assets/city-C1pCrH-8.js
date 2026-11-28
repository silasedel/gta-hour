import{$t as e,C as t,Ct as n,Dt as r,Kt as i,Lt as a,N as o,R as s,W as c,Xt as l,Zt as u,_ as d,_t as f,d as p,f as m,g as h,ht as g,m as _,mt as v,on as y,p as b,sn as x,tt as S,v as C,w,x as T,zt as E}from"./index-BXc89ORW.js";import{n as D,r as O}from"./geo-BfstN6v0.js";import{t as k}from"./BufferGeometryUtils-DyM8ZUrX.js";var A=`
float c_h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float c_n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(c_h21(i),c_h21(i+vec2(1,0)),f.x), mix(c_h21(i+vec2(0,1)),c_h21(i+vec2(1,1)),f.x), f.y); }
float c_fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*c_n2(p); p*=2.03; a*=.5; } return s; }
`;function j(e,{uniforms:t={},vertHead:n=``,vertMain:r=``,fragHead:i=``,color:a=``,rough:o=``,metal:s=``,emissive:c=``,normal:l=``},u){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aCol;
varying vec4 vCol;
varying vec3 vWP;
varying vec3 vWN;
varying vec2 vUv0;
`+n).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
 vCol = aCol; vUv0 = uv; vec4 cwp = modelMatrix * vec4(transformed,1.0); vWP = cwp.xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);
`+r),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vCol;
varying vec3 vWP;
varying vec3 vWN;
varying vec2 vUv0;
uniform float uNight;
uniform float uTime;
`+A+i).replace(`#include <color_fragment>`,`#include <color_fragment>
`+a).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+o).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+s).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+l).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+c)},e.customProgramCacheKey=()=>u,e}function M(e,t){let n=e.env?.uniforms||{},r=n.uNight||{value:0},i=n.uTime||{value:0},a=n.uWet||{value:0},o={uNight:r,uTime:i},s=j(new f({roughness:.8,metalness:0}),{uniforms:{...o,uLight:{value:t.light},uLB:{value:t.lightBounds},uPl:{value:t.plaster},uPlN:{value:t.plasterN},uBr:{value:t.brick},uBrN:{value:t.brickN}},fragHead:`
      uniform sampler2D uPl; uniform sampler2D uPlN; uniform sampler2D uBr; uniform sampler2D uBrN; float gBrick = 0.0; vec2 gTuv = vec2(0.0);
      float bStyle; float bSeed; float winMask; float litMask; vec3 winTint; float isRoof; float frameMask; float decoPar; float towerPar; vec2 gCell;
      vec2 gF; float gSp; float gFh; vec4 gR; float gAa; float gGround; float gBalc; float gWall;
      uniform sampler2D uLight; uniform vec4 uLB;
      float sbox(vec2 f, vec4 r, float e) { return smoothstep(r.x, r.x+e, f.x)*(1.0-smoothstep(r.y-e, r.y, f.x))*smoothstep(r.z, r.z+e, f.y)*(1.0-smoothstep(r.w-e, r.w, f.y)); }
      // facade relief (meters): negative = recessed
      float bRelief(vec2 f, float u, float v) {
        if (gGround > 0.5) {
          float sf = fract(u/5.0);
          float glass = sbox(vec2(sf, v), vec4(0.05, 0.95, 0.5, 3.1), 0.012);
          float bulk = smoothstep(3.15, 3.2, v)*(1.0-smoothstep(4.1, 4.15, v));
          return -0.12*glass + 0.06*bulk;
        }
        float h = 0.0;
        if (bStyle < 0.5) return -0.05*sbox(f, gR, 0.02);
        h -= 0.16*sbox(f, gR, 0.018);
        if (bStyle > 1.5) h += 0.05*sbox(f, vec4(gR.x-0.05, gR.y+0.05, gR.z-0.06, gR.z-0.005), 0.01); // sill
        if (bStyle > 2.5) h += 0.035*sbox(f, vec4(gR.x-0.03, gR.y+0.03, gR.w+0.005, gR.w+0.05), 0.01); // lintel
        if (bStyle > 1.5 && bStyle < 2.5) h += 0.07*sbox(f, vec4(0.2, 0.8, 0.8, 0.88), 0.01); // deco eyebrow
        if (gBalc > 0.5) h += 0.3*sbox(f, vec4(0.1, 0.9, 0.0, 0.06), 0.008); // balcony slab
        return h;
      }
    `,color:`
      {
        float a = floor(vCol.a*255.0+0.5);
        isRoof = a > 250.5 ? 1.0 : 0.0;
        float parapet = (a > 249.5 && a < 250.5) || (a > 251.5 && a < 253.5) ? 1.0 : 0.0;
        towerPar = (a > 252.5 && a < 253.5) ? 1.0 : 0.0;
        decoPar = (a > 251.5 && a < 252.5) ? 1.0 : 0.0;
        bStyle = floor(a/50.0); bSeed = mod(a,50.0)/50.0;
        vec3 base = pow(vCol.rgb, vec3(2.2));
        winMask = 0.0; litMask = 0.0; frameMask = 0.0; winTint = vec3(0.0); gCell = vec2(0.0); gWall = 0.0; gGround = 0.0; gBalc = 0.0; gAa = 1.0;
        float u = vUv0.x, v = vUv0.y;
        if (isRoof > 0.5) {
          float n = c_fbm(vWP.xz*0.35);
          base = mix(vec3(0.12,0.12,0.115), vec3(0.26,0.25,0.23), n) * (0.8 + 0.4*bSeed);
          vec2 rp = fract(vWP.xz*0.5); base *= 1.0 - 0.12*step(0.96, max(rp.x, rp.y)); base *= 0.8 + 0.35*c_n2(vWP.xz*0.07+bSeed*9.0);
        } else if (parapet > 0.5) {
          // parapet / cornice: light cap on top, shadow line below the cornice
          base *= 0.86;
          base = mix(base, base*1.25 + vec3(0.06), smoothstep(0.72, 0.78, v));
          base *= mix(0.6, 1.0, smoothstep(0.0, 0.25, v));
          base *= 0.9 + 0.15*c_fbm(vec2(u*0.2, v));
        } else {
          base *= 0.86;
          float var = 0.85 + 0.3*bSeed;
          float fh = bStyle < 0.5 ? 3.6 : bStyle < 1.5 ? 3.7 : bStyle < 2.5 ? 3.3 : 3.0;
          float sp = (bStyle < 0.5 ? 1.5 : bStyle < 1.5 ? 2.4 : bStyle < 2.5 ? 2.9 : 3.3) * var;
          vec2 g = vec2(u/sp, (v-0.4)/fh);
          vec2 cell = floor(g); vec2 f = fract(g);
          vec2 fw = fwidth(g);
          float aa = clamp(max(fw.x, fw.y)*1.5 - 0.15, 0.0, 1.0);
          float aaX = clamp(fw.x*1.5 - 0.15, 0.0, 1.0), aaY = clamp(fw.y*1.5 - 0.15, 0.0, 1.0);
          vec4 R = bStyle < 0.5 ? vec4(0.06,0.94,0.14,1.0) : bStyle < 1.5 ? vec4(0.08,0.92,0.3,0.86) : bStyle < 2.5 ? vec4(0.27,0.73,0.25,0.78) : vec4(0.3,0.7,0.3,0.8);
          float mX = mix(step(R.x, f.x)*step(f.x, R.y), R.y-R.x, aaX);
          float mY = mix(step(R.z, f.y)*step(f.y, R.w), R.w-R.z, aaY);
          float ground = (v < 4.4 && bStyle > 0.5) ? 1.0 : 0.0;
          float raw, cov;
          gWall = 1.0; gF = f; gSp = sp; gFh = fh; gR = R; gAa = aa; gGround = ground;
          gBalc = (bStyle > 2.5 || (bStyle > 0.5 && bStyle < 1.5 && bSeed > 0.6)) ? step(0.45, c_h21(vec2(floor(cell.x*0.5), cell.y)+bSeed)) * step(1.0, cell.y) : 0.0;
          if (bStyle < 0.5) {
            // curtain wall: thin mullions + slab edge
            float mul = step(0.06, f.x) * step(f.x, 0.94);
            float slab = step(0.14, f.y);
            raw = mul*slab; cov = 0.88*0.86;
            base = mix(base*0.55, base, mix(slab, 0.86, aaY));
          } else if (bStyle < 1.5) {
            // office: ribbon windows
            raw = step(0.08, f.x)*step(f.x, 0.92)*step(0.3, f.y)*step(f.y, 0.86); cov = 0.84*0.56;
            float fr = step(0.06, f.x)*step(f.x, 0.94)*step(0.27, f.y)*step(f.y, 0.89) - raw;
            frameMask = fr*(1.0-aa);
          } else if (bStyle < 2.5) {
            raw = step(0.27, f.x)*step(f.x, 0.73)*step(0.25, f.y)*step(f.y, 0.78); cov = 0.46*0.53;
            float fr = step(0.24, f.x)*step(f.x, 0.76)*step(0.21, f.y)*step(f.y, 0.8) - raw;
            frameMask = fr*(1.0-aa);
            // horizontal mullion splitting windows (deco 2-over-2)
            raw *= 1.0 - step(0.49, f.x)*step(f.x, 0.51)*(1.0-aa);
            // eyebrow ledge shadow above windows + vertical fins
            float brow = step(0.8, f.y)*step(f.y, 0.88)*step(0.2, f.x)*step(f.x, 0.8);
            float fin = step(0.965, fract(u/(sp*3.0)));
            base = mix(base, base*0.62, brow*(1.0-aa));
            base = mix(base, base*1.1+0.04, fin*(1.0-aa));
            // pastel trim band at each floor
            base = mix(base, mix(base, vec3(0.98), 0.45), step(0.95, f.y)*(1.0-aa));
          } else {
            raw = step(0.3, f.x)*step(f.x, 0.7)*step(0.3, f.y)*step(f.y, 0.8); cov = 0.4*0.5;
            float fr = step(0.27, f.x)*step(f.x, 0.73)*step(0.24, f.y)*step(f.y, 0.83) - raw;
            frameMask = fr*(1.0-aa);

          }
          winMask = mix(raw, cov, aa) * step(0.0, cell.y);
          // separable filtering keeps floor bands readable at long range (hero skyline)
          winMask = mix(winMask, mX*mY*step(0.0, cell.y), aa);
          base = mix(base, bStyle < 1.5 ? vec3(0.08) : vec3(0.85,0.85,0.82), frameMask*step(0.0, cell.y));
          // recess shadow at top of each window
          float recess = smoothstep(0.0, 0.12, (bStyle < 1.5 ? 0.86 : 0.78) - f.y);
          if (ground > 0.5) {
            float sf = fract(u/5.0);
            winMask = step(0.5, v)*step(v, 3.1)*step(0.05, sf)*step(sf, 0.95);
            frameMask = step(3.2, v)*step(v, 4.1);
            base = mix(base, base*0.45, frameMask);
          }
          float near = 1.0 - aa;
          if (ground > 0.5) {
            float sf = fract(u/5.0);
            float mull = (1.0 - step(0.05, sf)*step(sf, 0.95)) + step(abs(sf - 0.5), 0.008) ;
            float transom = step(2.55, v)*step(v, 2.63);
            float kick = step(v, 0.5);
            float fr = clamp((mull + transom)*step(0.5, v)*step(v, 3.1) + kick, 0.0, 1.0);
            winMask *= 1.0 - clamp(mull + transom, 0.0, 1.0);
            base = mix(base, vec3(0.05,0.05,0.055), fr*near);
            // sign band: darker with a light cap
            base = mix(base, base*1.25 + 0.04, step(4.05, v)*step(v, 4.4));
          } else if (bStyle > 0.5) {
            // sills (light stone), lintels
            float sill = sbox(f, vec4(R.x-0.05, R.y+0.05, R.z-0.06, R.z-0.005), 0.004) * (bStyle > 1.5 ? 1.0 : 0.0);
            float lint = sbox(f, vec4(R.x-0.03, R.y+0.03, R.w+0.005, R.w+0.05), 0.004) * (bStyle > 2.5 ? 1.0 : 0.0);
            base = mix(base, vec3(0.78,0.76,0.72), (sill + lint)*near*step(0.0, cell.y));
            // bahama shutters / side shutters on some residential & deco windows (louvered, colored)
            if (bStyle > 1.5 && c_h21(vec2(cell.y, bSeed*19.0)) > 0.35) {
              float sw = (R.y - R.x) * 0.42;
              float shut = sbox(f, vec4(R.x - sw, R.x - 0.01, R.z, R.w), 0.004) + sbox(f, vec4(R.y + 0.01, R.y + sw, R.z, R.w), 0.004);
              float louv = 0.8 + 0.2*step(0.5, fract(f.y*fh*9.0));
              vec3 shC = pow(0.5 + 0.5*cos(6.2831*(fract(bSeed*3.7) + vec3(0.0, 0.33, 0.67))), vec3(2.2)) * 0.55 + 0.04;
              shC = fract(bSeed*11.0) < 0.35 ? vec3(0.75, 0.74, 0.7) : shC;
              base = mix(base, shC * louv, clamp(shut, 0.0, 1.0) * near * step(0.0, cell.y));
            }
            // shadow cast by sill / slab onto wall below
            base *= 1.0 - 0.35*sbox(f, vec4(R.x-0.05, R.y+0.05, R.z-0.13, R.z-0.06), 0.03)*near*(bStyle > 1.5 ? 1.0 : 0.0);
            // window reveal AO: darker glass near frame edges
            float edge = min(min(f.x - R.x, R.y - f.x), min(f.y - R.z, R.w - f.y));
            winTint *= 1.0; // set later
            gCell = cell;
            // balconies: slab + railing in front of lower part of the window
            if (gBalc > 0.5) {
              float slab = sbox(f, vec4(0.1, 0.9, 0.0, 0.06), 0.004);
              float under = sbox(f, vec4(0.1, 0.9, 0.93, 1.0), 0.02);
              float railZone = sbox(f, vec4(0.1, 0.9, 0.06, 0.36), 0.002);
              float bars = step(fract(u*7.0), 0.18) + step(0.335, f.y);
              float rail = railZone * clamp(bars, 0.0, 1.0);
              vec3 railC = fract(bSeed*5.0) < 0.5 ? vec3(0.06) : vec3(0.8,0.8,0.78);
              base = mix(base, vec3(0.7,0.69,0.66), slab*near);
              base *= 1.0 - 0.4*under*near;
              winMask *= 1.0 - rail*near;
              base = mix(base, railC, rail*near);
              frameMask = max(frameMask, rail);
            }
          }
          // weathering streaks below windows and dirt/AO toward the base
          float streak = smoothstep(0.55, 0.9, c_n2(vec2(u*2.2, v*0.07 + bSeed*7.0))) * (0.6 + 0.4*c_n2(vec2(u*0.3, v*0.5)));
          base *= 1.0 - 0.22*streak*near*(1.0 - winMask);
          base *= mix(0.55, 1.0, smoothstep(0.0, 1.6, v)) * mix(0.85, 1.0, smoothstep(0.0, 6.0, v));
          // PBR wall textures (world-space on facade uv): plaster/stucco, brick on some older blocks
          gBrick = ((bStyle > 2.5 && bSeed < 0.25) || (bStyle > 0.5 && bStyle < 1.5 && bSeed < 0.12)) ? 1.0 : 0.0;
          gTuv = vec2(u, v) * (gBrick > 0.5 ? 0.45 : 0.3);
          if (gBrick > 0.5) {
            vec3 bc = texture2D(uBr, gTuv).rgb;
            float keepTrim = clamp(frameMask, 0.0, 1.0);
            base = mix(bc * mix(vec3(1.0), pow(vCol.rgb, vec3(2.2))*1.6, 0.25), base, keepTrim);
            base *= mix(0.55, 1.0, smoothstep(0.0, 1.6, v));
          } else {
            vec3 pc = texture2D(uPl, gTuv).rgb / vec3(0.687, 0.659, 0.639);
            base *= mix(vec3(1.0), pc, 0.55 * near + 0.2);
          }
          vec2 room = bStyle < 0.5 ? vec2(floor(cell.x/3.0), cell.y) : cell;
          float r = c_h21(room + bSeed*31.0);
          float frac = bStyle < 0.5 ? 0.2 : 0.3;
          litMask = step(r, frac) * winMask * (1.0 - 0.5*aa);
          litMask *= bStyle < 0.5 ? (0.55 + 0.45*c_h21(room*0.37 + 5.0)) : 1.0;
          litMask *= 1.0 - ground;
          winTint = bStyle < 0.5 ? mix(vec3(0.04,0.09,0.13), vec3(0.09,0.13,0.12), bSeed) : vec3(0.05,0.07,0.09);
          winTint *= mix(0.55, 1.0, recess) * (0.8 + 0.4*c_h21(cell + 11.0));
          gCell = cell;
          if (bStyle < 0.5) {
            float tone = fract(bSeed*7.0);
            winTint = tone < 0.22 ? vec3(0.03,0.13,0.14) : tone < 0.44 ? vec3(0.03,0.07,0.16) : tone < 0.6 ? vec3(0.15,0.09,0.045) : tone < 0.8 ? vec3(0.11,0.125,0.135) : vec3(0.05,0.12,0.08);
            winTint *= mix(0.85 + 0.3*c_h21(cell*0.71 + 2.0), 1.0, aa);
            winTint *= 0.75 + 0.5*c_n2(vec2(u/14.0, v/11.0) + bSeed*13.0);
            // occasional opaque/frit panels and slab-edge glow
            winTint = mix(winTint, winTint*1.8 + 0.03, step(0.93, c_h21(cell + 9.0)));
          }
          if (bStyle > 0.5 && ground < 0.5) {
            float edge = min(min(f.x - R.x, R.y - f.x), min(f.y - R.z, R.w - f.y));
            winTint *= mix(0.45, 1.0, smoothstep(0.0, 0.06, edge));
          }
          float blind = step(0.72, c_h21(cell*1.7+3.0+bSeed));
          winTint = mix(winTint, vec3(0.45,0.42,0.36), blind*0.5*step(0.5,bStyle)*(1.0-aa));
          base *= 0.9 + 0.15*c_fbm(vec2(u*0.12, v*0.25));
          base *= mix(0.7, 1.0, smoothstep(0.0, 2.5, v));
        }
        diffuseColor.rgb = mix(base, winTint, winMask);
      }
    `,rough:`roughnessFactor = mix(isRoof > 0.5 ? 0.9 : 0.78, bStyle < 0.5 ? 0.03 + 0.07*c_h21(gCell+3.3) : 0.08, winMask);`,normal:`
      if (gWall > 0.5 && gAa < 0.85) {
        vec3 Nw = normalize(vWN);
        vec3 Bw = vec3(0.0, 1.0, 0.0);
        vec3 Tw = normalize(cross(Bw, Nw));
        float sgn = dot(dFdx(vWP), Tw) * dFdx(vUv0.x) + dot(dFdy(vWP), Tw) * dFdy(vUv0.x);
        Tw *= sgn < 0.0 ? -1.0 : 1.0;
        float e = 0.012;
        float hx1 = bRelief(gF + vec2(e, 0.0), vUv0.x + e*gSp, vUv0.y), hx0 = bRelief(gF - vec2(e, 0.0), vUv0.x - e*gSp, vUv0.y);
        float hy1 = bRelief(gF + vec2(0.0, e), vUv0.x, vUv0.y + e*gFh), hy0 = bRelief(gF - vec2(0.0, e), vUv0.x, vUv0.y - e*gFh);
        float dHu = (hx1 - hx0) / (2.0*e*gSp), dHv = (hy1 - hy0) / (2.0*e*gFh);
        vec2 gr = clamp(vec2(dHu, dHv), -2.5, 2.5) * (1.0 - gAa/0.85);
        vec3 Np = normalize(Nw - gr.x*Tw - gr.y*Bw);
        vec3 nm = (gBrick > 0.5 ? texture2D(uBrN, gTuv).xyz : texture2D(uPlN, gTuv).xyz) * 2.0 - 1.0;
        float nk = (gBrick > 0.5 ? 0.9 : 0.6) * (1.0 - winMask) * (1.0 - gAa/0.85);
        Np = normalize(Np + (nm.x*Tw + nm.y*Bw) * nk);
        normal = normalize((viewMatrix * vec4(Np, 0.0)).xyz);
      } else if (bStyle < 0.5 && winMask > 0.5) { normal = normalize(normal + vec3(c_h21(gCell+1.7)-0.5, c_h21(gCell+4.1)-0.5, 0.0)*0.06); }
    `,metal:`metalnessFactor = mix(0.0, bStyle < 0.5 ? 0.95 : 0.8, winMask);`,emissive:`
      {
        float lit = litMask * smoothstep(0.1, 0.6, uNight);
        vec3 lc = mix(vec3(1.0,0.78,0.5), vec3(0.75,0.85,1.0), c_h21(floor(vec2(vUv0.x/3.0, vUv0.y/3.5))+7.0));
        totalEmissiveRadiance += lc * lit * 1.1;
        // storefront always-on glow at night
        float shop = step(vUv0.y, 4.4) * winMask * step(0.5, bStyle);
        float bay = floor(vUv0.x/5.0);
        float pick = c_h21(vec2(bay, bSeed*17.0));
        vec3 inter = pick < 0.45 ? vec3(1.0,0.62,0.28) : pick < 0.65 ? vec3(1.0,0.35,0.55) : pick < 0.82 ? vec3(0.3,0.85,1.0) : vec3(1.0,0.85,0.6);
        // fake interior: ceiling light strip, shelves, silhouettes, darker floor
        float sx = fract(vUv0.x/5.0);
        float shelf = step(0.82, fract(vUv0.y*1.6)) * step(vUv0.y, 2.2);
        float items = step(0.45, c_n2(vec2(vUv0.x*4.0, floor(vUv0.y*1.6)*7.0)));
        float ceil = smoothstep(2.6, 3.05, vUv0.y);
        float lightBar = smoothstep(0.08, 0.0, abs(sx - 0.5) - 0.3) * ceil;
        inter *= 0.25 + 0.45*smoothstep(0.4, 2.8, vUv0.y) + 0.4*lightBar;
        inter *= 1.0 - 0.5*shelf - 0.3*items*step(vUv0.y, 2.2)*(1.0-shelf);
        float silo = step(0.8, c_h21(vec2(floor(vUv0.x/1.1), bSeed))) * step(vUv0.y, 1.75) * step(0.55, vUv0.y);
        inter *= 1.0 - 0.7*silo;
        totalEmissiveRadiance += inter * shop * (0.06 + uNight * 0.22);
        // art deco neon band above storefronts + vertical fin neon
        if (bStyle > 1.5 && bStyle < 2.5 && isRoof < 0.5) {
          vec3 neon = 0.5 + 0.5*cos(6.2831*(bSeed*3.0 + vec3(0.0,0.33,0.67)));
          neon = normalize(neon + 0.05) * 1.2;
          float band = smoothstep(0.06, 0.0, abs(vUv0.y - 4.25));
          float fin = smoothstep(0.08, 0.0, abs(fract(vUv0.x/9.0) - 0.98)*9.0) * step(4.4, vUv0.y) * step(vUv0.y, 14.0);
          totalEmissiveRadiance += neon * (band*7.0 + fin*4.0) * (0.15 + smoothstep(0.2, 0.7, uNight)) * step(0.12, bSeed);
        }
        if (towerPar > 0.5) {
          vec3 tc = 0.5 + 0.5*cos(6.2831*(c_h21(floor(vWP.xz/60.0)) + vec3(0.0,0.33,0.67)));
          tc = normalize(tc + 0.05) * 1.4;
          totalEmissiveRadiance += tc * 4.0 * smoothstep(0.15, 0.6, uNight);
        }
        if (decoPar > 0.5) {
          vec3 pc = vCol.rgb - min(vCol.r, min(vCol.g, vCol.b)); pc = normalize(pc + 0.02) * 1.3;
          float tube = smoothstep(0.12, 0.0, abs(vUv0.y - 0.55));
          totalEmissiveRadiance += pc * tube * 5.0 * smoothstep(0.2, 0.7, uNight);
        }
        vec3 Lm = texture2D(uLight, (vWP.xz - uLB.xy)/uLB.zw).rgb;
        totalEmissiveRadiance += diffuseColor.rgb * Lm * uNight * 2.5 * smoothstep(9.0, 1.0, vUv0.y) * (1.0 - isRoof);
      }
    `},`city-bld`),c=t.mask,l=j(new f({roughness:.95}),{uniforms:{...o,uMask:{value:c},uMaskB:{value:t.maskBounds},uGrass:{value:t.grass},uSand:{value:t.sand},uPave:{value:t.pave},uConc:{value:t.concrete},uSandN:{value:t.sandN},uConcN:{value:t.concreteN},uLight:{value:t.light},uLB:{value:t.lightBounds}},fragHead:`uniform sampler2D uMask; uniform vec4 uMaskB; uniform sampler2D uGrass; uniform sampler2D uSand; uniform sampler2D uPave; uniform sampler2D uConc; uniform sampler2D uLight; uniform vec4 uLB; uniform sampler2D uSandN; uniform sampler2D uConcN; vec3 cityLit; float gSandW = 0.0;`,normal:`if (vWN.y > 0.7) { vec3 ns = texture2D(uSandN, vWP.xz*0.15).xyz*2.0-1.0; vec3 nc = texture2D(uConcN, vWP.xz*0.12).xyz*2.0-1.0;
      float rip = sin(dot(vWP.xz, vec2(0.9, 0.35))*3.2 + c_n2(vWP.xz*0.3)*4.0);
      vec2 d = mix(nc.xy*0.5, ns.xy*0.7 + vec2(0.9, 0.35)*rip*0.12, gSandW);
      vec3 Nw = normalize(vec3(d.x, 1.0, -d.y)); normal = normalize((viewMatrix*vec4(Nw,0.0)).xyz); }`,emissive:`{ vec3 Lm = texture2D(uLight, (vWP.xz - uLB.xy)/uLB.zw).rgb; totalEmissiveRadiance += diffuseColor.rgb * Lm * uNight * 3.0; }`,color:`
      {
        vec2 muv = (vWP.xz - uMaskB.xy) / uMaskB.zw;
        vec4 m = texture2D(uMask, muv);
        float n = c_fbm(vWP.xz*0.08);
        vec3 pave = texture2D(uConc, vWP.xz*0.12).rgb * vec3(0.62,0.6,0.57) * (0.8 + 0.3*n);
        // lawns scattered through urban blocks
        float lawn = smoothstep(0.64, 0.7, c_fbm(vWP.xz*0.02 + 3.0));
        pave = mix(pave, texture2D(uGrass, vWP.xz*0.2).rgb*0.85, lawn*0.85);
        vec3 grass = texture2D(uGrass, vWP.xz*0.2).rgb * (0.8 + 0.4*n);
        vec3 st = texture2D(uSand, vWP.xz*0.15).rgb; vec3 sand = vec3(0.6,0.46,0.27) * (0.8 + 0.4*dot(st, vec3(0.33)));
        vec3 c = pave;
        c = mix(c, grass, smoothstep(0.3, 0.7, m.g));
        c = mix(c, sand, smoothstep(0.3, 0.7, m.b)); gSandW = smoothstep(0.3, 0.7, m.b);
        // wet sand near water line
        c *= mix(0.62, 1.0, smoothstep(-0.2, 0.25, vWP.y));
        float wall = step(0.5, vCol.g);
        cityLit = c;
        vec3 wallC = mix(vec3(0.42,0.41,0.38), vec3(0.2,0.22,0.19), smoothstep(0.3, -1.5, vWP.y)) * (0.85+0.3*n);
        if (vCol.b > 0.5) wallC = sand*0.8;
        c = mix(c, wallC, wall);
        diffuseColor.rgb = c;
      }
    `},`city-land`),u=j(new f({roughness:1}),{uniforms:{...o,uSand:{value:t.sand}},fragHead:`uniform sampler2D uSand;`,color:`
      { float n = c_fbm(vWP.xz*0.02); vec3 s = vec3(0.5,0.42,0.28) * (0.7 + 0.5*dot(texture2D(uSand, vWP.xz*0.1).rgb, vec3(0.33)));
        vec3 c = mix(s*vec3(0.85,0.9,0.8), vec3(0.25,0.32,0.22), smoothstep(0.45,0.8,n)*smoothstep(-2.0,-4.0,vWP.y));
        diffuseColor.rgb = c; }
    `},`city-seabed`),d=j(new f({roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{uniforms:{...o,uWet:a,uAsph:{value:t.asphalt},uAsphN:{value:t.asphaltN},uLight:{value:t.light},uLB:{value:t.lightBounds}},fragHead:`uniform sampler2D uAsph; uniform sampler2D uAsphN; uniform sampler2D uLight; uniform vec4 uLB; uniform float uWet; float roadOil = 0.0; float roadMh = 0.0;`,normal:`{ vec3 nm = texture2D(uAsphN, vUv0*0.18).xyz*2.0-1.0; vec3 Nw = normalize(vec3(nm.x*0.7, 1.0, -nm.y*0.7)); Nw = normalize(mix(Nw, vec3(0.0,1.0,0.0), roadMh)); normal = normalize((viewMatrix*vec4(Nw,0.0)).xyz); }`,emissive:`{ vec3 Lm = texture2D(uLight, (vWP.xz - uLB.xy)/uLB.zw).rgb; totalEmissiveRadiance += diffuseColor.rgb * Lm * uNight * 3.0; }`,color:`
      { vec3 a = texture2D(uAsph, vUv0*0.18).rgb; float n = c_fbm(vUv0*0.05);
        vec3 c = (a * 7.5 + 0.045) * mix(0.85, 1.08, n); // texture avg ~0.02 linear -> albedo ~0.2
        c *= 1.0 - 0.3*uWet;
        // cracks (thin dark lines), patch repairs, oil stains
        float crk = 1.0 - smoothstep(0.0, 0.012, abs(c_n2(vUv0*0.35) - 0.5)) * step(0.5, c_n2(vUv0*0.05+3.0));
        c *= 0.75 + 0.25*crk;
        float patchy = step(0.72, c_n2(floor(vUv0/3.0)*0.37 + 11.0)) * step(0.6, c_n2(vUv0*0.08));
        c = mix(c, c*0.7, patchy);
        float oil = smoothstep(0.62, 0.78, c_fbm(vUv0*0.45 + 31.0)) * step(0.55, c_n2(vUv0*0.03));
        c *= 1.0 - 0.35*oil;
        // manholes / drain covers on a sparse grid
        vec2 mc = floor(vUv0/24.0); vec2 mcc = (mc + 0.25 + 0.5*vec2(c_h21(mc), c_h21(mc+5.0)))*24.0;
        float md = length(vUv0 - mcc);
        float isMh = step(0.55, c_h21(mc+9.0));
        float mh = (1.0 - smoothstep(0.36, 0.38, md)) * isMh;
        float mhPat = 0.8 + 0.2*step(0.5, fract((vUv0.x - mcc.x)*6.0)) ;
        c = mix(c, vec3(0.06,0.06,0.065)*mhPat + 0.02*(1.0-smoothstep(0.3,0.36,md)), mh);
        float ring = (smoothstep(0.34, 0.36, md) - smoothstep(0.38, 0.42, md)) * isMh;
        c = mix(c, c*0.6, ring);
        roadOil = oil; roadMh = mh;
        // tire tracks: slightly darker, smoother bands along lanes are skipped (world uv); add patches
        c *= 1.0 - 0.12*smoothstep(0.6, 0.75, c_fbm(vUv0*0.03+7.0));
        if (vCol.r > 0.5) c *= 0.8; // highways darker
        diffuseColor.rgb = c; }
    `,rough:`roughnessFactor = mix(mix(0.78 - 0.35*roadOil - 0.3*roadMh, 0.35, smoothstep(0.5,0.8,c_fbm(vUv0*0.11)) * (0.35 + 0.65*uNight)), 0.28 + 0.15*c_fbm(vUv0*0.2), uWet);`},`city-road`),p=new f({roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return j(p,{uniforms:o,color:`{ float wear = smoothstep(0.35, 0.75, c_fbm(vWP.xz*0.9)); diffuseColor.rgb = mix(pow(vCol.rgb, vec3(2.2)) * 0.7 * (0.75 + 0.25*c_n2(vWP.xz*1.7)), vec3(0.16), wear*0.55); }`},`city-mark`),{building:s,land:l,seabed:u,road:d,marking:p,walk:j(new f({roughness:.85}),{uniforms:{...o,uPave:{value:t.concrete},uPaveN:{value:t.concreteN},uLight:{value:t.light},uLB:{value:t.lightBounds}},fragHead:`uniform sampler2D uPave; uniform sampler2D uPaveN; uniform sampler2D uLight; uniform vec4 uLB;`,normal:`if (vWN.y > 0.7) { vec3 nm = texture2D(uPaveN, vUv0*0.4).xyz*2.0-1.0; vec2 t = fract(vUv0/1.5); float j = smoothstep(0.955, 0.985, max(t.x, t.y)); vec3 Nw = normalize(vec3(nm.x*0.6 + j*0.4*sign(t.x-0.5), 1.0, -nm.y*0.6)); normal = normalize((viewMatrix*vec4(Nw,0.0)).xyz); }`,emissive:`{ vec3 Lm = texture2D(uLight, (vWP.xz - uLB.xy)/uLB.zw).rgb; totalEmissiveRadiance += diffuseColor.rgb * Lm * uNight * 3.0; }`,color:`
      { vec3 c = texture2D(uPave, vUv0*0.4).rgb * 0.72;
        vec2 t = fract(vUv0/1.5); float j = step(0.97, max(t.x, t.y));
        c *= 1.0 - 0.25*j;
        diffuseColor.rgb = c; }
    `},`city-walk`),foot:j(new f({roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{uniforms:{...o,uPave:{value:t.pave},uLight:{value:t.light},uLB:{value:t.lightBounds}},fragHead:`uniform sampler2D uPave; uniform sampler2D uLight; uniform vec4 uLB;`,emissive:`{ vec3 Lm = texture2D(uLight, (vWP.xz - uLB.xy)/uLB.zw).rgb; totalEmissiveRadiance += diffuseColor.rgb * Lm * uNight * 3.0; }`,color:`{ diffuseColor.rgb = texture2D(uPave, vUv0*0.5).rgb * vec3(1.0,0.92,0.82); }`},`city-foot`),bridge:j(new f({roughness:.85}),{uniforms:{...o,uAsph:{value:t.asphalt}},fragHead:`uniform sampler2D uAsph;`,color:`
      { float t = floor(vCol.r*255.0+0.5);
        vec3 c = vec3(0.7,0.69,0.66) * (0.85+0.2*c_fbm(vWP.xz*0.3+vWP.y));
        if (t > 254.5) c = vCol.rgb*0.85; // markings
        else if (t < 1.5) c = texture2D(uAsph, vUv0*0.18).rgb*6.0 + 0.06;
        diffuseColor.rgb = c; }
    `},`city-bridge`),uNight:r,uTime:i}}function ee(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=n.createImageData(256,256),i={asphalt:[60,60,62],sand:[222,200,160],grass:[70,110,45],pave:[170,165,155],concrete:[175,172,165]}[e];for(let t=0;t<65536;t++){let n=(Math.random()-.5)*(e===`asphalt`?40:30);r.data[t*4]=i[0]+n,r.data[t*4+1]=i[1]+n,r.data[t*4+2]=i[2]+n,r.data[t*4+3]=255}n.putImageData(r,0,0);let o=new _(t);return o.wrapS=o.wrapT=a,o.colorSpace=E,o.anisotropy=8,o}var N=250;function te(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256),t.strokeStyle=`#3d5a1c`,t.lineWidth=4,t.beginPath(),t.moveTo(0,128),t.lineTo(256,128),t.stroke();for(let e=4;e<250;e+=5){let n=e/256,r=122.88*Math.sin(Math.PI*Math.min(1,n*1.15))*(.85+Math.random()*.15);for(let n of[-1,1]){let i=t.createLinearGradient(e,128,e+r*.35,128+n*r),a=55+Math.random()*35;i.addColorStop(0,`rgb(${50+Math.random()*20},${a+30},30)`),i.addColorStop(1,`rgb(${90+Math.random()*40},${a+60},40)`),t.strokeStyle=i,t.lineWidth=3.2,t.beginPath(),t.moveTo(e,128),t.quadraticCurveTo(e+r*.15,128+n*r*.5,e+r*.4,128+n*r),t.stroke()}}let n=new _(e);return n.colorSpace=E,n.anisotropy=4,n}function P(){let t=new h([new y(0,0,0),new y(.25,3.15,0),new y(.8,6.3,0),new y(1.5,9,0)]),n=new e(t,8,.2,5,!1),r=n.attributes.position,a=n.attributes.uv;for(let e=0;e<r.count;e++){let n=a.getX(e),i=t.getPoint(n),o=r.getX(e)-i.x,s=r.getY(e)-i.y,c=r.getZ(e)-i.z,l=(1.35-n*.55)*(1+.06*Math.sin(n*90));r.setXYZ(e,i.x+o*l,i.y+s*l,i.z+c*l)}n.computeVertexNormals();let s=t.getPoint(1),c=[];for(let e=0;e<10;e++){let t=e/10*Math.PI*2+e%2*.2,n=4.2+e%3*.5,r=1.6,i=[],a=[],l=[],u=.6-e%3*.25;for(let e=0;e<=6;e++){let o=e/6,c=o*n,d=u*c-.42*c*c/n*1.6,f=Math.cos(t)*c,p=Math.sin(t)*c,m=-Math.sin(t),h=Math.cos(t),g=-.25*o;if(i.push(s.x+f+m*r*.5,s.y+d+g,s.z+p+h*r*.5),i.push(s.x+f-m*r*.5,s.y+d+g,s.z+p-h*r*.5),a.push(o,1,o,0),e){let t=(e-1)*2;l.push(t,t+1,t+2,t+1,t+3,t+2)}}let d=new b;d.setAttribute(`position`,new o(i,3)),d.setAttribute(`uv`,new o(a,2)),d.setIndex(l),d.computeVertexNormals();let f=d.attributes.normal;for(let e=0;e<f.count;e++){let t=new y(f.getX(e),Math.abs(f.getY(e))+.8,f.getZ(e)).normalize();f.setXYZ(e,t.x,t.y,t.z)}c.push(d)}let l=new i(.17,4,3),u=[0,1,2].map(e=>l.clone().translate(s.x+Math.cos(e*1.7)*.3,s.y-.25,s.z+Math.sin(e*1.7)*.3));return{trunk:k([n,...u].map(e=>(e.deleteAttribute(`uv`),e))),fronds:k(c)}}function F(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.uTime=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float ph = 0.0;
          #ifdef USE_INSTANCING
            ph = instanceMatrix[3].x*0.13 + instanceMatrix[3].z*0.07;
          #endif
          float hgt = clamp(position.y/${n.toFixed(1)}, 0.0, 1.5);
          float w = hgt*hgt;
          float gust = sin(uTime*1.3+ph)*0.6 + sin(uTime*2.9+ph*1.7)*0.25;
          transformed.x += w*gust*0.35;
          transformed.z += w*cos(uTime*1.1+ph)*0.18;
          float flutter = sin(uTime*6.0 + position.x*2.0 + position.z*2.0 + ph)*0.06*smoothstep(${(n*.9).toFixed(1)}, ${(n*1.4).toFixed(1)}, position.y + length(position.xz));
          transformed.y += flutter;
        }`)},e.customProgramCacheKey=()=>`sway`+n,e}function ne(e,a,o){let{root:s,M:l}=o,u=l.uTime,m=l.uNight,h=[];function v(e,t){let n=new Map;for(let t of e){let e=Math.floor(t[0]/N)+`,`+Math.floor(t[1]/N);(n.get(e)||n.set(e,[]).get(e)).push(t)}return n}let b=new n;function x(e,t,n,r,i,{shadow:a=!1}={}){for(let[o,l]of v(n)){let n=new c(e,t,l.length),o=0,u=0;l.forEach((e,t)=>{r(e,b),b.updateMatrix(),n.setMatrixAt(t,b.matrix),o+=e[0],u+=e[1]}),n.instanceMatrix.needsUpdate=!0,n.castShadow=a,n.receiveShadow=!0,n.computeBoundingSphere(),n.matrixAutoUpdate=!1,s.add(n),h.push({mesh:n,c:new y(o/l.length,0,u/l.length),maxDist:i})}}let S=(e,t)=>D,C=P(),w=new f({color:10126438,roughness:.95}),O=new f({map:te(),alphaTest:.45,side:2,roughness:.8});F(w,u,9),F(O,u,9);{let e=w.onBeforeCompile;w.onBeforeCompile=t=>{e(t),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying float vTH;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vTH = position.y;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vTH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
 diffuseColor.rgb *= (0.72 + 0.28*smoothstep(0.15, 0.45, fract(vTH*2.6))) * mix(0.85, 1.1, smoothstep(0.0, 8.0, vTH));`)},w.customProgramCacheKey=()=>`palmtrunk`}let A=a.trees.filter(e=>e[2]<1||e[2]*100%1<.6),j=a.trees.filter(e=>e[2]>=1&&e[2]*100%1>=.6),M=(e,t)=>{let n=.75+e[2]%1*.6;t.position.set(e[0],S(e[0],e[1])-.1,e[1]),t.rotation.set(0,e[2]*37,0),t.scale.set(n,n*(.9+e[2]*7%1*.5),n)};x(C.trunk,w,A,M,450,{shadow:!0}),x(C.fronds,O,A,M,550);{let e=new t(.18,.28,3.2,6).translate(0,1.6,0),n=document.createElement(`canvas`);n.width=n.height=256;let i=n.getContext(`2d`);for(let e=0;e<260;e++){let e=Math.sqrt(Math.random())*118,t=Math.random()*6.283,n=128+Math.cos(t)*e,r=128+Math.sin(t)*e,a=.6+Math.random()*.5-e/400;i.fillStyle=`rgb(${Math.floor(55*a)},${Math.floor(110*a+20)},${Math.floor(35*a)})`,i.beginPath(),i.ellipse(n,r,9+Math.random()*6,6+Math.random()*4,Math.random()*3.14,0,6.283),i.fill()}let a=new _(n);a.colorSpace=E;let o=[];for(let e=0;e<18;e++){let t=new r(3.4,3.4),n=e/18*Math.PI*2*2.618,i=Math.acos(1-(e+.5)/18*1.3),a=new y(Math.sin(i)*Math.cos(n),Math.cos(i)*.8,Math.sin(i)*Math.sin(n));t.lookAt(a),t.translate(a.x*2.1,4.6+a.y*1.6,a.z*2.1);let s=t.attributes.position,c=t.attributes.normal;for(let e=0;e<s.count;e++){let t=new y(s.getX(e),(s.getY(e)-4.4)*1.3,s.getZ(e)).normalize();c.setXYZ(e,t.x,t.y,t.z)}o.push(t)}let s=k(o),c=new f({map:a,alphaTest:.5,side:2,roughness:.85});F(c,u,6);let l=(e,t)=>{let n=.8+e[2]%1*.6;t.position.set(e[0],D,e[1]),t.rotation.set(0,e[2]*20,0),t.scale.setScalar(n)};x(e,w,j,l,400,{shadow:!0}),x(s,c,j,l,500)}{let e=new t(.08,.13,8,6).translate(0,4,0),n=new p(.1,.1,2.2).translate(0,7.9,1),r=new p(.45,.18,.8).translate(0,7.85,2.1),i=k([e,n,r].map(e=>(e.deleteAttribute(`uv`),e))),o=new p(.35,.05,.6).translate(0,7.74,2.1),s=new f({color:6119782,metalness:.2,roughness:.55}),c=new f({color:2236962,emissive:16763274,emissiveIntensity:0});c.onBeforeCompile=e=>{e.uniforms.uNight=m,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance = vec3(1.0,0.78,0.5) * (0.05 + 6.0*smoothstep(0.2,0.7,uNight));`)};let l=(e,t)=>{t.position.set(e[0],D+.12,e[1]),t.rotation.set(0,e[2],0),t.scale.setScalar(1)};x(i,s,a.lamps,l,350),x(o,c,a.lamps,l,1500,{shadow:!1})}{let e=k([new p(2.2,1.3,1.6).translate(0,.65,0),new t(.5,.5,.15,10).translate(.4,1.38,0)].map(e=>(e.deleteAttribute(`uv`),e))),n=k([new t(1.6,1.6,3.2,12).translate(0,3.6,0),new T(1.75,1,12).translate(0,5.7,0),new t(.1,.1,2,4).translate(1.2,1,1.2),new t(.1,.1,2,4).translate(-1.2,1,1.2),new t(.1,.1,2,4).translate(1.2,1,-1.2),new t(.1,.1,2,4).translate(-1.2,1,-1.2)].map(e=>(e.deleteAttribute(`uv`),e))),r=new f({color:13224908,metalness:.4,roughness:.5}),o=new f({color:8021584,roughness:.9}),s=a.roofProps.map(e=>[e[0],e[2],e[1],e[3],e[4],e[5]]),c=(e,t)=>{t.position.set(e[0],e[2],e[1]),t.rotation.set(0,e[5],0),t.scale.setScalar(e[4])};x(e,r,s.filter(e=>e[3]===0),c,400),x(n,o,s.filter(e=>e[3]===1),c,700);let l=new i(.5,6,4),d=new g({color:16719888});d.onBeforeCompile=e=>{e.uniforms.uTime=u,e.uniforms.uNight=m,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform float uNight;`).replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`vec4 diffuseColor = vec4(diffuse * (0.3 + 8.0*step(0.5, fract(uTime*0.6))*(0.2+uNight)), opacity);`)},x(l,d,s.filter(e=>e[3]===2),(e,t)=>{t.position.set(e[0],e[2],e[1]),t.rotation.set(0,0,0),t.scale.setScalar(1.5)},6e3)}{let e=new p(1,.08,1.8);e.translate(0,0,0),e.rotateX(-.35);let t=document.createElement(`canvas`);t.width=64,t.height=8;let n=t.getContext(`2d`);for(let e=0;e<8;e++)n.fillStyle=e%2?`#ffffff`:`#e8407a`,n.fillRect(e*8,0,8,8);let r=[15220858,2795424,16036412,3502280,8011696,3055186],i=new f({roughness:.7}),o=a.awnings.map(e=>[e[0],e[1],e[2],e[3],e[4]]);for(let t=0;t<r.length;t++){let n=i.clone();n.color.setHex(r[t]),x(e,n,o.filter(e=>e[4]===t),(e,t)=>{t.position.set(e[0],D+3.4,e[1]),t.rotation.set(0,e[2],0),t.scale.set(e[3],1,1)},500)}}{let e=k([new p(3,2.2,2.6).translate(0,3.1,0),new p(3.4,.2,3).translate(0,4.3,0),new p(3.2,.15,4.4).translate(0,1.95,.6),...[[-1.2,-1],[1.2,-1],[-1.2,1],[1.2,1]].map(([e,n])=>new t(.1,.12,2,5).translate(e,1,n)),new p(1,.1,3.4).rotateX(.6).translate(0,1,3.2)].map(e=>(e.attributes.uv&&e.deleteAttribute(`uv`),e))),n=[16743080,5820873,16765005,10320895,16748362],r=a.beachProps.filter(e=>e[2]===0);n.forEach((t,i)=>{let a=new f({color:t,roughness:.6});x(e,a,r.filter((e,t)=>t%n.length===i),(e,t)=>{t.position.set(e[0],D-.3,e[1]),t.rotation.set(0,Math.PI/2,0),t.scale.setScalar(1)},1500)});let i=k([new T(1.4,.5,10,1,!0).translate(0,2.3,0),new t(.03,.03,2.3,4).translate(0,1.1,0)].map(e=>(e.deleteAttribute(`uv`),e))),o=[16732027,2733814,16771899,16777215,6732650],s=a.beachProps.filter(e=>e[2]===1);o.forEach((e,t)=>{let n=new f({color:e,roughness:.7,side:2});x(i,n,s.filter((e,n)=>n%o.length===t),(e,t)=>{t.position.set(e[0],D-.2,e[1]),t.rotation.set(.1,e[3],.05),t.scale.setScalar(1)},800)})}if(x(new p(1.6,1,1.6).translate(0,.5,0),new f({color:12104616,roughness:.9}),a.pillars.map(e=>[e[0],e[2],e[1],e[3],e[4]]),(e,t)=>{t.position.set(e[0],-7,e[1]),t.rotation.set(0,e[3],0),t.scale.set(Math.min(e[4]*.5,6),e[2]+7,1)},1500),a.bladeSigns?.length){let e=[16723349,2746111,16765503,10181887,4063114,16742957],t=new p(.35,1,1.3).translate(0,.5,0),n=new f({color:16052198,roughness:.6}),r=k([new p(.42,1,.08).translate(0,.5,.66),new p(.42,1,.08).translate(0,.5,-.66),new p(.44,.92,.5).translate(0,.5,0)]),i=(e,t)=>{t.position.set(e[0],D+4.6,e[1]),t.rotation.set(0,e[2]+Math.PI/2,0),t.scale.set(1,Math.max(3,e[4]-4.6),1)};x(t,n,a.bladeSigns,i,600),e.forEach((e,t)=>{let n=new f({color:1118481,emissive:e,emissiveIntensity:1});n.onBeforeCompile=e=>{e.uniforms.uNight=m,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance *= 0.35 + 5.0*smoothstep(0.2,0.7,uNight);`)},x(r,n,a.bladeSigns.filter(e=>e[3]===t),i,1e3,{shadow:!1})})}if(a.cafes?.length){let e=k([new t(.4,.4,.05,12).translate(0,.75,0),new t(.04,.04,.75,5).translate(0,.37,0),new p(.42,.05,.42).translate(.75,.45,0),new p(.42,.5,.05).translate(.95,.7,0).rotateY(0),new p(.42,.05,.42).translate(-.75,.45,0),new p(.05,.5,.42).translate(-.97,.7,0),new t(.025,.025,2.3,4).translate(0,1.15,0)].map(e=>(e.deleteAttribute(`uv`),e))),n=new f({color:14210252,metalness:.5,roughness:.4}),r=(e,t)=>{t.position.set(e[0],D+.12,e[1]),t.rotation.set(0,e[2],0),t.scale.setScalar(1)};x(e,n,a.cafes,r,200);let i=new T(1.5,.45,12,1,!0).translate(0,2.35,0);i.deleteAttribute(`uv`),[16777215,16735370,2864552,16172101,1907997].forEach((e,t)=>{x(i,new f({color:e,roughness:.75,side:2}),a.cafes.filter(e=>e[3]===t),r,350)})}try{let e=e=>(e.attributes.uv&&e.deleteAttribute(`uv`),e),n=(e,t)=>{t.position.set(e[0],D+.12,e[1]),t.rotation.set(0,e[2],0),t.scale.setScalar(1)};a.benches?.length&&x(k([new p(1.8,.06,.45).translate(0,.45,0),new p(1.8,.4,.05).translate(0,.72,-.22).rotateX(0),...[-.8,.8].map(e=>new p(.06,.45,.45).translate(e,.22,0))].map(e)),new f({color:4025228,roughness:.6,metalness:.3}),a.benches,n,300),a.shelters?.length&&x(k([new p(3.6,.1,1.6).translate(0,2.6,0),new p(3.6,2.4,.06).translate(0,1.35,-.75),...[-1.75,1.75].map(e=>new p(.08,2.6,.08).translate(e,1.3,.7)),new p(2.6,.06,.4).translate(0,.5,-.5)].map(e)),new f({color:10475750,roughness:.2,metalness:.4,transparent:!0,opacity:.75}),a.shelters,n,400),a.fence?.length&&x(k([new p(.1,1,.1).translate(0,.5,0),...[.35,.75].map(e=>new p(4.1,.08,.04).translate(0,e,0))].map(e)),new f({color:10124117,roughness:.95}),a.fence,(e,t)=>{t.position.set(e[0],D-.05,e[1]),t.rotation.set(0,e[2],0),t.scale.setScalar(1)},300);let r=a.beachProps.filter((e,t)=>e[2]===1&&t%40==0);r.length&&x(k([...[-4.5,4.5].map(e=>new t(.06,.06,2.6,5).translate(e,1.3,0)),new p(9,.9,.02).translate(0,2,0)].map(e)),new f({color:15921902,roughness:.8,transparent:!0,opacity:.85}),r.map(e=>[e[0]+6,e[1],e[3]]),(e,t)=>{t.position.set(e[0],D-.3,e[1]),t.rotation.set(0,0,0),t.scale.setScalar(1)},500)}catch(e){console.warn(`[city] furniture`,e)}try{let e=a.roads.nodes,n=a.roads.edges,r=new Map;for(let e of n)for(let[t,n]of[[e.a,e.points],[e.b,[...e.points].reverse()]])r.has(t)||r.set(t,[]),r.get(t).push({e,pts:n});let i=[],o=[];for(let t of a.signals){let n=r.get(t)||[],a=e[t];if(!a||n.length<2||o.some(e=>Math.hypot(e.x-a.x,e.z-a.z)<30))continue;o.push(a);let s=Math.max(...n.map(e=>e.e.width));for(let{e,pts:r}of n){if(r.length<2||[`service`,`footway`].includes(e.type)||e.oneway&&e.a===t)continue;let n=r[1][0]-r[0][0],o=r[1][2]-r[0][2],c=Math.hypot(n,o)||1;n/=c,o/=c,e.oneway&&e.a;let l=s/2+2.5,u=e.width/2+.8;i.push([a.x+n*l+o*u,a.z+o*l-n*u,Math.atan2(n,o),Math.min(e.width/2+.5,7),+(Math.abs(n)>Math.abs(o))])}}let s=k([new t(.12,.15,6.2,6).translate(0,3.1,0),new p(1,.12,.12).translate(-.5,5.9,0)].map(e=>(e.deleteAttribute(`uv`),e))),c=new p(.4,1.1,.3).translate(0,5.3,0),l=k([0,1,2].map(e=>{let t=new d(.12,8).translate(0,5.65-e*.35,.16);return t.deleteAttribute(`uv`),t})),m=new f({color:9080208,metalness:.25,roughness:.5}),h=new f({color:1710618,roughness:.6}),_=new g({color:16777215});_.onBeforeCompile=e=>{e.uniforms.uTime=u,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vK; varying float vPh;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vK = floor((5.75 - position.y)/0.35); vPh = 0.0;
#ifdef USE_INSTANCING
 vPh = abs(instanceMatrix[2].x) > abs(instanceMatrix[2].z) ? 0.5 : 0.0;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; varying float vK; varying float vPh;`).replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`
        float cyc = fract(uTime/30.0 + vPh); float act = cyc < 0.42 ? 2.0 : cyc < 0.5 ? 1.0 : 0.0;
        vec3 col = vK < 0.5 ? vec3(1.0,0.08,0.05) : vK < 1.5 ? vec3(1.0,0.6,0.05) : vec3(0.1,1.0,0.4);
        float on = abs(vK - act) < 0.5 ? 1.0 : 0.0;
        vec4 diffuseColor = vec4(col * mix(0.06, 4.0, on), 1.0);`)},x(s,m,i,(e,t)=>{t.position.set(e[0],D+.12,e[1]),t.rotation.set(0,e[2],0),t.scale.set(1,1,1)},350),x(new p(1,.14,.14).translate(-.5,5.9,0),m,i,(e,t)=>{t.position.set(e[0],D+.12,e[1]),t.rotation.set(0,e[2],0),t.scale.set(e[3],1,1)},350);let v=(e,t)=>{let n=Math.cos(e[2]),r=-Math.sin(e[2]);t.position.set(e[0]-n*e[3]*.85,D+.12,e[1]-r*e[3]*.85),t.rotation.set(0,e[2],0),t.scale.set(1,1,1)};x(c,h,i,v,350),x(l,_,i,v,500,{shadow:!1})}catch(e){console.warn(`[city] signals`,e)}return x(new p(3,.7,.15),new f({color:1118481,emissive:16727968,emissiveIntensity:1.5}),a.shops.map(e=>[e.door.x,e.door.z,e.heading]),(e,t)=>{t.position.set(e[0],D+3.8,e[1]),t.rotation.set(0,e[2],0),t.scale.setScalar(1)},1500,{shadow:!1}),{update(e){for(let t of h){let n=t.c.x-e.x,r=t.c.z-e.z;t.mesh.visible=n*n+r*r<(t.maxDist+N*.7)**2}}}}var re={f32:Float32Array,i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array};async function I(e,t,n=!0,r=!1){try{let t=await new u().loadAsync(e);return t.wrapS=t.wrapT=n?a:C,t.colorSpace=r?``:E,t.anisotropy=8,t}catch{return console.warn(`[city] tex fallback`,e),ee(t)}}async function ie(e){let t=performance.now();window.__cityT0=Date.now();let{scene:n,physics:r}=e,{world:i,RAPIER:o,G:c,groups:u}=r;e.setLoading?.(`Loading Miami map data…`);let[d,f,p]=await Promise.all([fetch(`/data/city.json`).then(e=>e.json()),fetch(`/data/city.bin`).then(e=>e.arrayBuffer()),new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=`/data/mask.png`})]),h=d.bounds,g=d.grid,C=document.createElement(`canvas`);C.width=g.w,C.height=g.h;let T=C.getContext(`2d`,{willReadFrequently:!0});T.drawImage(p,0,0);let E=T.getImageData(0,0,g.w,g.h).data,k=new l(p);k.needsUpdate=!0,k.minFilter=S,k.magFilter=S,k.generateMipmaps=!1,k.flipY=!1;let[A,j,ee,N,te]=await Promise.all([I(`/assets/city/asphalt.jpg`,`asphalt`),I(`/assets/city/grass.jpg`,`grass`),I(`/assets/city/sand.jpg`,`sand`),I(`/assets/city/pave.jpg`,`pave`),I(`/assets/city/concrete.jpg`,`concrete`)]),P=()=>{let e=new w(new Uint8Array([128,128,255,255]),1,1);return e.needsUpdate=!0,e.wrapS=e.wrapT=a,e},F=(e,t,n)=>I(e,t,!0,n).then(e=>e.isCanvasTexture&&n?P():e),[ie,oe,se,ce,le,ue,de]=await Promise.all([F(`/assets/city/plaster.jpg`,`concrete`),F(`/assets/city/plaster_n.jpg`,`concrete`,!0),F(`/assets/city/brick.jpg`,`concrete`),F(`/assets/city/brick_n.jpg`,`concrete`,!0),F(`/assets/city/asphalt_n.jpg`,`asphalt`,!0),F(`/assets/city/concrete_n.jpg`,`concrete`,!0),F(`/assets/city/sand_n.jpg`,`sand`,!0)]),R={plaster:ie,plasterN:oe,brick:se,brickN:ce,asphaltN:le,concreteN:ue,sandN:de,mask:k,maskBounds:new x(g.minX,g.minZ,g.w*d.cell,g.h*d.cell),asphalt:A,grass:j,sand:ee,pave:N,concrete:te};{let e=2.5,t=Math.ceil(g.w*d.cell/e),n=Math.ceil(g.h*d.cell/e),r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,t,n),i.globalCompositeOperation=`lighter`;let a=document.createElement(`canvas`);a.width=a.height=32;let o=a.getContext(`2d`),s=o.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,`rgba(255,190,120,0.9)`),s.addColorStop(.4,`rgba(255,170,100,0.35)`),s.addColorStop(1,`rgba(255,150,80,0)`),o.fillStyle=s,o.fillRect(0,0,32,32);let c=13/e;for(let t of d.lamps){let n=t[0]+Math.sin(t[2])*2.1,r=t[1]+Math.cos(t[2])*2.1;i.drawImage(a,(n-g.minX)/e-c,(r-g.minZ)/e-c,c*2,c*2)}let l=document.createElement(`canvas`);l.width=l.height=32;let u=l.getContext(`2d`),f=u.createRadialGradient(16,16,0,16,16,16);f.addColorStop(0,`rgba(255,90,200,0.8)`),f.addColorStop(1,`rgba(120,60,255,0)`),u.fillStyle=f,u.fillRect(0,0,32,32);for(let t of d.shops){let n=9/e;i.drawImage(l,(t.door.x-g.minX)/e-n,(t.door.z-g.minZ)/e-n,n*2,n*2)}let p=new _(r);p.colorSpace=``,p.flipY=!1,p.minFilter=S,p.generateMipmaps=!1,R.light=p,R.lightBounds=new x(g.minX,g.minZ,t*e,n*e)}let z=M(e,R);e.setLoading?.(`Building Miami…`);let B=new s;B.name=`city`,n.add(B);function fe(e){let t=d.meshes[e];if(!t)return null;let n=new b;return n.setAttribute(`position`,new m(new Float32Array(f,t.p,t.vc*3),3)),t.n!=null&&n.setAttribute(`normal`,new m(new Int8Array(f,t.n,t.vc*3),3,!0)),t.uv!=null&&n.setAttribute(`uv`,new m(new Float32Array(f,t.uv,t.vc*2),2)),t.c!=null&&n.setAttribute(`aCol`,new m(new Uint8Array(f,t.c,t.vc*4),4,!0)),n.setIndex(new m(new re[t.it](f,t.i,t.ic),1)),n.computeBoundingSphere(),n.computeBoundingBox(),n}let V=[];function H(e,t,{shadow:n=!0,receive:r=!0,maxDist:i=1/0,order:a=0}={}){let o=fe(e);if(!o)return null;let s=new v(o,t);return s.name=e,s.matrixAutoUpdate=!1,s.updateMatrix(),s.castShadow=n,s.receiveShadow=r,s.renderOrder=a,B.add(s),i<1/0&&V.push({mesh:s,maxDist:i,c:o.boundingSphere.center,r:o.boundingSphere.radius}),s}let U=Object.keys(d.meshes);for(let e of U)e.startsWith(`land_`)?H(e,z.land,{shadow:!1}):e.startsWith(`road_`)?H(e,z.road,{shadow:!1,maxDist:7e3,order:1}):e.startsWith(`mark_`)?H(e,z.marking,{shadow:!1,maxDist:600,order:2}):e.startsWith(`walk_`)?H(e,z.walk,{shadow:!1,maxDist:1200}):e.startsWith(`foot_`)?H(e,z.foot,{shadow:!1,maxDist:800,order:1}):e.startsWith(`bld_`)&&H(e,z.building,{shadow:!0,maxDist:5e3});H(`seabed`,z.seabed,{shadow:!1}),H(`bridge`,z.bridge,{shadow:!1});let W=i.createRigidBody(o.RigidBodyDesc.fixed()),G=(e,t)=>{let n=d.meshes[e];if(n)try{let e=new Float32Array(f,n.p,n.vc*3),r=new re[n.it](f,n.i,n.ic),a=r instanceof Uint32Array?r:new Uint32Array(r),s=o.ColliderDesc.trimesh(e,a).setCollisionGroups(u(t)).setFriction(.9);i.createCollider(s,W)}catch(t){console.warn(`[city] collider fail`,e,t)}};for(let e of U)e.startsWith(`land_`)?G(e,c.GROUND):e.startsWith(`bld_`)&&G(e,c.BUILDING);G(`bridgecol`,c.GROUND),i.createCollider(o.ColliderDesc.cuboid(2e4,1,2e4).setTranslation(0,-8,0).setCollisionGroups(u(c.GROUND)),W);for(let e of d.pillars){let[t,n,r,a,s]=e,l=(n- -7)/2,d=o.ColliderDesc.cuboid(.9,l,Math.min(s/2,6)*.25+.6).setTranslation(t,-7+l,r).setRotation(L(a)).setCollisionGroups(u(c.BUILDING));i.createCollider(d,W)}let pe=d.cell,K=(e,t,n=0)=>{let r=Math.floor((e-g.minX)/pe),i=Math.floor((t-g.minZ)/pe);return r<0||i<0||r>=g.w||i>=g.h?0:E[(i*g.w+r)*4+n]},q=(e,t)=>K(e,t,0)<128,J=new o.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),me=u(65535,c.GROUND);function he(e,t,n=300){J.origin.x=e,J.origin.y=n,J.origin.z=t;let r=null;try{r=i.castRay(J,n- -7+5,!0,void 0,me)}catch{}return r?n-(r.timeOfImpact??r.toi):q(e,t)?-7:D}let Y=d.roads,X=Y.edges.filter(e=>![`service`].includes(e.type)||e.width>=5),ge=X.map(e=>{let t=0;for(let n=1;n<e.points.length;n++)t+=Math.hypot(e.points[n][0]-e.points[n-1][0],e.points[n][2]-e.points[n-1][2]);return t}),Z=[],Q=0;for(let e of ge)Q+=e,Z.push(Q);function _e(e,t){for(let n=0;n<200;n++){let n=Math.random()*Q,r=0,i=Z.length-1;for(;r<i;){let e=r+i>>1;Z[e]<n?r=e+1:i=e}let a=X[r],o=a.points,s=1+Math.floor(Math.random()*(o.length-1)),c=o[s-1],l=o[s],u=Math.random(),d=c[0]+(l[0]-c[0])*u,f=c[1]+(l[1]-c[1])*u,p=c[2]+(l[2]-c[2])*u;if(e&&Math.hypot(d-e.x,p-e.z)>(t||300))continue;let m=Math.hypot(l[0]-c[0],l[2]-c[2])||1,h=[(l[0]-c[0])/m,(l[2]-c[2])/m];return!a.oneway&&Math.random()<.5&&(h=[-h[0],-h[1]]),{x:d,y:f,z:p,dir:h,edge:a}}let n=X[0],r=n.points[0];return{x:r[0],y:r[1],z:r[2],dir:[1,0],edge:n}}try{let e=/footway|path|pedestrian|steps|cycleway|track|bridleway|corridor/,t=new Map;for(let n of Y.edges){if(e.test(n.type||``))continue;let r=n.points;for(let e=1;e<r.length;e++){let i=r[e-1],a=r[e],o=[i[0],i[2],a[0],a[2],(n.width||6)/2+1.2],s=Math.floor(Math.min(i[0],a[0])/40),c=Math.floor(Math.max(i[0],a[0])/40),l=Math.floor(Math.min(i[2],a[2])/40),u=Math.floor(Math.max(i[2],a[2])/40);for(let e=s;e<=c;e++)for(let n=l;n<=u;n++){let r=e+`,`+n;(t.get(r)||t.set(r,[]).get(r)).push(o)}}}let n=(e,n)=>{let r=t.get(Math.floor(e/40)+`,`+Math.floor(n/40));if(!r)return!1;for(let[t,i,a,o,s]of r){let r=a-t,c=o-i,l=r*r+c*c||1,u=Math.max(0,Math.min(1,((e-t)*r+(n-i)*c)/l));if(Math.hypot(e-(t+r*u),n-(i+c*u))<s)return!0}return!1},r=(e,t,n)=>((Math.floor(e*7.31)*73856093^Math.floor(t*3.17)*19349663)>>>0)%n==0,i=d.cafes?.length||0;d.cafes&&=d.cafes.filter(e=>!n(e[0],e[1])&&r(e[0],e[1],3)),d.beachProps&&=d.beachProps.filter(e=>e[2]===0||r(e[0],e[1],2)),console.log(`[city] cafes thinned ${i} → ${d.cafes?.length||0}`)}catch(e){console.warn(`[city] prop thinning failed`,e)}try{let e=u(c.BUILDING),t=(t,n,r,a)=>i.createCollider(o.ColliderDesc.cylinder(a/2,r).setTranslation(t,D+a/2,n).setCollisionGroups(e),W);for(let e of d.cafes||[])t(e[0],e[1],.55,.8);for(let e of d.lamps)t(e[0],e[1],.15,4);for(let t of d.benches||[])i.createCollider(o.ColliderDesc.cuboid(.9,.4,.25).setTranslation(t[0],D+.52,t[1]).setRotation(L(t[2])).setCollisionGroups(e),W);for(let t of d.shelters||[])i.createCollider(o.ColliderDesc.cuboid(1.8,1.3,.05).setTranslation(t[0]-Math.sin(t[2])*.75,D+1.4,t[1]-Math.cos(t[2])*.75).setRotation(L(t[2])).setCollisionGroups(e),W);for(let e of d.trees)t(e[0],e[1],.28,3);for(let t of d.beachProps)t[2]===0&&i.createCollider(o.ColliderDesc.cuboid(1.6,2.2,1.5).setTranslation(t[0],D+2.2-.3,t[1]).setCollisionGroups(e),W)}catch(e){console.warn(`[city] prop colliders`,e)}let ve=[];{let e=d.sidewalkPoints,t=(t,n)=>{let r=null,i=0xde0b6b3a7640000;for(let a of e){let e=(a[0]-t)**2+(a[2]-n)**2;e<i&&(i=e,r=a)}return r||[t,.6,n]};for(let[e,n,r]of[[`Magic City Memorial`,25.7905,-80.211],[`Sunburn Shores Medical`,25.7745,-80.139],[`Brickell Bay Clinic`,25.76,-80.1935]]){let[i,a]=O(n,r),o=t(i,a);ve.push({name:e,x:o[0],y:o[1]+.2,z:o[2],heading:Math.atan2(i-o[0],a-o[2])})}}let ye=null;try{ye=ne(e,d,{root:B,getGroundHeight:he,isWater:q,M:z,tex:R})}catch(e){console.error(`[city] props failed`,e)}let be=null;try{be=ae(d,p,g)}catch(e){console.warn(`[city] minimap`,e)}let $=new y;e.onUpdate(()=>{$.copy(e.camera.position);for(let e of V){let t=$.distanceTo(e.c)-e.r;e.mesh.visible=t<e.maxDist}ye?.update($)},50),e.city={root:B,bounds:h,getGroundHeight:he,isWater:q,roads:Y,sidewalkPoints:d.sidewalkPoints,randomRoadPoint:_e,spawn:d.spawn,shops:d.shops,minimap:be,trees:d.trees,lamps:d.lamps,hospitals:ve,isBeach:(e,t)=>K(e,t,2)>128,isPark:(e,t)=>K(e,t,1)>128,materials:z},window.__cityMs=Date.now()-window.__cityT0,console.log(`[city] built (wall ${Date.now()-window.__cityT0}ms) in ${((performance.now()-t)/1e3).toFixed(1)}s`,{meshes:U.length,edges:Y.edges.length})}function L(e){return{x:0,y:Math.sin(e/2),z:0,w:Math.cos(e/2)}}function ae(e,t,n){let r=2048,i=Math.round(r*n.h/n.w),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`),s=document.createElement(`canvas`);s.width=n.w,s.height=n.h;let c=s.getContext(`2d`);c.drawImage(t,0,0);let l=c.getImageData(0,0,n.w,n.h),u=l.data;for(let e=0;e<u.length;e+=4){let t=u[e]>128,n=u[e+1]>128,r=u[e+2]>128,i=t?r?[232,214,166]:n?[96,160,84]:[196,192,182]:[38,120,160];u[e]=i[0],u[e+1]=i[1],u[e+2]=i[2],u[e+3]=255}c.putImageData(l,0,0),o.imageSmoothingEnabled=!0,o.drawImage(s,0,0,r,i);let d=n.w*e.cell,f=n.h*e.cell,p=r/d,m=i/f,h=e=>(e-n.minX)*p,g=e=>(e-n.minZ)*m;o.lineCap=`round`,o.lineJoin=`round`;let _=[`service`,`residential`,`unclassified`,`living_street`,`tertiary`,`tertiary_link`,`secondary`,`secondary_link`,`primary`,`primary_link`,`trunk`,`trunk_link`,`motorway_link`,`motorway`],v=[...e.roads.edges].sort((e,t)=>_.indexOf(e.type)-_.indexOf(t.type));for(let e of v){let t=/motorway|trunk/.test(e.type)?2:+!!/primary|secondary/.test(e.type);o.strokeStyle=t===2?`#f0b440`:t===1?`#fbfbf5`:`#e8e6e0`,o.lineWidth=Math.max(1,e.width*p*1.1)+(t?.8:0),o.beginPath(),e.points.forEach((e,t)=>t?o.lineTo(h(e[0]),g(e[2])):o.moveTo(h(e[0]),g(e[2]))),o.stroke()}return{canvas:a,bounds:{minX:n.minX,minZ:n.minZ,maxX:n.minX+d,maxZ:n.minZ+f}}}export{ie as initCity};