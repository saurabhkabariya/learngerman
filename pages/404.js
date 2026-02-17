import Link from 'next/link';

export default function Custom404() {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-title">🇩🇪 Learn German</div>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/quiz">Quiz</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '4rem auto' }}>
          <h1 style={{ fontSize: '4rem', color: '#667eea', marginBottom: '1rem' }}>
            404
          </h1>
          <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            The page you're looking for doesn't exist.
          </p>
          <Link href="/" className="btn btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
