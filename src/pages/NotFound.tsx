import { Link } from 'react-router-dom';
export default function NotFound(){
  return <section className="frame section-space">
    <p className="eyebrow">404</p>
    <h1 className="display my-6">Page not found</h1>
    <p className="copy mb-6">Check the address or explore our sourcing categories.</p>
    <Link className="inline-flex action" to="/home">Back to home</Link>
  </section>;
}
