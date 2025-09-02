import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

//Setup
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 0
camera.position.y = 0
camera.position.z = 2
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

const renderer = new THREE.WebGLRenderer({canvas: canvas})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
const clock = new THREE.Clock()

//Texture Manager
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
const normalTexture = textureLoader.load('/static/textures/door/normal.jpg')
normalTexture.colorSpace = THREE.SRGBColorSpace

//materials

/*const material = new THREE.MeshBasicMaterial()
material.map = normalTexture
//material.color = new THREE.Color('red')
//material.wireframe = true
//material.transparent = true
//material.opacity = 0.8
material.side = THREE.DoubleSide
*/
/*
const material = new THREE.MeshNormalMaterial()
material.wireframe = true
*/
const material = new THREE.MeshPhongMaterial()
material.shininess = 100
material.specular = new THREE.Color(0x1188ff)
const ambientLight = new THREE.AmbientLight(0xffffff, 1)
scene.add(ambientLight)
const pointLight = new THREE.PointLight(0xffffff, 30)
pointLight.position.x = 2
pointLight.position.y = 3
pointLight.position.z = 4
scene.add(pointLight)

//objects
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 16, 16),
    material
)
sphere.position.x = -1.5
const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    material
)

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 16, 32),
    material
)
torus.position.x = 1.5
scene.add(sphere, plane, torus)

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()
    sphere.rotation.x = 0.30 * elapsedTime
    plane.rotation.x = 0.30 * elapsedTime
    torus.rotation.x = 0.30 * elapsedTime
     sphere.rotation.y = 0.1 * elapsedTime
    plane.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime
    
    // Update controls
    controls.update()
    
    // Render
    renderer.render(scene, camera)
    

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
    
}

tick()