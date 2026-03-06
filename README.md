# E-Commerce 3D Product Viewer

> Visionneuse 3D interactive – React Three Fiber

## Demo Live
https://votre-projet.vercel.app

## Fonctionnalites
- Visionneuse 3D interactive (GLB/GLTF)
- Selecteur de variantes couleurs en temps reel
- Eclairage professionnel 3-light setup
- Ombres dynamiques (shadowMap 2048px)
- Panier avec etat global Zustand
- Responsive mobile, tablet, desktop
- Performance optimisee : Draco, < 3s load

## Technologies
| Technologie         | Version | Usage            |
|---------------------|---------|------------------|
| React               | 18.x    | UI Framework     |
| Three.js            | 0.160   | Moteur 3D WebGL  |
| @react-three/fiber  | 8.x     | Binding React    |
| @react-three/drei   | 9.x     | Helpers R3F      |
| Zustand             | 4.x     | State management |
| GSAP                | 3.x     | Animations       |
| Tailwind CSS        | 3.x     | Styling          |
| Vite                | 5.x     | Build tool       |
----------------------------------------------------
## Installation
git clone https://github.com/user/ecommerce-3d
cd ecommerce-3d
npm install
npm run dev

## Build
npm run build  # Produit /dist
vercel --prod  # Deploy Vercel

## Rapport de Performance
| Metrique        | Avant  | Apres  |
|-----------------|--------|--------|
| Taille GLB      | 4.2 MB | 380 KB |
| Temps de charge | 8.2s   | 1.8s   |
| FPS moyen       | 42     | 60     |
| Draw calls      | 180    | 42     |
-------------------------------------