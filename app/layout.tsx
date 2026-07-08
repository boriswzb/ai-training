export const metadata = {
  title: 'AI 训练算力计算器',
  description: '基于 DeepSeek-V3 / 中国开源模型 / 华为昇腾的 AI 训练算力需求计算器',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, padding: 0, background: '#0f172a', color: '#e2e8f0', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
