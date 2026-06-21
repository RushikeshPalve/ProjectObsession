import { createClient } from '@supabase/supabase-js';

// Supabase details provided by the user:
// Project ID: wwuyzxdjrdowqeebgeet
// Published key: sb_publishable_3izcJbXTZboMNTu3xa59rg_yOX1dwpI

const SUPABASE_URL = ((import.meta as any).env?.VITE_SUPABASE_URL as string) || 'https://wwuyzxdjrdowqeebgeet.supabase.co';
const SUPABASE_ANON_KEY = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) || 'sb_publishable_3izcJbXTZboMNTu3xa59rg_yOX1dwpI';

// Initializing the Supabase client safely
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface SubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
  source: string; // 'contact' or 'partnership'
  interest?: string;
}

/**
 * Saves a form submission sequentially to several standard Supabase tables
 * ('inquiries', 'inquiry', 'contacts', 'appointments', 'leads') to maximize compatibility
 * with whatever table the user has created in their Supabase backend.
 */
export async function saveSubmission(data: SubmissionPayload) {
  // We craft a comprehensive set of target columns in both camelCase, snake_case,
  // and multiple naming aliases, so no matter how the user has constructed their tables,
  // we align with their schema. If Postgres complains about a non-existent column,
  // we recover by dynamically removing it from the payload and retrying!
  const basePayload: Record<string, any> = {
    name: data.name,
    full_name: data.name,
    fullname: data.name,
    fullName: data.name,
    
    email: data.email,
    
    phone: data.phone || null,
    contact: data.phone || null,
    contact_number: data.phone || null,
    mobile: data.phone || null,
    telephone: data.phone || null,
    
    message: data.message,
    describe: data.message,
    description: data.message,
    details: data.message,
    notes: data.message,
    comment: data.message,
    
    source: data.source,
    interest: data.interest || null,
    
    created_at: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  // Determine which specific Supabase table(s) to insert into based on the form source:
  let tables: string[] = [];
  if (data.source === 'appointment_contact_option') {
    // Only route Contact Form submissions to Contacts tables
    tables = ['contacts', 'contact'];
  } else if (data.source === 'partnership_discuss_business_option') {
    // Only route Inquiry Form submissions to Inquiries tables
    tables = ['inquiries', 'inquiry'];
  } else {
    // Fallback list for general/other elements (e.g. newsletter, checkout)
    tables = ['inquiries', 'inquiry', 'contacts', 'contact', 'leads'];
  }

  const results = [];

  for (const table of tables) {
    try {
      let payload: Record<string, any> = {};

      if (table === 'contacts' || table === 'contact') {
        // Aligns perfectly with the user's postgres 'contacts' schema,
        // preventing any column mismatch errors due to unmapped properties.
        payload = {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          message: data.message,
          type: 'contact'
        };
      } else if (table === 'inquiries' || table === 'inquiry') {
        // Optimized payload to align with standard 'inquiries' schema.
        payload = {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          message: data.message,
          interest: data.interest || data.source || null,
          created_at: new Date().toISOString()
        };
      } else {
        // Fallback catch-all payload for other tables.
        payload = { ...basePayload };
      }

      let success = false;
      let lastError: any = null;
      const maxRetries = 15;

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        const { data: responseData, error } = await supabase
          .from(table)
          .insert([payload])
          .select();

        if (!error) {
          console.log(`Successfully saved submission to Supabase table "${table}":`, responseData);
          results.push({ table, success: true, data: responseData });
          success = true;
          break;
        }

        lastError = error;
        const msg = error.message || '';

        // If the table itself does not exist in the user's Supabase instance:
        // match: relation "table_name" does not exist
        if (msg.includes('relation') && msg.includes('does not exist')) {
          break;
        }

        // Match missing column error format:
        // - "column \"fullname\" of relation \"appointments\" does not exist"
        // - "has no column \"fullname\""
        const colMatch = msg.match(/column\s+"([^"]+)"\s+(?:of relation\s+"[^"]+"\s+)?does not exist/i) || 
                         msg.match(/has no column\s+"([^"]+)"/i);

        if (colMatch && colMatch[1]) {
          const offendingColumn = colMatch[1];
          console.log(`Column "${offendingColumn}" not supported by table "${table}". Auto-pruning and retrying...`);
          delete payload[offendingColumn];
        } else {
          // If it is another Postgres error (not related to non-existent columns), break to avoid infinite loop
          break;
        }
      }

      if (!success && lastError) {
        console.warn(`Could not sync with Supabase table "${table}":`, lastError.message);
        results.push({ table, success: false, error: lastError });
      }
    } catch (err) {
      console.error(`Error saving to table "${table}":`, err);
      results.push({ table, success: false, error: err });
    }
  }

  return results;
}

