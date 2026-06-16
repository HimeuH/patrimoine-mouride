import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { Environment, ContactShadows, Html } from '@react-three/drei';
import { createXRStore, XR, ARButton, useXR, useXRHitTest, Interactive } from '@react-three/xr';
import { Group, Quaternion, SRGBColorSpace, TextureLoader, Vector3, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';
import type { HeritageObject } from '@/types';
import ARPreview from './ARPreview';

interface ARPreviewXRProps {
    open: boolean;
    onClose: () => void;
    artwork: HeritageObject;
}

interface ArtworkModelProps {
    imageUrl: string;
    title: string;
    scale?: number;
    position?: Vector3;
    isXR?: boolean;
}

// WebXR-enabled artwork model with hit testing
function XRArtworkModel({ imageUrl, title, scale = 1 }: ArtworkModelProps) {
    const frameDepth = 0.08;
    const groupRef = useRef<Group>(null);
    const frameRef = useRef<Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const [placed, setPlaced] = useState(false);
    const [hasPreviewPose, setHasPreviewPose] = useState(false);
    const { session } = useXR();
    const isPresenting = !!session;
    const previewPosition = useRef(new Vector3());
    const previewQuaternion = useRef(new Quaternion());
    const previewScale = useRef(new Vector3(1, 1, 1));
    const baseYRef = useRef<number | null>(null);
    const lastHitFrameRef = useRef(0);

    const texture = useLoader(TextureLoader, imageUrl);

    useEffect(() => {
        texture.colorSpace = SRGBColorSpace;
        texture.generateMipmaps = true;
        texture.minFilter = 1006;
        texture.magFilter = 1003;
    }, [texture]);

    const dimensions = useMemo(() => {
        const image = texture.image as HTMLImageElement | undefined;
        if (image?.width && image?.height) {
            const height = 1.6 * scale;
            const aspect = image.width / image.height;
            return { width: height * aspect, height };
        }
        return { width: 1.2 * scale, height: 1.6 * scale };
    }, [texture, scale]);

    // Hit test for AR placement
    useXRHitTest(
        (results: any[], getWorldMatrix: any) => {
            if (!isPresenting || placed || results.length === 0) return;

            const hit = results[0];
            const hitMatrix = getWorldMatrix(hit);

            if (groupRef.current) {
                hitMatrix.decompose(
                    previewPosition.current,
                    previewQuaternion.current,
                    previewScale.current
                );
                groupRef.current.position.copy(previewPosition.current);
                groupRef.current.quaternion.copy(previewQuaternion.current);
                groupRef.current.scale.set(scale, scale, scale);
                // Adjust height to place artwork standing on surface
                groupRef.current.position.y += dimensions.height / 2;
                if (baseYRef.current === null) {
                    baseYRef.current = groupRef.current.position.y;
                }
                setHasPreviewPose(true);
                lastHitFrameRef.current = 0;
            }
        },
        'viewer'
    );

    useEffect(() => {
        if (!isPresenting) {
            setPlaced(false);
            setHasPreviewPose(false);
            baseYRef.current = null;
            lastHitFrameRef.current = 0;
        }
    }, [isPresenting]);

    const handleSelect = useCallback(() => {
        if (isPresenting && !placed && hasPreviewPose) {
            setPlaced(true);
            if (groupRef.current) {
                baseYRef.current = groupRef.current.position.y;
            }
        }
    }, [hasPreviewPose, isPresenting, placed]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        if (isPresenting && !placed && hasPreviewPose) {
            lastHitFrameRef.current += 1;
            if (lastHitFrameRef.current > 45) {
                setHasPreviewPose(false);
                baseYRef.current = null;
                lastHitFrameRef.current = 0;
            }
        }

        if (!placed || baseYRef.current === null) return;

        // Gentle floating animation when placed without drifting
        const wobble = Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
        const targetY = baseYRef.current + wobble;
        groupRef.current.position.y = MathUtils.lerp(
            groupRef.current.position.y,
            targetY,
            delta * 2.5
        );

        // Frame glow effect on hover
        if (frameRef.current?.material && 'emissiveIntensity' in frameRef.current.material) {
            const material = frameRef.current.material as MeshStandardMaterial;
            material.emissiveIntensity = MathUtils.lerp(
                material.emissiveIntensity,
                hovered ? 0.1 : 0.05,
                delta * 5
            );
        }
    });

    return (
        <Interactive
            onSelect={handleSelect}
            onHover={() => setHovered(true)}
            onBlur={() => setHovered(false)}
        >
            <group
                ref={groupRef}
                visible={isPresenting ? hasPreviewPose : true}
                scale={isPresenting ? [0.8, 0.8, 0.8] : [1, 1, 1]}
            >
                {/* Enhanced Frame with beveled edges */}
                <mesh
                    ref={frameRef}
                    position={[0, 0, -frameDepth / 2]}
                    receiveShadow
                    castShadow
                >
                    <boxGeometry args={[dimensions.width + 0.15, dimensions.height + 0.15, frameDepth]} />
                    <meshStandardMaterial
                        color="#2c1810"
                        roughness={0.3}
                        metalness={0.7}
                        emissive="#1a0f08"
                        emissiveIntensity={0.05}
                    />
                </mesh>

                {/* Inner frame detail */}
                <mesh position={[0, 0, -frameDepth / 4]}>
                    <boxGeometry args={[dimensions.width + 0.08, dimensions.height + 0.08, frameDepth / 2]} />
                    <meshStandardMaterial
                        color="#8b4513"
                        roughness={0.8}
                        metalness={0.1}
                    />
                </mesh>

                {/* Artwork plane with enhanced materials */}
                <mesh receiveShadow>
                    <planeGeometry args={[dimensions.width, dimensions.height]} />
                    <meshStandardMaterial
                        map={texture}
                        roughness={0.1}
                        metalness={0.05}
                    />
                </mesh>

                {/* AR placement indicator when not placed */}
                {isPresenting && !placed && hasPreviewPose && (
                    <mesh position={[0, -dimensions.height / 2 - 0.2, 0.1]}>
                        <ringGeometry args={[0.1, 0.15, 16]} />
                        <meshBasicMaterial color="#00ff00" transparent opacity={0.8} />
                    </mesh>
                )}

                {/* Artwork label */}
                {(hovered || !isPresenting) && (
                    <Html
                        position={[0, -dimensions.height / 2 - 0.3, 0.1]}
                        center
                        transform
                        occlude
                        style={{ pointerEvents: 'none' }}
                    >
                        <div className="bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md max-w-40 text-center">
                            {title}
                        </div>
                    </Html>
                )}

                {/* Contact shadows for realism */}
                <ContactShadows
                    position={[0, -dimensions.height / 2 - 0.05, 0]}
                    opacity={0.4}
                    scale={dimensions.width * 1.2}
                    blur={2.5}
                    far={0.5}
                />
            </group>
        </Interactive>
    );
}

