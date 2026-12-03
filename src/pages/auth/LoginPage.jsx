// =====================================================================================
// Imports

import { useState } from 'react';

import {
    Link,
    Navigate,
    useSearchParams
} from 'react-router-dom';

import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    ShieldCheck,
    Zap,
    Heart,
    LoaderCircle
} from 'lucide-react';

import Logo from '../../components/common/Logo';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

import loginSchema from '../../validators/auth/loginSchema';

import loginImage from '../../assets/images/login-image.webp';

import useAuth from '../../hooks/useAuth';

import getAuthenticatedRoute from '../../utils/getAuthenticatedRoute';

// =====================================================================================
// Section Data

const highlights = [
    {
        icon: ShieldCheck,
        text: 'Mais segurança no seu dia a dia'
    },
    {
        icon: Zap,
        text: 'Acesso rápido às informações emergenciais'
    },
    {
        icon: Heart,
        text: 'Cuidado com a sua saúde'
    },
    {
        icon: LockKeyhole,
        text: 'Atenção à segurança e privacidade dos dados'
    }
];

// =====================================================================================
// Main Component

function LoginPage() {

    // Authentication Context

    const {
        login,
        logout,
        memberships,
        activeMembership,
        isAuthenticated,
        isLoading,
        sessionError
    } = useAuth();

    // States

    const [showPassword, setShowPassword] = useState(false);

    // Invitation Navigation

    const [searchParams] = useSearchParams();

    const isInvitationLogin =
        searchParams.get('invitation') === '1';

    // Form Configuration

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    // =====================================================================================
    // Submit Handler

    async function onSubmit(data) {
        try {
            await login(data);

            toast.success(
                'Login realizado com sucesso!'
            );

        } catch (error) {

            const status = error.response?.status;

            if (status === 401) {
                toast.error(
                    'E-mail ou senha inválidos.'
                );

                return;
            }

            if (status === 400) {
                toast.error(
                    'Verifique os dados informados.'
                );

                return;
            }

            if (status === 429) {
                toast.error(
                    'Muitas tentativas de login. Aguarde alguns instantes e tente novamente.'
                );

                return;
            }

            if (!error.response) {
                toast.error(
                    'Não foi possível conectar ao servidor. Verifique sua conexão.'
                );

                return;
            }

            toast.error(
                'Não foi possível realizar o login. Tente novamente.'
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

                <Button onClick={() => window.location.reload()}>
                    Tentar novamente
                </Button>

                <Button
                    variant="secondary"
                    onClick={logout}
                >
                    Realizar novo login
                </Button>

            </div>
        );
    }

    // =====================================================================================
    // Authenticated User Redirect

    if (isAuthenticated) {

        return (

            <Navigate
                to={
                    isInvitationLogin
                        ? '/my-invitations'
                        : getAuthenticatedRoute(
                            memberships,
                            activeMembership
                        )
                }
                replace
            />

        );

    }

    // =====================================================================================
    // Page Content

    return (
        <main className="grid min-h-screen w-full grid-cols-1 bg-background min-[1500px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">

            {/* Institutional Panel */}

            <section className="relative isolate hidden min-w-0 overflow-hidden bg-surface min-[1500px]:flex min-[1500px]:justify-end">

                {/* Background Image */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-[60%] max-w-[650px]"
                >

                    <img
                        src={loginImage}
                        alt=""
                        className="h-full w-full object-cover object-right"
                        style={{
                            maskImage:
                                'linear-gradient(to right, transparent 0%, black 35%, black 100%)'
                        }}
                    />

                </div>

                {/* Institutional Content */}

                <div className="relative z-10 flex w-full max-w-[1100px] flex-col justify-center px-12 py-12 xl:px-20">

                    <Link
                        to="/"
                        className="mb-12 flex w-fit flex-col items-center"
                    >
                        <Logo size="w-40" />

                    </Link>

                    <h1 className="max-w-sm text-5xl font-extrabold leading-tight">
                        Sua saúde
                        <br />
                        sempre{' '}
                        <span className="text-brand-teal">
                            por perto.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xs text-lg leading-relaxed text-muted">
                        Um único QR Code com informações
                        essenciais, para quando você precisar.
                    </p>

                    <div className="mt-10 flex max-w-xs flex-col gap-6">

                        {highlights.map(({ icon: Icon, text }) => (
                            <div
                                key={text}
                                className="flex items-center gap-4"
                            >
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-teal/10">

                                    <Icon
                                        size={24}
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

            </section>

            {/* Authentication Panel */}

            <section className="relative isolate flex min-h-screen min-w-0 w-full items-center justify-center overflow-hidden px-6 py-12">

                {/* Decorative Background */}

                <svg
                    aria-hidden="true"
                    viewBox="0 0 500 600"
                    preserveAspectRatio="xMaxYMax meet"
                    className="pointer-events-none absolute right-0 bottom-0 h-[65%] w-[70%] overflow-visible text-brand-teal"
                >

                    {/* Outer Curve */}

                    <path
                        d="M-100 655 Q350 400 500 0 L560 -160"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="65"
                        opacity="0.035"
                    />

                    {/* Middle Curve */}

                    <path
                        d="M0 660 Q400 420 500 140 L560 -28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="45"
                        opacity="0.055"
                    />

                    {/* Inner Curve */}

                    <path
                        d="M110 670 Q440 450 500 280 L560 110"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="30"
                        opacity="0.075"
                    />

                </svg>

                <Card className="relative z-10 mx-auto w-full max-w-md shadow-xl">

                    {/* Login Header */}

                    <div className="mb-8 flex flex-col items-center text-center">

                        <Link
                            to="/"
                            className="flex flex-col items-center"
                        >
                            <Logo size="w-40" />

                        </Link>

                        <h2 className="mt-6 text-3xl font-extrabold">
                            Olá!
                        </h2>

                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                            Acesse sua conta para continuar
                            na plataforma VitalCode.
                        </p>

                    </div>

                    {/* Login Form */}

                    <form
                        noValidate
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-col gap-5"
                    >
                        <Input
                            {...register('email')}
                            label="E-mail"
                            type="email"
                            icon={Mail}
                            placeholder="Seu e-mail"
                            autoComplete="email"
                            error={errors.email?.message}
                            required
                        />

                        <Input
                            {...register('password')}
                            label="Senha"
                            type={showPassword ? 'text' : 'password'}
                            icon={LockKeyhole}
                            placeholder="Sua senha"
                            autoComplete="current-password"
                            error={errors.password?.message}
                            required
                            rightElement={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            (previous) => !previous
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

                        <Button
                            type="submit"
                            isLoading={isSubmitting}
                            className="mt-2 w-full"
                        >
                            Entrar
                            <ArrowRight size={18} />
                        </Button>

                    </form>

                    {/* Company Registration */}

                    <div className="my-7 flex items-center gap-4">

                        <div className="h-px flex-1 bg-border" />

                        <span className="text-xs text-muted">
                            ou
                        </span>

                        <div className="h-px flex-1 bg-border" />

                    </div>

                    <p className="text-center text-sm text-muted">
                        Sua empresa ainda não utiliza a VitalCode?
                    </p>

                    <Button
                        to="/register/company"
                        variant="secondary"
                        className="mt-4 w-full text-sm"
                    >
                        Cadastrar empresa
                        <ArrowRight size={16} />
                    </Button>

                    {/* Return Navigation */}

                    <Link
                        to="/"
                        className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-muted hover:text-brand-teal"
                    >
                        <ArrowLeft size={16} />
                        Voltar para o início
                    </Link>

                </Card>

            </section>

        </main>
    );
}

// =====================================================================================
// Export

export default LoginPage;