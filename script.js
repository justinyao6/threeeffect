import * as THREE from 'three'
import gsap from 'gsap'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
/**
 * image
 */
/*
const image = new Image()
const texture = new THREE.Texture(image)
texture.colorSpace = THREE.SRGBColorSpace
image.addEventListener('load', () => {
    texture.needsUpdate = true
})
image.src = '/static/textures/door/color.jpg'
*/
const loadingManager = new THREE.LoadingManager()
loadingManager.onStart = () =>
{
    console.log('loading started')
}
loadingManager.onLoad = () =>
{
    console.log('loading finished')
}
loadingManager.onProgress = () =>
{
    console.log('loading progressing')
}
loadingManager.onError = () =>
{
    console.log('loading error')
}
const textureLoader = new THREE.TextureLoader(loadingManager)
const colortexture = textureLoader.load('/static/textures/door/color.jpg')
colortexture.colorSpace = THREE.SRGBColorSpace
const checkerTexture = textureLoader.load('/static/textures/checkerboard-1024x1024.png')
checkerTexture.colorSpace = THREE.SRGBColorSpace
const alphaTexture = textureLoader.load('/static/textures/door/alpha.jpg')
alphaTexture.colorSpace = THREE.SRGBColorSpace
const heightTexture = textureLoader.load('/static/textures/door/height.jpg')
const normalTexture = textureLoader.load('/static/textures/door/normal.jpg')
const ambientOcclusionTexture = textureLoader.load('/static/textures/door/ambientOcclusion.jpg')
const metalnessTexture = textureLoader.load('/static/textures/door/metalness.jpg')
const roughnessTexture = textureLoader.load('/static/textures/door/roughness.jpg')

/**
 * debug
 */
const gui = new GUI({
    width: 400,

    title: 'Debuggin :D',

})
//gui.close()
gui.hide()

window.addEventListener('keydown', (event) => {
    if(event.key == 'h'){
        gui.show(gui._hidden)
    }
})


const debugObject = {
    color: '#a778d8'
}

/**
 * cursor
 */
const cursor = {
    x: 0,
    y: 0
}

window.addEventListener('mousemove', (event) => {
    cursor.x = event.clientX / sizes.width - 0.5
    cursor.y = -(event.clientY / sizes.height - 0.5)
    
})


const scene = new THREE.Scene()
const group = new THREE.Group()
group.rotation.order = 'XYZ' // default is XYZ
group.scale.y = 2
group.position.y = 1
//scene.add(group)

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(.5, .5, .5,2,2,2),
    new THREE.MeshBasicMaterial({ color: 'red',
        wireframe: true, 

    })
)
group.add(cube1)

const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(.5, .5, .5),
    new THREE.MeshBasicMaterial({ color: 'lightgreen' })
)
cube2.position.x = .5
cube2.position.y = .5   
group.add(cube2)

const cube3 = new THREE.Mesh(
    new THREE.BoxGeometry(.5, .5, .5),
    new THREE.MeshBasicMaterial({ color: 'lightblue' })
)
cube3.position.x = -.5
cube3.position.y = .5
group.add(cube3)
// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
/* const aspectratio = sizes.width / sizes.height
const camera = new THREE.OrthographicCamera(-1 * aspectratio ,1 * aspectratio,1,-1,0.1,100)
console.log(aspectratio)
*/
camera.position.z = 3 
scene.add(camera)

const axesHelper = new THREE.AxesHelper(1)
scene.add(axesHelper)

//create own geometry
/* const geometry = new THREE.BufferGeometry()
const count = 100
const positionarray = new Float32Array(count * 3 * 3)
for(let i = 0; i < count * 3 * 3; i++){
    positionarray[i] = (Math.random() - 0.5) * 4
}
const positionarrtibute = new THREE.BufferAttribute(positionarray, 3)
geometry.setAttribute('position', positionarrtibute)


const material = new THREE.MeshBasicMaterial({ color: 'red', wireframe: true})
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)
 */

//const material = new THREE.MeshBasicMaterial({ color: debugObject.color, wireframe: true})
const material = new THREE.MeshBasicMaterial({map: checkerTexture})
const geometry = new THREE.BoxGeometry(.5, .5, .5, 2, 2, 2)
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

//GUI CONTROLs
const cubegui = gui.addFolder('cool Cube')
cubegui.close()
cubegui.add(mesh.position, 'x').min(-5).max(5).step(0.01)
cubegui.add(mesh, 'visible')
cubegui.add(material, 'wireframe')
cubegui.addColor(debugObject, 'color').onChange(() => {
    material.color.set(debugObject.color)
})
debugObject.spin = () => {
    gsap.to(mesh.rotation, { duration: 1, y: mesh.rotation.y + Math.PI * 2 })
}
cubegui.add(debugObject, 'spin');

debugObject.subdivision = 2
cubegui.add(debugObject, 'subdivision')
    .min(1)
    .max(20)
    .step(1)
    .onChange(() => {
        mesh.geometry.dispose()
        mesh.geometry = new THREE.BoxGeometry(.5, .5, .5, debugObject.subdivision, debugObject.subdivision, debugObject.subdivision)
    })




const canvas = document.querySelector('canvas.webgl')
const renderer = new THREE.WebGLRenderer({canvas: canvas})
renderer.setSize(sizes.width, sizes.height)

//renderer.setAnimationLoop( animate );
//renderer.render(scene, camera);
//let time = Date.now();
const clock = new THREE.Clock();
//controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true 

/* window.addEventListener('dblclick' , () => {
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    if(!fullscreenElement){
        if(canvas.requestFullscreen){
            canvas.requestFullscreen()
        }
        else if(canvas.webkitRequestFullscreen){
            canvas.webkitRequestFullscreen()
        }
        else if(canvas.mozRequestFullScreen){
            canvas.mozRequestFullScreen()
        }
        else if(canvas.msRequestFullscreen){
            canvas.msRequestFullscreen()
        }
    }
    else{
        document.exitFullscreen()
    }
}) */
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // to avoid blurry canvas on high dpi screens
}
)




//gsap.to(group.position, { duration: 1, delay: 1, x: 2})
//gsap.to(group.rotation, { duration: 1, delay: 1, x: 0})
const tick = () => {
    /*const currenttime = Date.now() 
    const deltaTime = currenttime - time;
    time = currenttime;
    */
   /*
    const elapsedTime = clock.getElapsedTime();
    group.rotation.x =  elapsedTime * Math.PI * 2; 
    group.position.x = Math.cos(elapsedTime) * 2;
    group.position.y = Math.sin(elapsedTime) * 2;
    camera.lookAt(group.position);
    console.log(group.rotation.x % (Math.PI * 2));
    console.log(elapsedTime);
    */
     /* const elapsedTime = clock.getElapsedTime();
     camera.position.x = -(Math.cos(cursor.x * Math.PI * 2))*3;
    camera.position.z = -(Math.sin(cursor.x * Math.PI * 2))*3;
    camera.position.y = cursor.y * 5;  */
     /* camera.position.y = -(Math.cos(cursor.y * Math.PI * 2)) * 3;
    camera.position.z = -(Math.sin(cursor.y * Math.PI * 2)) * 3;
    camera.position.x = cursor.x * 5;  
    camera.lookAt(group.position);*/

    //group.rotation.y = elapsedTime;

    controls.update();
    renderer.render(scene, camera);
    window.requestAnimationFrame(tick)
    
}   
tick()
function animate() {
    
    group.rotation.x += 0.01;
    group.rotation.y += 0.01;
    console.log(group.rotation.y);
    renderer.render(scene, camera);
    
  
  }