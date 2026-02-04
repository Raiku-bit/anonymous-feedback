"use server"

import { supabase } from "./lib/supabase";
import { revalidatePath } from "next/cache";

export async function sendFeedbackAction(formData: {
  rating: number;
  category: string;
  message: string;
}) {
  const { data, error } = await supabase
    .from('feedbacks')
    .insert([
      {
        rating: formData.rating,
        category: formData.category,
        message: formData.message,
        status: 'pendiente'
      },
    ]);

  if (error) {
    console.error("Error guardando feedback:", error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin'); 
  
  return { success: true };
}