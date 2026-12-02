// =====================================================================================
// Imports

import { useState } from 'react';

import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { toast } from 'sonner';

import {
    useForm,
    Controller
} from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import {
    Building2,
    Users,
    ShieldCheck,
    QrCode,
    User,
    Mail,
    CalendarDays,
    CreditCard,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    LoaderCircle
} from 'lucide-react';

import Logo from '../../components/common/Logo';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

import useAuth from '../../hooks/useAuth';

import companyService from '../../services//companies/companyService';

import registerCompanySchema from '../../validators/companies/registerCompanySchema';

import getAuthenticatedRoute from '../../utils/getAuthenticatedRoute';

import workerTransparentImage from '../../assets/images/worker-vitalcode-transparent.webp';

// =====================================================================================
// Section Data

const highlights = [
    {
        icon: Users,
        text: 'Gestão centralizada de colaboradores'
    },
    {
        icon: ShieldCheck,
        text: 'Mais segurança e atenção à privacidade dos dados'
    },
    {
        icon: QrCode,
        text: 'Crachás inteligentes com QR Code'
    }
];

// =====================================================================================
// Form Fields

const registrationFields = [
    'company.nome',
    'company.cnpj',
    'admin.nome',
    'admin.sobrenome',
    'admin.data_nascimento',
    'admin.email',
    'admin.password'
];

// =====================================================================================
// CNPJ Mask

function formatCNPJ(value) {

    return value
        .replace(/\D/g, '')
        .slice(0, 14)
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2');

}

// =====================================================================================
// Main Component

