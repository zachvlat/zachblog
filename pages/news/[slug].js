
import { Container, Typography } from '@mui/material';
import Head from 'next/head';
import { getAllPosts, getPostBySlug } from '../../lib/getNews';
import ReactMarkdown from 'react-markdown';
import CodeBlock from '../../components/CodeBlock';

const components = {
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children }) => {
    const match = /language-([\w+#-]*)/.exec(className || '');
    const language = match ? match[1] : null;

    // Inline code has no language- class; render it as-is.
    if (!language) {
      return <code>{children}</code>;
    }

    const code = String(children).replace(/\n$/, '');
    return <CodeBlock language={language} code={code} />;
  },
};

export default function Post({ post }) {
  return (
    <>
      <Head>
        <title>{post.title}</title>
      </Head>
      <Container>
        <Typography variant="h3" gutterBottom>
          {post.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          {post.date}
        </Typography>
        <ReactMarkdown components={components}>{post.content}</ReactMarkdown>
      </Container>
    </>
  );
}

export async function getStaticPaths() {
  const posts = getAllPosts();
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const posts = getAllPosts();
    const post = getPostBySlug(params.slug);
    return { props: { post, posts } };
  }
