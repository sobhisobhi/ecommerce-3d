import { OrbitControls } from '@react-three/drei';

export default function ProductControls() {
  return (
    <OrbitControls
      // Angle vertical : ne pas passer sous le sol
      minPolarAngle={Math.PI / 6}   // 30deg min
      maxPolarAngle={Math.PI / 1.8} // ~100deg max

      // Zoom limite raisonnablement
      minDistance={2}
      maxDistance={8}

      // Inertie fluide
      enableDamping
      dampingFactor={0.06}

      // Pas de pan : focus sur le produit
      enablePan={false}
    />
  );
}