'use client';

import { useState } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { captureClientException } from '@/providers/PostHogProvider';
import { Button } from '@/components/reutilizables/button';
import { Card } from '@/components/reutilizables/card';
import { Check, Copy } from '@/components/ui/Icon';

const arrepentimientoSchema = z.object({
  request_type: z.enum(['arrepentimiento', 'baja']),
  first_name: z.string().optional(),
  email: z.string().email('Email inválido'),
  order_id: z.string().min(1, 'Número de orden/contrato es obligatorio'),
  reason: z.string().optional(),
});

type ArrepentimientoFormValues = z.infer<typeof arrepentimientoSchema>;

export default function Arrepentimiento() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ArrepentimientoFormValues>({
    resolver: zodResolver(arrepentimientoSchema),
    defaultValues: {
      request_type: 'arrepentimiento',
    },
  });

  const selectedType = watch('request_type');

  const handleCopyCode = async () => {
    if (!trackingCode) return;
    try {
      await navigator.clipboard.writeText(trackingCode);
      setCopiedCode(true);
      toast.success('Código de trámite copiado.');
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      toast.error('No pudimos copiar el código automáticamente.');
    }
  };

  const onSubmit = async (data: ArrepentimientoFormValues) => {
    if (!turnstileToken) {
      const msg = 'Por favor, completa la validación de seguridad antes de enviar.';
      setSubmitError(msg);
      toast.error(msg);
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const payload = {
        request_type: data.request_type,
        first_name: data.first_name?.trim() || '',
        last_name: '',
        id_number: '',
        phone: '',
        email: data.email.trim(),
        order_id: data.order_id.trim(),
        purchase_date: '',
        product_name: '',
        reason: data.reason?.trim() || '',
        turnstile_token: turnstileToken,
        declaration_accepted: true,
      };
      const res = await fetch('/api/arrepentimiento/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Error al procesar la solicitud');
      const result = (await res.json().catch(() => null)) as { tracking_code?: string } | null;
      setTrackingCode(result?.tracking_code || null);
      setSuccess(true);
      toast.success('Solicitud registrada correctamente.');
    } catch (err) {
      console.error(err);
      captureClientException(err, { area: 'arrepentimiento_form' });
      const fallbackMsg =
        'No pudimos registrar la solicitud automáticamente. Puedes enviarla de inmediato por correo a founder@glastor.es indicando tu ID de contrato.';
      setSubmitError(fallbackMsg);
      toast.error('Error al procesar la solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 px-6 md:px-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-[0.9]">
            BOTÓN DE <span className="text-red-500">ARREPENTIMIENTO.</span>
          </h1>
          <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
            De acuerdo con los artículos 34 y 10 ter de la Ley 24.240, la Resolución 424/2020 y la
            Disposición 954/2025, puedes revocar la contratación dentro de los 10 (diez) días
            corridos o solicitar la baja de un servicio sin registración previa ni trámites
            adicionales.
          </p>
        </div>

        {success ? (
          <Card className="p-8 bg-brand/5 border-brand text-center">
            <h2 className="text-2xl font-bold uppercase tracking-wider text-brand mb-4">
              Solicitud Recibida
            </h2>
            {trackingCode && (
              <div className="my-6 inline-flex flex-col sm:flex-row items-center gap-3 border border-brand/40 bg-black/60 px-5 py-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                  Código de Identificación de Trámite:
                </span>
                <code className="text-base font-mono font-bold text-brand tracking-wider">
                  {trackingCode}
                </code>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copiar código de trámite"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/15 hover:border-brand text-xs font-mono text-zinc-300 hover:text-brand transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedCode ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            )}
            <p className="text-zinc-300 text-sm leading-relaxed max-w-xl mx-auto">
              Hemos enviado una constancia de recepción con tu código de gestión a tu correo
              electrónico. Procesaremos tu solicitud dentro de los plazos legales vigentes (24 h de
              confirmación / gestión prioritaria).
            </p>
          </Card>
        ) : (
          <Card className="bg-zinc-900 border border-white/10 p-8 rounded-none shadow-[0_0_15px_rgba(239,68,68,0.05)]">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              {submitError && (
                <div
                  role="alert"
                  className="border border-red-500/40 bg-red-500/10 p-4 text-xs font-mono text-red-200 leading-relaxed"
                >
                  {submitError}{' '}
                  <a
                    href="mailto:founder@glastor.es?subject=Solicitud%20de%20Arrepentimiento"
                    className="underline text-white hover:text-brand"
                  >
                    Enviar correo directo →
                  </a>
                </div>
              )}

              <div>
                <span className="block text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">
                  Tipo de Gestión *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setValue('request_type', 'arrepentimiento')}
                    aria-pressed={selectedType === 'arrepentimiento'}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      selectedType === 'arrepentimiento'
                        ? 'border-red-500 bg-red-500/10 text-white'
                        : 'border-white/10 bg-black text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider">
                      Arrepentimiento (Art. 34)
                    </span>
                    <span className="block text-[11px] text-zinc-400 mt-1">
                      Revocación dentro de los 10 días corridos
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setValue('request_type', 'baja')}
                    aria-pressed={selectedType === 'baja'}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      selectedType === 'baja'
                        ? 'border-red-500 bg-red-500/10 text-white'
                        : 'border-white/10 bg-black text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider">
                      Baja de Servicio (Art. 10 ter)
                    </span>
                    <span className="block text-[11px] text-zinc-400 mt-1">
                      Cancelación de suscripción o contrato vigente
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="arrepentimiento-name"
                  className="block text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2"
                >
                  Nombre y Apellido (Opcional)
                </label>
                <input
                  id="arrepentimiento-name"
                  type="text"
                  {...register('first_name')}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label
                  htmlFor="arrepentimiento-email"
                  className="block text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2"
                >
                  Email de Contacto *
                </label>
                <input
                  id="arrepentimiento-email"
                  type="email"
                  {...register('email')}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="tu@empresa.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-2">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="arrepentimiento-order-id"
                  className="block text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2"
                >
                  ID de Contrato / MSA / Orden *
                </label>
                <input
                  id="arrepentimiento-order-id"
                  type="text"
                  {...register('order_id')}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="Ej: MSA-2026-XYZ"
                />
                {errors.order_id && (
                  <p className="text-red-400 text-xs mt-2">{errors.order_id.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="arrepentimiento-reason"
                  className="block text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2"
                >
                  Observaciones (Opcional)
                </label>
                <textarea
                  id="arrepentimiento-reason"
                  {...register('reason')}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-red-500 transition-colors h-28"
                  placeholder="Opcional — no es obligatorio expresar motivo"
                ></textarea>
              </div>

              <div className="mt-2">
                <Turnstile
                  siteKey={turnstileSiteKey}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken(null)}
                  onError={() => setTurnstileToken(null)}
                  options={{ theme: 'dark' }}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || !turnstileToken}
                variant="destructive"
                size="lg"
                className="w-full h-16 uppercase tracking-widest text-base mt-4 shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] bg-red-600 hover:bg-red-700 text-white font-bold"
              >
                {isSubmitting
                  ? 'Procesando...'
                  : selectedType === 'baja'
                    ? 'Solicitar Baja de Servicio'
                    : 'Solicitar Revocación / Arrepentimiento'}
              </Button>
            </form>
          </Card>
        )}

        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-zinc-400 space-y-2 leading-relaxed">
          <p>
            <strong className="text-white">Titular:</strong> Andrés Antonio Cardoso (GLASTOR®) —
            CUIT 23-25316566-9. Contacto directo:{' '}
            <a href="mailto:founder@glastor.es" className="text-brand hover:underline">
              founder@glastor.es
            </a>{' '}
            ·{' '}
            <a href="tel:+5491132578591" className="text-brand hover:underline">
              +54 9 11 3257-8591
            </a>
            .
          </p>
          <p>
            Autoridad de aplicación en Argentina:{' '}
            <a
              href="https://www.argentina.gob.ar/produccion/defensadelconsumidor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              Ventanilla Única Federal de Defensa del Consumidor
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
