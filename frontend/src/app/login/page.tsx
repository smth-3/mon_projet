'use client';

import Login from "@/components/login";
import Wrapper from "@/layouts/Wrapper";
import { useAuth } from '@/providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';

const LoginPage = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      router.replace('/'); // Redirection centrale déjà gérée dans AuthProvider
    }
  }, [isAuthenticated, isLoading, user, router]);

  if (isLoading || (isAuthenticated && user)) {
    return <LoadingScreen />;
  }

  return (
    <Wrapper>
      <Login />
    </Wrapper>
  );
};

export default LoginPage;
