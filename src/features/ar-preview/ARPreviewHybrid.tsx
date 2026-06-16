import React, { useState, useEffect } from 'react';
import ARPreview from './ARPreview';
import ARPreviewXR from './ARPreviewXR';
import type { HeritageObject } from '@/types';

interface ARPreviewHybridProps {
    open: boolean;
    onClose: () => void;
    artwork: HeritageObject;
}

export default function ARPreviewHybrid({ open, onClose, artwork }: ARPreviewHybridProps) {
    const [isXRSupported, setIsXRSupported] = useState(false);
    const [preferWebXR, setPreferWebXR] = useState(false);

    useEffect(() => {
        // Check for WebXR support
        if ('xr' in navigator) {
            navigator.xr?.isSessionSupported('immersive-ar').then((supported) => {
                setIsXRSupported(supported);
                // Auto-prefer WebXR if supported
                if (supported) {
                    setPreferWebXR(true);
                }
            });
        }
    }, []);

    // If WebXR is supported and preferred, use XR component
    if (isXRSupported && preferWebXR) {
        return <ARPreviewXR open={open} onClose={onClose} artwork={artwork} />;
    }

    // Otherwise use traditional camera-based AR
    return <ARPreview open={open} onClose={onClose} artwork={artwork} />;
}