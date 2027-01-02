// Front elevation in pixels. The unobserved depth is an elliptical approximation.
// [row, half width, half depth]; the cap is circular with a ribbed grip.
export function buildBottle(canvas, photo){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl)return null;
 const ext=gl.getExtension('WEBGL_debug_renderer_info');
 const cpu=ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
 if(cpu||innerWidth<760){
  canvas.width=cpu?216:300;canvas.height=canvas.width*2;
  gl.viewport(0,0,canvas.width,canvas.height)
 }
 const sections=[[13,0,0],[14,19,19],[16,26,26],[18,27,27],[30,28,28],[32,28,28],[34,26,26],[72,32,32],[75,34,34],[77,48,48],[80,52,52],[104,54,54],[115,55,55],[117,53,53],[121,57,55],[130,62,57],[142,71,59],[153,86,62],[166,99,64],[180,109,66],[199,119,68],[222,125,69],[247,128,70],[264,127,70],[280,125,70],[300,120,69],[324,110,65],[342,104,62],[364,101,61],[383,102,61],[403,106,63],[421,113,65],[440,119,67],[460,122,68],[523,121,69],[534,119,68],[540,113,65],[545,96,59],[549,70,39],[551,0,0]];
 const vert=[],idx=[],sides=56;
 for(let i=0;i<sections.length;i++){
  const [y,r,d]=sections[i],a=sections[Math.max(0,i-1)],b=sections[Math.min(i+1,sections.length-1)];
  for(let j=0;j<=sides;j++){
   const angle=j/sides*2*Math.PI,x=Math.sin(angle),z=Math.cos(angle);
   const groove=y>=80&&y<=115?Math.cos(angle*18)*.65:0;
   vert.push((r+groove)*x,282-y,(d+groove)*z,x*d/Math.max(r,1),(b[2]-a[2])/(b[0]-a[0]),z,
     (134+x*Math.min(Math.max(0,r-4),y<158?60:124))/268,y/560,angle);
   const n=vert.length/9-1;
   if(i&&j)idx.push(n-sides-2,n-1,n,n-sides-2,n,n-sides-1);
  }
 }
 const program=gl.createProgram();
 function shader(type,src){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 pos,nor,tex;
 uniform mediump float turn;
 varying mediump vec3 N,T;
 varying mediump float side;
 void main(){
  float c=cos(turn),s=sin(turn);
  mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
  vec3 P=R*pos;
  N=R*nor; T=tex; side=nor.z;
  float w=1.-P.z/2300.;
  gl_Position=vec4(P.x/151.,P.y/302.,-P.z/420.,w);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision mediump float;
 uniform sampler2D photo;
 uniform mediump float turn;
 varying mediump vec3 N,T;
 varying mediump float side;
 void main(){
  vec3 n=normalize(N);
  vec3 ink=texture2D(photo,T.xy).rgb;
  float face=smoothstep(.24,.55,side);
  vec3 base=mix(vec3(.84,.065,.018),ink,face);
  float diffuse=.64+.33*max(0.,dot(n,normalize(vec3(-.25,.32,1.))));
  float rim=1.-abs(n.z);rim=rim*rim*rim;
  float w=n.x-.64-.10*sin(turn);float strip=exp(-120.*w*w);
  float l=n.x+.75;float soft=exp(-40.*l*l);
  float label=1.-.78*face*step(.275,T.y);
  vec3 rgb=base*diffuse+vec3(1.,.60,.36)*rim*.46;
  rgb+=vec3(1.,.91,.77)*label*(strip*.29+soft*.24)*max(.1,n.z);
  rgb+=vec3(1.,.5,.3)*.14*smoothstep(.4,.9,n.y);
  gl_FragColor=vec4(rgb,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vert),gl.STATIC_DRAW);
 ['pos','nor','tex'].forEach((name,i)=>{
  const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,i*12)
 });
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
 const u=gl.getUniformLocation(program,'turn');
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 return angle=>{
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(u,angle*Math.PI/180);
  gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
 }
}
