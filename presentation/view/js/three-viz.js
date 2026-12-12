/**
 * THREE-VIZ.JS — 3D Geometric Space & Decision Boundary Visualizer
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 * Compares Decision Tree Axis-aligned Hypercubes vs TabNet Attentive Hyperplanes
 */

(function() {
    'use strict';

    let scene, camera, renderer, controls, gridHelper, axesHelper;
    let dataPointsGroup, treeBoundariesGroup, tabnetPlanesGroup;
    let isAutoRotating = false;
    let currentMode = 'tabnet'; // 'tabnet' or 'tree'
    let isInitialized = false;

    function init3D() {
        const container = document.getElementById('three-canvas-root');
        if (!container || isInitialized) return;
        if (typeof THREE === 'undefined') {
            console.error('Three.js library is not loaded');
            return;
        }

        isInitialized = true;
        const width = container.clientWidth || 800;
        const height = container.clientHeight || 480;

        // 1. Scene
        scene = new THREE.Scene();
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        scene.background = new THREE.Color(isDark ? 0x080D1A : 0xF1F5F9);

        // 2. Camera
        camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        camera.position.set(18, 14, 22);

        // 3. Renderer
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // 4. OrbitControls with Safe Fallback
        if (typeof THREE.OrbitControls === 'function') {
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.maxDistance = 60;
            controls.minDistance = 5;
        } else {
            console.warn('THREE.OrbitControls not available, using mouse interaction fallback');
            setupMouseFallback(container);
        }

        // 5. Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
        dirLight.position.set(15, 25, 20);
        scene.add(dirLight);

        const pointLight = new THREE.PointLight(0xb13bf0, 1.5, 60);
        pointLight.position.set(-10, 15, -10);
        scene.add(pointLight);

        // 6. Coordinate Grid & Axes
        updateGridHelper(isDark);

        axesHelper = new THREE.AxesHelper(10);
        scene.add(axesHelper);

        // 7. Groups
        dataPointsGroup = new THREE.Group();
        treeBoundariesGroup = new THREE.Group();
        tabnetPlanesGroup = new THREE.Group();

        scene.add(dataPointsGroup);
        scene.add(treeBoundariesGroup);
        scene.add(tabnetPlanesGroup);

        buildDataPoints();
        buildTreeBoundaries();
        buildTabNetBoundaries();

        updateVisibility();

        // 8. Animation Loop
        function animate() {
            requestAnimationFrame(animate);
            if (controls) {
                if (isAutoRotating) {
                    controls.autoRotate = true;
                    controls.autoRotateSpeed = 1.5;
                } else {
                    controls.autoRotate = false;
                }
                controls.update();
            } else if (isAutoRotating) {
                // Manual auto-rotation fallback
                camera.position.x = camera.position.x * Math.cos(0.01) + camera.position.z * Math.sin(0.01);
                camera.position.z = camera.position.z * Math.cos(0.01) - camera.position.x * Math.sin(0.01);
                camera.lookAt(0, 0, 0);
            }
            renderer.render(scene, camera);
        }
        animate();

        // 9. Window Resize Handling
        window.addEventListener('resize', onWindowResize);

        // 10. Theme change listener
        window.addEventListener('theme-changed', (e) => {
            applyTheme3D(e.detail.theme);
        });
    }

    function updateGridHelper(isDark) {
        if (gridHelper) scene.remove(gridHelper);
        gridHelper = new THREE.GridHelper(
            24, 24, 
            isDark ? 0x24334A : 0x94A3B8, 
            isDark ? 0x131B29 : 0xE2E8F0
        );
        gridHelper.position.y = -0.01;
        scene.add(gridHelper);
    }

    function applyTheme3D(theme) {
        if (!scene) return;
        const isDark = theme === 'dark';
        scene.background = new THREE.Color(isDark ? 0x080D1A : 0xF1F5F9);
        updateGridHelper(isDark);
    }

    function onWindowResize() {
        const container = document.getElementById('three-canvas-root');
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    // Fallback rotation when OrbitControls CDN is unreachable
    function setupMouseFallback(container) {
        let isDragging = false;
        let prevMousePos = { x: 0, y: 0 };

        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            prevMousePos = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        container.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - prevMousePos.x;
            const deltaY = e.clientY - prevMousePos.y;
            prevMousePos = { x: e.clientX, y: e.clientY };

            const radius = Math.sqrt(camera.position.x * camera.position.x + camera.position.z * camera.position.z);
            let theta = Math.atan2(camera.position.x, camera.position.z);
            theta += deltaX * 0.01;
            camera.position.x = radius * Math.sin(theta);
            camera.position.z = radius * Math.cos(theta);
            camera.position.y = Math.max(2, Math.min(30, camera.position.y - deltaY * 0.05));
            camera.lookAt(0, 0, 0);
        });
    }

    // Generate Toy Customers in 3D: X=Income, Y=Credit Score, Z=Debt
    function buildDataPoints() {
        const sphereGeo = new THREE.SphereGeometry(0.38, 16, 16);
        const matApproved = new THREE.MeshStandardMaterial({ 
            color: 0x1fa63a, 
            roughness: 0.25, 
            metalness: 0.3,
            emissive: 0x0a3f16,
            emissiveIntensity: 0.5
        });
        const matRejected = new THREE.MeshStandardMaterial({ 
            color: 0xe5483d, 
            roughness: 0.25, 
            metalness: 0.3,
            emissive: 0x4f120e,
            emissiveIntensity: 0.5
        });

        // Seeded pseudorandom data for deterministic, beautiful distribution
        const seedData = [
            [3.2, 5.1, -2.4], [4.5, 4.0, -1.2], [5.0, 6.2, -4.0], [2.1, 3.8, 1.2],
            [1.5, 2.0, 4.5], [-2.0, -1.5, 3.2], [-3.5, 1.0, 5.0], [-4.2, -2.1, 4.2],
            [0.5, 4.5, -2.0], [6.0, 5.5, -3.5], [-1.0, 3.0, 2.5], [3.0, -1.0, -1.0],
            [-5.0, -3.0, 6.0], [4.0, 2.5, 1.0], [-2.5, 4.0, -3.0], [2.5, 5.0, -5.0],
            [-3.0, -2.0, 3.5], [5.5, 4.5, -2.5], [-4.0, 0.5, 4.0], [1.0, 3.5, 0.5],
            [3.8, 6.0, -3.2], [-2.2, 1.8, 2.8], [4.8, 3.2, -1.5], [-3.8, -1.2, 4.8]
        ];

        for (let i = 0; i < 65; i++) {
            let x, y, z;
            if (i < seedData.length) {
                x = seedData[i][0] * 1.6;
                y = seedData[i][1] * 1.4;
                z = seedData[i][2] * 1.5;
            } else {
                x = (Math.sin(i * 1.7) * 8);
                y = (Math.cos(i * 2.3) * 6) + 2;
                z = (Math.sin(i * 3.1) * 8);
            }

            // Non-linear classification boundary
            const isApproved = (x * 0.7 + y * 0.85 - z * 0.75) > 1.0;
            const mesh = new THREE.Mesh(sphereGeo, isApproved ? matApproved : matRejected);
            mesh.position.set(x, y + 2, z);
            dataPointsGroup.add(mesh);
        }
    }

    // Decision Tree: Axis-aligned Stepped Bounding Boxes
    function buildTreeBoundaries() {
        const boxMat = new THREE.LineBasicMaterial({ color: 0xff8a1f, transparent: true, opacity: 0.85, linewidth: 2 });
        const fillMat = new THREE.MeshBasicMaterial({ color: 0xff8a1f, transparent: true, opacity: 0.16, side: THREE.DoubleSide });

        // Step 1: Cut at X > 0
        const geom1 = new THREE.BoxGeometry(10, 14, 18);
        const edges1 = new THREE.EdgesGeometry(geom1);
        const line1 = new THREE.LineSegments(edges1, boxMat);
        const mesh1 = new THREE.Mesh(geom1, fillMat);
        mesh1.position.set(5, 3, 0);
        line1.position.set(5, 3, 0);
        treeBoundariesGroup.add(line1);
        treeBoundariesGroup.add(mesh1);

        // Step 2: Cut at Y > 2
        const geom2 = new THREE.BoxGeometry(10, 8, 10);
        const edges2 = new THREE.EdgesGeometry(geom2);
        const line2 = new THREE.LineSegments(edges2, boxMat);
        const mesh2 = new THREE.Mesh(geom2, fillMat);
        mesh2.position.set(5, 6, -4);
        line2.position.set(5, 6, -4);
        treeBoundariesGroup.add(line2);
        treeBoundariesGroup.add(mesh2);
    }

    // TabNet: Smooth Oblique Hyperplanes via Attentive Feature Selection
    function buildTabNetBoundaries() {
        const planeGeo = new THREE.PlaneGeometry(24, 20);
        const planeMat = new THREE.MeshStandardMaterial({
            color: 0x1f5fff,
            transparent: true,
            opacity: 0.40,
            side: THREE.DoubleSide,
            roughness: 0.1,
            metalness: 0.6
        });

        const planeMesh = new THREE.Mesh(planeGeo, planeMat);
        planeMesh.rotation.x = Math.PI / 4;
        planeMesh.rotation.y = -Math.PI / 6;
        planeMesh.position.set(0, 2, 0);
        tabnetPlanesGroup.add(planeMesh);

        // Wireframe outline
        const edges = new THREE.EdgesGeometry(planeGeo);
        const edgeLine = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 2 }));
        edgeLine.rotation.x = Math.PI / 4;
        edgeLine.rotation.y = -Math.PI / 6;
        edgeLine.position.set(0, 2, 0);
        tabnetPlanesGroup.add(edgeLine);
    }

    function updateVisibility() {
        if (currentMode === 'tabnet') {
            tabnetPlanesGroup.visible = true;
            treeBoundariesGroup.visible = false;
        } else {
            tabnetPlanesGroup.visible = false;
            treeBoundariesGroup.visible = true;
        }
    }

    // Public API
    window.set3DMode = function(mode) {
        currentMode = mode;
        updateVisibility();
        document.querySelectorAll('.three-mode-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-mode') === mode);
        });
        const desc = document.getElementById('three-mode-desc');
        if (desc) {
            if (mode === 'tabnet') {
                desc.innerHTML = `<strong>Mô hình TabNet (Siêu phẳng Chú ý Thưa):</strong> Kết hợp tuyến tính các đặc trưng được chọn $M[i] \\odot f$ tạo ra siêu phẳng nghiêng (oblique hyperplane) mượt mà, phân chia dữ liệu chính xác mà không bị hiện tượng bậc thang cục bộ.`;
            } else {
                desc.innerHTML = `<strong>Cây Quyết Định (Lưới Trực Giao - Axis-aligned Cuts):</strong> Cây nhị phân chỉ có thể cắt song song với các trục tọa độ ($X > \\theta$). Do đó, khi đối mặt với ranh giới chéo, cây phải xé nhỏ không gian thành hàng trăm khối hộp bậc thang, dễ dẫn đến quá khớp (overfitting)!`;
            }
            if (window.renderMathInElement) {
                window.renderMathInElement(desc, {
                    delimiters: [{left: '$', right: '$', display: false}],
                    throwOnError: false
                });
            }
        }
    };

    window.reset3DCamera = function() {
        if (!camera) return;
        camera.position.set(18, 14, 22);
        if (controls) {
            controls.target.set(0, 0, 0);
            controls.update();
        } else {
            camera.lookAt(0, 0, 0);
        }
    };

    window.toggle3DAutoRotate = function() {
        isAutoRotating = !isAutoRotating;
        const btn = document.getElementById('three-rotate-toggle');
        if (btn) btn.innerText = isAutoRotating ? '⏸ Dừng Xoay' : '🔄 Xoay Tự Động';
    };

    // Ensure initialization on DOMContentLoaded and Window Load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(init3D, 50);
        });
    } else {
        setTimeout(init3D, 50);
    }
    window.addEventListener('load', () => {
        setTimeout(init3D, 100);
    });
})();
