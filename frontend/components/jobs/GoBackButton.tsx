'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';

const GoBackButton = () => {
  const router = useRouter();
  return (
    <Button variant="ghost" onClick={() => router.back()}>
      <ArrowLeft className="h-4 w-4 mr-2" />
      Back to Jobs
    </Button>
  );
};

export default GoBackButton;
