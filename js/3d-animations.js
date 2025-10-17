// Configuration de base Three.js
function initThreeJS(canvasId) {
    const canvas = document.getElementById(canvasId);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    
    return { renderer, scene, camera };
}

// Animation de l'eau dans la section hero
function initWaterAnimation() {
    const { renderer, scene, camera } = initThreeJS('waterCanvas');
    
    // Création d'une géométrie d'eau ondulante
    const waterGeometry = new THREE.PlaneGeometry(10, 10, 50, 50);
    const waterMaterial = new THREE.MeshPhongMaterial({
        color: 0x0077be,
        transparent: true,
        opacity: 0.6,
    });
    
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    scene.add(water);
    
    // Ajout de lumière
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 1, 1);
    scene.add(light);
    
    camera.position.z = 5;
    
    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        // Animation des vagues
        const time = Date.now() * 0.001;
        water.geometry.vertices.forEach((vertex, i) => {
            vertex.z = Math.sin(time + i * 0.1) * 0.2;
        });
        water.geometry.verticesNeedUpdate = true;
        
        renderer.render(scene, camera);
    }
    
    animate();
}

// Animation pour la goutte d'eau
function initWaterDrop() {
    const { renderer, scene, camera } = initThreeJS('waterDrop');
    
    const dropGeometry = new THREE.SphereGeometry(1, 32, 32);
    const dropMaterial = new THREE.MeshPhongMaterial({
        color: 0x0077be,
        transparent: true,
        opacity: 0.8,
    });
    
    const drop = new THREE.Mesh(dropGeometry, dropMaterial);
    scene.add(drop);
    
    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);
    
    camera.position.z = 3;
    
    function animate() {
        requestAnimationFrame(animate);
        drop.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    
    animate();
}

// Initialisation de toutes les animations
window.addEventListener('load', () => {
    initWaterAnimation();
    initWaterDrop();
    // Initialisez ici les autres animations 3D
});