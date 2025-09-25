import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Test',
}
//手动触发not-found
import { notFound } from 'next/navigation';

export default function PagePage() {
    notFound()
    return (
        <div>
            <h1>Test</h1>
        </div>
    );
}
