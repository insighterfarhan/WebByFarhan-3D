import { useEffect, useRef } from 'react';
import * as THREE from 'three';
export default function OrbScene(){
 const mount=useRef(null);
 useEffect(()=>{
  const host=mount.current; if(!host)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100); camera.position.z=7;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(host.clientWidth,host.clientHeight); renderer.setClearColor(0,0); host.appendChild(renderer.domElement);
  const group=new THREE.Group(); scene.add(group);
  const geometry=new THREE.IcosahedronGeometry(1.72,5);
  const material=new THREE.MeshPhysicalMaterial({color:0xb9a88f,roughness:.24,metalness:.38,transmission:.12,thickness:.8,clearcoat:1,clearcoatRoughness:.12,wireframe:false});
  const orb=new THREE.Mesh(geometry,material); group.add(orb);
  const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.82,2),new THREE.MeshBasicMaterial({color:0x5b5144,wireframe:true,transparent:true,opacity:.17})); group.add(wire);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.35,.008,8,180),new THREE.MeshBasicMaterial({color:0x8e7c65,transparent:true,opacity:.65})); ring.rotation.x=1.15; ring.rotation.y=.3; group.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.05,.006,8,180),new THREE.MeshBasicMaterial({color:0x8e7c65,transparent:true,opacity:.4})); ring2.rotation.x=.3; ring2.rotation.y=1.1; group.add(ring2);
  scene.add(new THREE.AmbientLight(0xffffff,1.7)); const light=new THREE.PointLight(0xffead0,22); light.position.set(3,3,5); scene.add(light); const light2=new THREE.PointLight(0x75634d,12); light2.position.set(-4,-2,1); scene.add(light2);
  let frame; let pointerX=0,pointerY=0; const move=e=>{const r=host.getBoundingClientRect();pointerX=((e.clientX-r.left)/r.width-.5)*.35;pointerY=((e.clientY-r.top)/r.height-.5)*.25}; host.addEventListener('pointermove',move);
  const tick=()=>{frame=requestAnimationFrame(tick);group.rotation.y+=(pointerX-group.rotation.y)*.025;group.rotation.x+=(-pointerY-group.rotation.x)*.025;orb.rotation.y+=.002;wire.rotation.y-=.001;ring.rotation.z+=.0017;ring2.rotation.z-=.0012;renderer.render(scene,camera)};tick();
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};const ro=new ResizeObserver(resize);ro.observe(host);
  return()=>{cancelAnimationFrame(frame);ro.disconnect();host.removeEventListener('pointermove',move);renderer.dispose();geometry.dispose();material.dispose();host.removeChild(renderer.domElement)};
 },[]);
 return <div className="orb-scene" ref={mount} aria-hidden="true"/>;
}
