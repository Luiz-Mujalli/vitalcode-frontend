
// =====================================================================================
// Imports

import { toPng } from 'html-to-image';

// =====================================================================================
// Generate Badge Image

async function generateBadgeImage(element) {

    if (!element) {

        throw new Error(
            'Não foi possível localizar o crachá para exportação.'
        );

    }

    // Wait for Fonts

    if (document.fonts?.ready) {

        await document.fonts.ready;

    }

    // Wait for Badge Images

    const images = Array.from(
        element.querySelectorAll('img')
    );

    await Promise.all(
        images.map(image => image.decode())
    );

    // Convert Badge to PNG

    return await toPng(element, {
        pixelRatio: 3,
        backgroundColor: '#FFFFFF'
    });

}

// =====================================================================================
// Download Emergency Badge

export async function downloadEmergencyBadge(
    element,
    credentialId
) {

    const imageUrl = await generateBadgeImage(element);

    const link = document.createElement('a');

    link.href = imageUrl;
    link.download = `vitalcode-credencial-${credentialId}.png`;

    document.body.appendChild(link);

    try {

        link.click();

    } finally {

        link.remove();

    }

}

// =====================================================================================
// Print Emergency Badge

export async function printEmergencyBadge(element) {

    // Open Print Window Before Asynchronous Operations

    const printWindow = window.open(
        '',
        '_blank',
        'width=800,height=900'
    );

    if (!printWindow) {

        throw new Error(
            'Permita a abertura de janelas pop-up para imprimir o crachá.'
        );

    }

    try {

        printWindow.opener = null;

        const printDocument = printWindow.document;

        printDocument.title = 'VitalCode - Credencial Emergencial';

        // Configure Print Styles

        const style = printDocument.createElement('style');

        style.textContent = `
            @page {
                size: A4;
                margin: 15mm;
            }

            html, body {
                margin: 0;
                padding: 0;
                background: #FFFFFF;
            }

            body {
                display: flex;
                justify-content: center;
                align-items: flex-start;
                padding-top: 10mm;
                font-family: Arial, sans-serif;
            }

            img {
                display: block;
                width: 54mm;
                height: auto;
                max-width: 100%;
                break-inside: avoid;
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
            }
        `;

        printDocument.head.appendChild(style);

        // Generate Badge Image

        const imageUrl = await generateBadgeImage(element);

        if (printWindow.closed) {

            return;

        }

        // Render Badge

        const image = printDocument.createElement('img');

        image.src = imageUrl;
        image.alt = 'Crachá emergencial VitalCode';

        printDocument.body.appendChild(image);

        await image.decode();

        // Print Badge

        printWindow.addEventListener(
            'afterprint',
            () => printWindow.close(),
            { once: true }
        );

        printWindow.focus();
        printWindow.print();

    } catch (error) {

        printWindow.close();

        throw error;

    }

}