function RegisterCompanyPage() {

    // Authentication Context

    const {
        isAuthenticated,
        isLoading,
        memberships,
        sessionError,
        logout
    } = useAuth();

    // Navigation

    const navigate = useNavigate();

    // States

    const [showPassword, setShowPassword] = useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword
    ] = useState(false);

    // Form Configuration

    const {
        register,
        control,
        handleSubmit,
        setError,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm({

        resolver: zodResolver(registerCompanySchema),

        defaultValues: {

            company: {
                nome: '',
                cnpj: ''
            },

            admin: {
                nome: '',
                sobrenome: '',
                data_nascimento: '',
                email: '',
                password: ''
            },

            confirmPassword: ''

        }

    });

    // =====================================================================================
    // Submit Handler

    async function onSubmit(data) {

        try {

            await companyService.registerCompany(data);

            toast.success(
                'Empresa cadastrada com sucesso! Faça login para acessar a plataforma.'
            );

            navigate('/login', {
                replace: true
            });

        } catch (error) {

            const status = error.response?.status;

            const responseData = error.response?.data;

            // Validation Errors

            if (status === 400) {

                if (Array.isArray(responseData?.details)) {

                    responseData.details.forEach(detail => {

                        if (registrationFields.includes(detail.field)) {

                            setError(detail.field, {
                                type: 'server',
                                message: detail.message
                            });

                        }

                    });

                }

                toast.error(
                    'Verifique os dados informados.'
                );

                return;

            }

            // Duplicate Company or Administrator

            if (status === 409) {

                toast.error(
                    'CNPJ ou e-mail já cadastrado.'
                );

                return;

            }

            // Rate Limit

            if (status === 429) {

                toast.error(
                    'Muitas tentativas de cadastro. Aguarde alguns instantes e tente novamente.'
                );

                return;

            }

            // Connection Error

            if (!error.response) {

                toast.error(
                    'Não foi possível confirmar o cadastro. Verifique sua conexão antes de tentar novamente.'
                );

                return;

            }

            // Unexpected Error

            toast.error(
                'Não foi possível cadastrar a empresa. Tente novamente.'
            );

        }

    }

    // =====================================================================================
    // Authentication Loading

    if (isLoading) {

        return (

            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">

                <LoaderCircle
                    size={36}
                    className="animate-spin text-brand-teal"
                />

                <p className="text-sm text-muted">
                    Verificando sua sessão...
                </p>

            </div>

        );

    }

    // =====================================================================================
    // Session Error

    if (sessionError) {

        return (

            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">

                <p role="alert" className="text-muted">
                    {sessionError}
                </p>

                <Button
                    onClick={() => window.location.reload()}
                >
                    Tentar novamente
                </Button>

                <Button
                    variant="secondary"
                    onClick={logout}
                >
                    Encerrar sessão
                </Button>

            </div>

        );

    }

    // =====================================================================================
    // Authenticated User Redirect

    if (isAuthenticated) {

        return (

            <Navigate
                to={getAuthenticatedRoute(memberships)}
                replace
            />

        );

    }

    // =====================================================================================
    // Page Content

    return (

        <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background">

            {/* Decorative Background */}

            <svg
                aria-hidden="true"
                viewBox="0 0 1440 1000"
                preserveAspectRatio="xMaxYMax slice"
                className="pointer-events-none absolute inset-0 h-full w-full text-brand-teal"
            >

                {/* Outer Curve */}

                <path
                    d="M-200 1200 C400 900 650 350 1550 -100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="130"
                    opacity="0.045"
                />

                {/* Middle Curve */}

                <path
                    d="M-100 1250 C450 950 750 450 1550 50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="90"
                    opacity="0.065"
                />

                {/* Inner Curve */}

                <path
                    d="M0 1300 C550 1000 850 550 1550 200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="55"
                    opacity="0.085"
                />

            </svg>

            {/* Desktop Decorative Background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 hidden h-[65%] w-full bg-brand-gradient min-[640px]:block"
                style={{
                    clipPath:
                        'ellipse(90% 100% at 100% 100%)'
                }}
            />

            {/* Page Header */}

            <header className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-5 sm:px-8 min-[1700px]:px-12">

                <Link
                    to="/"
                    className="shrink-0"
                >

                    <Logo size="w-24 sm:w-32" />

                </Link>

                <Button
                    to="/login"
                    className="px-3! text-xs uppercase sm:px-6! sm:text-sm"
                >
                    Acessar plataforma
                </Button>

            </header>

            {/* Content Container */}

            <div className="relative z-10 mx-auto grid w-full max-w-[1500px] flex-1 items-start gap-12 px-4 pt-4 pb-12 sm:px-8 sm:pt-8 min-[1500px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[1500px]:pb-0 min-[1700px]:px-12">

                {/* Institutional Panel */}

                <section className="relative hidden min-w-0 self-stretch min-[1500px]:flex min-[1500px]:flex-col">

                    {/* Institutional Content */}

                    <div className="relative z-10 max-w-lg pt-8">

                        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted">

                            Cadastro empresarial

                        </p>

                        <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight">

                            Sua empresa na

                            <br />

                            <span className="text-brand-teal">
                                VitalCode.
                            </span>

                        </h1>

                        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">

                            Crie sua conta empresarial e comece
                            a gerenciar, com segurança, as
                            informações de saúde da sua equipe.

                        </p>

                        {/* Highlights */}

                        <div className="mt-8 flex max-w-sm flex-col gap-5">

                            {highlights.map(({ icon: Icon, text }) => (

                                <div
                                    key={text}
                                    className="flex items-center gap-4"
                                >

                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-teal/10">

                                        <Icon
                                            size={25}
                                            className="text-brand-teal"
                                        />

                                    </div>

                                    <span className="border-l border-brand-teal/30 pl-4 text-sm font-medium">

                                        {text}

                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* Institutional Image */}

                    <div className="relative mt-8 min-h-[340px] flex-1">

                        <img
                            src={workerTransparentImage}
                            alt="Colaborador utilizando o crachá VitalCode"
                            className="pointer-events-none absolute inset-0 h-full w-full origin-bottom scale-[1.4] object-contain object-bottom"
                        />

                    </div>

                </section>

                {/* Registration Panel */}

                <section className="min-w-0 min-[1500px]:pb-12">

                    <Card className="relative mx-auto w-full max-w-[900px] rounded-3xl! p-5! shadow-xl sm:p-8! lg:p-10!">

                        {/* Registration Header */}

                        <div className="mb-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">

                            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient sm:size-20">

                                <Building2
                                    size={36}
                                    className="text-white"
                                />

                            </div>

                            <div>

                                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">

                                    Crie sua conta empresarial

                                </h2>

                                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">

                                    Cadastre sua empresa e o
                                    administrador responsável
                                    pela gestão da plataforma.

                                </p>

                            </div>

                        </div>

                        {/* Registration Form */}

                        <form
                            noValidate
                            onSubmit={handleSubmit(onSubmit)}
                            className="flex flex-col"
                        >

                            {/* Company Data */}

                            <fieldset
                                disabled={isSubmitting}
                                className="min-w-0"
                            >

                                <legend className="mb-5 flex items-center gap-3">

                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-teal font-bold text-white">

                                        1

                                    </span>

                                    <span className="text-lg font-bold sm:text-xl">

                                        Dados da empresa

                                    </span>

                                </legend>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    {/* Company Name */}

                                    <Input
                                        {...register('company.nome')}
                                        label="Nome da empresa"
                                        type="text"
                                        icon={Building2}
                                        placeholder="Nome da empresa Ltda"
                                        autoComplete="organization"
                                        error={errors.company?.nome?.message}
                                        required
                                    />

                                    {/* Company CNPJ */}

                                    <Controller
                                        name="company.cnpj"
                                        control={control}
                                        render={({ field }) => (

                                            <Input
                                                {...field}
                                                label="CNPJ"
                                                type="text"
                                                icon={CreditCard}
                                                placeholder="00.000.000/0001-00"
                                                inputMode="numeric"
                                                maxLength={18}
                                                onChange={event =>
                                                    field.onChange(
                                                        formatCNPJ(
                                                            event.target.value
                                                        )
                                                    )
                                                }
                                                error={errors.company?.cnpj?.message}
                                                required
                                            />

                                        )}
                                    />

                                </div>

                            </fieldset>

                            {/* Section Divider */}

                            <div className="my-7 h-px w-full bg-border" />

                            {/* Administrator Data */}

                            <fieldset
                                disabled={isSubmitting}
                                className="min-w-0"
                            >

                                <legend className="mb-5 flex items-center gap-3">

                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-teal font-bold text-white">

                                        2

                                    </span>

                                    <span className="text-lg font-bold sm:text-xl">

                                        Dados do administrador

                                    </span>

                                </legend>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    {/* First Name */}

                                    <Input
                                        {...register('admin.nome')}
                                        label="Nome"
                                        type="text"
                                        icon={User}
                                        placeholder="Ex.: João"
                                        autoComplete="given-name"
                                        error={errors.admin?.nome?.message}
                                        required
                                    />

                                    {/* Last Name */}

                                    <Input
                                        {...register('admin.sobrenome')}
                                        label="Sobrenome"
                                        type="text"
                                        icon={User}
                                        placeholder="Ex.: Silva"
                                        autoComplete="family-name"
                                        error={errors.admin?.sobrenome?.message}
                                        required
                                    />

                                    {/* Birth Date */}

                                    <Input
                                        {...register('admin.data_nascimento')}
                                        label="Data de nascimento"
                                        type="date"
                                        icon={CalendarDays}
                                        autoComplete="bday"
                                        max={new Date().toISOString().slice(0, 10)}
                                        error={errors.admin?.data_nascimento?.message}
                                        required
                                    />

                                    {/* Email */}

                                    <Input
                                        {...register('admin.email')}
                                        label="E-mail"
                                        type="email"
                                        icon={Mail}
                                        placeholder="joao@empresa.com.br"
                                        autoComplete="email"
                                        error={errors.admin?.email?.message}
                                        required
                                    />

                                    {/* Password */}

                                    <Input
                                        {...register('admin.password')}
                                        label="Senha"
                                        type={showPassword ? 'text' : 'password'}
                                        icon={LockKeyhole}
                                        placeholder="Crie uma senha segura"
                                        autoComplete="new-password"
                                        maxLength={128}
                                        error={errors.admin?.password?.message}
                                        required
                                        rightElement={

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        previous => !previous
                                                    )
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? 'Ocultar senha'
                                                        : 'Mostrar senha'
                                                }
                                                className="rounded p-1 text-muted hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-brand-teal"
                                            >

                                                {showPassword
                                                    ? <EyeOff size={20} />
                                                    : <Eye size={20} />
                                                }

                                            </button>

                                        }
                                    />

                                    {/* Password Confirmation */}

                                    <Input
                                        {...register('confirmPassword')}
                                        label="Confirmar senha"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        icon={LockKeyhole}
                                        placeholder="Repita a senha"
                                        autoComplete="new-password"
                                        maxLength={128}
                                        error={errors.confirmPassword?.message}
                                        required
                                        rightElement={

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowConfirmPassword(
                                                        previous => !previous
                                                    )
                                                }
                                                aria-label={
                                                    showConfirmPassword
                                                        ? 'Ocultar confirmação de senha'
                                                        : 'Mostrar confirmação de senha'
                                                }
                                                className="rounded p-1 text-muted hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-brand-teal"
                                            >

                                                {showConfirmPassword
                                                    ? <EyeOff size={20} />
                                                    : <Eye size={20} />
                                                }

                                            </button>

                                        }
                                    />

                                </div>

                                {/* Password Requirements */}

                                <p className="mt-3 text-xs leading-relaxed text-muted">

                                    A senha deve possuir entre
                                    8 e 128 caracteres.

                                </p>

                            </fieldset>

                            {/* Submit Button */}

                            <Button
                                type="submit"
                                isLoading={isSubmitting}
                                className="mt-8 w-full py-4! text-base sm:text-lg"
                            >

                                Criar conta da empresa

                                <ArrowRight
                                    size={20}
                                    className="shrink-0"
                                />

                            </Button>

                        </form>

                        {/* Section Divider */}

                        <div className="my-7 h-px w-full bg-border" />

                        {/* Login Navigation */}

                        <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base">

                            <span className="text-muted">

                                Já possui uma conta?

                            </span>

                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 font-bold text-brand-navy transition-colors hover:text-brand-teal"
                            >

                                Fazer login

                                <ArrowRight
                                    size={18}
                                    className="text-brand-teal"
                                />

                            </Link>

                        </div>

                        {/* Return Navigation */}

                        <Link
                            to="/"
                            className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-muted transition-colors hover:text-brand-teal"
                        >

                            <ArrowLeft size={16} />

                            Voltar para o início

                        </Link>

                    </Card>

                </section>

            </div>

        </main>

    );

}

// =====================================================================================
// Export

export default RegisterCompanyPage;