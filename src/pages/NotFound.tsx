import { Link } from 'react-router-dom';
import { BrandMark } from '../components/ui';

export default function NotFound() {
  return (
    <div className="container empty">
      <div style={{ display: 'grid', placeItems: 'center', marginBottom: 16 }}><BrandMark size={56} /></div>
      <h1>This page is not part of the prototype</h1>
      <p>It may have moved, or it is outside the demo.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
