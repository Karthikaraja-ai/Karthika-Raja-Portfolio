import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { PAGE_ROUTES, useRouter } from '../router/Router';

export default function PageFooter() {
  const { path, navigate } = useRouter();
  const reduce = useReducedMotion();

  const currentIdx = PAGE_ROUTES.findIndex((r) => r.path === path);
  const prevRoute = currentIdx > 0 ? PAGE_ROUTES[currentIdx - 1] : null;
  const nextRoute =
    currentIdx >= 0 && currentIdx < PAGE_ROUTES.length - 1
      ? PAGE_ROUTES[currentIdx + 1]
      : null;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="page-footer">
      <div className="container">
        {(prevRoute || nextRoute) && (
          <nav className="page-pager" aria-label="Page navigation">
            {prevRoute ? (
              <a
                href={prevRoute.path}
                className="page-pager__btn"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(prevRoute.path);
                }}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>
                  <small>Previous</small>
                  <strong>{prevRoute.label}</strong>
                </span>
              </a>
            ) : (
              <span />
            )}

            {nextRoute && (
              <a
                href={nextRoute.path}
                className="page-pager__btn page-pager__btn--next"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(nextRoute.path);
                }}
              >
                <span>
                  <small>Next</small>
                  <strong>{nextRoute.label}</strong>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </nav>
        )}

        <div className="story-footer page-footer__bar">
          <span>
            {PROFILE.name} · {PROFILE.education.degree}
          </span>
          <button type="button" className="story-footer__top" onClick={scrollTop}>
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
