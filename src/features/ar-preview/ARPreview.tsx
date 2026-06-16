import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { OrbitControls, PresentationControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { Group, SRGBColorSpace, TextureLoader, Vector3, MathUtils } from 'three';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';
import type { HeritageObject } from '@/types';

interface ARPreviewProps {
  open: boolean;
  onClose: () => void;
  artwork: HeritageObject;
}

interface ArtworkModelProps {
  imageUrl: string;
  title: string;
  scale?: number;
  position?: Vector3;
}

function ArtworkModel({ imageUrl, title, scale = 1, position = new Vector3(0, 0, 0) }: ArtworkModelProps) {
  const frameDepth = 0.08;
  const groupRef = useRef<Group>(null);
  const frameRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  // Performance: Use texture loader with optimizations
  const texture = useLoader(TextureLoader, imageUrl);

  useEffect(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.generateMipmaps = true;
    // Performance: Set texture filtering for better quality/performance balance
    texture.minFilter = 1006; // THREE.LinearMipmapLinearFilter
    texture.magFilter = 1003; // THREE.LinearFilter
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

  // Performance: Use throttled animation with reduced frequency for complex calculations
  const [animationTime, setAnimationTime] = useState(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Update animation time with throttling
    setAnimationTime(prev => prev + delta);

    // Smooth floating animation (optimized)
    groupRef.current.position.y = position.y + Math.sin(animationTime * 0.8) * 0.02;

    // Gentle rotation with hover effect (optimized)
    const targetRotation = hovered ? 0.1 : 0;
    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(animationTime * 0.5) * 0.1 + targetRotation,
      delta * 2
    );

    // Frame glow effect on hover (optimized)
    if (frameRef.current?.material) {
      frameRef.current.material.emissiveIntensity = MathUtils.lerp(
        frameRef.current.material.emissiveIntensity,
        hovered ? 0.1 : 0.05,
        delta * 5
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[position.x, position.y, position.z]}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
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

      {/* Artwork label - only show when hovered to improve performance */}
      {hovered && (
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
    </group>
  );
}

function Lighting() {
  const { scene } = useThree();

  useEffect(() => {
    scene.background = null;
  }, [scene]);

  return (
    <>
      {/* Ambient lighting for overall illumination */}
      <ambientLight intensity={0.4} color="#ffffff" />

      {/* Key light - main directional light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.2}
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

      {/* Fill light - softer secondary light */}
      <directionalLight
        position={[-5, 5, 2]}
        intensity={0.3}
        color="#a8c8ff"
      />

      {/* Rim light for edge definition */}
      <pointLight
        position={[0, 0, -5]}
        intensity={0.4}
        color="#fff2e6"
        distance={20}
      />

      {/* Environment lighting for realistic reflections */}
      <Environment
        preset="studio"
      />
    </>
  );
}

export default function ARPreview({ open, onClose, artwork }: ARPreviewProps) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [isSharing, setSharing] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState<Vector3>(new Vector3(0, 0, 0));
  const [isPlacing, setIsPlacing] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [skipCamera, setSkipCamera] = useState(false);

  useEffect(() => {
    if (!open) {
      setCameraError(null);
      setIsLoading(true);
      setShowTutorial(false);
      setSkipCamera(false);
      return;
    }

    // If user chose to skip camera, go directly to AR view
    if (skipCamera) {
      setIsLoading(false);
      setCameraError(null);
      return;
    }

    let stream: MediaStream;

    const enableCamera = async () => {
      setIsLoading(true);
      setCameraError(null);

      try {
        // Request camera with enhanced configuration
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment',
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30 }
          },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;

          // Add event listeners for better debugging
          videoRef.current.onloadedmetadata = () => {
            console.debug('[AR] Video metadata loaded');
          };

          videoRef.current.oncanplay = () => {
            console.debug('[AR] Video can play');
          };

          videoRef.current.onplaying = () => {
            console.debug('[AR] Video playing');
            setIsLoading(false);
          };

          videoRef.current.onerror = (e) => {
            console.error('[AR] Video error:', e);
            setCameraError(t('ar.cameraError', 'Erreur lors du chargement de la vidéo.'));
            setIsLoading(false);
          };

          try {
            await videoRef.current.play();
            console.debug('[AR] Video play() called successfully');
            // Fallback: Set loading to false after a delay if video events don't fire
            setTimeout(() => {
              if (videoRef.current && videoRef.current.readyState >= 2) {
                setIsLoading(false);
              }
            }, 2000);
          } catch (playError) {
            console.error('[AR] Video play() failed:', playError);
            setIsLoading(false);
          }

          // Show tutorial on first use
          const hasSeenTutorial = localStorage.getItem('ar-tutorial-seen');
          if (!hasSeenTutorial) {
            setShowTutorial(true);
            localStorage.setItem('ar-tutorial-seen', 'true');
          }
        }
      } catch (error) {
        console.debug('[AR] camera error', error);

        // Fallback to any available camera
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;

            videoRef.current.onplaying = () => {
              console.debug('[AR] Fallback video playing');
              setIsLoading(false);
            };

            try {
              await videoRef.current.play();
              // Fallback timeout
              setTimeout(() => {
                if (videoRef.current && videoRef.current.readyState >= 2) {
                  setIsLoading(false);
                }
              }, 2000);
            } catch (playError) {
              console.error('[AR] Fallback video play() failed:', playError);
              setIsLoading(false);
            }
          }
        } catch (fallbackError) {
          console.error('[AR] Camera access failed:', fallbackError);
          setCameraError(t('ar.cameraError', 'Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.'));
          setIsLoading(false);
        }
      }
    };

    enableCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [open, t, skipCamera]);

  // Enhanced gesture handling
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // Pinch gesture start
      e.preventDefault();
    }
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    const newScale = Math.max(0.3, Math.min(3, scale + delta));
    setScale(newScale);
  }, [scale]);

  const resetPosition = useCallback(() => {
    setScale(1);
    setPosition(new Vector3(0, 0, 0));
    setIsPlacing(true);
  }, []);

  const confirmPlacement = useCallback(() => {
    setIsPlacing(false);
    setShowControls(false);
    setTimeout(() => setShowControls(true), 2000); // Hide controls briefly
  }, []);

  const handleCapture = useCallback(async () => {
    if (!canvasRef.current) return;

    const canvas3d = canvasRef.current;
    let width = 1280;
    let height = 720;

    // Get dimensions from video if available, otherwise use default
    if (!skipCamera && videoRef.current) {
      width = videoRef.current.videoWidth || 1280;
      height = videoRef.current.videoHeight || 720;
    }

    // Create high-quality export canvas
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = width;
    exportCanvas.height = height;

    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // Enable high-quality rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (!skipCamera && videoRef.current) {
      // Draw video background
      ctx.drawImage(videoRef.current, 0, 0, width, height);
    } else {
      // Draw a dark background when no camera
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#1f2937');
      gradient.addColorStop(1, '#111827');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    // Apply subtle vignette effect for better photo composition
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, 0,
      width / 2, height / 2, Math.max(width, height) / 2
    );
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(0.7, 'rgba(0,0,0,0)');
    gradient.addColorStop(1, 'rgba(0,0,0,0.2)');

    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    // Draw 3D content
    ctx.drawImage(canvas3d, 0, 0, width, height);

    // Add watermark
    ctx.font = '16px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.textAlign = 'right';
    ctx.fillText('MCN Museum AR', width - 20, height - 20);

    // Convert to high-quality image
    const dataUrl = exportCanvas.toDataURL('image/png', 1.0);
    setPhoto(dataUrl);
  }, [skipCamera]);

  const handleShare = useCallback(async () => {
    if (!photo) return;

    // Check if native sharing is available
    if (!navigator.canShare || !navigator.share) {
      // Fallback: open in new tab
      const link = document.createElement('a');
      link.href = photo;
      link.download = `${artwork.id}-ar-${Date.now()}.png`;
      link.click();
      return;
    }

    setSharing(true);
    try {
      // Convert to blob for sharing
      const response = await fetch(photo);
      const blob = await response.blob();
      const file = new File([blob], `${artwork.id}-ar.png`, { type: blob.type });

      await navigator.share({
        title: `${artwork.title.fr} - MCN Museum AR`,
        text: t('ar.shareText', 'Découvrez cette œuvre du MCN en réalité augmentée !'),
        files: [file],
      });
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.debug('[AR] share error', error);
        // Fallback to download
        const link = document.createElement('a');
        link.href = photo;
        link.download = `${artwork.id}-ar-${Date.now()}.png`;
        link.click();
      }
    } finally {
      setSharing(false);
    }
  }, [artwork.id, artwork.title.fr, photo, t]);

  return (
    <Modal open={open} onClose={onClose} title={t('ar.title', 'Aperçu AR')}>
      <div className="space-y-4">
        {/* Loading State */}
        {isLoading && (
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-black/80 h-64 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="mb-4">{t('ar.loading', 'Chargement de la caméra...')}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSkipCamera(true)}
                className="bg-white/90 text-black border-black/20"
              >
                {t('ar.skipCamera', 'Passer sans caméra')}
              </Button>
            </div>
          </div>
        )}

        {/* Camera Error */}
        {cameraError && (
          <div className="relative overflow-hidden rounded-3xl border border-red-200 bg-red-50 p-6 text-center">
            <div className="text-red-600 mb-2">📷</div>
            <p className="text-red-800 text-sm mb-4">{cameraError}</p>
            <div className="flex gap-2 justify-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                {t('ar.retry', 'Réessayer')}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSkipCamera(true);
                  setCameraError(null);
                }}
              >
                {t('ar.skipCamera', 'Continuer sans caméra')}
              </Button>
            </div>
          </div>
        )}

        {/* Main AR View */}
        {!isLoading && !cameraError && (
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-black/80">
            {!skipCamera && (
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                playsInline
                muted
                autoPlay
              />
            )}
            {skipCamera && (
              <div className="h-64 w-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <p className="text-white text-sm opacity-75">Mode AR sans caméra</p>
              </div>
            )}
            <div
              className="absolute inset-0"
              onTouchStart={handleTouchStart}
              onWheel={handleWheel}
            >
              <Canvas
                style={{ width: '100%', height: '100%' }}
                gl={{ preserveDrawingBuffer: true }}
                shadows
                camera={{ position: [0, 0, 5], fov: 50 }}
                onCreated={({ gl }) => {
                  gl.domElement.style.background = 'transparent';
                  gl.shadowMap.enabled = true;
                  gl.shadowMap.type = 2; // PCFSoftShadowMap
                  canvasRef.current = gl.domElement;
                }}
              >
                <Lighting />
                <PresentationControls
                  global
                  polar={[Math.PI / 8, Math.PI / 2.5]}
                  azimuth={[-Math.PI / 3, Math.PI / 3]}
                  speed={2}
                  zoom={0.8}
                  rotation={[0, Math.PI / 4, 0]}
                  enabled={!isPlacing}
                >
                  <Suspense
                    fallback={(
                      <Html center transform>
                        <div className="rounded-xl bg-black/70 px-4 py-2 text-sm text-white">
                          {t('ar.loadingModel', 'Chargement du modèle...')}
                        </div>
                      </Html>
                    )}
                  >
                    <ArtworkModel
                      imageUrl={artwork.imageUrl}
                      title={artwork.title.fr || artwork.title.en || artwork.title.wo}
                      scale={scale}
                      position={position}
                    />
                  </Suspense>

                  {/* Contact shadows for realistic ground interaction */}
                  <ContactShadows
                    position={[0, -1.4, 0]}
                    opacity={0.4}
                    scale={4}
                    blur={2.5}
                    far={1.6}
                  />
                </PresentationControls>
                <OrbitControls
                  enableZoom={false}
                  enablePan={isPlacing}
                  enableRotate={!isPlacing}
                  maxPolarAngle={Math.PI / 2}
                  minDistance={2}
                  maxDistance={10}
                />
              </Canvas>
            </div>

            {/* AR Placement Indicator */}
            {isPlacing && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative">
                  <div className="w-32 h-32 border-2 border-white/70 rounded-full animate-pulse" />
                  <div className="absolute inset-4 border border-white/50 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full" />
                </div>
              </div>
            )}

            {/* Controls Overlay */}
            {showControls && (
              <div className="absolute top-4 right-4 space-y-2">
                {isPlacing ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={confirmPlacement}
                    className="bg-white/90 text-black hover:bg-white"
                  >
                    {t('ar.place', 'Placer ici')}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={resetPosition}
                    className="bg-white/90 text-black border-black/20"
                  >
                    {t('ar.reset', 'Repositionner')}
                  </Button>
                )}
              </div>
            )}

            {/* Scale Control */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between text-white text-sm">
                  <span>{t('ar.size', 'Taille')}</span>
                  <span>{Math.round(scale * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="3"
                  step="0.1"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tutorial Overlay */}
        {showTutorial && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm mx-auto text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-lg font-semibold mb-2">
                {t('ar.tutorialTitle', 'Bienvenue dans l\'AR!')}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {t('ar.tutorialText', 'Déplacez votre appareil pour placer l\'œuvre, utilisez le curseur pour ajuster la taille, et prenez des photos à partager!')}
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setShowTutorial(false)}
              >
                {t('ar.tutorialStart', 'Commencer')}
              </Button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm text-zinc-600 flex-1">
            {isPlacing ? (
              <div className="space-y-1">
                <div className="font-medium text-blue-600">
                  {t('ar.placementMode', 'Mode placement')}
                </div>
                <div>
                  {t('ar.instructionsPlace', 'Déplacez votre appareil pour positionner l\'œuvre, puis appuyez sur "Placer ici"')}
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="font-medium text-green-600">
                  {t('ar.viewMode', 'Mode visualisation')}
                </div>
                <div>
                  {t('ar.instructionsView', 'Utilisez les gestes pour faire tourner et ajuster la taille de l\'œuvre')}
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCapture}
              disabled={isPlacing}
              className="flex items-center gap-2"
            >
              📷 {t('ar.capture', 'Photo')}
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              {t('common.close', 'Fermer')}
            </Button>
          </div>
        </div>

        {photo ? (
          <div className="space-y-2 rounded-2xl border border-zinc-200 p-3">
            <div className="flex items-center justify-between text-sm font-medium text-zinc-600">
              <span>{t('ar.preview', 'Prévisualisation')}</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleShare}
                  loading={isSharing}
                >
                  {t('ar.share', 'Partager')}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setPhoto(null)}>
                  {t('ar.reset', 'Recommencer')}
                </Button>
              </div>
            </div>
            <img
              src={photo}
              alt={t('ar.previewAlt', 'Photo AR de l\'œuvre')}
              className="w-full rounded-xl border object-cover"
            />
          </div>
        ) : null}

        <p className="text-xs text-zinc-500">
          {t(
            'ar.note',
            'Prototype AR démo. Pour une version complète : modèles 3D optimisés, détection de plan et gestion de lumière.',
          )}
        </p>
      </div>
    </Modal>
  );
}
