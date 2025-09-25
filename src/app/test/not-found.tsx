import React from 'react';
import Link from 'next/link';
export const metadata = {
  title: '404 - 局部页面未找到',
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">404 - 局部页面未找到</h1>
      <p className="mt-4 text-lg">抱歉，您访问的局部页面不存在。</p>
      <Link href="/" className="mt-6 px-6 py-2 bg-blue-500 text-white rounded">
        返回首页
      </Link>
    </div>
  );
}