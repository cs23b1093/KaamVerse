'use server'

import { setRedisCatche } from '@/utils/setRedisCatche';
import { getCacheData } from '@/utils/getRedisCatche';
import supabase from '@/supabase/supabase.setup/db';
import { createSupabaseServerClient } from "@/utils/getCookies";

async function getUserId() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error(error.message);
  return data.session?.user.id;
}

export async function catcheHandler () {
    try {
        const userId = await getUserId();
        if (!userId) throw new Error('User not found');

        const key = `project:${userId}:get`;
        const catchedData = await getCacheData(key);
        if (catchedData) return catchedData;

        const { data, error } = await supabase
                                          .from('projects')
                                          .select('*')
                                          .eq('user_id', userId)
                                          .order('created_at', { ascending: false });
                                                  
        if (error) throw new Error(error.message);

        const value = JSON.stringify(data);
        await setRedisCatche(key, value, 60 * 60 * 24);
        console.log(data);
        return data;
                                                
    } catch (error) {
        console.log('Internal server error, Error: ', error);
    }
}

