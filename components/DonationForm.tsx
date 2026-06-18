'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

const donationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits'),
  message: z.string().optional(),
});

type DonationFormData = z.infer<typeof donationSchema>;

export function DonationForm() {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
  });

  const onSubmit = async (data: DonationFormData) => {
    setSubmitting(true);
    try {
      // Store donation data in localStorage (can be upgraded to database later)
      const existingDonations = JSON.parse(localStorage.getItem('donations') || '[]');
      const newDonation = {
        ...data,
        language,
        timestamp: new Date().toISOString(),
        id: Date.now(),
      };
      existingDonations.push(newDonation);
      localStorage.setItem('donations', JSON.stringify(existingDonations));

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting donation:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Bank Details Section */}
      <div className="bg-gradient-to-r from-secondary to-primary rounded-lg shadow-md p-8">
        <h3 className="text-2xl font-bold text-secondary-foreground mb-2">{t.donate.bankDetails}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-secondary-foreground">
          <div>
            <p className="text-sm font-semibold opacity-90">{t.donate.bankName}</p>
            <p className="text-lg font-bold">{t.donate.bankDetailsDemo.bankName}</p>
          </div>
          <div>
            <p className="text-sm font-semibold opacity-90">{t.donate.accountHolder}</p>
            <p className="text-lg font-bold">{t.donate.bankDetailsDemo.accountHolder}</p>
          </div>
          <div>
            <p className="text-sm font-semibold opacity-90">{t.donate.accountNumber}</p>
            <p className="text-lg font-bold">{t.donate.bankDetailsDemo.accountNumber}</p>
          </div>
          <div>
            <p className="text-sm font-semibold opacity-90">{t.donate.ifscCode}</p>
            <p className="text-lg font-bold">{t.donate.bankDetailsDemo.ifscCode}</p>
          </div>
        </div>
      </div>

      {/* Donation Form Section */}
      <div className="bg-card rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">{t.donate.formTitle}</h2>
        <p className="text-muted-foreground mb-6">{t.donate.subtitle}</p>

        {submitted && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800">{t.donate.successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Donation Amount Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">{t.donate.donationAmount}</h3>
          <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border-2 border-primary/30 text-center">
            <p className="text-3xl font-bold text-primary mb-2">₹50</p>
            <p className="text-foreground font-semibold">{t.donate.fixed50Rupees}</p>
          </div>
        </div>

        {/* Donor Information Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">{t.donate.donorInfo}</h3>
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {t.donate.name} *
              </label>
              <input
                type="text"
                placeholder={t.donate.placeholderName}
                {...register('name')}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1">{t.donate.validation.nameRequired}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {t.donate.email} *
              </label>
              <input
                type="email"
                placeholder={t.donate.placeholderEmail}
                {...register('email')}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{t.donate.validation.emailInvalid}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {t.donate.phone} *
              </label>
              <input
                type="tel"
                placeholder={t.donate.placeholderPhone}
                {...register('phone')}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1">{t.donate.validation.phoneInvalid}</p>
              )}
            </div>
          </div>
        </div>

        {/* Additional Information Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">{t.donate.additionalInfo}</h3>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              {t.donate.message}
            </label>
            <textarea
              placeholder={t.donate.placeholderMessage}
              {...register('message')}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground min-h-24 resize-none"
            />
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="p-4 bg-muted rounded-lg text-sm text-muted-foreground">
          {t.donate.privacyNotice}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary hover:bg-accent text-primary-foreground font-bold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? t.donate.submitting : t.donate.submitButton}
        </button>
      </form>
      </div>
    </div>
  );
}
