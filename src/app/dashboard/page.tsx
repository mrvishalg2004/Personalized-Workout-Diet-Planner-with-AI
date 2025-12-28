'use client';

import { useState } from 'react';
import type { FullPlan } from '@/lib/types';
import DataCollectionForm from '@/components/dashboard/data-collection-form';
import PlanDisplay from '@/components/dashboard/plan-display';

export default function DashboardPage() {
  const [plan, setPlan] = useState<FullPlan | null>(null);

  const handlePlanGenerated = (generatedPlan: FullPlan) => {
    setPlan(generatedPlan);
  };

  const handleReset = () => {
    setPlan(null);
  };

  return (
    <div className="container mx-auto max-w-5xl py-8">
      {plan ? (
        <PlanDisplay plan={plan} onReset={handleReset} />
      ) : (
        <DataCollectionForm onPlanGenerated={handlePlanGenerated} />
      )}
    </div>
  );
}
