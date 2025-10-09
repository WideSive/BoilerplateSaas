"use server";

import { supabaseAdmin } from "@/lib/supabase/server";
import { userService } from "@/services/user.service";
import { SignupFormData } from "@/types/auth";
import { Role } from "@prisma/client";

export async function signupAction(formData: SignupFormData) {
  const { email, password, name } = formData;

  try {
    // 1️⃣ Créer l'utilisateur dans Supabase Auth
    const { data, error: supabaseError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // supprime email confirmation pour dev
    });

    if (supabaseError) {
      throw new Error(`Supabase Error: ${supabaseError.message}`);
    }

    if (!data?.user) {
      throw new Error("Impossible de créer l'utilisateur Supabase");
    }

    // 2️⃣ Créer l'utilisateur dans Prisma
    const prismaUser = await userService.create({
      email,
      name,
      role: Role.USER, // role par défaut
      uuid: data.user.id, // pour relier Supabase Auth ↔ Prisma
    });

    // 3️⃣ Retourner le user Prisma
    return { success: true, user: prismaUser };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur inconnue lors de l'inscription";
    console.error("Signup Error:", message);
    return { success: false, error: message };
  }
}
