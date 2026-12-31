// Local image diagnostics, not a trained deepfake classifier.
export function mountImageAnalysis(section,api,report){
 section.innerHTML='<div class="section-label">Local inspection</div><h2>Image diagnostics</h2><p>Inspect luminance edges and block boundaries. These signals cannot establish whether an image is fake. Images stay on this device.</p><label class="drop-zone">Choose an image or drop it here<small>Image files up to 20 MB</small><input type="file" id="file" accept="image/*"></label><div id="image-pair" hidden><figure><canvas id="original"></canvas><figcaption>Original</figcaption></figure><figure><canvas id="heat"></canvas><figcaption>Edge heatmap</figcaption></figure></div><button id="review" disabled>Save review case</button><output class="notice" aria-live="polite"></output>';
 const $=s=>section.querySelector(s), original=$('#original'),heat=$('#heat');let name='',summary='',generation=0;
 async function inspect(f){const g=++generation;name='';$('#review').disabled=true;$('#image-pair').hidden=true;if(!f)return;if(f.size>20*1024*1024){report('Choose an image smaller than 20 MB.');return}
  let bitmap;try{bitmap=await createImageBitmap(f)}catch{report('Unable to decode this image.');return}if(g!==generation){bitmap.close();return}
  const scale=Math.min(1,640/Math.max(bitmap.width,bitmap.height)),w=Math.max(2,Math.round(bitmap.width*scale)),h=Math.max(2,Math.round(bitmap.height*scale));
  original.width=heat.width=w;original.height=heat.height=h;const ctx=original.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,w,h);bitmap.close();
  const src=ctx.getImageData(0,0,w,h),out=heat.getContext('2d').createImageData(w,h),lum=new Float32Array(w*h);
  for(let i=0;i<lum.length;i++)lum[i]=.2126*src.data[i*4]+.7152*src.data[i*4+1]+.0722*src.data[i*4+2];
  let edge=0,boundary=0,bn=0,interior=0,ins=0;
  for(let y=1;y<h;y++)for(let x=1;x<w;x++){const i=y*w+x,d=(Math.abs(lum[i]-lum[i-1])+Math.abs(lum[i]-lum[i-w]))/2;edge+=d;if(x%8===0||y%8===0){boundary+=d;bn++}else{interior+=d;ins++}const a=Math.min(255,d*5);out.data[i*4]=255;out.data[i*4+1]=Math.max(0,200-a);out.data[i*4+2]=30;out.data[i*4+3]=a;}
  section.querySelector('#image-pair').hidden=false;heat.getContext('2d').putImageData(out,0,0);const mean=edge/((w-1)*(h-1)),ratio=(boundary/Math.max(1,bn))/Math.max(.01,interior/Math.max(1,ins));
  name=f.name;summary='Mean edge strength '+mean.toFixed(1)+' / 255 · 8px boundary ratio '+ratio.toFixed(2)+'. Heatmap shows local edges, not manipulation probability.';report(summary);$('#review').disabled=false;
 }
 $('#file').onchange=e=>inspect(e.target.files[0]);
 const zone=$('.drop-zone');
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('dragging')};
 zone.ondragleave=()=>zone.classList.remove('dragging');
 zone.ondrop=e=>{e.preventDefault();zone.classList.remove('dragging');inspect(e.dataTransfer.files[0])};
 $('#review').onclick=()=>{if(!name)return;api.add({name,signal:'Manual review: '+summary.slice(0,85),status:'Pending'});report('Diagnostic summary saved as a review case.')};
}
