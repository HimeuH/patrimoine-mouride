import React from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-6 py-16 text-center">
      <div className="space-y-3">
        <h1 className="text-5xl font-bold text-mcn-primary">404</h1>
        <p className="max-w-xl text-sm text-zinc-600">
          Oups… nous n’avons pas trouvé cette page. Explorez la galerie ou scannez un QR code pour
          découvrir les trésors du Musée des Civilisations Noires.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button as={Link} to="/">
          Retour à l’accueil
        </Button>
        <Button as={Link} to="/gallery" variant="outline">
          Parcourir la galerie
        </Button>
      </div>
    </div>
  );
}

