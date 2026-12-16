/**
 * Lightweight Vanilla JS Supabase REST Client
 * Inserts contact form submissions into public.contact_messages via PostgREST.
 */
(function (global) {
  'use strict';

  function isConfigured(cfg) {
    return Boolean(
      cfg &&
      cfg.SUPABASE_URL &&
      cfg.SUPABASE_ANON_KEY &&
      !cfg.SUPABASE_URL.includes('YOUR_PROJECT_REF') &&
      !cfg.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
    );
  }

  /**
   * Submit a contact message to Supabase.
   * @param {{ name: string, email: string, subject: string, message: string }} payload
   * @returns {Promise<{ ok: boolean, configured: boolean, error?: string }>}
   */
  async function submitContactMessage(payload) {
    var cfg = global.PORTFOLIO_CONFIG || {};

    if (!isConfigured(cfg)) {
      return {
        ok: false,
        configured: false,
        error: 'Supabase is not configured yet. Add your project URL and anon key in js/config.js.'
      };
    }

    var baseUrl = cfg.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
    var table = encodeURIComponent(cfg.SUPABASE_TABLE || 'contact_messages');
    var endpoint = baseUrl + '/rest/v1/' + table;

    var headers = {
      'Content-Type': 'application/json',
      apikey: cfg.SUPABASE_ANON_KEY,
      Prefer: 'return=minimal'
    };

    // Legacy JWT anon keys (eyJ...) use Authorization Bearer; new sb_publishable_ keys use apikey only.
    if (!cfg.SUPABASE_ANON_KEY.startsWith('sb_publishable_')) {
      headers.Authorization = 'Bearer ' + cfg.SUPABASE_ANON_KEY;
    }

    var response = await fetch(endpoint, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message
      })
    });

    if (!response.ok) {
      var detail = '';
      try {
        var errJson = await response.json();
        detail = errJson.message || errJson.hint || '';
      } catch (_) {
        detail = response.statusText || '';
      }
      return {
        ok: false,
        configured: true,
        error: detail || 'Unable to send message right now. Please try again later.'
      };
    }

    return { ok: true, configured: true };
  }

  global.PortfolioSupabase = {
    isConfigured: function () {
      return isConfigured(global.PORTFOLIO_CONFIG || {});
    },
    submitContactMessage: submitContactMessage
  };
})(window);
