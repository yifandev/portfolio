// components/blog/blog-content-renderer.tsx
interface BlogContentRendererProps {
  content: string;
}

export default function BlogContentRenderer({
  content,
}: BlogContentRendererProps) {
  // Anda bisa menggunakan library seperti remark/rehype untuk memproses markdown
  // atau render HTML langsung jika content sudah dalam format HTML
  return (
    <div
      className="blog-content"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
