"use client";

import { SignupFormData } from "@/types/auth";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { signupAction } from "./actions";

export default function SignupPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>();

  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: SignupFormData) => {
    setServerError(null);
    const result = await signupAction(data);

    if (!result.success) {
      setServerError(result.error ?? null);
    } else {
      alert("Utilisateur créé avec succès !");
      // TODO: redirect vers login ou dashboard
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center">S’inscrire</h2>

        {/* Name */}
        <div className="form-control w-full">
          <input type="text" placeholder="Nom" className="input input-bordered w-full" {...register("name", { required: "Le nom est requis" })} />
          {errors.name && <span className="text-red-500 mt-1 text-sm">{errors.name.message}</span>}
        </div>

        {/* Email */}
        <div className="form-control w-full">
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            {...register("email", {
              required: "L'email est requis",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Email invalide",
              },
            })}
          />
          {errors.email && <span className="text-red-500 mt-1 text-sm">{errors.email.message}</span>}
        </div>

        {/* Password */}
        <div className="form-control w-full">
          <input
            type="password"
            placeholder="Mot de passe"
            className="input input-bordered w-full"
            {...register("password", {
              required: "Le mot de passe est requis",
              minLength: { value: 6, message: "6 caractères minimum" },
            })}
          />
          {errors.password && <span className="text-red-500 mt-1 text-sm">{errors.password.message}</span>}
        </div>

        {/* Server Error */}
        {serverError && <p className="text-red-500 text-sm text-center">{serverError}</p>}

        {/* Submit */}
        <button type="submit" className={`btn btn-primary w-full ${isSubmitting ? "loading" : ""}`} disabled={isSubmitting}>
          S’inscrire
        </button>

        {/* OAuth placeholder */}
        <div className="divider">OU</div>
        <button className="btn btn-outline w-full">Continuer avec Google</button>
      </form>
    </div>
  );
}
