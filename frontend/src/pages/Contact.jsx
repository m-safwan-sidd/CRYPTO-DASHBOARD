import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { RiMailLine, RiMessageLine, RiSendPlaneLine } from 'react-icons/ri';
import { feedbackApi } from '../services/cryptoApi';
import { toast } from 'react-toastify';

const CATEGORIES = ['general', 'bug', 'feature', 'support', 'other'];

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await feedbackApi.submit(data);
      setIsSuccess(true);
      reset();
      toast.success('Message sent! We\'ll get back to you soon.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="page-container max-w-xl mx-auto text-center py-20">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-white mb-2">Message Sent!</h2>
          <p className="text-gray-400 mb-6">We've received your message and will respond within 24 hours.</p>
          <button onClick={() => setIsSuccess(false)} className="btn-primary">Send Another</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-container max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-black text-white">Contact Us</h1>
        <p className="text-gray-400 mt-1">Have a question or feedback? We'd love to hear from you.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact info */}
        <div className="space-y-4">
          {[
            { icon: RiMailLine, label: 'Email', value: 'support@cryptodash.io' },
            { icon: RiMessageLine, label: 'Response Time', value: 'Within 24 hours' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass-card p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon className="text-accent text-base" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">{label}</p>
                <p className="text-white text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2 glass-card p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Name</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="input"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-danger text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input
                  {...register('email', { required: 'Email required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Category</label>
              <select {...register('category')} className="input">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Subject</label>
              <input
                {...register('subject', { required: 'Subject is required' })}
                className="input"
                placeholder="Brief subject line"
              />
              {errors.subject && <p className="text-danger text-xs mt-1">{errors.subject.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Message</label>
              <textarea
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'Message must be at least 10 characters' },
                })}
                rows={5}
                className="input resize-none"
                placeholder="Tell us how we can help..."
              />
              {errors.message && <p className="text-danger text-xs mt-1">{errors.message.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary gap-2 w-full py-3">
              <RiSendPlaneLine />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
