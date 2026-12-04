// =====================================================================================
// Imports

import {
    useEffect,
    useState
} from 'react';

import {
    useForm,
    Controller
} from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { toast } from 'sonner';

import {
    HeartPulse,
    Droplets,
    ShieldAlert,
    Pill,
    Stethoscope,
    Activity,
    Phone,
    UserRound,
    ShieldCheck,
    Save,
    LoaderCircle,
    RefreshCw,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';

import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

import ClinicalProfileStatus from '../../components/clinical/ClinicalProfileStatus';
import ClinicalFormSection from '../../components/clinical/ClinicalFormSection';
import ClinicalInformationField from '../../components/clinical/ClinicalInformationField';

import clinicalProfileService from '../../services/clinical/clinicalProfileService';

import clinicalProfileSchema, {
    bloodTypes
} from '../../validators/clinical/clinicalProfileSchema';

// =====================================================================================
// Default Form Values

const defaultValues = {
    tipo_sanguineo: '',
    alergias: '',
    medicamentos: '',
    doencas: '',
    cirurgias: '',
    contato_emergencia_nome: '',
    contato_emergencia_telefone: ''
};

// =====================================================================================
// Clinical Information Sections

const clinicalSections = [
    {
        name: 'alergias',
        title: 'Alergias',
        icon: ShieldAlert,
        question: 'Você possui alguma alergia conhecida?',
        descriptionLabel: 'Descreva suas alergias',
        placeholder: 'Ex.: Dipirona, amoxicilina, látex...',
        negativeValue: 'Não possuo alergias conhecidas'
    },
    {
        name: 'medicamentos',
        title: 'Medicamentos',
        icon: Pill,
        question: 'Você utiliza medicamentos regularmente?',
        descriptionLabel: 'Informe os medicamentos utilizados',
        placeholder: 'Informe o nome dos medicamentos e, se souber, a dosagem.',
        negativeValue: 'Não utilizo medicamentos regularmente'
    },
    {
        name: 'doencas',
        title: 'Condições de saúde',
        icon: Stethoscope,
        question: 'Você possui alguma condição de saúde conhecida?',
        descriptionLabel: 'Descreva suas condições de saúde',
        placeholder: 'Ex.: Diabetes, hipertensão, epilepsia...',
        negativeValue: 'Não possuo condições de saúde conhecidas'
    },
    {
        name: 'cirurgias',
        title: 'Histórico cirúrgico',
        icon: Activity,
        question: 'Você já realizou algum procedimento cirúrgico?',
        descriptionLabel: 'Informe os procedimentos realizados',
        placeholder: 'Informe os procedimentos e, se souber, quando foram realizados.',
        negativeValue: 'Não possuo histórico cirúrgico'
    }
];

// =====================================================================================
// Normalize Profile Values

function normalizeProfile(profile) {

    return Object.fromEntries(

        Object.keys(defaultValues).map(field => [

            field,

            profile?.[field] ?? ''

        ])

    );

}

// =====================================================================================
// Main Component

function EmployeeClinicalProfilePage() {

    // States

    const [status, setStatus] = useState(null);

    const [profileExists, setProfileExists] = useState(false);

    const [isLoading, setIsLoading] = useState(true);

    const [loadError, setLoadError] = useState('');

    const [reloadKey, setReloadKey] = useState(0);

    const [formVersion, setFormVersion] = useState(0);

    // =================================================================================
    // Form Configuration

    const {
        register,
        control,
        handleSubmit,
        reset,
        setError,
        formState: {
            errors,
            isSubmitting,
            isDirty
        }
    } = useForm({

        resolver: zodResolver(clinicalProfileSchema),

        defaultValues

    });

    // =================================================================================
    // Load Clinical Profile

    useEffect(() => {

        const controller = new AbortController();

        async function loadProfile() {

            try {

                const profileStatus =
                    await clinicalProfileService.getStatus(
                        controller.signal
                    );

                let profile = null;

                if (profileStatus.clinical_profile_exists) {

                    profile =
                        await clinicalProfileService.getMyProfile(
                            controller.signal
                        );

                }

                if (controller.signal.aborted) {
                    return;
                }

                setStatus(profileStatus);

                setProfileExists(
                    profileStatus.clinical_profile_exists
                );

                reset(normalizeProfile(profile));

                setFormVersion(previous => previous + 1);

                setLoadError('');

            } catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                setLoadError(
                    error.response?.data?.error ||
                    'Não foi possível consultar sua ficha clínica.'
                );

            } finally {

                if (!controller.signal.aborted) {

                    setIsLoading(false);

                }

            }

        }

        loadProfile();

        return () => controller.abort();

    }, [reset, reloadKey]);

    // =================================================================================
    // Retry Loading

    function handleRetry() {

        setIsLoading(true);

        setLoadError('');

        setReloadKey(previous => previous + 1);

    }

    // =================================================================================
    // Save Clinical Profile

    async function onSubmit(data) {

        let savedProfile;

        // Persist Clinical Information

        try {

            if (profileExists) {

                savedProfile =
                    await clinicalProfileService.update(data);

            } else {

                savedProfile =
                    await clinicalProfileService.create(data);

            }

        } catch (error) {

            const response = error.response;

            // Backend Validation Errors

            if (
                response?.status === 400 &&
                Array.isArray(response.data?.details)
            ) {

                response.data.details.forEach(detail => {

                    if (
                        Object.hasOwn(
                            defaultValues,
                            detail.field
                        )
                    ) {

                        setError(detail.field, {
                            type: 'server',
                            message: detail.message
                        });

                    }

                });

            }

            // Concurrent Profile Creation

            if (response?.status === 409) {

                toast.error(
                    'Já existe uma ficha clínica. Recarregue a página antes de continuar.'
                );

                return;

            }

            toast.error(
                response?.data?.error ||
                'Não foi possível salvar sua ficha clínica.'
            );

            return;

        }

        // Update Local Form State

        setProfileExists(true);

        reset(normalizeProfile(savedProfile));

        setFormVersion(previous => previous + 1);

        toast.success(
            profileExists
                ? 'Ficha clínica atualizada com sucesso!'
                : 'Ficha clínica cadastrada com sucesso!'
        );

        // Refresh Clinical Status

        setStatus(null);

        try {

            const updatedStatus =
                await clinicalProfileService.getStatus();

            setStatus(updatedStatus);

        } catch {

            toast.warning(
                'Ficha salva, mas não foi possível atualizar seu status.'
            );

        }

    }

    // =================================================================================
    // Loading State

    if (isLoading) {

        return (

            <div className="flex min-h-96 flex-col items-center justify-center gap-4 text-muted">

                <LoaderCircle
                    size={36}
                    className="animate-spin text-brand-teal"
                />

                <p className="text-sm">

                    Carregando sua ficha clínica...

                </p>

            </div>

        );

    }

    // =================================================================================
    // Error State

    if (loadError) {

        return (

            <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center shadow-sm">

                <AlertCircle
                    size={40}
                    className="mb-5 text-danger"
                />

                <h1 className="text-xl font-bold text-brand-navy">

                    Não foi possível carregar sua ficha

                </h1>

                <p className="mt-3 text-sm text-muted">

                    {loadError}

                </p>

                <Button
                    onClick={handleRetry}
                    className="mt-6"
                >

                    <RefreshCw size={18} />

                    Tentar novamente

                </Button>

                <Button
                    to="/employee/dashboard"
                    variant="secondary"
                    className="mt-3"
                >

                    Voltar ao painel

                </Button>

            </div>

        );

    }

    // =================================================================================
    // Page Content

    return (

        <div className="mx-auto max-w-5xl space-y-6">

            {/* Page Header */}

            <section>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">

                    Área do colaborador

                </p>

                <div className="flex items-center gap-4">

                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-sm">

                        <HeartPulse size={29} />

                    </div>

                    <div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">

                            Minha ficha clínica

                        </h1>

                        <p className="mt-1 text-sm text-muted">

                            Informações essenciais para emergências.

                        </p>

                    </div>

                </div>

            </section>

            {/* Clinical Profile Status */}

            <ClinicalProfileStatus status={status} />

            {/* Privacy Information */}

            <section className="flex items-start gap-3 rounded-xl border border-brand-teal/20 bg-brand-teal/5 p-5">

                <ShieldCheck
                    size={24}
                    className="shrink-0 text-brand-teal"
                />

                <div>

                    <h2 className="text-sm font-bold text-brand-navy">

                        Sobre suas informações clínicas

                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-muted">

                        Sua ficha reúne informações relevantes
                        para situações de emergência.
                        Preencha os campos com atenção e mantenha
                        seus dados atualizados.

                        As informações poderão ser consultadas
                        por quem possuir acesso a uma credencial
                        emergencial válida.

                    </p>

                </div>

            </section>

            {/* Clinical Profile Form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                <fieldset
                    disabled={isSubmitting}
                    className="min-w-0 space-y-6"
                >

                    {/* Blood Type */}

                    <ClinicalFormSection
                        title="Tipo sanguíneo"
                        description="Selecione seu tipo sanguíneo, caso saiba."
                        icon={Droplets}
                    >

                        <Controller
                            name="tipo_sanguineo"
                            control={control}
                            render={({ field }) => (

                                <fieldset>

                                    <legend className="sr-only">

                                        Tipo sanguíneo

                                    </legend>

                                    <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">

                                        {bloodTypes
                                            .filter(type =>
                                                type !== 'Não sei'
                                            )
                                            .map(type => (

                                                <label
                                                    key={type}
                                                    className={`
                                                        flex cursor-pointer
                                                        items-center justify-center
                                                        rounded-xl border
                                                        px-3 py-4 text-sm
                                                        font-bold transition-colors
                                                        focus-within:ring-2
                                                        focus-within:ring-brand-teal/30
                                                        ${field.value === type
                                                            ? 'border-brand-teal bg-brand-teal/10 text-brand-navy'
                                                            : 'border-border text-muted hover:border-brand-teal'
                                                        }
                                                    `}
                                                >

                                                    <input
                                                        type="radio"
                                                        name={field.name}
                                                        value={type}
                                                        checked={field.value === type}
                                                        onChange={() =>
                                                            field.onChange(type)
                                                        }
                                                        className="sr-only"
                                                    />

                                                    {type}

                                                </label>

                                            ))}

                                    </div>

                                    <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-muted">

                                        <input
                                            type="radio"
                                            name={field.name}
                                            value="Não sei"
                                            checked={
                                                field.value === 'Não sei'
                                            }
                                            onChange={() =>
                                                field.onChange('Não sei')
                                            }
                                            className="size-4 accent-brand-teal"
                                        />

                                        Não sei meu tipo sanguíneo

                                    </label>

                                    {field.value && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                field.onChange('')
                                            }
                                            className="mt-4 text-xs font-medium text-muted underline hover:text-brand-navy"
                                        >

                                            Limpar seleção

                                        </button>

                                    )}

                                </fieldset>

                            )}
                        />

                        {errors.tipo_sanguineo && (

                            <p className="mt-2 text-sm text-danger">

                                {errors.tipo_sanguineo.message}

                            </p>

                        )}

                    </ClinicalFormSection>

                    {/* Clinical Information Sections */}

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                        {clinicalSections.map(section => (

                            <ClinicalFormSection
                                key={section.name}
                                title={section.title}
                                icon={section.icon}
                            >

                                <Controller
                                    name={section.name}
                                    control={control}
                                    render={({ field }) => (

                                        <ClinicalInformationField
                                            key={`${section.name}-${formVersion}`}
                                            question={section.question}
                                            descriptionLabel={
                                                section.descriptionLabel
                                            }
                                            placeholder={section.placeholder}
                                            negativeValue={
                                                section.negativeValue
                                            }
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={
                                                errors[section.name]?.message
                                            }
                                            disabled={isSubmitting}
                                        />

                                    )}
                                />

                            </ClinicalFormSection>

                        ))}

                    </div>

                    {/* Emergency Contact */}

                    <ClinicalFormSection
                        title="Contato de emergência"
                        description="Informe uma pessoa que possa ser contatada em situações de emergência."
                        icon={Phone}
                    >

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <Input
                                label="Nome do contato"
                                icon={UserRound}
                                placeholder="Nome completo"
                                maxLength={150}
                                error={
                                    errors.contato_emergencia_nome?.message
                                }
                                {...register(
                                    'contato_emergencia_nome'
                                )}
                            />

                            <Input
                                label="Telefone do contato"
                                icon={Phone}
                                type="tel"
                                placeholder="(00) 00000-0000"
                                maxLength={20}
                                error={
                                    errors.contato_emergencia_telefone?.message
                                }
                                {...register(
                                    'contato_emergencia_telefone'
                                )}
                            />

                        </div>

                    </ClinicalFormSection>

                </fieldset>

                {/* Form Actions */}

                <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

                    <p
                        role="status"
                        className="text-xs leading-relaxed text-muted"
                    >

                        {isDirty
                            ? 'Você possui alterações ainda não salvas.'
                            : profileExists
                                ? 'Nenhuma alteração pendente.'
                                : 'Você pode salvar uma ficha incompleta e continuar depois.'
                        }

                    </p>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <Button
                            to="/employee/dashboard"
                            variant="secondary"
                            disabled={isSubmitting}
                        >

                            <ArrowLeft size={18} />

                            Voltar

                        </Button>

                        <Button
                            type="submit"
                            isLoading={isSubmitting}
                            disabled={!isDirty}
                        >

                            <Save size={18} />

                            {profileExists
                                ? 'Salvar alterações'
                                : 'Salvar ficha clínica'
                            }

                        </Button>

                    </div>

                </div>

            </form>

        </div>

    );

}

// =====================================================================================
// Export

export default EmployeeClinicalProfilePage;