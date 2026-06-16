import React from 'react';
import { useTranslation } from 'react-i18next';
import TTSPlayer from '@/components/TTSPlayer';

/**
 * Demo component showing different TTS usage patterns
 * This can be removed in production - it's just for demonstration
 */
export default function TTSDemo() {
    const { t } = useTranslation();

    const demoTexts = {
        fr: "Bienvenue au Musée des Civilisations Noires. Découvrez notre riche collection d'art africain.",
        en: "Welcome to the Museum of Black Civilizations. Discover our rich collection of African art.",
        wo: "Dalal jam ci Musé bu Jëmmal yu Ñuul yi. Gisalal seen collection bu kulture bu Afrik."
    };

    return (
        <div className="max-w-2xl mx-auto p-6 space-y-6">
            <h2 className="text-2xl font-bold mb-4">TTS Demo</h2>

            {/* Minimal TTS Button */}
            <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Minimal TTS Button</h3>
                <p className="text-gray-600 mb-3">Perfect for gallery cards and compact spaces</p>
                <TTSPlayer
                    text={demoTexts.fr}
                    variant="minimal"
                />
            </div>

            {/* Full TTS Player */}
            <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Full TTS Player</h3>
                <p className="text-gray-600 mb-3">Complete controls with speed and volume adjustment</p>
                <TTSPlayer
                    text={demoTexts.en}
                    variant="full"
                    showControls={true}
                />
            </div>

            {/* Auto-play Example */}
            <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Auto-play on Load</h3>
                <p className="text-gray-600 mb-3">Automatically starts reading when component loads</p>
                <TTSPlayer
                    text={demoTexts.wo}
                    variant="full"
                    autoPlay={false} // Set to true to enable auto-play
                    showControls={true}
                />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Integration Notes:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                    <li>• TTS automatically detects the current app language (fr/en/wo)</li>
                    <li>• Works offline once the page is loaded</li>
                    <li>• Gracefully handles unsupported browsers</li>
                    <li>• Can be integrated anywhere in the app</li>
                    <li>• No external API dependencies or costs</li>
                </ul>
            </div>
        </div>
    );
}