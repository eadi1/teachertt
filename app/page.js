"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const cookies = document.cookie
      .split(";")
      .map(c => c.trim());

    const tokenCookie = cookies.find(c => c.startsWith("token="));

    const token = tokenCookie ? tokenCookie.split("=")[1] : null;

    if (token) {
      console.log("Token found:", token);
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, []);

  return <div>Redirecting...</div>;
}
