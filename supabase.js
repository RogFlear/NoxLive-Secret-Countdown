import { createClient } from
'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL =
'https://yvbeswcewfeibdktajzz.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
'sb_publishable_PSuwGb3ZMr1ZSeElJFzTdA_S8uNFKlq';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
