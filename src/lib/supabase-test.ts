
import { supabase } from "@/integrations/supabase/client";

export async function testSupabaseConnection() {
  try {
    // Simple test to check connection
    const { data, error } = await supabase
      .from('profiles') // Replace with an existing table or use a test table
      .select('*')
      .limit(1);

    if (error) {
      console.error('Supabase connection test failed:', error);
      return false;
    }

    console.log('Supabase connection successful!');
    return true;
  } catch (err) {
    console.error('Unexpected error testing Supabase connection:', err);
    return false;
  }
}
