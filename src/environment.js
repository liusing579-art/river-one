import * as T from 'three'
import field from '../assets/field.json'

// Coherent gusts travel across the plate and modulate the scene lighting.
export function gustAt(time,x,y){
  return .62*Math.sin(x*.006+y*.004-time*.64)+.38*Math.sin(x*.013-y*.005-time*1.07)
}

// All outlines are traced on the unmodified plate, in its original pixels.
// Red = water, green = wind. The edges fade before the road or masonry.
const water=[
  [12,774],[55,700],[124,643],[226,597],[263,573],[284,500],
  [450,500],[483,477],[497,480],[485,565],[433,611],[387,640],
  [376,688],[328,720],[294,774],[215,783],[120,812],[65,778]
]
const wind=[
  [[680,359],[951,343],[1240,346],[1493,340],[1508,393],[1389,419],[1170,447],[1047,450],[933,420],[779,405]],
  [[1254,601],[1341,523],[1443,477],[1544,435],[1672,423],[1672,932],[1540,858],[1450,811],[1330,722]],
  [[401,52],[505,6],[825,0],[973,0],[929,49],[764,44],[685,120],[571,108],[529,186],[448,137]]
]
function regionMask(w,h,portrait=false){
  const mask=document.createElement('canvas')
  mask.width=w;mask.height=h
  const ctx=mask.getContext('2d')
  ctx.fillStyle='black'
  ctx.fillRect(0,0,w,h)
  function trace(poly,color){
    ctx.beginPath()
    for(const p of poly)ctx.lineTo(...p)
    ctx.closePath()
    ctx.fillStyle=color
    ctx.fill()
  }
  if(portrait){
    // Farmer portrait landmarks on a 694 × 390 reference. Exclude the
    // harvested bundle, both figures and the stone channel lining.
    ctx.scale(w/694,h/390)
    ctx.filter='blur(5px)'
    trace([[0,130],[61,136],[113,145],[82,163],[55,209],[52,243],[29,299],[0,309]],'lime')
    trace([[248,135],[448,136],[449,149],[390,166],[353,194],[339,181],[310,167]],'lime')
    trace([[510,155],[546,155],[559,172],[551,196],[497,210]],'lime')
    ctx.filter='blur(10px)'
    trace([[354,199],[389,177],[449,155],[402,177],[372,207],[364,250],[389,302],[344,293],[358,251]],'blue')
  }else{
  ctx.filter='blur(6px)'
  trace(water,'red')
  for(const p of wind)trace(p,'lime')
  // Keep the bridge and distant horizon outside the ground material pass.
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,473,w,h-473)
  ctx.clip()
  ctx.filter='blur(17px)'
  trace(field.walkable,'blue')
  ctx.restore()
  }
  const texture=new T.CanvasTexture(mask)
  texture.generateMipmaps=false
  texture.minFilter=T.LinearFilter
  return texture
}

function foreground(stage,plate){
  // Place cutouts from the same original above the WebGL layer. The sluice
  // opening remains transparent, so the dispatcher passes behind its spindle.
  const paths=[
    '293 335 414 336 415 425 391 425 391 353 318 353 320 423 295 423',
    '351 333 353 318 350 310 349 300 366 300 365 313 363 320 366 333',
    '354 350 362 350 364 397 369 406 350 406 354 396',
    '318 405 391 407 391 435 318 435',
    '333 296 337 292 351 290 374 291 385 294 386 298 378 302 360 303 342 302 333 299 334 297 340 298 355 300 374 299 382 296 369 293 345 293 336 296',
    '1270 530 1310 492 1318 492 1309 474 1335 493 1354 477 1360 465 1362 478 1387 458 1389 444 1396 467 1423 447 1444 440 1432 415 1453 434 1493 431 1493 612 1270 612'
  ]
  const pieces=paths.map(coords=>{
    const img=plate.cloneNode()
    img.removeAttribute('id')
    const a=coords.split(' ').map(Number),points=[]
    for(let i=0;i<a.length;i+=2)points.push(a[i]*100/1672+'% '+a[i+1]*100/941+'%')
    img.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;clip-path:polygon('+points.join(',')+')'
    stage.insertBefore(img,stage.querySelector('#bounds'))
    return img
  })
  return ([x,y])=>pieces.forEach((p,i)=>{
    p.hidden=i===5?x<1190||y>540:x>530||y>452
  })
}

