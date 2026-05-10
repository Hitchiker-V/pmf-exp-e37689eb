'use client';

import { useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = (document.getElementById('email') as HTMLInputElement).value.trim();
    if (!emailInput) return;

    setStatus('loading');

    try {
      const response = await fetch('https://xfkziloyyotnnxkypgmb.supabase.co/functions/v1/capture-signal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhma3ppbG95eW90bm54a3lwZ21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0MzE5MTAsImV4cCI6MjA5NDAwNzkxMH0.0uiWtaFifM20h5-sSV4dtpf7ID_uH_W_lSe9rPqjnEA'
        },
        body: JSON.stringify({
          experiment_id: "e37689eb",
          signal_type: "email_signup",
          value: emailInput,
          raw_data: { source: "landing_page" }
        })
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* HERO */}
      <div className="max-w-4xl mx-auto text-center pt-20 px-6">
        <h1 className="text-6xl font-bold tracking-tighter mb-6">Stop Spray-and-Praying. Apply Only Where You'll Land.</h1>
        <p className="text-2xl text-zinc-400 mb-10">AI scores every job posting against your real fit probability before you waste another 2 hours tailoring an application — so you send 15 focused apps instead of 200 desperate ones and actually hear back.</p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input 
            type="email" 
            id="email" 
            placeholder="your@email.com" 
            required 
            className="w-full px-8 py-5 bg-zinc-900 border border-zinc-700 rounded-3xl text-xl focus:outline-none focus:border-white"
          />
          <button 
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-white hover:bg-zinc-100 text-black py-5 px-8 rounded-3xl font-semibold text-2xl transition disabled:opacity-70"
          >
            {status === 'loading' ? 'Submitting...' : 
             status === 'success' ? '✅ Success!' : 
             'Scan Your First 5 Jobs Free →'}
          </button>
        </form>
        <p className="text-xs text-zinc-500 mt-6">$29/month after your first 5 free scans. Cancel anytime in one click. No contracts. No guilt.</p>
      </div>

      {/* PROBLEM SECTION */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">You Already Know This Isn't Working.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-zinc-900 p-8 rounded-3xl">You spent Sunday tailoring the perfect cover letter. Monday you got an auto-rejection — or worse, silence. That's 3 hours you'll never get back.</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">You've sent 150+ applications and your 'success rate' is a soul-crushing 2%. LinkedIn Premium didn't help. The resume rewrite didn't help. You're starting to think YOU'RE the problem.</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">Every night you doom-scroll job boards, applying to anything that's close enough, because doing SOMETHING feels better than doing nothing — even though you know most of these are dead ends.</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">The worst part? You have no idea which applications actually have a chance and which ones are black holes. So you treat them all the same — and burn out treating them all the same.</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">Meanwhile, the bills don't pause. Your confidence is eroding. And the people who told you 'it's a numbers game' have never stared at 47 open tabs of job postings at 1 AM wondering which ones are even worth your time.</div>
          
        </div>
      </div>

      {/* SOLUTION SECTION */}
      <div className="bg-zinc-900 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8">What If You Knew Your Odds BEFORE You Applied?</h2>
          <p className="text-xl text-zinc-400 text-center max-w-2xl mx-auto mb-12">SniperApply is the AI-powered match intelligence layer that sits between you and every job posting. Paste a URL or connect your job board feeds — in under 30 seconds, you'll know your real probability of hearing back, why, and exactly what angle to lead with if you decide to apply. Stop gambling your time. Start investing it.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Match Probability Score — Every job gets a 0-100 fit score based on your profile vs. the posting's hidden signals: tech stack, seniority language, company hiring velocity, ATS keyword density, and team composition patterns.</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Go/No-Go Verdict — A clear recommendation: 'Strong Match – Apply,' 'Stretch – Apply If Strategic,' or 'Low Odds – Skip and Save 2 Hours.' No ambiguity. No wasted energy.</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Tailored Angle Engine — When a job IS worth applying to, SniperApply tells you exactly which experience, skills, and framing to emphasize based on what this specific employer's hiring pattern rewards.</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Job Board Feed Integration — Connect LinkedIn, Indeed, Glassdoor, or any board. SniperApply auto-scans new postings overnight and delivers a daily shortlist of only your highest-probability matches.</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Application ROI Dashboard — See your hit rate on SniperApply-recommended jobs vs. your old spray-and-pray stats. Watch the numbers prove the strategy is working.</div>
            
          </div>
        </div>
      </div>

      <div className="text-center py-12 text-zinc-500 text-sm">
        Powered by PMF Autopilot • Experiment #e37689eb
      </div>
    </main>
  );
}