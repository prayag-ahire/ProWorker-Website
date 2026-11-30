const POSTS = [
  { title: 'Panel upgrade', meta: '12 photos', price: '$240', tone: 'a' },
  { title: 'Kitchen rewire', meta: 'Video', price: '$460', tone: 'b' },
  { title: 'EV charger install', meta: '8 photos', price: '$180', tone: 'c' },
];

/** Code-built product preview — no photography. */
export default function GlobalProfileMock() {
  return (
    <div className="global-mock" aria-hidden="true">
      <div className="global-mock-card">
        <div className="global-mock-cover" />
        <div className="global-mock-body">
          <div className="global-mock-avatar">MR</div>
          <div className="global-mock-head">
            <div>
              <p className="global-mock-name">
                Marcus Reed <span className="global-mock-verified">✓</span>
              </p>
              <p className="global-mock-role">Master Electrician · Austin, TX</p>
            </div>
            <span className="global-mock-call">Call</span>
          </div>

          <div className="global-mock-stats">
            <div>
              <strong>48</strong>
              <span>Jobs posted</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>Rating</span>
            </div>
            <div>
              <strong>9 yrs</strong>
              <span>Experience</span>
            </div>
          </div>

          <p className="global-mock-label">Recent work</p>
          <div className="global-mock-posts">
            {POSTS.map((post) => (
              <div key={post.title} className={`global-mock-post tone-${post.tone}`}>
                <span className="global-mock-play">{post.meta === 'Video' ? '▶' : ''}</span>
                <p>{post.title}</p>
                <div className="global-mock-post-foot">
                  <small>{post.meta}</small>
                  <strong className="global-mock-price">{post.price}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
