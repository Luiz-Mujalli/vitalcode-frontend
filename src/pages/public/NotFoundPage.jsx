// =====================================================================================
// Imports

import Button from '../../components/ui/Button';

// =====================================================================================
// Main Function

export default function NotFoundPage() {
    return (
        <section className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">

            <h1 className="text-6xl font-bold text-brand-teal">
                404
            </h1>

            <h2 className="mt-4 text-2xl font-semibold">
                Página não encontrada
            </h2>

            <p className="mt-3 text-muted">
                A página que você está procurando não existe.
            </p>

            <Button
                to="/"
                className="mt-8"
            >
                Voltar para o início
            </Button>

        </section>
    );
}