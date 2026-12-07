// =====================================================================================
// Imports

import {
    useState,
    useEffect
} from 'react';

import { useParams } from 'react-router-dom';

import { LoaderCircle } from 'lucide-react';

import emergencyService from '../../services/emergency/emergencyService';

import EmergencyHeader from '../../components/emergency/EmergencyHeader';
import EmergencyPatientCard from '../../components/emergency/EmergencyPatientCard';
import EmergencyBloodType from '../../components/emergency/EmergencyBloodType';
import EmergencyClinicalSection from '../../components/emergency/EmergencyClinicalSection';
import EmergencyContactCard from '../../components/emergency/EmergencyContactCard';
import EmergencyAccessError from '../../components/emergency/EmergencyAccessError';
import EmergencyFooter from '../../components/emergency/EmergencyFooter';

// =====================================================================================
// Resolve Emergency Access Error

function resolveEmergencyError(error) {

    const status = error.response?.status;

    if ([400, 401, 403, 404, 410].includes(status)) {
        return 'unavailable';
    }

    if (status === 429) {
        return 'rate-limit';
    }

    if (!error.response) {
        return 'network';
    }

    return 'server';

}

// =====================================================================================
// Emergency Loading Component

function EmergencyLoading() {

    return (

        <section
            role="status"
            aria-live="polite"
            className="
                mx-auto w-full max-w-lg rounded-2xl
                border border-slate-200 bg-white
                p-8 text-center shadow-sm
            "
        >

            {/* Loading Icon */}

            <div className="
                mx-auto flex h-20 w-20 items-center
                justify-center rounded-full bg-teal-50
            ">

                <LoaderCircle
                    size={38}
                    className="animate-spin text-[#008D7A]"
                />

            </div>

            {/* Loading Information */}

            <h2 className="mt-5 text-xl font-bold text-[#08244B]">

                Consultando credencial

            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">

                Estamos verificando a credencial emergencial
                e carregando as informações do colaborador.

            </p>

            <p className="mt-2 text-xs text-slate-500">

                Aguarde alguns instantes.

            </p>

            <a
                href="tel:192"
                className="
                    mt-5 inline-block rounded-md
                    text-sm font-semibold text-red-800
                    hover:underline
                    focus-visible:outline-2
                "
            >

                Em caso de emergência, SAMU — 192

            </a>

        </section>

    );

}

// =====================================================================================
// Emergency Content Component

