export const metadata = {
  title: 'About',
  description: 'Learn more about our blog and mission.',
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-2xl)' }}>
      <div className="content-wrapper">
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>About Us</h1>
        
        <div style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
          <p>
            Welcome to our blog! We're dedicated to providing high-quality content that helps
            you learn, grow, and achieve your goals.
          </p>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>Our Mission</h2>
          <p>
            Our mission is to create valuable, actionable content that makes a real difference
            in people's lives. Whether you're here to learn new skills, discover great tools,
            or stay updated on industry trends, we've got you covered.
          </p>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>What We Write About</h2>
          <p>
            We cover a wide range of topics including:
          </p>
          <ul style={{ marginLeft: 'var(--space-lg)', marginBottom: 'var(--space-md)' }}>
            <li>Technology and software tools</li>
            <li>Productivity and efficiency</li>
            <li>Industry insights and trends</li>
            <li>Tutorials and how-to guides</li>
            <li>Product reviews and comparisons</li>
          </ul>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>Our Approach</h2>
          <p>
            Every article we publish is:
          </p>
          <ul style={{ marginLeft: 'var(--space-lg)', marginBottom: 'var(--space-md)' }}>
            <li><strong>Well-researched:</strong> We dive deep into topics to bring you accurate information</li>
            <li><strong>Practical:</strong> Our content is designed to be immediately actionable</li>
            <li><strong>Honest:</strong> We provide genuine reviews and transparent recommendations</li>
            <li><strong>Updated:</strong> We regularly refresh our content to keep it current</li>
          </ul>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>About the Author</h2>
          <p>
            [Your name] is a [your profession/expertise] with [X] years of experience in
            [your field]. [Add your background, credentials, and why readers should trust you].
          </p>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>Get in Touch</h2>
          <p>
            Have questions or suggestions? We'd love to hear from you!{' '}
            <a href="/contact">Contact us</a> anytime.
          </p>

          <h2 style={{ marginTop: 'var(--space-xl)' }}>Disclosure</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-text-light)' }}>
            This website contains affiliate links. When you purchase through these links,
            we may earn a commission at no additional cost to you. We only recommend
            products and services we personally use and trust. For more details, see our{' '}
            <a href="/disclaimer">Disclaimer</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
