// =====================================================================================
// Imports

import {
    Building2,
    HeartPulse,
    QrCode,
    Mail,
    ShieldCheck,
    UserRound,
    BriefcaseBusiness,
    ArrowRight,
    Clock,
    CircleHelp
} from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

import { useEffect, useState } from 'react';

import clinicalProfileService from '../../services/clinical/clinicalProfileService';

import emergencyCredentialService from '../../services/credentials/emergencyCredentialService';

// =====================================================================================
// Main Component

function EmployeeDashboardPage() {

    // Authentication Context

    const {
        user,
        activeMembership
    } = useAuth();

    // =================================================================================
    // Clinical Profile Status

    const [clinicalStatus, setClinicalStatus] = useState(null);

    const [isClinicalLoading, setIsClinicalLoading] = useState(true);

    // =================================================================================
    // Emergency Credentials Status

    const [activeCredentialCount, setActiveCredentialCount] =
        useState(null);

    const [isCredentialsLoading, setIsCredentialsLoading] =
        useState(true);

    // =================================================================================
    // Load Clinical Profile Status

    useEffect(() => {

        const controller = new AbortController();

        async function loadClinicalStatus() {

            try {

                const status =
                    await clinicalProfileService.getStatus(
                        controller.signal
                    );

                if (!controller.signal.aborted) {

                    setClinicalStatus(status);

                }

            } catch {

                if (!controller.signal.aborted) {

                    setClinicalStatus(null);

                }

            } finally {

                if (!controller.signal.aborted) {

                    setIsClinicalLoading(false);

                }

            }

        }

        loadClinicalStatus();

        return () => controller.abort();

    }, []);



    // =================================================================================
    // Load Emergency Credentials Status

    const companyId = activeMembership.company_id;

    useEffect(() => {

        const controller = new AbortController();

        async function loadCredentialsStatus() {

            try {

                const credentials =
                    await emergencyCredentialService.list(
                        companyId,
                        controller.signal
                    );

                if (!controller.signal.aborted) {

                    const activeCount = credentials.filter(
                        credential => credential.status === 'active'
                    ).length;

                    setActiveCredentialCount(activeCount);

                }

            } catch {

                if (!controller.signal.aborted) {

                    setActiveCredentialCount(null);

                }

            } finally {

                if (!controller.signal.aborted) {

                    setIsCredentialsLoading(false);

                }

            }

        }

        loadCredentialsStatus();

        return () => controller.abort();

    }, [companyId]);

    // =================================================================================
    // Clinical Status Presentation

    const clinicalStatusLabel = isClinicalLoading
        ? 'Consultando...'
        : !clinicalStatus
            ? 'Indisponível'
            : clinicalStatus.clinical_profile_complete
                ? 'Completa'
                : clinicalStatus.clinical_profile_exists
                    ? 'Incompleta'
                    : 'Não cadastrada';

    const clinicalStatusClasses = isClinicalLoading || !clinicalStatus
        ? 'bg-background text-muted'
        : clinicalStatus.clinical_profile_complete
            ? 'bg-success/10 text-success'
            : 'bg-warning/10 text-warning';


    // =================================================================================
    // Emergency Credentials Presentation

    const credentialsStatusLabel = isCredentialsLoading
        ? 'Consultando...'
        : activeCredentialCount === null
            ? 'Indisponível'
            : activeCredentialCount === 0
                ? 'Nenhuma ativa'
                : activeCredentialCount === 1
                    ? '1 ativa'
                    : `${activeCredentialCount} ativas`;

    const credentialsStatusClasses =
        isCredentialsLoading || activeCredentialCount === null

            ? 'bg-background text-muted'

            : activeCredentialCount > 0

                ? 'bg-success/10 text-success'

                : 'bg-warning/10 text-warning';

    // =================================================================================
    // Page Content

    return (

        <div className="space-y-8">

            {/* Page Header */}

            <section>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">

                    Área do colaborador

                </p>

                <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">

                    Visão geral

                </h1>

                <p className="mt-2 text-sm leading-relaxed text-muted">

                    Gerencie suas informações e seus acessos
                    na plataforma VitalCode.

                </p>

            </section>

            {/* Welcome Banner */}

            <section className="relative isolate overflow-hidden rounded-2xl bg-brand-gradient px-6 py-8 text-white shadow-sm sm:px-10 sm:py-10">

                {/* Decorative Background */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border-[32px] border-white/5"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-48 -right-10 size-96 rounded-full border-[32px] border-white/5"
                />

                {/* Welcome Content */}

                <div className="relative z-10 flex items-center justify-between gap-8">

                    <div className="max-w-2xl">

                        <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">

                            <ShieldCheck
                                size={16}
                                className="text-brand-accent"
                            />

                            Sua segurança, nossa prioridade

                        </div>

                        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">

                            Olá, {user.nome}!

                        </h2>

                        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">

                            Bem-vindo à sua área pessoal.
                            Aqui você poderá manter suas informações
                            essenciais de saúde organizadas e acessíveis
                            para situações de emergência.

                        </p>

                        <div className="mt-6 flex items-center gap-3 text-sm font-medium text-white/90">

                            <Building2
                                size={20}
                                className="shrink-0 text-brand-accent"
                            />

                            <span className="wrap-break-word">

                                {activeMembership.company_name}

                            </span>

                        </div>

                    </div>

                    {/* Institutional Icon */}

                    <div
                        aria-hidden="true"
                        className="hidden shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 p-10 xl:flex"
                    >

                        <HeartPulse
                            size={100}
                            strokeWidth={1.2}
                            className="text-white/80"
                        />

                    </div>

                </div>

            </section>

            {/* Quick Access Section */}

            <section>

                <div className="mb-5">

                    <h2 className="text-xl font-bold text-brand-navy">

                        Acesso rápido

                    </h2>

                    <p className="mt-1 text-sm text-muted">

                        Encontre as principais funcionalidades
                        da sua conta.

                    </p>

                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {/* Clinical Profile Card */}

                    <Card className="flex h-full flex-col rounded-2xl! shadow-sm">

                        <div className="mb-5 flex items-start justify-between gap-3">

                            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                                <HeartPulse size={28} />

                            </div>

                            <span
                                role="status"
                                className={`
                                    rounded-full px-3 py-1.5
                                    text-xs font-medium
                                    ${clinicalStatusClasses}
                                `}
                            >

                                {clinicalStatusLabel}

                            </span>

                        </div>

                        <h3 className="text-lg font-bold text-brand-navy">

                            Minha ficha clínica

                        </h3>

                        <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted">

                            Cadastre e mantenha atualizadas suas informações
                            clínicas essenciais para situações de emergência.

                        </p>

                        <Button
                            to="/employee/clinical-profile"
                            className="w-full text-sm"
                        >

                            {clinicalStatus?.clinical_profile_exists
                                ? 'Acessar ficha clínica'
                                : 'Preencher ficha clínica'
                            }

                            <ArrowRight size={17} />

                        </Button>

                    </Card>


                    {/* Emergency Credentials Card */}

                    <Card className="flex h-full flex-col rounded-2xl! shadow-sm">

                        <div className="mb-5 flex items-start justify-between gap-3">

                            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                                <QrCode size={28} />

                            </div>

                            <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${credentialsStatusClasses}`}>

                                {credentialsStatusLabel}

                            </span>

                        </div>

                        <h3 className="text-lg font-bold text-brand-navy">

                            Minhas credenciais

                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-muted">

                            Gerencie suas credenciais emergenciais
                            e emita seu crachá digital com
                            QR Code personalizado.

                        </p>

                        <div className="mb-6 mt-4 flex-1">

                            <div className="flex items-center justify-between gap-2 text-xs text-muted">

                                <span>Credenciais ativas</span>

                                <span className="font-semibold text-brand-navy">

                                    {activeCredentialCount === null
                                        ? '—'
                                        : `${activeCredentialCount} / 2`
                                    }

                                </span>

                            </div>

                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">

                                <div
                                    className="h-full rounded-full bg-brand-teal transition-all"
                                    style={{
                                        width: `${Math.min(
                                            (activeCredentialCount ?? 0) / 2 * 100,
                                            100
                                        )}%`
                                    }}
                                />

                            </div>

                        </div>

                        <Button
                            to="/employee/credentials"
                            variant="secondary"
                            className="w-full text-sm"
                        >

                            Acessar credenciais

                            <ArrowRight size={17} />

                        </Button>

                    </Card>

                    {/* Received Invitations Card */}

                    <Card className="flex h-full flex-col rounded-2xl! shadow-sm">

                        <div className="mb-5 flex items-start justify-between gap-3">

                            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                                <Mail size={28} />

                            </div>

                            <span className="rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success">

                                Disponível

                            </span>

                        </div>

                        <h3 className="text-lg font-bold text-brand-navy">

                            Meus convites

                        </h3>

                        <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted">

                            Consulte os convites empresariais
                            recebidos pela sua conta e gerencie
                            suas solicitações de ingresso.

                        </p>

                        <Button
                            to="/my-invitations"
                            className="w-full text-sm"
                        >

                            Consultar convites

                            <ArrowRight size={17} />

                        </Button>

                    </Card>

                </div>

            </section>

            {/* Account Information Section */}

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

                {/* Company Membership */}

                <Card className="rounded-2xl! shadow-sm xl:col-span-2">

                    <div className="mb-6 flex items-center gap-3">

                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                            <Building2 size={23} />

                        </div>

                        <div>

                            <h2 className="text-lg font-bold text-brand-navy">

                                Meu vínculo empresarial

                            </h2>

                            <p className="mt-1 text-xs text-muted">

                                Informações da empresa selecionada

                            </p>

                        </div>

                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Company Name */}

                        <div className="rounded-xl border border-border bg-background/50 p-4">

                            <div className="flex items-center gap-2 text-xs font-medium text-muted">

                                <Building2 size={16} />

                                Empresa

                            </div>

                            <p className="mt-3 wrap-break-word text-sm font-bold text-brand-navy">

                                {activeMembership.company_name}

                            </p>

                        </div>

                        {/* Employee Role */}

                        <div className="rounded-xl border border-border bg-background/50 p-4">

                            <div className="flex items-center gap-2 text-xs font-medium text-muted">

                                <UserRound size={16} />

                                Perfil de acesso

                            </div>

                            <p className="mt-3 text-sm font-bold text-brand-navy">

                                Colaborador

                            </p>

                        </div>

                        {/* Employee Name */}

                        <div className="rounded-xl border border-border bg-background/50 p-4">

                            <div className="flex items-center gap-2 text-xs font-medium text-muted">

                                <UserRound size={16} />

                                Nome completo

                            </div>

                            <p className="mt-3 wrap-break-word text-sm font-bold text-brand-navy">

                                {user.nome} {user.sobrenome}

                            </p>

                        </div>

                        {/* Employee Position */}

                        <div className="rounded-xl border border-border bg-background/50 p-4">

                            <div className="flex items-center gap-2 text-xs font-medium text-muted">

                                <BriefcaseBusiness size={16} />

                                Cargo

                            </div>

                            <p className="mt-3 wrap-break-word text-sm font-bold text-brand-navy">

                                {activeMembership.cargo ||
                                    'Não informado'}

                            </p>

                        </div>

                    </div>

                </Card>

                {/* Platform Information */}

                <Card className="flex flex-col rounded-2xl! shadow-sm">

                    <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                        <CircleHelp size={25} />

                    </div>

                    <h2 className="text-lg font-bold text-brand-navy">

                        Como a VitalCode ajuda você?

                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted">

                        A VitalCode foi desenvolvida para facilitar
                        o acesso a informações essenciais em
                        situações de emergência.

                    </p>

                    <div className="mt-5 flex flex-col gap-4">

                        <div className="flex items-start gap-3">

                            <HeartPulse
                                size={19}
                                className="shrink-0 text-brand-teal"
                            />

                            <p className="text-sm text-muted">

                                Informações clínicas organizadas.

                            </p>

                        </div>

                        <div className="flex items-start gap-3">

                            <QrCode
                                size={19}
                                className="shrink-0 text-brand-teal"
                            />

                            <p className="text-sm text-muted">

                                Identificação emergencial por QR Code.

                            </p>

                        </div>

                        <div className="flex items-start gap-3">

                            <Clock
                                size={19}
                                className="shrink-0 text-brand-teal"
                            />

                            <p className="text-sm text-muted">

                                Acesso facilitado às informações
                                em momentos importantes.

                            </p>

                        </div>

                    </div>

                </Card>

            </section>

            {/* Privacy Information */}

            <section className="flex items-start gap-3 rounded-xl border border-brand-teal/20 bg-brand-teal/5 p-5">

                <ShieldCheck
                    size={23}
                    className="shrink-0 text-brand-teal"
                />

                <div>

                    <h3 className="text-sm font-bold text-brand-navy">

                        Suas informações são importantes

                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-muted">

                        Mantenha seus dados pessoais atualizados
                        e não compartilhe suas credenciais de
                        acesso à plataforma.

                    </p>

                </div>

            </section>

        </div>

    );

}

// =====================================================================================
// Export

export default EmployeeDashboardPage;