function EmergencyContent({ token }) {

    // States

    const [request, setRequest] = useState({
        status: 'loading',
        data: null,
        error: null
    });

    const [attempt, setAttempt] = useState(0);

    // =================================================================================
    // Load Emergency Information

    useEffect(() => {

        const controller = new AbortController();

        async function loadEmergencyInformation() {

            if (!token) {

                setRequest({
                    status: 'error',
                    data: null,
                    error: 'unavailable'
                });

                return;

            }

            try {

                const data = await emergencyService.getInformation(
                    token,
                    controller.signal
                );

                // Prevent Updates After Request Cancellation

                if (controller.signal.aborted) {
                    return;
                }

                // Validate Response Structure

                if (
                    !data?.employee ||
                    !data?.company ||
                    !data?.clinical_profile ||
                    !data?.emergency_contact
                ) {

                    setRequest({
                        status: 'error',
                        data: null,
                        error: 'server'
                    });

                    return;

                }

                // Apply Emergency Information

                setRequest({
                    status: 'success',
                    data,
                    error: null
                });

            } catch (error) {

                // Ignore Cancelled Requests

                if (controller.signal.aborted) {
                    return;
                }

                // Apply Emergency Access Error

                setRequest({
                    status: 'error',
                    data: null,
                    error: resolveEmergencyError(error)
                });

            }

        }

        loadEmergencyInformation();

        // Cancel Request On Unmount

        return () => {

            controller.abort();

        };

    }, [token, attempt]);

    // =================================================================================
    // Retry Emergency Request

    function handleRetry() {

        setRequest({
            status: 'loading',
            data: null,
            error: null
        });

        setAttempt((previousAttempt) => previousAttempt + 1);

    }

    // =================================================================================
    // Request Status

    const isLoading = request.status === 'loading';

    const isSuccess = request.status === 'success';

    const hasError = request.status === 'error';

    const emergencyData = request.data;

    // =================================================================================
    // Render

    return (

        <div className="
            flex min-h-screen flex-col
            bg-[#F4F7FA]
        ">

            {/* Emergency Header */}

            <EmergencyHeader isValid={isSuccess} />

            {/* Main Content */}

            <main
                aria-busy={isLoading}
                className="
                    mx-auto w-full max-w-5xl flex-1
                    px-4 py-6 sm:px-6 sm:py-8
                "
            >

                {/* Loading State */}

                {isLoading && (

                    <div className="py-8 sm:py-16">

                        <EmergencyLoading />

                    </div>

                )}

                {/* Error State */}

                {hasError && (

                    <div className="py-8 sm:py-16">

                        <EmergencyAccessError
                            type={request.error}
                            onRetry={handleRetry}
                        />

                    </div>

                )}

                {/* Success State */}

                {isSuccess && emergencyData && (

                    <div className="space-y-5">

                        {/* Patient Identification */}

                        <EmergencyPatientCard
                            employee={emergencyData.employee}
                            company={emergencyData.company}
                        />

                        {/* Critical Clinical Information */}

                        <div className="
                            grid grid-cols-1 items-start
                            gap-5 md:grid-cols-2
                        ">

                            <EmergencyClinicalSection
                                type="allergies"
                                value={
                                    emergencyData
                                        .clinical_profile
                                        .alergias
                                }
                            />

                            <EmergencyBloodType
                                bloodType={
                                    emergencyData
                                        .clinical_profile
                                        .tipo_sanguineo
                                }
                            />

                        </div>

                        {/* Additional Clinical Information */}

                        <div className="
                            grid grid-cols-1 items-start
                            gap-5 md:grid-cols-2
                        ">

                            <EmergencyClinicalSection
                                type="conditions"
                                value={
                                    emergencyData
                                        .clinical_profile
                                        .doencas
                                }
                            />

                            <EmergencyClinicalSection
                                type="medications"
                                value={
                                    emergencyData
                                        .clinical_profile
                                        .medicamentos
                                }
                            />

                        </div>

                        {/* Surgical History */}

                        <EmergencyClinicalSection
                            type="surgeries"
                            value={
                                emergencyData
                                    .clinical_profile
                                    .cirurgias
                            }
                        />

                        {/* Emergency Contact */}

                        <EmergencyContactCard
                            contact={
                                emergencyData.emergency_contact
                            }
                        />

                    </div>

                )}

            </main>

            {/* Emergency Footer */}

            <EmergencyFooter showDisclaimer={isSuccess} />

        </div>

    );

}

// =====================================================================================
// Main Page Component

function EmergencyPage() {

    // Route Parameters

    const { token } = useParams();

    // =================================================================================
    // Page Metadata

    useEffect(() => {

        const previousTitle = document.title;

        document.title = 'VitalCode | Atendimento emergencial';

        // Prevent Search Engine Indexing

        const robotsMeta = document.createElement('meta');

        robotsMeta.name = 'robots';

        robotsMeta.content = 'noindex, nofollow, noarchive';

        document.head.appendChild(robotsMeta);

        // Restore Page Metadata On Unmount

        return () => {

            document.title = previousTitle;

            robotsMeta.remove();

        };

    }, []);

    // =================================================================================
    // Render

    return (

        <EmergencyContent
            key={token ?? 'missing-token'}
            token={token}
        />

    );

}

// =====================================================================================
// Export

export default EmergencyPage;