// AR Instructions component
function ARInstructions() {
    const { session } = useXR();
    const isPresenting = !!session;
    const { t } = useTranslation();
    const { gl } = useThree();

    useEffect(() => {
        gl.domElement.style.background = 'transparent';
    }, [gl]);

    if (!isPresenting) return null;

    return (
        <Html
            fullscreen
            style={{
                position: 'absolute',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                pointerEvents: 'none',
                zIndex: 1000
            }}
        >
            <div className="bg-black/70 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-lg text-center">
                <p>{t('ar.xr.instructions', 'Déplacez votre appareil pour détecter une surface, puis touchez pour placer l\'œuvre')}</p>
            </div>
        </Html>
    );
}

// Enhanced lighting for XR
function XRLighting() {
    const { scene } = useThree();
    const { session } = useXR();
    const isPresenting = !!session;

    useEffect(() => {
        scene.background = null;
    }, [scene]);

    return (
        <>
            {/* Ambient lighting - reduced in AR for realism */}
            <ambientLight intensity={isPresenting ? 0.2 : 0.4} color="#ffffff" />

            {/* Key light - softer in AR */}
            <directionalLight
                position={[10, 10, 5]}
                intensity={isPresenting ? 0.8 : 1.2}
                color="#ffffff"
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
            />

            {/* Fill light */}
            <directionalLight
                position={[-5, 5, 2]}
                intensity={isPresenting ? 0.2 : 0.3}
                color="#a8c8ff"
            />

            {/* Environment lighting for realistic reflections */}
            {!isPresenting && (
                <Environment preset="studio" />
            )}
        </>
    );
}

export default function ARPreviewXR({ open, onClose, artwork }: ARPreviewXRProps) {
    const { t } = useTranslation();
    const [isXRSupported, setIsXRSupported] = useState(false);

    // Create XR store
    const store = useMemo(() => createXRStore(), []);

    useEffect(() => {
        // Check for WebXR support
        if ('xr' in navigator) {
            navigator.xr?.isSessionSupported('immersive-ar').then((supported) => {
                setIsXRSupported(supported);
            });
        }
    }, []);

    if (!open) return null;

    if (!isXRSupported) {
        return <ARPreview open={open} onClose={onClose} artwork={artwork} />;
    }

    return (
        <Modal open={open} onClose={onClose} title={t('ar.title', 'Aperçu AR')}>
            <div className="space-y-4">
                <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-medium text-blue-900 mb-2">
                            {t('ar.xr.features', '✨ WebXR offre: détection de surface, tracking 6DOF, placement automatique')}
                        </h3>
                        <p className="text-sm text-blue-800">
                            {t('ar.xr.supported', 'Votre appareil supporte WebXR. Appuyez sur le bouton ci-dessous pour démarrer.')}
                        </p>
                    </div>

                    <div className="text-center">
                        <ARButton
                            store={store}
                            style={{
                                backgroundColor: '#3b82f6',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '12px 24px',
                                fontSize: '16px',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            {t('ar.xr.start', 'Démarrer AR WebXR')}
                        </ARButton>
                    </div>

                    <div className="h-96 rounded-xl overflow-hidden bg-gray-900">
                        <Canvas camera={{ position: [0, 1.6, 3], fov: 50 }}>
                            <XR store={store}>
                                <XRLighting />
                                <ARInstructions />
                                <XRArtworkModel
                                    imageUrl={artwork.imageUrl}
                                    title={artwork.title.fr || artwork.title.en || artwork.title.wo}
                                    isXR={true}
                                />
                            </XR>
                        </Canvas>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <h4 className="font-medium text-green-900 mb-1">
                            {t('ar.xr.instructions.title', 'Instructions WebXR')}
                        </h4>
                        <ul className="text-sm text-green-800 space-y-1">
                            <li>• {t('ar.xr.step1', 'Cliquez "Démarrer AR WebXR"')}</li>
                            <li>• {t('ar.xr.step2', 'Pointez votre appareil vers une surface plane')}</li>
                            <li>• {t('ar.xr.step3', 'Touchez l\'écran pour placer l\'œuvre')}</li>
                            <li>• {t('ar.xr.step4', 'Déplacez-vous pour voir l\'œuvre sous tous les angles')}</li>
                        </ul>
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-xs text-gray-500">
                        {t('ar.xr.note', 'WebXR nécessite HTTPS et un appareil compatible (Android/iOS récent)')}
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        {t('common.close', 'Fermer')}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
