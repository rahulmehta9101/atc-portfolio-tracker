import { navigate } from './router.js';
import { href } from './match.js';

/* A link to a route: <Link to="adminUser" params={{ id }}>…</Link>. A real <a href="#…"> (open in a new tab works),
   but a plain click moves through the router, without a reload. */
export default function Link({ to, params, replace = false, onClick, ...rest }) {
  const h = href(to, params);
  const click = e => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(h, { replace });
  };
  return <a href={h} onClick={click} {...rest} />;
}