export function environment(stage,plate,renderer){
  const layer=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const w=plate.naturalWidth,h=plate.naturalHeight
  const paint=new T.Texture(plate)
  paint.minFilter=T.LinearFilter
  paint.generateMipmaps=false
  paint.needsUpdate=true
  const cutouts=foreground(stage,plate)
  const clock={value:0}
  const landscape={art:paint,areas:regionMask(w,h)}
  let conversation
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:false,
    uniforms:{art:{value:paint},areas:{value:landscape.areas},clock,portrait:{value:false}},
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      uniform sampler2D art,areas;
      uniform float clock;
      uniform bool portrait;
      varying vec2 v;
      float hash(vec2 p){
        p=fract(p*vec2(.1031,.11369));
        p+=dot(p,p.yx+19.19);
        return fract(p.x*p.y);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main(){
        vec3 mask=texture2D(areas,v).rgb;
        float a=portrait?1.:max(max(mask.r,mask.g),mask.b);
        if(a<.015)discard;
        vec2 size=vec2(1672.,941.);
        vec2 p=v*size;
        float t=clock;
        float ripple=sin(.26*p.y+.047*p.x-2.5*t+sin(.052*p.x+t));
        float wave=sin(.093*p.y+.023*p.x-1.31*t);
        float gust=.62*sin(.006*p.x+.004*(941.-p.y)-.64*t)
                  +.38*sin(.013*p.x-.005*(941.-p.y)-1.07*t);
        // Increasing phase moves toward smaller screen y (the horizon).
        float depth=clamp(1.-v.y-.32,0.,.68);
        float phase=10.*log(1.+depth*5.)+t*2.12+.003*p.x+.38*sin(p.x*.021+t*.34);
        float crest=sin(phase)*(.71+.29*sin(.82*t+.007*p.x));
        float bend=(.32*gust+crest+.12*sin(phase*2.+p.x*.15))
                  *mix(.75,4.1,smoothstep(.0,.5,depth));
        vec2 drift=mask.r*vec2(ripple*.85+wave*.68,wave*.63+ripple*.48)
                  +mask.g*vec2(bend,-abs(bend)*.43);
        vec3 col=texture2D(art,v+drift/size).rgb;
        if(mask.b>.015){
          // Screen-space grain shrinks with distance. Keep the painted color
          // as a base, mixing dry fines and darker compacted ground over it.
          float scale=mix(.46,1.35,smoothstep(.07,.49,v.y));
          float patches=.65*noise(p*.032)+.35*noise(p*.081);
          float edge=1.-smoothstep(.48,.96,mask.b+(patches-.5)*.52);
          float grain=noise(p*scale)-.5;
          vec3 soil=col*mix(vec3(.93,.93,.91),vec3(1.055,1.04,1.02),patches);
          vec2 cell=p*vec2(.124,.19)*scale;
          vec2 local=fract(cell)-.5;
          float radius=hash(floor(cell));
          float stone=smoothstep(.76,.98,radius)*(1.-smoothstep(.18,.36,length(local)));
          soil=mix(soil+grain*.026,soil*.79+vec3(.092,.095,.10)+local.y*.18,stone*.68);
          float grass=edge*smoothstep(.28,.68,patches+grain*.19);
          soil*=mix(vec3(1.),vec3(.83,.98,.76),grass);
          col=mix(col,soil,smoothstep(.02,.54,mask.b)*.8);
        }
        col*=1.+gust*(mask.g*.012+mask.b*.016)+mask.g*crest*.034;
        float light=smoothstep(.6,.93,col.r)*max(0.,ripple*wave);
        gl_FragColor=vec4(col+mask.r*light*vec3(.12,.105,.08),a);
      }`
  })
  layer.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
  renderer.autoClear=false
  return (time,feet,animate,plain=true,portrait=null)=>{
    cutouts(plain&&!portrait?feet:[800,800])
    renderer.clear()
    if(animate&&plain){
      if(portrait&&!conversation){
        const art=new T.Texture(portrait)
        art.needsUpdate=true
        conversation={art,areas:regionMask(w,h,true)}
      }
      const textures=portrait?conversation:landscape
      material.uniforms.art.value=textures.art
      material.uniforms.areas.value=textures.areas
      material.uniforms.portrait.value=!!portrait
      clock.value=time
      renderer.render(layer,camera)
    }
  }
}

