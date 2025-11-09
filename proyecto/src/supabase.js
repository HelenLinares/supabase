// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://qerxrssvlntsxacnmbus.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlcnhyc3N2bG50c3hhY25tYnVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3MDU4NDYsImV4cCI6MjA3ODI4MTg0Nn0.TOA0pUSCCm6Ft6FAYDBlyS43i0w3o9LPdvgLagOAsGE';
export const supabase = createClient(supabaseUrl, supabaseKey);