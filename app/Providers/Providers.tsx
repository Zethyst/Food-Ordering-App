"use client";
import React from "react";
import toast, { Toaster } from 'react-hot-toast';
import { AuthProvider } from "../context/AuthContext";

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      {children}
      <Toaster />
    </AuthProvider>
  );
}

